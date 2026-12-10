const QRCode = require('qrcode');
const { Op } = require('sequelize');
const whatsapp = require('../services/whatsappService');
const { WhatsappAccount, IncomingMessage, Contact } = require('../models');
const optout = require('../services/optoutService');
const bot = require('../services/botService');

const pendingQR = new Map();

whatsapp.on('qr', ({ accountId, qr }) => {
  pendingQR.set(accountId, qr);
});

whatsapp.on('ready', async ({ accountId, phone }) => {
  pendingQR.delete(accountId);
  await WhatsappAccount.update(
    { status: 'connected', phone: phone || null },
    { where: { id: accountId } }
  ).catch(() => {});
});

whatsapp.on('message.received', async ({ accountId, from, text, isSync }) => {
  const account = await WhatsappAccount.findByPk(accountId).catch(() => null);
  if (!account) return;

  const isOptout = await optout.handleIncoming(account.user_id, from, text).catch(() => false);
  if (isOptout) {
    console.log(`[Optout] via conta ${account.label}: ${from} saiu da lista`);
  }

  // Salva mensagem recebida para a caixa de entrada
  try {
    const digits = String(from).replace(/\D/g, '');
    const variants = [digits, digits.startsWith('55') ? digits.slice(2) : `55${digits}`];
    const contact = await Contact.findOne({
      where: { user_id: account.user_id, phone: variants },
    }).catch(() => null);

    await IncomingMessage.create({
      account_id: accountId,
      user_id: account.user_id,
      from_phone: from,
      from_name: contact?.name || null,
      text,
      is_optout: isOptout,
    });
  } catch { /* não deve parar o fluxo */ }

  if (isOptout) return;

  // Mensagens sincronizadas (perdidas durante desconexão) não ativam o bot
  if (isSync) return;

  bot.handleMessage(accountId, from, text).catch((e) =>
    console.error('[Bot] erro ao processar mensagem:', e.message)
  );
});

whatsapp.on('disconnected', async ({ accountId }) => {
  pendingQR.delete(accountId);
  await WhatsappAccount.update(
    { status: 'disconnected' },
    { where: { id: accountId } }
  ).catch(() => {});

  // Auto-pause running campaigns that use this account if no other account is connected
  try {
    const account = await WhatsappAccount.findByPk(accountId, { attributes: ['user_id'] });
    if (!account) return;
    const { Campaign, Message } = require('../models');
    const whatsappSvc = require('../services/whatsappService');
    // Check if user has any other connected account
    const otherAccounts = await WhatsappAccount.findAll({
      where: { user_id: account.user_id, status: 'connected' },
      attributes: ['id'],
    });
    const otherConnected = otherAccounts.filter((a) => a.id !== accountId && whatsappSvc.getStatus(a.id) === 'connected');
    if (otherConnected.length > 0) return; // Other accounts available, no need to pause

    // No connected accounts left — pause running campaigns
    const runningCampaigns = await Campaign.findAll({
      where: { user_id: account.user_id, status: 'running' },
      attributes: ['id'],
    });
    if (!runningCampaigns.length) return;

    const scheduler = require('../services/campaignScheduler');
    for (const campaign of runningCampaigns) {
      const pending = await Message.findAll({
        where: { campaign_id: campaign.id, status: 'queued' },
        attributes: ['id'],
      });
      scheduler.cancelMessages(pending);
      await campaign.update({ status: 'paused' }).catch(() => {});
      scheduler.setNotice(campaign.id, 'Pausada automaticamente: todos os números WhatsApp desconectaram. Reconecte um chip e clique em Retomar.');
      console.log(`[AutoPause] campanha ${campaign.id} pausada — app desktop desconectou`);
    }
  } catch (e) {
    console.error('[AutoPause] erro:', e.message);
  }
});

async function list(req, res) {
  const accounts = await WhatsappAccount.findAll({
    where: { user_id: req.user.id },
    order: [['created_at', 'ASC']],
  });
  const data = accounts.map((a) => a.toJSON());
  res.json(data);
}

async function create(req, res) {
  const { getLimit } = require('../middleware/planGuard');
  const { WhatsappAccount: WA } = require('../models');
  const count = await WA.count({ where: { user_id: req.user.id } });
  const max = getLimit(req.user.plan, 'whatsapp_accounts');
  if (count >= max) {
    return res.status(403).json({ error: `Limite do seu plano atingido (${max} números). Faça upgrade para continuar.` });
  }

  const { label = 'Novo número' } = req.body;
  const account = await WhatsappAccount.create({
    user_id: req.user.id,
    label,
    status: 'connecting',
  });
  res.status(201).json(account);
}

async function updateLabel(req, res) {
  const account = await WhatsappAccount.findOne({ where: { id: req.params.id, user_id: req.user.id } });
  if (!account) return res.status(404).json({ error: 'Conta não encontrada' });
  await account.update({ label: req.body.label });
  res.json(account);
}

async function getQR(req, res) {
  const account = await WhatsappAccount.findOne({ where: { id: req.params.id, user_id: req.user.id } });
  if (!account) return res.status(404).json({ error: 'Conta não encontrada' });

  console.log(`[getQR] iniciando para conta ${account.id} status=${account.status}`);

  if (account.status === 'connected') {
    console.log(`[getQR] conta já conectada — retornando connected`);
    return res.json({ status: 'connected' });
  }

  try {
    await whatsapp.connect(account.id);
    console.log(`[getQR] comando connect enviado ao Electron com sucesso`);
  } catch (err) {
    console.error(`[getQR] ERRO ao enviar connect: ${err.message}`);
    return res.status(503).json({ error: err.message });
  }

  await account.update({ status: 'connecting' });
  console.log(`[getQR] aguardando QR (até 90s)...`);

  const qr = await new Promise((resolve) => {
    // Se o Electron já está conectado (ready chegou enquanto esperávamos), encerra imediatamente
    if (whatsapp.getStatus(account.id) === 'connected') return resolve('__connected__');

    const cached = whatsapp.getPendingQR(account.id);
    if (cached) return resolve(cached);

    const onQR = ({ accountId: aid, qr: q }) => {
      if (aid !== account.id) return;
      whatsapp.off('qr', onQR);
      whatsapp.off('ready', onReady);
      clearTimeout(timer);
      resolve(q);
    };
    const onReady = ({ accountId: aid }) => {
      if (aid !== account.id) return;
      whatsapp.off('qr', onQR);
      whatsapp.off('ready', onReady);
      clearTimeout(timer);
      resolve('__connected__');
    };
    const timer = setTimeout(() => {
      console.log(`[getQR] TIMEOUT 90s — nenhum QR recebido para conta ${account.id}`);
      whatsapp.off('qr', onQR);
      whatsapp.off('ready', onReady);
      resolve(null);
    }, 90_000);
    whatsapp.on('qr', onQR);
    whatsapp.on('ready', onReady);
  });

  if (qr === '__connected__') {
    console.log(`[getQR] conta ${account.id} conectou durante a espera`);
    return res.json({ status: 'connected' });
  }
  if (!qr) {
    console.log(`[getQR] sem QR após 90s para conta ${account.id}`);
    return res.status(202).json({ status: 'connecting', message: 'Aguardando QR code...' });
  }
  console.log(`[getQR] QR obtido — enviando ao frontend`);

  const qrImage = await QRCode.toDataURL(qr);
  res.json({ status: 'qr', qr: qrImage });
}

async function requestPairingCode(req, res) {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ error: 'Informe o número de telefone da conta WhatsApp (com DDD e código do país)' });

  const account = await WhatsappAccount.findOne({ where: { id: req.params.id, user_id: req.user.id } });
  if (!account) return res.status(404).json({ error: 'Conta não encontrada' });

  if (account.status === 'connected') return res.json({ status: 'connected' });

  await account.update({ status: 'connecting' });
  const code = await whatsapp.requestPairingCode(account.id, phone);
  res.json({ code });
}

async function remove(req, res) {
  const account = await WhatsappAccount.findOne({ where: { id: req.params.id, user_id: req.user.id } });
  if (!account) return res.status(404).json({ error: 'Conta não encontrada' });
  await whatsapp.disconnect(account.id);
  await account.destroy();
  res.status(204).send();
}

async function inbox(req, res) {
  const { page = 1, limit = 50, account_id, only_optout } = req.query;
  const where = { user_id: req.user.id };
  if (account_id) where.account_id = account_id;
  if (only_optout === 'true') where.is_optout = true;

  const { count, rows } = await IncomingMessage.findAndCountAll({
    where,
    order: [['created_at', 'DESC']],
    limit: Number(limit),
    offset: (Number(page) - 1) * Number(limit),
    include: [{ model: WhatsappAccount, attributes: ['label', 'phone'], as: 'account' }],
  });

  res.json({ total: count, page: Number(page), data: rows });
}

async function desktopStatus(req, res) {
  const desktop = require('../services/desktopService');
  const status = desktop.getDesktopStatus(req.user.id);
  res.json(status);
}

async function optoutCount(req, res) {
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000); // últimas 24h
  const count = await IncomingMessage.count({
    where: { user_id: req.user.id, is_optout: true, created_at: { [Op.gte]: since } },
  }).catch(() => 0);
  res.json({ count });
}

module.exports = { list, create, updateLabel, getQR, requestPairingCode, remove, inbox, desktopStatus, optoutCount };

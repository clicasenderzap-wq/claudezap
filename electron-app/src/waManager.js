const { EventEmitter } = require('events');
const path = require('path');
const fs = require('fs');
const pino = require('pino');

const logger = pino({ level: 'silent' });
const RECONNECT_DELAYS = [3000, 5000, 10000, 30000];

// Baileys é ES Module — carrega via import() dinâmico
const _baileysPromise = import('@whiskeysockets/baileys');

async function loadBaileys() {
  const m = await _baileysPromise;
  return {
    makeWASocket: m.default,
    useMultiFileAuthState: m.useMultiFileAuthState,
    DisconnectReason: m.DisconnectReason,
    fetchLatestBaileysVersion: m.fetchLatestBaileysVersion,
    isLidUser: m.isLidUser,
    isPnUser: m.isPnUser,
  };
}

class WAManager extends EventEmitter {
  constructor(userDataPath) {
    super();
    this.userDataPath = userDataPath;
    this._sessions = new Map(); // accountId → { socket, phone }
    this._closing = new WeakSet(); // sockets encerrados de propósito — não reconectar
  }

  _sessionPath(accountId) {
    return path.join(this.userDataPath, 'wa-sessions-v2', accountId);
  }

  // Compatibilidade com main.js que itera waManager.clients
  get clients() {
    const map = new Map();
    for (const [id, s] of this._sessions) {
      map.set(id, { info: s.phone ? { wid: { user: s.phone } } : null });
    }
    return map;
  }

  async connect(accountId) {
    const existing = this._sessions.get(accountId);
    if (existing) {
      if (existing.phone) {
        console.log(`[WA] ${accountId}: já conectado — reemitindo ready`);
        this.emit('ready', { accountId, phone: existing.phone });
        return;
      }
      // Socket travado sem conexão — destrói e recria
      console.log(`[WA] ${accountId}: socket travado — reiniciando`);
      this._sessions.delete(accountId);
      if (existing.socket) await this._endSocket(existing.socket);
    }

    await this._createSocket(accountId, 0);
  }

  async _createSocket(accountId, reconnectAttempt) {
    const sessionPath = this._sessionPath(accountId);
    fs.mkdirSync(sessionPath, { recursive: true });

    const { makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = await loadBaileys();

    // Sem versão definida, a biblioteca usa a versão do WhatsApp Web embutida nela (atualizada a cada release)
    let version;
    try {
      ({ version } = await fetchLatestBaileysVersion());
      console.log(`[WA] ${accountId}: versão WA: ${version.join('.')}`);
    } catch (e) {
      console.warn(`[WA] ${accountId}: versão do WhatsApp Web indisponível, usando a da biblioteca: ${e.message}`);
    }

    const { state, saveCreds } = await useMultiFileAuthState(sessionPath);

    // Configuração mínima e confiável — sem opções que possam causar incompatibilidade
    const socket = makeWASocket({
      ...(version ? { version } : {}),
      auth: state,
      logger,
      browser: ['Clica Aí', 'Desktop', '1.0.0'],
      connectTimeoutMs: 60_000,
      keepAliveIntervalMs: 15_000,
      syncFullHistory: false,
    });

    this._sessions.set(accountId, { socket, phone: null });

    socket.ev.on('connection.update', async (update) => {
      // Ignora evento se este socket foi substituído por um novo
      const current = this._sessions.get(accountId);
      if (current && current.socket !== socket) return;

      const { connection, lastDisconnect, qr } = update;

      if (qr) {
        console.log(`[WA] ${accountId}: QR gerado`);
        this.emit('qr', { accountId, qr });
      }

      if (connection === 'open') {
        const rawId = socket.user?.id ?? '';
        const phone = rawId.split(':')[0].split('@')[0] || null;
        console.log(`[WA] ${accountId}: conectado — ${phone}`);
        this._sessions.set(accountId, { socket, phone });
        this.emit('ready', { accountId, phone });
      }

      if (connection === 'close') {
        if (this._closing.has(socket)) {
          console.log(`[WA] ${accountId}: conexão encerrada pelo app`);
          return;
        }
        const statusCode = lastDisconnect?.error?.output?.statusCode;
        const loggedOut = statusCode === DisconnectReason.loggedOut;
        console.log(`[WA] ${accountId}: desconectado código=${statusCode} logout=${loggedOut}`);

        this._sessions.delete(accountId);

        if (loggedOut) {
          try { fs.rmSync(sessionPath, { recursive: true, force: true }); } catch {}
          this.emit('disconnected', { accountId, code: 'LOGGED_OUT' });
        } else {
          const delay = RECONNECT_DELAYS[Math.min(reconnectAttempt, RECONNECT_DELAYS.length - 1)];
          console.log(`[WA] ${accountId}: reconectando em ${delay}ms`);
          setTimeout(() => {
            if (!this._sessions.has(accountId)) {
              this._createSocket(accountId, reconnectAttempt + 1).catch(console.error);
            }
          }, delay);
        }
      }
    });

    socket.ev.on('creds.update', saveCreds);

    socket.ev.on('messages.upsert', async ({ messages, type }) => {
      if (type !== 'notify') return;
      for (const msg of messages) {
        if (msg.key.fromMe) continue;
        const jid = msg.key.remoteJid ?? '';
        if (jid.endsWith('@g.us') || jid.endsWith('@broadcast') || jid.endsWith('@newsletter')) continue;
        const text =
          msg.message?.conversation ||
          msg.message?.extendedTextMessage?.text ||
          msg.message?.imageMessage?.caption ||
          msg.message?.videoMessage?.caption ||
          null;
        if (!text) continue;
        const from = await this._phoneFromJid(socket, jid, msg.key.remoteJidAlt);
        if (!from) {
          console.warn(`[WA] ${accountId}: mensagem de ${jid} sem número de telefone conhecido — ignorada`);
          continue;
        }
        this.emit('message', { accountId, from, text, isSync: false });
      }
    });

    socket.ev.on('messages.update', (updates) => this._onMessagesUpdate(accountId, updates));
  }

  // Baileys MessageStatus: 0=ERROR, 1=PENDING, 2=SERVER_ACK, 3=DELIVERY_ACK, 4=READ, 5=PLAYED
  // ERROR chega quando o WhatsApp recusa a mensagem depois de aceitá-la (ex: 463 = número restrito
  // para iniciar conversas novas); sem esse aviso ela ficaria como "Enviado" para sempre.
  _onMessagesUpdate(accountId, updates) {
    for (const update of updates) {
      if (!update.key?.fromMe) continue;
      const msgId = update.key?.id;
      const status = update.update?.status;
      if (!msgId || status === undefined || status === null) continue;
      if (status >= 3) {
        this.emit('message_delivered', { accountId, msgId });
      } else if (status === 0) {
        const code = update.update?.messageStubParameters?.[0];
        this.emit('message_failed', { accountId, msgId, code: code != null ? String(code) : null });
      }
    }
  }

  async disconnect(accountId) {
    const session = this._sessions.get(accountId);
    this._sessions.delete(accountId);
    if (session?.socket) await this._endSocket(session.socket);
  }

  // Na Baileys 7 o end() é assíncrono — um erro nele não pode virar rejeição sem tratamento no app
  async _endSocket(socket) {
    this._closing.add(socket);
    try {
      await socket.end(undefined);
    } catch {}
  }

  async disconnectAll() {
    await Promise.all([...this._sessions.keys()].map((id) => this.disconnect(id)));
  }

  status(accountId) {
    const s = this._sessions.get(accountId);
    if (!s) return 'disconnected';
    return s.phone ? 'connected' : 'connecting';
  }

  // Conversas podem chegar endereçadas por LID (identificador interno do WhatsApp) em vez do número;
  // o backend reconhece contatos e pedidos de SAIR pelo número de telefone
  async _phoneFromJid(socket, jid, altJid) {
    const { isLidUser, isPnUser } = await loadBaileys();
    const digits = (j) => j.split('@')[0].split(':')[0];
    if (isPnUser(jid)) return digits(jid);
    if (altJid && isPnUser(altJid)) return digits(altJid);
    if (isLidUser(jid)) {
      const pn = await socket.signalRepository?.lidMapping?.getPNForLID(jid).catch(() => null);
      if (pn) return digits(pn);
    }
    return null;
  }

  async _resolveJid(session, phone) {
    const clean = String(phone).replace(/\D/g, '');
    const candidate = `${clean}@s.whatsapp.net`;
    let results;
    try {
      results = await session.socket.onWhatsApp(candidate);
    } catch (e) {
      // Falha na consulta (não na resposta) — tenta enviar assim mesmo com o JID padrão
      console.warn(`[WA] onWhatsApp falhou para ${clean}, usando JID padrão: ${e.message}`);
      return candidate;
    }
    // A consulta só devolve números que existem no WhatsApp: lista vazia = número sem WhatsApp
    const info = results?.find((r) => r?.exists && r.jid);
    if (!info) throw new Error(`Número ${clean} não está registrado no WhatsApp`);
    return info.jid;
  }

  async sendText(accountId, phone, text) {
    const session = this._sessions.get(accountId);
    if (!session?.phone) throw new Error('Conta não conectada');
    if (!text) throw new Error('Conteúdo da mensagem vazio');
    const jid = await this._resolveJid(session, phone);
    const result = await session.socket.sendMessage(jid, { text });
    return result?.key?.id ?? null;
  }

  async sendMedia(accountId, phone, mediaUrl, mediaType, fileName, caption = '') {
    const session = this._sessions.get(accountId);
    if (!session?.phone) throw new Error('Conta não conectada');
    const jid = await this._resolveJid(session, phone);

    const resp = await fetch(mediaUrl);
    if (!resp.ok) throw new Error(`Falha ao baixar mídia: HTTP ${resp.status}`);
    const buffer = Buffer.from(await resp.arrayBuffer());

    const mtype = (mediaType || '').toLowerCase();
    let content;
    if (mtype.startsWith('image')) {
      content = { image: buffer, caption };
    } else if (mtype.startsWith('video')) {
      content = { video: buffer, caption };
    } else if (mtype.startsWith('audio')) {
      content = { audio: buffer, ptt: false };
    } else {
      content = { document: buffer, fileName: fileName || 'arquivo', caption, mimetype: mediaType || 'application/octet-stream' };
    }

    const result = await session.socket.sendMessage(jid, content);
    return result?.key?.id ?? null;
  }
}

module.exports = WAManager;

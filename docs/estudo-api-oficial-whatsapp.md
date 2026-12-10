# Migrar para a API oficial: sim, mas aos poucos

Estudo para decidir o futuro do WhatsApp no Clica Aí · 10/12/2026 · uso interno

## 1. Resposta curta

**Sim, vale migrar para a API oficial**, o canal autorizado pela Meta (dona do WhatsApp) para um sistema enviar e receber mensagens sem celular nem computador ligado. Para o atendimento ela é quase obrigatória: funciona 24 horas, aceita equipe e confirma entrega e leitura. **Mas o app deve sair aos poucos**: no oficial, cada mensagem de marketing entregue custa cerca de R$ 0,32 (mil ≈ R$ 322, contra o plano de R$ 67,90), toda conversa iniciada pela empresa exige texto aprovado pela Meta e autorização de quem recebe, e cada cliente novo começa limitado a 250 pessoas por dia. **A Gupshup, provedora autorizada a revender o acesso oficial, é sólida, mas não é o primeiro passo**: antes, o Clica Aí precisa se cadastrar na Meta como Provedor de Tecnologia (o cadastro que permite a um sistema conectar números de vários clientes); depois, o mais simples é cada cliente pagar a Meta direto, no próprio cartão, e a Gupshup entra se quisermos cobrar as mensagens nós mesmos. **Próximo passo: pedir a verificação da empresa na Meta ainda em dezembro.**

## 2. Por que mudar: em 2026 a rota não oficial passou a quebrar

Hoje cada cliente conecta o número pelo app do Clica Aí no Windows, que usa o Baileys, uma biblioteca não oficial que imita o WhatsApp Web. Os Termos de Serviço do WhatsApp proíbem "mensagens em massa, mensagens automáticas" e o acesso "por meios automatizados", sob pena de desativar a conta [1], e desde 2019 o WhatsApp processa quem ajuda outros a violá-los [2]. Em 2026 a pressão virou técnica e frequente.

| Quando | O que aconteceu | Efeito |
|---|---|---|
| 2024 | O WhatsApp move ao menos 8 ações contra 12 empresas brasileiras de disparo e obtém quase todos os pedidos em 1ª e 2ª instância [3] | Ordem de parar; R$ 20 mil de indenização por empresa |
| 25/03/2026 | Começa a investigação do erro 463 no Baileys (número proibido, por um tempo, de iniciar conversa); prioridade alta desde 04/12, sem correção [4] | Campanha para contato novo falha |
| Julho/2026 | Usuários de outra biblioteca relatam falha 463 em mensagens a quem nunca falou com o número [5] | Disparo frio bloqueado |
| Julho/2026 | Relato de conexões recusadas quando vêm de servidores na nuvem [6] | Só funciona no PC do cliente |
| 01 a 09/12/2026 | O Baileys lança 6 versões em 9 dias; no Clica Aí, todos os envios falham até o app 1.0.22, em 09/12 [7, 8] | Paradas totais, sem aviso |

Na "conta restrita" descrita pelo WhatsApp, o número não fala com contatos novos nem usa aparelhos conectados, como o nosso app [9]. O sistema já marca o número como "falhando" após 3 recusas 463 [10], e em abril/2026 a tentativa de rodar o WhatsApp no nosso servidor esbarrou no bloqueio e foi abandonada em menos de 48 horas [10, 11]. Enquanto isso, a Meta passou a cobrar as transmissões comerciais do próprio aplicativo WhatsApp Business: R$ 0,33 por mensagem entregue desde 20/10/2025 [12].

**O que ainda mantém o não oficial de pé.** O disparo seguiu depois dos processos de 2024 [3], muitas ferramentas para pequenas empresas vendem os dois modos, com o QR code mais barato [13, 14, 15], e a restrição de conta é temporária, segundo o WhatsApp [9], embora relatos liguem o 463 repetido a banimentos [16]. O problema é a tendência: cada mudança derruba os envios, o prejuízo cai sobre o número do cliente, e a nossa página de vendas destaca "disparos em massa ilimitados" e "aquecimento automático de números" [10], o tipo de serviço que os processos miraram [3].

## 3. O que muda para o cliente: modelos aprovados, consentimento e limites

Cada cliente passa a ter uma conta do WhatsApp na Meta (a WABA, onde ficam os números e os textos aprovados), dentro do cadastro da empresa dele na Meta (o portfólio empresarial). As regras valem para esse cadastro, não para cada número.

| Regra | Como funciona | O que muda para o cliente |
|---|---|---|
| Modelo aprovado (template) | Texto padrão com campos variáveis, revisado pela Meta em até 24 h; categorias marketing, utilidade (pedido, cobrança) e autenticação; texto misto conta como marketing [17, 18] | Campanha deixa de ser texto livre; oferta não passa como aviso |
| Janela de 24 horas | Quando a pessoa escreve ou liga, a empresa tem 24 h para mandar texto livre [19] | Bot e atendimento seguem iguais |
| Consentimento (opt-in) | A pessoa deu o número e autorizou o contato; pode ser genérico, mas cita a empresa [20] | Lista comprada ou fria fica de fora |
| Limite diário | Pessoas contatadas fora da janela em 24 h, por empresa: 250 → 2.000 → 10.000 → 100.000 → ilimitado [21] | Cliente novo: 250 por dia |
| Números | Até 2 por empresa; 20 após a verificação [22] | Os 3 ou 6 números dos planos exigem verificar |
| Entrega controlada | A Meta dosa o marketing que cada pessoa recebe (erro 131049) e, desde 08/12/2025, libera em lotes o disparo grande de empresa pequena [23, 24] | Parte da lista fria não recebe (e não paga); campanha grande sai aos poucos |
| API de marketing | Contas novas a partir de 13/04/2027, e todas a partir de 13/10/2027, só mandam marketing pela API de Mensagens de Marketing, o canal novo da Meta para isso [25] | O Clica Aí deve nascer nela |

Para ir de 250 a 2.000 pessoas por dia, o cliente verifica a própria empresa na Meta (envio de documentos) ou entrega 2.000 mensagens bem avaliadas em 30 dias; depois, o limite sobe sozinho se a qualidade for alta [21].

### Coexistência: o celular continua valendo

A coexistência permite usar o mesmo número, ao mesmo tempo, no aplicativo WhatsApp Business do celular e na API oficial: a equipe segue respondendo pelo celular, de graça, e campanhas, bot e caixa de entrada passam pela API [26]. A conexão é pelo cadastro incorporado (Embedded Signup, no nome oficial), uma janela da Meta dentro do Clica Aí em que o cliente conecta o número em poucos cliques; só um Provedor de Tecnologia ou uma provedora podem oferecê-la [26].

| O cliente ganha | O cliente perde ou precisa cuidar |
|---|---|
| Número, contatos e até 180 dias de conversas | O histórico é importado uma vez só, em até 24 h |
| Respostas pelo celular gratuitas; 20 mensagens por segundo | Aparelhos conectados são desligados: o número sai do app do Clica Aí |
| Caixa de entrada e bot funcionando 24 h | Listas de transmissão só leitura; abrir o app a cada 13–14 dias; sem selo azul e sem trocar de provedora [27] |

Ressalvas: o uso no Brasil é deduzido, porque o país não aparece nas listas de exclusão, mas nenhuma fonte o confirma [27]; e um relato anedótico num fórum da Meta fala de um sistema que conectou mais de 500 clientes por coexistência e teve as contas restringidas, o que recomenda ir aos poucos [28].

**Nomes de usuário.** Quem ativar um nome de usuário pode deixar de ter o telefone informado nos avisos automáticos que a Meta envia ao nosso servidor (webhooks), que desde abril/2026 trazem um identificador da pessoa por empresa [29]; nossos contatos precisam aceitá-lo.

## 4. Quanto custa: o disparo frio fica caro, o atendimento continua barato

A Meta cobra por mensagem entregue; as recebidas são grátis [19]. O valor de utilidade é oficial; o de marketing e a tabela em reais vêm de fontes secundárias coerentes entre si, porque a tabela oficial, um arquivo para baixar, não pôde ser aberta [19, 30, 31].

| Tipo de mensagem | Uso típico | Em reais | Em dólar |
|---|---|---|---|
| Marketing (modelo) | campanha, oferta, retomada | R$ 0,3217 | US$ 0,0625 |
| Utilidade ou autenticação (modelo) | aviso de pedido, cobrança, código | R$ 0,035 | US$ 0,0068 |
| Serviço (texto livre na janela) | respostas do atendimento e do bot | R$ 0,035 após 1.000 grátis por número por mês | US$ 0,0068 |
| Recebida | o cliente final escreve | grátis | grátis |

Desde 01/07/2026, empresas com faturamento no Brasil podem pagar em reais à Facebook Brasil, no cartão Visa ou Mastercard (Pix e boleto não aparecem), o que vira obrigação para as elegíveis em 30/06/2027 [19, 32]. Os preços só mudam a cada trimestre, com aviso, e nada foi anunciado para o Brasil em 01/01/2027 [19, 30]. Câmbio usado: PTAX de venda (cotação oficial do Banco Central) de 09/12/2026, R$ 5,6853 [33]; a tabela em reais embute cerca de R$ 5,15 por dólar e sai uns 9,5% mais barata (cálculo próprio).

| Cenário por mês | Meta direto | Gupshup | 360dialog (sem licença) | Twilio |
|---|---|---|---|---|
| 1.000 mensagens de marketing | R$ 321,70 | R$ 361,02 | R$ 355,33 | R$ 383,76 |
| 5.000 mensagens de marketing | R$ 1.608,50 | R$ 1.805,08 | R$ 1.776,66 | R$ 1.918,79 |
| 300 conversas de atendimento | R$ 17,50 | R$ 36,39 | R$ 19,33 | R$ 104,61 |
| 2.000 conversas de atendimento | R$ 315,00 | R$ 461,65 | R$ 347,94 | R$ 916,47 |

Premissas (cálculo próprio): tudo entregue; marketing pela API de Mensagens de Marketing; cada conversa com 5 mensagens enviadas (bot e atendente) e 5 recebidas, na janela de 24 h; provedoras cobrando a Meta em dólar pela PTAX e repassando a franquia de 1.000 respostas; sem IOF nem impostos. Na Gupshup, a cobrança em dólar é o que a carteira em dólar sugere (a confirmar); em reais, a diferença nas campanhas cairia de 12% para 1,8%, só a taxa dela [34].

**Campanhas.** Mil mensagens custam 4,7 vezes o Starter e 2,7 vezes o Pro. No teto dos limites do sistema (1.000 e 5.000 por dia), seriam R$ 9.651 e R$ 48.255 por mês, 142 e 409 vezes o preço dos planos [10]; na prática, o cliente novo sem verificação para em 250 pessoas por dia, cerca de R$ 2.412,75 por mês [21]. No oficial, disparo não cabe numa mensalidade fixa.

**Atendimento.** O custo é baixo, mas Gupshup e Twilio pesam porque cobram também as recebidas [34, 35]: com 2.000 conversas, a Gupshup fica 47% acima do direto. A 360dialog cobra €15–49 por número por mês, além de €250–1.000 de plano [36], e a Infobip, com a Meta embutida no preço, fica 55% a 61% acima [37]. Para baratear: responder pelo celular na coexistência é grátis [26], anúncios que levam ao WhatsApp abrem até 7 dias grátis [19] e oferta em texto livre na janela paga como serviço [32]; já retomar quem parou de responder exige modelo, de R$ 0,035 (aviso) ou R$ 0,3217 (oferta). Pagamentos em dólar podem ter IOF de 3,5% e impostos de serviço importado, a ver com o contador [38]. Referência de revenda: a RD Station cobra R$ 0,39–0,45 pelo marketing [39].

## 5. A Gupshup em detalhe: sólida, mas cobra em dólar e pede carteira pré-paga

A Gupshup é indiana, está no Brasil desde 2021, com equipe em São Paulo [40], e sustenta plataformas brasileiras de atendimento, como a Fortics [41]. Suporta quase todo o catálogo da Meta, inclusive a coexistência [27], e a versão 3 da API dela segue o formato da Meta, o que facilita trocar de fornecedor [42].

| Ponto | O que encontramos | Leitura |
|---|---|---|
| Preço | US$ 0,001 por mensagem enviada ou recebida, sem mensalidade publicada; +6% no marketing fora da API de marketing desde 01/01/2026 [34, 43] | Barata em campanha, pesa no atendimento |
| Pagamento | Carteira pré-paga em dólar, por Stripe ou EBANX (processadoras de pagamento), sem reembolso; parceiro novo sem cheque especial automático desde abril/2026 [44, 45, 46] | Adiantamos dólares; saldo zerado pode parar todos |
| Nota fiscal | Empresa no Brasil e nota fiscal não confirmadas [47] | Serviço importado |
| Contrato | Lei indiana; app parado por 90 dias pode ser apagado sem aviso; registros por 7 dias [45] | Guardar o histórico conosco |
| Conflito | Vende direto a pequenas empresas, ao menos na Índia, um pacote com campanhas, bot, atendimento e IA [48] | Pode concorrer conosco |

O presidente fala em receita de cerca de US$ 350 milhões no ano fiscal de 2026, com lucro, mas um grande investidor marcou a participação mais de 80% abaixo do valor de 2021, houve mais de 100 demissões no último ano e a empresa prepara a abertura de capital [49]: risco moderado, sem sinal de colapso. As notas online são boas, 4,4 no G2 e 4,3 no Capterra [47], mas a queixa de suporte lento se repete [50], e a Fortics, plataforma brasileira, já avisou clientes de "instabilidade no serviço Gupshup" [41].

**Com muitos clientes**, a Gupshup exige que o Clica Aí já seja Provedor de Tecnologia e tenha uma "solução conjunta" aprovada com ela. Cada cliente vira um "app", a linha de crédito dela (ela paga a Meta e cobra depois) fica ligada à conta do cliente, e o consumo sai da nossa carteira, em dólar [51, 52]: adiantaríamos dólares por todos e cobraríamos cada cliente em reais. A boa experiência anterior conta, mas provavelmente foi com uma empresa só (um número, uma carteira, as próprias mensagens) e não testou nada disso, nem a exclusão de apps parados ou a verificação de cada cliente.

**Como sair, se precisar.** Desde o novo modelo de contas da Meta (setembro e outubro/2026), o cliente não muda o número de provedora: compartilha a conta com a nova parceira, e os modelos são recriados ou copiados [53, 54, 55]. A Gupshup deixa o cliente sair, mas apaga os dados após 3 meses e não devolve saldo [45]. Proteção: versão 3 da API, modelos, histórico e consentimentos no nosso banco e pouco saldo na carteira.

## 6. Alternativas: quase todas exigem virar Provedor de Tecnologia

A Meta tem dois papéis para quem conecta números de terceiros [56]. A provedora (Solution Partner ou BSP, nos nomes oficiais) paga a Meta e fatura os clientes; virar uma é "um processo longo". O Provedor de Tecnologia (Tech Provider) conecta números de vários clientes sem linha de crédito: cada cliente paga a Meta no próprio cartão [56, 57]. Quase todas as provedoras exigem que o sistema seja Provedor de Tecnologia antes [51, 58, 59, 60].

| Opção | Acréscimo sobre a Meta | Custo fixo | Pagamento | Serve para nós? |
|---|---|---|---|---|
| Meta direto [56] | nenhum | nenhum | cliente paga a Meta no cartão, provavelmente em reais | Sim: o mais barato |
| Gupshup [34] | US$ 0,001 por mensagem | nenhum publicado | carteira pré-paga em dólar | Sim, se formos cobrar as mensagens |
| 360dialog [36] | nenhum | €250–1.000/mês + €15–49 por número | euro ou dólar; Pix e boleto | Difícil: licença perto da nossa mensalidade |
| Twilio [35] | US$ 0,005 por mensagem | nenhum listado | dólar | Pesa no atendimento |
| Infobip [37] | +40% a +54% sobre a tabela em dólar | não publicado | euro ou dólar | Pouco realista |
| YCloud [60] | nenhum, segundo ela | a verificar | saldo pré-pago | Vale cotar; fonte única |
| Zenvia e Blip [61, 62] | modelo a R$ 0,47–0,60 | Blip Go R$ 299/mês; Zenvia até R$ 3.900 | reais | Concorrentes, não base |

A escolha real é entre o cliente pagar a Meta direto, com o atrito do cartão e sem margem para nós, e usar a linha de crédito de uma provedora, pagando taxa ou licença. A YCloud declara o meio-termo ideal, mas a única fonte é ela mesma; na 360dialog, o plano de parceiro (€250–1.000 por mês) inclui de 5 a 20 números e cada número extra custa €15–49, ou R$ 90–294 com câmbio ilustrativo de R$ 6 por euro, perto ou acima da nossa mensalidade [36]; e Zenvia e Blip vendem ao mesmo pequeno negócio que nós.

## 7. O que muda no nosso sistema: o mínimo leva de 4 a 7 semanas

Hoje, com o PC do cliente desligado, nada sai nem entra, o bot fica mudo e o status "lida" nem existe [10]. A boa notícia: todo envio passa por uma única porta no código, que já sobreviveu a três trocas de motor; o oficial entra como quarto motor, escolhido número a número [10].

| Situação | Recursos |
|---|---|
| Funciona igual | variáveis de nome e telefone, importação e etiquetas, agendamento, SAIR por palavra, bot dentro da janela, e-mail |
| Funciona melhor | caixa de entrada 24 h; status de entregue, lida e motivo do erro |
| Vira modelo aprovado | campanha, envio avulso fora da janela, agendadas, lembretes do bot, rodapé "responda SAIR" |
| Muda ou é novo | lotes passam a controlar limite diário e orçamento; reenvio só para erros recuperáveis; botões de resposta rápida, link e telefone |
| Fica desnecessário | QR code, rodízio de números, intervalo aleatório, aquecimento, tratamento do 463, avisos de app fechado |

Abandonar o app remove cerca de 5,3 mil linhas em arquivos inteiros (app, aquecimento, gerador de ícones, gateway antigo e partes do servidor só do app), mais 0,5 a 0,8 mil linhas de anti-bloqueio [10]. O código morto pode sair já; o resto, quando o modo QR for desligado.

| O que construir | Mínimo | Completo |
|---|---|---|
| Dados e camada que escolhe app ou oficial por número | 3–5 dias | +1–2 dias |
| Envio pela API e recebimento dos avisos da Meta | 5–7 dias | +4–5 dias |
| Conexão do número e modelos | 2–4 dias (cadastro manual; listar aprovados) | 2–4 semanas (cadastro incorporado; criar modelos no painel) |
| Campanha por modelo, fila e limite diário | 4–6 dias | +4–6 dias |
| Janela de 24 h, custo antes de enviar e consentimento | 5–6 dias | +3 dias |
| Painel de qualidade e convivência com o modo QR | 1 dia | +1,5–2 semanas |
| Teste com número real, piloto e retirada do app | 5 dias | +8–10 dias |
| Créditos e repasse (só se revendermos) | — | 2–3 semanas |
| **Total do levantamento** | **22–31 dias (4–6 semanas)** | **8–12 semanas** |

Itens e totais são do levantamento do código, já com testes [10], mas a soma simples dos itens dá mais: 25 a 34 dias no mínimo (5 a 7 semanas) e 61 a 86 dias no completo sem créditos (12 a 17 semanas). Eu planejaria pela soma, porque o histórico mostra semanas de ajuste depois de cada entrega (o app foi da versão 1.0.1 à 1.0.22), e ainda falta a API de Mensagens de Marketing, que a Meta estima em 2 semanas [25].

| Pré-requisito | Hoje | O que fazer |
|---|---|---|
| Limite de 100 pedidos por minuto na entrada do servidor (/api) | os avisos da Meta chegariam por ali; uma campanha de 5.000 mensagens gera mais de 10 mil avisos em poucas horas [10] | entrada própria, fora do limite |
| Assinatura dos avisos (prova de que vieram da Meta) | o servidor não guarda o conteúdo original de cada aviso | guardar, para conferir a assinatura |
| Fila de envio | só na memória, num único processo | fila guardada no banco, que não se perde ao reiniciar; responder na hora e processar depois, sem duplicar |
| Banco (Neon) | plano grátis, sem limpeza automática [10, 11] | rotina de retenção; cerca de R$ 108/mês acima de 0,4 GB |
| Servidor sempre ligado | a configuração diz plano pago; documentos falam em grátis [10, 11] | confirmar no painel do Render |

**O caminho crítico está fora do nosso controle.** A verificação da empresa Clica Aí na Meta leva até 14 dias úteis, segundo a Infobip, com relatos de pedidos parados por semanas [59, 63]; depois vem a revisão do app pela Meta, com vídeos de envio e de criação de modelo, em 3 a 5 dias úteis [57, 59]. A "verificação de acesso" fica a confirmar: a Meta registrou o fim dela em 03/10/2025 [64], mas outras páginas ainda a citam como condição para passar de 10 para 200 clientes novos por semana [59, 65].

## 8. Encaixe com o cronograma de 09/12/2026: a Decisão 3 se inverte

O cronograma pressupõe o app e deixa o WhatsApp oficial para "Depois", a partir de junho/2027 [11]. Com o oficial primeiro, o "app sempre ligado" da Fase 0 fica desnecessário para números oficiais, e a verificação na Meta e a confirmação do Render pago viram bloqueios já em dezembro. A Fase 1 ganha o aviso da janela de 24 h, a escolha de modelo fora dela e o ✓✓ azul de lida, e a mídia chega sem atualizar o app. A retomada de quem parou de responder (Fase 4) quase sempre vira modelo pago, com teto de custo, e o plano novo e os termos (Fase 6) precisam incluir custo por mensagem e regras de consentimento. A Decisão 3 se inverte: o atendimento nasce no oficial, e o app fica só para campanhas no modo QR.

| Opção para o lançamento | Até a data | Fica para depois | Condição |
|---|---|---|---|
| A. Manter 24/05/2027 e reduzir o escopo | canal oficial com cadastro incorporado e coexistência; caixa de entrada e equipe (Fases 1 e 2); setores básicos | IA com equipe (Fase 4), relatórios (Fase 5) e modelos criados no painel; pré-venda de 29/03 em risco | verificação da Meta em janeiro e canal mínimo pronto em fevereiro |
| B. Manter o escopo e mover a data | tudo o que o cronograma prevê, já no oficial | lançamento cerca de 6 a 9 semanas depois, em julho de 2027 (estimativa minha) | menos risco, mais tempo sem vender |

Pela soma dos itens da seção 7, a opção A só fecha se tudo correr bem; por isso prefiro a B, e mantenho a A se a Meta aprovar em janeiro e o canal mínimo ficar pronto em fevereiro. Nos dois casos, o cronograma deve ser revisto logo depois da decisão, até 23/12, data que ele mesmo marca para a papelada da Decisão 3 [11].

## 9. Minha opinião e caminho recomendado

**API oficial: sim.** É a direção certa e, para o atendimento, praticamente obrigatória: só ela funciona 24 horas sem computador ligado, comporta equipe no painel e confirma entrega e leitura.

**O app sai aos poucos.** O oficial vira o padrão para clientes novos e para o atendimento. O app fica como "modo QR (não oficial)" para quem já usa, só com correções críticas, aviso claro de risco e desligamento-alvo em 30/06/2027, revisto a cada 3 meses e antecipado se o 463 e as falhas com contatos novos o tornarem inútil. Desligar de uma vez trocaria o produto do cliente (custo por mensagem, modelos, consentimento e 250 pessoas por dia até verificar a empresa ou acumular 2.000 entregas bem avaliadas), e o mercado de pequenas empresas roda os dois modos.

**A Gupshup é sólida e válida, mas não é o primeiro passo.** Primeiro, o Clica Aí vira Provedor de Tecnologia, exigência de todos os caminhos. Depois, o padrão é ligar cada cliente direto à Meta: sem acréscimo, com o cliente pagando no próprio cartão (provavelmente em reais; a confirmar), sem adiantarmos mensagens de ninguém e sem sistema de créditos no começo. Uma provedora entra depois se quisermos cobrar as mensagens nós mesmos (cliente sem cartão, ou revenda com margem, como a RD Station), se precisarmos de suporte junto à Meta ou se ela puder verificar nossos clientes mais rápido, o que a Meta permite às provedoras de nível mais alto [56]. Integrar no formato da Meta mantém a escolha reversível.

**Começar pela Gupshup também é aceitável**, se a experiência anterior pesar mais. A taxa dela pesa uns 2% nas campanhas, mas, se a tarifa da Meta vier em dólar, a diferença vai a 12%, mais IOF, e no atendimento chega a 47%. O peso maior é a carteira pré-paga em dólar, sem reembolso, e a cobrança de volta; e o suporte, argumento a favor dela, é a queixa das avaliações.

**No comercial**, um adicional "WhatsApp Oficial", já que o mercado cobra cerca de R$ 100 por mês a mais pelo plano oficial do que pelo de QR code [13, 14, 15], com as mensagens pagas pelo cliente à Meta. "Disparos ilimitados" vale só no modo QR, e eu tiraria "ilimitados" e "aquecimento" do destaque da página de vendas.

### Caminho recomendado (datas aproximadas, sem compromisso)

| Etapa | Quando | O que entra |
|---|---|---|
| 1. Decidir e dar entrada | 10/12 a 23/12/2026, depois pausa de festas | decisões abaixo; verificação da empresa e app na Meta; perguntas à Gupshup; rota de avisos fora do limite, assinatura, fila persistente e Render confirmado; tirar o código morto |
| 2. Canal oficial mínimo | janeiro e fevereiro/2027 (5 a 7 semanas) | envio, avisos, janela de 24 h, campanha por modelo e consentimento; piloto com a nossa operação; revisão do app pela Meta |
| 3. Clientes no oficial | março/2027 | cadastro incorporado, coexistência e API de marketing; 1 ou 2 clientes piloto |
| 4. Atendimento sobre o oficial | março a julho/2027 | Fases 1 a 6 do cronograma, sem app; lançamento em julho (B) ou em 24/05 com menos escopo (A); depois, modelos no painel e painel de qualidade |
| Modo QR | revisões em março e junho/2027 | desligamento-alvo em 30/06/2027 |

O piloto com a nossa operação pode começar antes da aprovação como Provedor de Tecnologia: o acesso avançado só é exigido para operar contas de outras empresas [57] (a confirmar, se o número estiver em outro cadastro).

### Perguntas para a Gupshup antes de assinar

| Pergunta | Por que importa |
|---|---|
| 1. Em que moeda e a que câmbio repassam a tarifa da Meta para números brasileiros? Acompanham a cobrança em reais? | Pode somar uns 10% |
| 2. Têm empresa no Brasil e emitem nota fiscal? Aceitam Pix ou boleto via EBANX? [47] | Impostos e caixa |
| 3. O que acontece quando a carteira zera? Dá para ter carteira por cliente, ou o cliente pagar vocês direto? [46] | Risco de parar todos; evitar adiantar |
| 4. Quais descontos e comissões de parceiro? Ainda há teto mensal por cliente (era US$ 750 em 2021)? Há mínimo? [40] | Margem |
| 5. Qual o nível de vocês na Meta? Verificam a empresa dos nossos clientes? [56] | Sair dos 250 por dia mais rápido |
| 6. Como é o suporte em português para parceiro sem contrato corporativo? | Queixas de lentidão |
| 7. Qual foi a instabilidade mais longa de 2026? Um relato não confirmado fala em cerca de 7 dias em junho | Confiabilidade |
| 8. Dá para evitar a exclusão de apps parados por 90 dias? Como exportar histórico? [45] | Clientes sazonais e saída |
| 9. A coexistência vale para números brasileiros? Apps novos já nascem sem os 6%? [43] | Escopo e custo |
| 10. Vendem direto aos clientes dos parceiros? Aceitam não abordar os nossos? | Conflito de canal |

### Decisões que você precisa tomar

| Decisão | Opções | Minha sugestão | Até |
|---|---|---|---|
| 1. Ir para o oficial | sim, não ou esperar | sim | 23/12 |
| 2. Quem paga as mensagens | cliente paga a Meta, ou o Clica Aí revende | cliente paga a Meta; revender depois, se valer a pena | 23/12 |
| 3. Começar pela Gupshup | agora ou depois | depois, salvo respostas muito boas | janeiro |
| 4. Plano e preço | adicional ou plano novo | adicional "WhatsApp Oficial", cerca de R$ 100/mês | rascunho em 23/12 |
| 5. Futuro do modo QR | manter, congelar ou desligar | congelar, com aviso e alvo em 30/06/2027 | 23/12 |
| 6. Data do lançamento | opção A ou B | B, ou A se a Meta aprovar em janeiro | 23/12 |
| 7. Pilotos do oficial | quais clientes | nossa operação; depois 1 ou 2 clientes com cartão e lista com consentimento | janeiro |

## 10. Riscos do caminho oficial e como reduzir

| Risco | Como reduzir |
|---|---|
| Verificação da Meta demorar ou travar; só 10 clientes novos por semana até a aprovação completa | Dar entrada já; piloto com a nossa operação; migrar por prioridade, começando pelo atendimento |
| Cliente sem cartão aceito ou sem empresa verificada | Guia passo a passo e ajuda na verificação; provedora com linha de crédito como plano B |
| Susto com o custo das campanhas | Custo estimado antes de enviar, teto mensal e anúncios que abrem conversa grátis |
| Sanções por listas frias, ou restrição em massa ao conectar muitos clientes por coexistência (relato anedótico) | Prova de consentimento, botão de saída, conexão gradual e acompanhamento da qualidade |
| Meta mudar regras e preços | API de marketing desde o início, identificador além do telefone e leitura do registro de mudanças |
| LGPD (lei de proteção de dados) | Consentimento registrado e saída fácil valem nos dois modos |

## 11. Fontes

Datas entre parênteses: publicação ou atualização, quando a página informa; nas demais, o dia da consulta.

1. WhatsApp – Termos de Serviço (pt-BR). https://www.whatsapp.com/legal/terms-of-service?lang=pt_BR (10/12/2026).
2. WhatsApp – Central de Ajuda: Envio não autorizado de mensagens automáticas ou em massa. https://faq.whatsapp.com/5957850900902049 (10/12/2026).
3. Folha de S.Paulo (via ParaibaOnline) – Spam eleitoral sobrevive a operação judicial. https://paraibaonline.com.br/eleicoes/2024/10/27/whatsapp-spam-eleitoral-sobrevive-mesmo-com-operacao-judicial/ (27/10/2024).
4. GitHub – Baileys, issue #2441 (erro 463). https://github.com/WhiskeySockets/Baileys/issues/2441 (aberta em 25/03/2026, atualizada em 04/12/2026).
5. GitHub – whatsmeow, issue #1197 (erro 463 com contatos novos). https://github.com/tulir/whatsmeow/issues/1197 (julho a novembro/2026).
6. GitHub – Baileys, issue #2705 (rejeição de conexões de servidores na nuvem). https://github.com/WhiskeySockets/Baileys/issues/2705 (10/07/2026).
7. Registro npm – pacote baileys (datas das versões). https://registry.npmjs.org/baileys (10/12/2026).
8. Clica Aí – Diário do projeto (documento interno, diario/2026-12-09.md) (09/12/2026).
9. WhatsApp – Central de Ajuda: Sobre contas restritas (lido em resumo de busca). https://faq.whatsapp.com/717472490411581?locale=pt_BR (10/12/2026).
10. Clica Aí – Código-fonte e histórico do repositório, commit d51d3ee (documento interno) (conferido em 10/12/2026).
11. Clica Aí – Cronograma de implantação do atendimento (documento interno, docs/cronograma-atendimento.html) (09/12/2026).
12. Jornal Opção – WhatsApp Business passa a cobrar transmissões. https://www.jornalopcao.com.br/negocios/whatsapp-business-comeca-a-cobrar-por-mensagens-em-listas-de-transmissao-757842/ (20/10/2025).
13. Zavvi.ai – planos (lido em resumo de busca). https://zavvi.ai/ (10/12/2026).
14. Evozapp – planos (lido em resumo de busca). https://evozapp.com/ (10/12/2026).
15. Plataforma de Atendimento WhatsApp – planos (lido em resumo de busca). https://chatplataforma.com.br/plataforma-de-atendimento-whatsapp-planos/ (10/12/2026).
16. GitHub – Baileys, issue #2707 (erro 463 repetido e banimento). https://github.com/WhiskeySockets/Baileys/issues/2707 (14/07 a 04/12/2026).
17. Meta – Templates overview. https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview (10/12/2026).
18. Meta – Template categorization. https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization (10/12/2026).
19. Meta – Pricing on the WhatsApp Business Platform. https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing (10/12/2026; vigência de 01/10/2026).
20. Meta – Get opt-in for WhatsApp. https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in (10/12/2026).
21. Meta – Messaging limits. https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits (10/12/2026).
22. Meta – Phone numbers. https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers (10/12/2026).
23. Meta – Per-user marketing template message limits. https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/marketing-templates/per-user-limits (10/12/2026).
24. Meta – Business portfolio pacing. https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/portfolio-pacing (10/12/2026).
25. Meta – Marketing Messages API for WhatsApp: overview. https://developers.facebook.com/documentation/business-messaging/whatsapp/marketing-messages/overview (10/12/2026).
26. Meta – Onboard WhatsApp Business app users (coexistência). https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users (10/12/2026).
27. Gupshup – Coexistence (documentação de parceiros). https://partner-docs.gupshup.io/docs/co-existence-closed-beta-phase (atualizada em 03/09/2026).
28. Meta Developer Community – Relato de restrição após 500+ clientes em coexistência (anedótico). https://developers.facebook.com/community/threads/891379180714484/ (ano do relato não confirmado).
29. Meta – Business-scoped user IDs. https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids (10/12/2026).
30. FlowCall – WhatsApp Business API pricing (tabela do Brasil). https://www.flowcall.co/blog/whatsapp-business-api-pricing (atualizado em 20/11/2026).
31. ChatMaxima – Preço da API do WhatsApp no Brasil. https://chatmaxima.com/pt-br/whatsapp-api-pricing/brazil/ (10/12/2026).
32. Meta – Pricing for non-template messages. https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages (10/12/2026).
33. Banco Central do Brasil – PTAX, cotações do dólar de 25/11 a 09/12/2026. https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoDolarPeriodo%28dataInicial=@dataInicial,dataFinalCotacao=@dataFinalCotacao%29?@dataInicial=%2711-25-2026%27&@dataFinalCotacao=%2712-10-2026%27&%24top=100&%24format=json (10/12/2026).
34. Gupshup – WhatsApp self-serve pricing. https://www.gupshup.ai/channels/self-serve/whatsapp/pricing (10/12/2026; página sem data).
35. Twilio – WhatsApp pricing. https://www.twilio.com/en-us/whatsapp/pricing (preços de setembro/2026).
36. 360dialog – Pricing and billing (documentação de parceiros). https://docs.360dialog.com/partner/get-started/pricing-and-billing (10/12/2026).
37. Infobip – WhatsApp Business pricing. https://www.infobip.com/whatsapp-business/pricing (atualizada em 10/12/2026).
38. Jornal do Brasil – IOF de 3,5% no cartão internacional. https://www.jb.com.br/editorias/2026/12/04/iof-cartao-de-credito-internacional-2026-3-5-por-cento-viagem.html (04/12/2026).
39. RD Station – Nova precificação Meta 2026. https://www.rdstation.com/nova-precificacao-meta-2026/ (10/12/2026).
40. Mobile Time – Gupshup chega ao Brasil. https://www.mobiletime.com.br/noticias/12/05/2021/gupshup-broker-indiano-de-mensageria-chega-ao-brasil-de-olho-em-isvs/ (12/05/2021).
41. isdown – Fortics: instabilidade no serviço Gupshup (resumo de busca). https://isdown.app/status/fortics/incidents/564724-instabilidade-no-servico-gupshup (data não confirmada).
42. Gupshup – WhatsApp Passthrough APIs for Partners (versão 3 da API). https://partner-docs.gupshup.io/docs/whatsapp-passthrough-apis-for-partners (atualizada em 21/07/2026).
43. Gupshup Support – Taxa sobre marketing pela Cloud API (lido em resumo de busca). https://support.gupshup.io/hc/en-us/articles/53700207494169-Gupshup-fee-changes-to-Cloud-API-marketing-w-e-f-1st-Jan-2026 (vigência em 01/01/2026).
44. Gupshup – Wallet Overview (documentação de parceiros). https://partner-docs.gupshup.io/docs/commissions (atualizada em 14/02/2025).
45. Gupshup – Partner Terms of Use. https://www.gupshup.ai/partner-terms-of-use (10/12/2026).
46. Gupshup – Changelog de abril/2026 (documentação de parceiros). https://partner-docs.gupshup.io/changelog/april-2026 (abril/2026).
47. pingmyusers – Gupshup (preços, pagamentos e avaliações). https://pingmyusers.com/providers/gupshup (dados checados pela fonte em 24/09/2026).
48. Gupshup – Pricing (planos de autoatendimento, corporativo e de parceiros). https://www.gupshup.ai/pricing (10/12/2026).
49. Inc42 – Gupshup’s AI rebuild. https://inc42.com/features/gupshup-ai-rebuild-can-it-stay-ahead-of-the-platforms-it-runs-on/ (23/09/2026).
50. G2 – Gupshup: prós e contras (lido em resumo de busca). https://www.g2.com/products/gupshup/reviews?qs=pros-and-cons (10/12/2026).
51. Gupshup – ISV onboarding based on Meta's Tech Provider program. https://docs.gupshup.io/docs/gupshup-isv-onboarding-based-on-metas-tech-provider-program (atualizada em 03/11/2025).
52. Gupshup – Onboarding APIs (documentação de parceiros). https://partner-docs.gupshup.io/docs/onboarding-apis (atualizada em 03/03/2025).
53. Meta – Migrating phone numbers among Solution Partners. https://developers.facebook.com/documentation/business-messaging/whatsapp/solution-providers/support/migrating-phone-numbers-among-solution-partners-via-embedded-signup.md (10/12/2026).
54. Gupshup – Changelog de setembro/2026 (documentação de parceiros). https://partner-docs.gupshup.io/changelog/september-2026 (setembro/2026).
55. Gupshup – Changelog de outubro/2026 (documentação de parceiros). https://partner-docs.gupshup.io/changelog/october-2026 (outubro/2026).
56. Meta – Partners overview (Solution Partner e Tech Provider). https://developers.facebook.com/documentation/business-messaging/whatsapp/solution-providers/overview (10/12/2026).
57. Meta – Become a Tech Provider. https://developers.facebook.com/documentation/business-messaging/whatsapp/solution-providers/get-started-for-tech-providers (10/12/2026).
58. 360dialog – Tech Provider Program info. https://docs.360dialog.com/partner/get-started/tech-provider-program/tech-provider-program-info (10/12/2026).
59. Infobip – Tech Provider program: setup and integration. https://www.infobip.com/docs/whatsapp/tech-provider-program/setup-and-integration (10/12/2026).
60. YCloud – Tech Partner (informação da própria empresa; lido em resumo de busca). https://www.ycloud.com/tech-partner (10/12/2026).
61. Zenvia – Preços. https://zenvia.com/precos/ (10/12/2026).
62. Blip – Blip Go. https://www.blip.ai/en/blip-go/ (10/12/2026).
63. Meta Community Forums – Verificação parada desde 10/11/2026. https://communityforums.atmeta.com/questions-and-discussions-26/business-verification-stuck-in-review-since-10-nov-2026-portfolio-1439435001086281-blocking-tech-provider-and-app-review-182648 (novembro/2026).
64. Meta – Changelog da WhatsApp Business Platform (entrada de 03/10/2025). https://developers.facebook.com/documentation/business-messaging/whatsapp/changelog (10/12/2026).
65. Meta – Embedded Signup: overview (resumo de busca). https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/overview/ (10/12/2026).

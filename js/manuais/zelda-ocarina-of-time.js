// Manual do Detonado — The Legend of Zelda: Ocarina of Time (Switch 2, 2026). Feito por fã; não é o manual oficial.
// Conferido em 11/12/2026: Zelda Central (guia para iniciantes com a tabela de botões, menu, mapa e save; mudanças em relação
// ao original), página do jogo na Nintendo (lista das 12 canções), Wikipédia (o jogo de 1998: personagens; o remake de 2026: créditos).
// Os retratos são recortes da arte da capa do manual enviada pelo leitor.
// O que as fontes não confirmam ficou de fora: nomes dos controles (Joy-Con 2/Pro), atalhos do direcional e como os itens são trocados.
(function () {
  const F = {
    zcIni: ['Zelda Central: guia para iniciantes', 'https://zeldacentral.com/games/ocarina-of-time-remake/beginners-guide/'],
    zc: ['Zelda Central: mudanças', 'https://zeldacentral.com/games/ocarina-of-time-remake/changes-from-the-original/'],
    nin: ['Nintendo: página do jogo', 'https://www.nintendo.com/us/store/products/the-legend-of-zelda-ocarina-of-time-switch-2/'],
    w98: ['Wikipédia: Ocarina of Time (1998)', 'https://en.wikipedia.org/wiki/The_Legend_of_Zelda:_Ocarina_of_Time'],
    w26: ['Wikipédia: Ocarina of Time (2026)', 'https://en.wikipedia.org/wiki/The_Legend_of_Zelda:_Ocarina_of_Time_(2026_video_game)'],
  };
  const CANCOES = ['Zelda’s Lullaby', 'Song of Time', 'Sun’s Song', 'Song of Storms', 'Epona’s Song', 'Saria’s Song', 'Minuet of the Forest', 'Bolero of Fire', 'Serenade of Water', 'Requiem of Spirit', 'Nocturne of Shadow', 'Prelude of Light'];

  // Switch 2 desenhado pela redação (genérico), com setas até os botões que a tabela do Zelda Central usa
  const CONSOLE = `<g stroke="#141210" stroke-width="2" fill="#f4f4f4">
      <rect x="120" y="68" width="22" height="6" rx="2"/><rect x="258" y="68" width="22" height="6" rx="2"/>
      <rect x="117" y="74" width="28" height="6" rx="2"/><rect x="255" y="74" width="28" height="6" rx="2"/>
      <rect x="110" y="79" width="180" height="86" rx="26"/></g>
    <rect x="150" y="85" width="100" height="74" rx="3" fill="#d6d6d6" stroke="#141210" stroke-width="2"/>
    <g fill="#fff" stroke="#141210" stroke-width="2"><circle cx="130" cy="101" r="8"/><circle cx="270" cy="141" r="8"/>
      <circle cx="270" cy="96" r="4.2"/><circle cx="279" cy="105" r="4.2"/><circle cx="270" cy="114" r="4.2"/><circle cx="261" cy="105" r="4.2"/></g>
    <g fill="#141210"><circle cx="130" cy="129" r="2.6"/><circle cx="130" cy="141" r="2.6"/><circle cx="124" cy="135" r="2.6"/><circle cx="136" cy="135" r="2.6"/>
      <rect x="139" y="88" width="7" height="2"/><rect x="254" y="88" width="7" height="2"/><rect x="256.5" y="85.5" width="2" height="7"/></g>`;
  const BOTOES = [[131, 71, 'e', 'ZL', 'Mirar; escudo'], [131, 77, 'e', 'L', 'Aba do menu; nota'], [142, 89, 'e', '−', 'Mapa'],
    [130, 101, 'e', 'Analógico esq.', 'Andar'], [130, 135, 'e', 'Direcional', 'Atalhos: lente e botas'],
    [269, 71, 'd', 'ZR', 'Usar o item'], [269, 77, 'd', 'R', 'Segure: seleção rápida'], [258, 89, 'd', '+', 'Menu'],
    [270, 96, 'd', 'X', 'Pular'], [279, 105, 'd', 'A', 'Ação · segure: correr'], [261, 105, 'd', 'Y', 'Espada'],
    [270, 114, 'd', 'B', 'Guardar a arma'], [270, 141, 'd', 'Analógico dir.', 'Câmera; aperte: centra']];
  const ARTE = 'assets/manuais/zelda-ocarina-of-time.jpg', AR = 531 / 376;

  window.DetonadoManuais.manual({
    slug: 'zelda-ocarina-of-time',
    plataforma: 'switch2',
    capa: 'assets/capas/zelda-ocarina-of-time.jpg?v=2',   // recortada da foto do estojo enviada pelo leitor
    lombada: 'The Legend of Zelda: Ocarina of Time',
    lombadaImg: 'assets/capas/zelda-ocarina-of-time-lombada.jpg?v=2',   // recortada da foto das lombadas enviada pelo leitor, com o vermelho igualado ao da frente
    curto: 'Zelda · Ocarina of Time',
    capaManual: 'assets/manuais/zelda-ocarina-of-time.jpg',   // arte da capa do manual enviada pelo leitor (sem faixa)
    codigoCartucho: 'LB-AA9JA-USA-0',   // impresso no cartucho da foto enviada pelo leitor
    paginas: [
      (H, j) => ({ nome: 'Capa', cls: 'mn-capa', html: `
        ${H.capaManual()}` }),

      H => ({ nome: 'Antes de jogar', html: `
        <h2 class="mn-tit">Antes de jogar</h2>
        <div class="mn-quadro alerta" data-rot="Aviso"><p>Este manual foi feito pela redação do Detonado, de fã para fã. Não é o manual oficial do jogo. Tudo aqui saiu de uma fonte, listada no pé da página.</p></div>
        <h3 class="mn-sub">Índice</h3>
        %INDICE%` }),

      H => ({ nome: 'A história', html: `
        <h2 class="mn-tit">A história</h2>
        <p class="mn-lide">O reino de Hyrule corre perigo: o rei dos Gerudo, Ganondorf, quer roubar a Triforce do Sacred Realm.</p>
        <p>Na floresta Kokiri, cada criança tem uma fada, menos Link. Até o dia em que o Great Deku Tree, amaldiçoado por um “homem perverso do deserto”, manda a fada Navi guiá-lo.</p>
        <p>Link conhece a princesa Zelda, junta as três Spiritual Stones e, com a Ocarina of Time, abre a sala da Master Sword.</p>
        <p>Sete anos depois, Link acorda adulto no Sacred Realm. Para prender Ganondorf, vai precisar dos sete Sábios.</p>
        ${H.fontes([F.w98, F.nin])}` }),

      H => ({ nome: 'Personagens', html: `
        <h2 class="mn-tit">Personagens</h2>
        <div class="mn-destaque">${H.retrato(ARTE, .6, .66, 2.1, AR, 1.25)}
          <div><dl class="mn-recursos">
            <div><dt>Link</dt><dd>Um menino da floresta Kokiri. É o herói que você controla.</dd></div>
            <div><dt>Navi</dt><dd>A fada que acompanha Link e dá dicas e conselhos pelo caminho.</dd></div>
          </dl></div></div>
        <dl class="mn-recursos mn-povos">
          <div><dt>Zelda</dt><dd>A princesa de Hyrule. Manda Link juntar as Spiritual Stones.</dd></div>
          <div><dt>Impa</dt><dd>Da tribo Sheikah, cuida da princesa Zelda.</dd></div>
          <div><dt>Ganondorf</dt><dd>O rei perverso dos Gerudo, que quer a Triforce.</dd></div>
        </dl>
        <p class="mn-nota">Retrato recortado da arte da capa.</p>
        ${H.fontes([F.w98])}` }),

      H => ({ nome: 'Os povos de Hyrule', html: `
        <h2 class="mn-tit">Os povos de Hyrule</h2>
        <dl class="mn-recursos mn-povos">
          <div><dt>Great Deku Tree</dt><dd>Guarda a floresta Kokiri e entrega a Link a Spiritual Stone of the Forest.</dd></div>
          <div><dt>Saria</dt><dd>A amiga de infância de Link, também Kokiri.</dd></div>
          <div><dt>Malon</dt><dd>Filha de Talon, o dono do Lon Lon Ranch.</dd></div>
          <div><dt>Darunia</dt><dd>O líder dos Gorons.</dd></div>
          <div><dt>Ruto</dt><dd>A princesa dos Zora.</dd></div>
          <div><dt>Nabooru</dt><dd>Lidera os Gerudo quando Ganondorf não está.</dd></div>
        </dl>
        <div class="mn-quadro" data-rot="As pedras"><p>As outras duas Spiritual Stones vêm de Darunia e de Ruto.</p></div>
        ${H.fontes([F.w98])}` }),

      H => ({ nome: 'Controles', html: `
        <h2 class="mn-tit">Controles</h2>
        ${H.controle(CONSOLE, BOTOES, 210)}
        <div class="mn-quadro" data-rot="Lembrete"><p>L e R trocam de aba no menu. Na ocarina, L, R, Y, X e A tocam as notas. A tabela completa fica no menu, na aba System (Basic Controls).</p></div>
        <p class="mn-nota">Desenho do console feito pela redação.</p>
        ${H.fontes([F.zcIni, F.zc])}` }),

      H => ({ nome: 'Movimentos', html: `
        <h2 class="mn-tit">Movimentos</h2>
        <dl class="mn-recursos">
          <div><dt>Corrida</dt><dd>Segure A andando: Link rola e dispara.</dd></div>
          <div><dt>Ataque com pulo</dt><dd>Segure ZL, aperte X e, no ar, Y. Bate bem mais forte que o golpe normal.</dd></div>
          <div><dt>Pulo lateral</dt><dd>Segure ZL, incline o analógico para o lado e aperte X.</dd></div>
          <div><dt>Mortal para trás</dt><dd>Segure ZL, puxe o analógico para trás e aperte X.</dd></div>
          <div><dt>Escudo</dt><dd>Segure ZL: a mesma tecla mira e levanta o escudo.</dd></div>
          <div><dt>Nadar</dt><dd>X nada mais rápido; segure A para mergulhar.</dd></div>
        </dl>
        <div class="mn-quadro" data-rot="Dica"><p>O espadachim Kokiri do campo de treino ensina mira, pulos laterais, mortal e o ataque com pulo, este só depois que você acha a Kokiri Sword.</p></div>
        ${H.fontes([F.zcIni])}` }),

      H => ({ nome: 'Menu e mapa', html: `
        <h2 class="mn-tit">Menu e mapa</h2>
        <h3 class="mn-sub">O menu (+)</h3>
        <p>As abas começam com Collection, Equipment, Items e System. Key Items, Threads of Time e Map entram conforme você avança. L e R trocam de aba. Collection conta os tokens de Gold Skulltula e outras lembranças.</p>
        <h3 class="mn-sub">O mapa (−)</h3>
        <p>Com o mapa da masmorra, mostra onde você está e troca de andar. Fora delas, um minimapa no canto segue Link nas áreas grandes, como Hyrule Castle Town. O mapa de cada área conta os Heart Pieces e as Gold Skulltulas já pegos ali.</p>
        <div class="mn-quadro" data-rot="Perdido?"><p>Threads of Time, o diário de missões, abre depois do Great Deku Tree e diz o próximo objetivo de cada capítulo.</p></div>
        ${H.fontes([F.zcIni, F.zc])}` }),

      H => ({ nome: 'Salvar e o tempo', html: `
        <h2 class="mn-tit">Salvar e o tempo</h2>
        <h3 class="mn-sub">Salvando</h3>
        <p>Abra o menu, vá à aba System e escolha Save. Ali também ficam Load, Options, Special Actions e Title Screen. O jogo salva sozinho em vários pontos, e há um único espaço de save por perfil.</p>
        <p>Ao carregar, você pode voltar na entrada da masmorra, na casa de Link em Kokiri Forest ou no Temple of Time.</p>
        <div class="mn-quadro alerta" data-rot="Atenção"><p>Salve à mão antes de um chefe e antes de desligar o console.</p></div>
        <h3 class="mn-sub">Dia e noite</h3>
        <p>O tempo passa em todo lugar, até nas cidades e masmorras. De dia as lojas abrem; à noite Stalchildren saem do chão sem parar. Dormir numa cama muda a hora e recupera os corações.</p>
        ${H.fontes([F.zcIni, F.w26])}` }),

      H => ({ nome: 'A ocarina', html: `
        <h2 class="mn-tit">A ocarina</h2>
        <p>Pegue a ocarina e o caderno de músicas abre. Toque as notas com L, R, Y, X e A, seguindo a pauta, ou cantarole a música no microfone do Switch 2. As 12 canções resolvem quebra-cabeças e levam Link a lugares já visitados.</p>
        <ol class="mn-cancoes">${CANCOES.map(c => `<li>${c}</li>`).join('')}</ol>
        <div class="mn-quadro" data-rot="Dica"><p>Depois de aprender a Sun’s Song, ela troca o dia pela noite.</p></div>
        ${H.fontes([F.zcIni, F.nin, F.w98])}` }),

      H => ({ nome: 'Criança e adulto', html: `
        <h2 class="mn-tit">Criança e adulto</h2>
        <p>Puxe a Master Sword no Temple of Time e Link salta sete anos, adulto. Devolva-a e ele volta a ser criança. Cada idade tem as suas ferramentas e caminhos:</p>
        <ul class="mn-pontos">
          <li>Só o Link adulto usa o Fairy Bow.</li>
          <li>Só o Link criança passa por certas passagens pequenas.</li>
          <li>Muitos Heart Pieces e Gold Skulltulas esperam pela outra idade.</li>
        </ul>
        <div class="mn-quadro" data-rot="Troca de itens"><p>Uma sequência de trocas com 10 itens termina com a Biggoron Sword, a espada mais forte. A Giant’s Knife, em compensação, quebra.</p></div>
        ${H.fontes([F.w98, F.zcIni])}` }),

      H => ({ nome: 'Equipamento', html: `
        <h2 class="mn-tit">Equipamento</h2>
        <dl class="mn-recursos">
          <div><dt>Kokiri Sword</dt><dd>Fica num baú escondido na floresta Kokiri.</dd></div>
          <div><dt>Deku Shield</dt><dd>40 rupias na Kokiri Shop.</dd></div>
          <div><dt>Carteiras</dt><dd>A primeira guarda 200 rupias. A Adult’s Wallet (10 tokens de Gold Skulltula) guarda 500, e a Giant’s Wallet (30 tokens), 1.000.</dd></div>
          <div><dt>Garrafas</dt><dd>São 5 Empty Bottles, uma a mais que no original. A nova vem da Potion Shop de Hyrule Castle Town.</dd></div>
          <div><dt>Echo Gem</dt><dd>Prêmio dos 20 tokens: brilha e faz som perto de uma Gold Skulltula.</dd></div>
        </dl>
        <div class="mn-quadro" data-rot="Dica"><p>Quebre potes, grama e pedras: dão corações e rupias. As rupias que os inimigos soltam não somem.</p></div>
        ${H.fontes([F.zcIni, F.zc])}` }),

      H => ({ nome: 'O que há de novo', html: `
        <h2 class="mn-tit">O que há de novo</h2>
        <ul class="mn-pontos">
          <li>Corrida, nado mais rápido, mira por movimento e câmera livre.</li>
          <li>O pulo agora é num botão, em vez de automático.</li>
          <li>Um item equipado por vez, no ZR, em vez dos três botões C.</li>
          <li>Hyrule Castle Town virou uma área para explorar por inteiro.</li>
          <li>O Threads of Time mostra o resumo da história e o objetivo atual.</li>
          <li>O Hall of Fallen Foes deixa lutar de novo com os chefes.</li>
          <li>Algumas cenas agora têm vozes.</li>
        </ul>
        <div class="mn-quadro" data-rot="Fora do jogo"><p>Não há modo Master Quest. Os amiibo de Young Link e Young Zelda, previstos para 2027, liberam máscaras.</p></div>
        ${H.fontes([F.w26, F.zc])}` }),

      (H, j) => ({ nome: 'Dicas da redação', html: `
        <h2 class="mn-tit">Dicas da redação</h2>
        ${(j.macetes || []).filter(m => m[0] !== 'glitch').slice(0, 3).map(([, t, x, [fn, fu]]) => `<div class="mn-dica"><b>${H.esc(t)}</b><p>${H.esc(x)}</p><small>Fonte: <a href="${H.esc(fu)}" target="_blank" rel="noopener">${H.esc(fn)}</a></small></div>`).join('')}` }),

      (H, j) => {
        const p = H.progresso.percentual(j);
        return { nome: 'Rumo aos 100%', html: `
          <h2 class="mn-tit">Rumo aos 100%</h2>
          <p>O Switch não tem troféus, e o jogo não mostra uma porcentagem. O guia do Detonado junta o que as fontes contam como 100%: corações, Gold Skulltulas, canções, itens e o resto da lista.</p>
          <div class="mn-placar"><b>${p.pct}%</b><span>da lista marcada no guia (${p.feitos} de ${p.total})</span></div>
          <a class="mn-link" href="guia.html?jogo=${j.slug}">Abrir o guia de 100% →</a>` };
      },

      H => ({ nome: 'Ficha técnica', html: `
        <h2 class="mn-tit">Ficha técnica</h2>
        <dl class="mn-ficha">
          <div><dt>Desenvolvimento</dt><dd>Nintendo EPD</dd></div>
          <div><dt>Publicação</dt><dd>Nintendo</dd></div>
          <div><dt>Direção</dt><dd>HokWai Ng</dd></div>
          <div><dt>Produção</dt><dd>Eiji Aonuma e Hidemaro Fujibayashi</dd></div>
          <div><dt>Música</dt><dd>Masato Ohashi, Hayato Sato, Kairi Hamada e Rika Hayashi</dd></div>
          <div><dt>Lançamento</dt><dd>5 de novembro de 2026, Switch 2</dd></div>
        </dl>
        <h3 class="mn-sub">O original (N64, 1998)</h3>
        <dl class="mn-ficha">
          <div><dt>Produção</dt><dd>Shigeru Miyamoto</dd></div>
          <div><dt>Música</dt><dd>Koji Kondo</dd></div>
        </dl>
        <p class="mn-nota">Eiji Aonuma, produtor do remake, foi um dos diretores do original.</p>
        ${H.fontes([F.w26, F.w98])}` }),

      (H, j) => ({ nome: 'Contracapa', cls: 'mn-contra', html: `
        <span class="mn-contra-logo"><b>DETONA</b><i>DO</i></span>
        <p>Manual Nº ${H.dois(j.edicao)} · ${H.esc(j.titulo)}</p>
        <p class="mn-nota">Feito por fã, sem afiliação com a Nintendo. Guarde o manual na caixa.</p>` }),
    ],
  });
})();

// DETONADO MENSAL Nº 01 — Dezembro de 2026. Fechada em 11/12/2026.
// Regra da casa: nada inventado. Cada página diz de onde saiu o que está nela.
// Datas de lançamento são as dos EUA, como nas listas usadas; no Brasil podem mudar um dia por causa do fuso.
// O que a redação não conseguiu conferir ficou de fora (por exemplo: dicas e glitches de GTA VI).
(function () {
  const F = {
    sr: ['ScreenRant: lançamentos de novembro', 'https://screenrant.com/november-2026-video-games-releases-schedule-lineup/'],
    w26: ['Wikipédia: 2026 in video games', 'https://en.wikipedia.org/wiki/2026_in_video_games'],
    gta: ['Wikipédia: Grand Theft Auto VI', 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_VI'],
    mc: ['Metacritic: GTA VI (PS5)', 'https://www.metacritic.com/game/grand-theft-auto-vi/critic-reviews/?platform=playstation-5'],
    tgaW: ['Wikipédia: The Game Awards 2026', 'https://en.wikipedia.org/wiki/The_Game_Awards_2026'],
    tgaD: ['Deadline', 'https://deadline.com/2026/12/gta-vi-heists-game-of-year-at-the-2026-game-awards-1237247517/'],
    tgaG: ['GameSpot', 'https://www.gamespot.com/articles/the-game-awards-2026-winners-nominees/'],
    tgaV: ['VGC', 'https://www.videogameschronicle.com/news/the-game-awards-2026-complete-list-of-winners-as-gta-6-wins-game-of-the-year-and-7-more-awards/'],
    oot: ['Wikipédia: Ocarina of Time', 'https://en.wikipedia.org/wiki/The_Legend_of_Zelda:_Ocarina_of_Time'],
    zc: ['Zelda Central: mudanças do remake', 'https://zeldacentral.com/games/ocarina-of-time-remake/changes-from-the-original/'],
    hl: ['Wikipédia: Half-Life', 'https://en.wikipedia.org/wiki/Half-Life_(video_game)'],
    w96: ['Wikipédia: 1996 in video games', 'https://en.wikipedia.org/wiki/1996_in_video_games'],
    w06: ['Wikipédia: 2006 in video games', 'https://en.wikipedia.org/wiki/2006_in_video_games'],
    dSr: ['ScreenRant: lançamentos de dezembro', 'https://screenrant.com/december-2026-video-games-releases-schedule-lineup/'],
    dIf: ['Insert Future', 'https://insertfuture.com/en/article/video-game-releases-december-2026'],
    dGi: ['Game Informer', 'https://gameinformer.com/2026'],
    dGc: ['Games Coming Out', 'https://gamescomingout.com/games-coming-out-december-2026'],
    dGt: ['Game Tech Report', 'https://gametechreport.com/december-2026-game-releases/'],
  };
  const REPO = 'https://github.com/KenyonT/detonado';
  const NA_OCARINA = []; // títulos das dicas já usadas na página do Ocarina (para não repetir em Dicas & Macetes)

  // lançamentos de novembro de 2026 (lista do ScreenRant de 1º/11; GTA VI e Ocarina conferidos também na Wikipédia)
  const NOV = [
    ['2026-11-03', 'Godzilla: Destroy All Monsters Melee Remastered', 'PC, Switch 2, PS5, Xbox Series'],
    ['2026-11-03', 'Zero Parades: Director’s Cut', 'Switch 2, PS5, Xbox Series'],
    ['2026-11-04', 'World of Warcraft: Forever', 'PC, Mac'],
    ['2026-11-05', 'The Legend of Zelda: Ocarina of Time', 'Switch 2', 'capa'],
    ['2026-11-05', 'Marvel’s Guardians of the Galaxy Encore Edition', 'Switch 2'],
    ['2026-11-05', 'Payday: Aces High', 'PC, Meta Quest'],
    ['2026-11-06', 'Stellar Blade Complete Edition', 'Switch 2'],
    ['2026-11-10', 'Football Manager 27', 'PC, Mac, PS5, Xbox Series, iOS, Android'],
    ['2026-11-10', 'Warhammer Survivors', 'PC, Switch, Switch 2, PS5, Xbox Series'],
    ['2026-11-12', 'Pikmin 4 – Nintendo Switch 2 Edition + Dandori Academy', 'Switch 2'],
    ['2026-11-12', 'Metaphor: ReFantazio', 'Switch 2'],
    ['2026-11-12', 'Sonic Pico Park', 'PC, Mac, Switch, Switch 2, PS5, Xbox Series'],
    ['2026-11-12', 'Barbie Rewind', 'PC, Switch, Switch 2, PS4, PS5, Xbox One, Xbox Series'],
    ['2026-11-19', 'Grand Theft Auto VI', 'PS5, Xbox Series', 'capa'],
    ['2026-11-19', 'The Binding of Isaac: Repentance+', 'Switch 2'],
    ['2026-11-24', 'Gothic 3 Classic', 'PS4, PS5, Xbox One, Xbox Series'],
  ];
  // nomes curtos para o pôster
  const CURTO = {
    'Godzilla: Destroy All Monsters Melee Remastered': 'Godzilla DAMM',
    'Zero Parades: Director’s Cut': 'Zero Parades DC',
    'World of Warcraft: Forever': 'WoW: Forever',
    'The Legend of Zelda: Ocarina of Time': 'Ocarina of Time',
    'Marvel’s Guardians of the Galaxy Encore Edition': 'Guardians Galaxy',
    'Stellar Blade Complete Edition': 'Stellar Blade',
    'Pikmin 4 – Nintendo Switch 2 Edition + Dandori Academy': 'Pikmin 4',
    'The Binding of Isaac: Repentance+': 'Binding of Isaac R+',
    'Grand Theft Auto VI': 'GTA VI',
    'Metaphor: ReFantazio': 'Metaphor',
    'Payday: Aces High': 'Payday: Aces High',
    'Football Manager 27': 'Football Manager 27',
    'Warhammer Survivors': 'Warhammer Survivors',
  };

  // arte original da capa: pôr do sol listrado, coqueiros e mar (nada tirado do jogo)
  const ARTE_CAPA = `<svg class="capa-arte" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0f4a"/><stop offset=".45" stop-color="#e5007d"/><stop offset=".75" stop-color="#ff7a2f"/><stop offset="1" stop-color="#ffd400"/></linearGradient>
      <clipPath id="sol-corte"><circle cx="150" cy="250" r="92"/></clipPath>
    </defs>
    <rect width="300" height="400" fill="url(#ceu)"/>
    <g clip-path="url(#sol-corte)">
      <rect x="40" y="150" width="220" height="200" fill="#ffd400"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="40" y="${222 + i * 11}" width="220" height="${2 + i * 1.3}" fill="#e5007d"/>`).join('')}
    </g>
    <rect y="300" width="300" height="100" fill="#00a3e0"/>
    ${[0, 1, 2, 3, 4].map(i => `<rect x="${60 - i * 10}" y="${310 + i * 16}" width="${180 + i * 20}" height="3" fill="#ffd400" opacity="${.8 - i * .14}"/>`).join('')}
    <g fill="#141210">
      <path d="M38 400 C44 340 50 300 62 238 L67 239 C58 300 54 340 50 400Z"/>
      <path d="M64 236 C40 222 18 226 2 242 C22 230 42 232 62 244Z M64 236 C52 212 30 200 8 204 C32 206 50 220 61 241Z M64 236 C72 210 92 198 118 200 C94 206 78 220 67 242Z M64 236 C88 224 112 230 128 248 C108 236 88 234 67 244Z M64 236 C64 210 74 194 92 184 C80 200 72 216 67 240Z"/>
      <path d="M262 400 C258 352 252 322 240 276 L244 274 C258 320 266 352 272 400Z"/>
      <path d="M241 274 C222 262 202 264 188 278 C206 268 224 270 240 280Z M241 274 C232 254 214 244 196 246 C216 250 230 262 239 279Z M241 274 C248 252 266 242 288 244 C266 250 252 262 244 280Z M241 274 C262 264 282 270 296 286 C278 276 262 274 244 281Z"/>
    </g>
  </svg>`;

  const LINHA_NOV = ([d, t, p, capa]) => `<tr${capa ? ' class="nov-capa"' : ''}><td class="nov-d">${d.slice(8)}/11</td><td><b>${t}</b><small>${p}</small></td></tr>`;

  window.DetonadoMensal.edicao({
    ed: '2026-12',
    numero: 1,
    mes: 'Dezembro de 2026',
    mesCurto: 'Dez 2026',
    titulo: 'Detonado Mensal Nº 01',
    paginas: [
      // 1 — capa
      H => ({ nome: 'Capa', cls: 'pg-capa', html: `
        ${ARTE_CAPA}
        <div class="capa-m-topo">
          <span class="capa-m-logo"><b>DETONA</b><i>DO</i></span>
          <span class="capa-m-mensal">MENSAL</span>
        </div>
        <div class="capa-m-faixa"><span>Nº 01</span><span>Dezembro 2026</span><span>Grátis</span></div>
        <div class="capa-m-chamada">
          <span class="capa-m-selo">Saiu dia 19/11</span>
          <h2>GTA VI</h2>
          <p>Leonida, Vice City, Jason e Lucia: tudo o que já dá para afirmar, com fonte</p>
        </div>
        <ul class="capa-m-linhas">
          <li><b>Ocarina</b> volta no Switch 2</li>
          <li><b>Game Awards:</b> quem levou</li>
          <li><b>Túnel do tempo:</b> 1996, 1998, 2006</li>
          <li><b>Pôster:</b> o calendário de novembro</li>
        </ul>
        <div class="capa-m-barras" aria-hidden="true"><i></i><small>DM-001 · 12/2026</small></div>` }),

      // 2 — segunda capa: anúncio dos guias
      H => ({ nome: 'Anúncio: os guias do Detonado', cls: 'pg-anuncio', html: `
        <span class="anuncio-tag">Informe publicitário da casa</span>
        <h2 class="anuncio-titulo">Zerou? Agora <em>platine.</em></h2>
        <p class="anuncio-lide">Os guias do Detonado marcam o que você já fez, avisam o que é perdível e guardam o progresso no navegador.</p>
        <div class="anuncio-guias">${H.jogos.map(j => {
          const p = H.progresso.percentual(j);
          return `<a class="anuncio-guia" href="guia.html?jogo=${H.esc(j.slug)}" style="--a:${j.cores.a};--b:${j.cores.b}">
            <span class="ag-ed">Nº ${H.dois(j.edicao)}</span>
            <b>${H.esc(j.titulo)}</b>
            <span class="ag-tipo">${j.tipo === '100' ? 'Guia de 100%' : 'Guia de platina'} · ${H.esc(j.plataforma || '')}</span>
            <span class="ag-barra"><i style="width:${p.pct}%"></i></span>
            <span class="ag-pct">${p.feitos ? `Você está em ${p.pct}%` : 'Comece agora'}</span>
          </a>`;
        }).join('')}</div>
        <p class="anuncio-pe">Jogo sem troféu ganha guia de 100%. Troféu que não existe não entra.</p>` }),

      // 3 — índice e editorial
      H => ({ nome: 'Índice e carta da redação', cls: 'pg-indice', html: `
        <span class="kicker">Nesta edição</span>
        <ol class="ind-lista">
          ${[[3, 'Lançamentos de novembro'], [5, 'Matéria de capa: GTA VI'], [7, 'Ocarina de volta'], [8, 'Dicas & Macetes'], [9, 'Glitches'], [10, 'Você sabia?'], [11, 'Pôster central'], [13, 'Túnel do tempo'], [14, 'The Game Awards 2026'], [15, 'Dezembro: o que saiu e o que vem'], [16, 'Cartas e Detonador do mês']]
            .map(([i, t]) => `<li><a href="#p=${i + 1}" data-ir-pg="${i}"><b>${H.dois(i + 1)}</b> ${t}</a></li>`).join('')}
        </ol>
        <div class="editorial">
          <h2>Carta da redação</h2>
          <p>Toda revista de games tinha aquela página do meio do mês: o que saiu, o que vem, o truque que alguém jurava que funcionava. Esta é a nossa, uma vez por mês.</p>
          <p>A regra é a mesma dos guias: <b>nada inventado</b>. Cada página traz as fontes no pé. Quando a gente não conseguiu conferir alguma coisa, ela ficou de fora, e a página diz isso. Por isso esta edição não tem dicas de GTA VI: ainda não achamos um guia confiável.</p>
          <p>Glitch vem com aviso: a redação não testou. As datas são as das listas de lançamento dos EUA.</p>
          <p class="editorial-ass">— A Redação · fechada em 11/12/2026</p>
        </div>` }),

      // 4 e 5 — lançamentos de novembro
      H => ({ nome: 'Lançamentos de novembro (1)', cls: 'pg-nov', html: `
        <span class="kicker">Saiu em novembro</span>
        <h2 class="pg-titulo">O mês em que <em>todo mundo</em> saiu da frente</h2>
        <p class="pg-lide">Segundo a Wikipédia, muitos jogos grandes mudaram de data, para antes ou para 2027, para não brigar com GTA VI. Mesmo assim, novembro teve remake, remaster e uma leva de versões para o Switch 2.</p>
        <table class="nov-tabela"><tbody>${NOV.slice(0, 8).map(LINHA_NOV).join('')}</tbody></table>
        ${H.fontes([F.sr, F.w26])}` }),
      H => ({ nome: 'Lançamentos de novembro (2)', cls: 'pg-nov', html: `
        <table class="nov-tabela"><tbody>${NOV.slice(8).map(LINHA_NOV).join('')}</tbody></table>
        <div class="nov-box">
          <b>Os dois da capa</b>
          <p><b>Ocarina of Time</b> (05/11): o remake para Switch 2 está com 95 no Metacritic, segundo a Wikipédia.</p>
          <p><b>GTA VI</b> (19/11): 98 no Metacritic na versão de PS5.</p>
        </div>
        <p class="nov-nota">Lista com os destaques, não com tudo: a tabela do ScreenRant tem perto de 75 jogos no mês. Datas dos EUA.</p>
        ${H.fontes([F.sr, F.w26, F.mc])}` }),

      // 6 e 7 — matéria de capa
      H => ({ nome: 'Matéria de capa: GTA VI (1)', cls: 'pg-gta', html: `
        <span class="kicker">Matéria de capa</span>
        <h2 class="pg-titulo gta-titulo">Bem-vindo a <em>Leonida</em></h2>
        <p class="pg-lide">Grand Theft Auto VI saiu em 19 de novembro de 2026 para PS5 e Xbox Series X/S. O que dá para afirmar com fonte:</p>
        <div class="gta-fatos">
          <div><b>Onde</b><p>No estado fictício de Leonida, inspirado na Flórida. A maior parte se passa em Vice City, a versão do jogo para Miami. Leonida tem cinco condados.</p></div>
          <div><b>Quem</b><p>Jason Duval (voz de Dylan Rourke) e Lucia Caminos (Manni L. Perez). Lucia é a primeira protagonista mulher da série que não é opcional.</p></div>
          <div><b>Quanto</b><p>Cinco capítulos e 93 missões de história. Duas delas, no capítulo 2, são opcionais: as obrigatórias são 91.</p></div>
          <div><b>Novidades</b><p>Um sistema de relacionamento entre Jason e Lucia e um Perfil Criminal que classifica o jogador: Professional, Hardened, Violent, Psycho ou Irredeemable. O app Snapmatic também está lá.</p></div>
        </div>
        <dl class="gta-ficha">
          <div><dt>Produção</dt><dd>Rockstar Games</dd></div>
          <div><dt>Saiu em</dt><dd>19/11/2026</dd></div>
          <div><dt>Para</dt><dd>PS5, Xbox Series X/S</dd></div>
          <div><dt>Gênero</dt><dd>Ação em mundo aberto, terceira pessoa</dd></div>
        </dl>
        ${H.fontes([F.gta, F.sr])}` }),
      H => ({ nome: 'Matéria de capa: GTA VI (2)', cls: 'pg-gta', html: `
        <div class="gta-numeros">
          <div><b>98</b><span>Metascore no PS5</span></div>
          <div><b>US$ 3,79 bi</b><span>em vendas no primeiro dia</span></div>
          <div><b>8</b><span>prêmios no The Game Awards, incluindo Jogo do Ano</span></div>
        </div>
        <h3 class="pg-sub">A estrada até aqui</h3>
        <ul class="linha-tempo">
          <li><b>Fev. 2022</b> A Rockstar confirma que o jogo está em desenvolvimento.</li>
          <li><b>Set. 2022</b> Vazam vídeos de uma versão em produção, um dos maiores vazamentos da história dos games, segundo jornalistas citados pela Wikipédia.</li>
          <li><b>05/12/2023</b> Revelação oficial.</li>
          <li><b>2025 → 2026</b> Duas adiadas, até cair em 19/11/2026.</li>
        </ul>
        <div class="box-honesto">
          <b>E as dicas?</b>
          <p>Não entraram. Até o fechamento, a redação não conseguiu ler um guia confiável de GTA VI, e dica sem fonte não sai aqui. Versão de PC: a Rockstar não tinha anunciado data.</p>
        </div>
        ${H.fontes([F.mc, F.w26, F.tgaW, F.gta])}` }),

      // 8 — Ocarina
      H => {
        const z = H.jogos.find(j => j.slug === 'zelda-ocarina-of-time');
        const novidades = z ? z.macetes.filter(m => m[3][0].startsWith('Zelda Central')).slice(0, 3) : [];
        NA_OCARINA.push(...novidades.map(m => m[1]));
        return { nome: 'Ocarina de volta', cls: 'pg-oot', html: `
          <span class="kicker">Remake</span>
          <h2 class="pg-titulo">Ocarina, <em>28 anos depois</em></h2>
          <p class="pg-lide">O remake de The Legend of Zelda: Ocarina of Time saiu em 05/11 para Switch 2. Concorreu a Jogo do Ano no The Game Awards e levou Direção de Arte, a única categoria em que GTA VI concorreu e perdeu.</p>
          <h3 class="pg-sub">O que mudou do N64</h3>
          <ul class="oot-lista">${novidades.map(([, t, x]) => `<li><b>${H.esc(t)}.</b> ${H.esc(x)}</li>`).join('')}</ul>
          ${z ? `<a class="oot-guia" href="guia.html?jogo=${z.slug}">O guia de 100% é a edição Nº ${H.dois(z.edicao)}: 100 Gold Skulltulas, 36 Pieces of Heart e o resto da lista →</a>` : ''}
          ${H.fontes([F.zc, F.tgaW, F.w26])}` };
      },

      // 9 — dicas & macetes (vêm dos guias, com a fonte de cada uma)
      H => {
        const dicas = H.jogos.flatMap(j => (j.macetes || []).filter(m => m[0] !== 'glitch' && !NA_OCARINA.includes(m[1])).slice(0, 3).map(m => [j, m]));
        return { nome: 'Dicas & Macetes', cls: 'pg-dicas', html: `
          <span class="kicker">Seção</span>
          <h2 class="pg-titulo">Dicas &amp; <em>Macetes</em></h2>
          <div class="m-dicas">${dicas.map(([j, [tipo, t, x, [fn, fu]]]) => `
            <div class="m-dica" data-tipo="${H.esc(tipo)}" style="--a:${j.cores.a}">
              <span class="m-dica-jogo">${H.esc(j.tituloCurto || j.titulo)} · ${H.esc(tipo)}</span>
              <b>${H.esc(t)}</b>
              <p>${H.esc(x)}</p>
              <small>Fonte: <a href="${H.esc(fu)}" target="_blank" rel="noopener">${H.esc(fn)}</a></small>
            </div>`).join('')}</div>
          <a class="m-mais" href="secoes.html#dicas">Todas as dicas na página Seções →</a>` };
      },

      // 10 — glitches
      H => {
        const gl = H.jogos.flatMap(j => (j.macetes || []).filter(m => m[0] === 'glitch').map(m => [j, m]));
        return { nome: 'Glitches', cls: 'pg-glitch', html: `
          <span class="kicker">Por sua conta e risco</span>
          <h2 class="pg-titulo glitch-titulo" data-t="GLITCHES">GLITCHES</h2>
          <p class="glitch-aviso"><b>Atenção:</b> a redação não testou nenhum destes. Salve antes, use um save ou perfil reserva. Um patch pode mudar ou tirar qualquer um deles.</p>
          ${gl.map(([j, [, t, x, [fn, fu]]]) => `
            <div class="glitch-card">
              <span class="glitch-jogo">${H.esc(j.titulo)}</span>
              <b>${H.esc(t)}</b>
              <p>${H.esc(x)}</p>
              <small>Fonte: <a href="${H.esc(fu)}" target="_blank" rel="noopener">${H.esc(fn)}</a> · Não testado pela redação</small>
            </div>`).join('')}
          <div class="box-honesto"><b>E GTA VI?</b><p>Nenhum glitch conferido em fonte confiável até o fechamento. Viu algum numa matéria séria? Mande pelas Cartas, com o link.</p></div>` };
      },

      // 11 — você sabia?
      H => ({ nome: 'Você sabia?', cls: 'pg-sabia', html: `
        <span class="kicker">Curiosidades</span>
        <h2 class="pg-titulo">Você <em>sabia?</em></h2>
        <div class="sabia-grade">
          <div class="sabia"><b>?</b><p>O Ocarina of Time do N64 começou a ser feito em 1994, por mais de 200 pessoas, e custou mais de US$ 12 milhões.</p></div>
          <div class="sabia"><b>?</b><p>Ele ia sair no 64DD, o drive de disco do N64, e acabou em cartucho. O plano era 16 MB; saiu com 32 MB, o maior jogo da Nintendo até então.</p></div>
          <div class="sabia"><b>?</b><p>Foi o jogo que trouxe o Z-targeting, a mira travada no inimigo. A Navi está lá para explicar a mira ao jogador.</p></div>
          <div class="sabia"><b>?</b><p>Bateu o recorde de pré-venda nos EUA e vendeu mais de 7 milhões de cópias. Até hoje é o jogo com a maior nota do Metacritic.</p></div>
          <div class="sabia"><b>?</b><p>Half-Life foi o primeiro jogo da Valve. O motor saiu de licenças do Quake e do Quake II, da id Software, misturadas com código próprio.</p></div>
          <div class="sabia"><b>?</b><p>A Valve queria lançar Half-Life em novembro de 1997, para brigar com Quake II. Atrasou um ano e ainda ganhou mais de 50 prêmios de Jogo do Ano de PC.</p></div>
        </div>
        ${H.fontes([F.oot, F.hl])}` }),

      // 12 e 13 — pôster central
      H => ({ nome: 'Pôster central (esquerda)', cls: 'pg-poster esq', poster: true, html: `<div class="poster-metade" role="img" aria-label="Pôster central: calendário de lançamentos de novembro de 2026, metade esquerda"></div><span class="grampo g1"></span><span class="grampo g2"></span>` }),
      H => ({ nome: 'Pôster central (direita)', cls: 'pg-poster dir', poster: true, html: `<div class="poster-metade" role="img" aria-label="Pôster central: calendário de lançamentos de novembro de 2026, metade direita"></div><span class="grampo g1"></span><span class="grampo g2"></span>` }),

      // 14 — túnel do tempo
      H => ({ nome: 'Túnel do tempo', cls: 'pg-tunel', html: `
        <span class="kicker">Túnel do tempo</span>
        <h2 class="pg-titulo">Novembro <em>de outros anos</em></h2>
        <div class="tunel">
          <section><h3>Há 30 anos · 1996</h3><ul>
            <li><b>14/11</b> Tomb Raider sai para DOS (no PlayStation, saiu em 25/10).</li>
            <li><b>22/11</b> Command &amp; Conquer: Red Alert, para DOS.</li>
            <li><b>23/11</b> O Tamagotchi, da Bandai, chega às lojas no Japão.</li>
          </ul></section>
          <section><h3>Há 28 anos · 1998</h3><ul>
            <li><b>19/11</b> Half-Life sai na América do Norte.</li>
            <li><b>21/11</b> Ocarina of Time sai no Japão; dia 23 na América do Norte e 11/12 na Europa.</li>
          </ul></section>
          <section><h3>Há 20 anos · 2006</h3><ul>
            <li><b>07/11</b> Gears of War, no Xbox 360.</li>
            <li><b>19/11</b> Twilight Princess sai para Wii: o jogo mais aclamado do ano, segundo a Wikipédia. No GameCube, saiu em 02/12.</li>
          </ul></section>
        </div>
        <div class="tunel-19"><b>19 de novembro</b><p>Half-Life em 1998, Twilight Princess em 2006 e GTA VI em 2026. Mesmo dia, três lançamentos marcantes.</p></div>
        ${H.fontes([F.w96, F.oot, F.hl, F.w06])}` }),

      // 15 — The Game Awards
      H => ({ nome: 'The Game Awards 2026', cls: 'pg-tga', html: `
        <span class="kicker">Premiação · 10/12</span>
        <h2 class="pg-titulo">GTA VI leva <em>o Jogo do Ano</em></h2>
        <p class="pg-lide">O The Game Awards 2026 foi ontem, 10 de dezembro, no Peacock Theater, em Los Angeles.</p>
        <div class="tga-goty">
          <b>Indicados a Jogo do Ano</b>
          <ul>
            <li class="venceu">Grand Theft Auto VI <span>venceu</span></li>
            <li>007 First Light</li>
            <li>Control Resonant</li>
            <li>Phantom Blade Zero</li>
            <li>Resident Evil Requiem</li>
            <li>The Legend of Zelda: Ocarina of Time</li>
          </ul>
        </div>
        <ul class="tga-outros">
          <li><b>GTA VI</b> ganhou 8 das 9 categorias em que concorria, entre elas Direção de Jogo, Players’ Voice e Melhor Atuação (Manni L. Perez, a Lucia).</li>
          <li><b>Ocarina of Time</b> tirou de GTA VI o prêmio de Direção de Arte.</li>
          <li><b>Phantom Blade Zero</b> levou Melhor Jogo de Ação.</li>
        </ul>
        <p class="nov-nota">Algumas matérias contam 10 prêmios para GTA VI somando outros anos; nesta cerimônia foram 8.</p>
        ${H.fontes([F.tgaW, F.tgaD, F.tgaG, F.tgaV])}` }),

      // 16 — dezembro
      H => ({ nome: 'Dezembro: o que saiu e o que vem', cls: 'pg-dez', html: `
        <span class="kicker">Calendário</span>
        <h2 class="pg-titulo">Dezembro, <em>até agora</em></h2>
        <h3 class="pg-sub">Já saiu</h3>
        <table class="nov-tabela"><tbody>
          ${[['03/12', 'Dragon Quest Monsters: The Withered World'], ['03/12', 'Warhammer 40,000: Dawn of War IV'], ['04/12', 'Monster Hunter Wilds (Switch 2)'], ['10/12', 'Professor Layton and the New World of Steam']]
            .map(([d, t]) => `<tr><td class="nov-d">${d}</td><td><b>${t}</b></td></tr>`).join('')}
        </tbody></table>
        <h3 class="pg-sub">Ainda vem</h3>
        <table class="nov-tabela"><tbody>
          ${[['11/12', 'Path of Exile 2, versão 1.0'], ['14/12', 'Silver Palace'], ['16/12', 'There Are No Ghosts at the Grand (PC)'], ['17/12', 'Nioh 3: Bloody Insurrection (DLC, PC e PS5)']]
            .map(([d, t]) => `<tr><td class="nov-d">${d}</td><td><b>${t}</b></td></tr>`).join('')}
        </tbody></table>
        <p class="nov-nota">As listas nem sempre batem: Attack on Titan 3 aparece em 07/12 numa e em 10/12 em outra, por isso ficou de fora. Data de jogo pequeno muda; confira na loja antes de contar com ela.</p>
        ${H.fontes([F.dSr, F.dIf, F.dGi, F.dGc, F.dGt])}` }),

      // 17 — cartas e detonador
      H => ({ nome: 'Cartas e Detonador do mês', cls: 'pg-cartas', html: `
        <span class="kicker">Correio</span>
        <h2 class="pg-titulo">Cartas <em>&amp; Detonador</em></h2>
        ${H.cartas.length ? H.cartas.slice(0, 2).map(c => `<blockquote class="m-carta"><p>${H.esc(c.texto)}</p><cite>${H.esc(c.nome)}${c.cidade ? `, ${H.esc(c.cidade)}` : ''}</cite></blockquote>`).join('')
          : `<div class="m-envelope"><b>A caixa de cartas está vazia.</b><p>Esta é a primeira edição. A seção é sua: pergunta, dica, glitch (com link) ou reclamação. Só sai o que um leitor mandou de verdade.</p><a href="${REPO}/issues/new?template=carta.yml" target="_blank" rel="noopener">Escrever para a redação →</a></div>`}
        <div class="m-detonador">
          <div class="m-moldura">${H.detonadores.length ? `<b>${H.esc(H.detonadores[0].nome)}</b><span>${H.esc(H.detonadores[0].jogo || '')}</span>` : '<b>Seu nome aqui</b><span>Ainda ninguém</span>'}</div>
          <p>${H.detonadores.length ? 'O Detonador do mês fechou um guia e mandou a prova.' : 'Fechou um guia do Detonado? Mande o print da platina ou do 100% e apareça aqui na próxima edição.'}</p>
          <a href="${REPO}/issues/new?template=detonador.yml" target="_blank" rel="noopener">Quero ser o Detonador →</a>
        </div>` }),

      // 18 — contracapa
      H => ({ nome: 'Contracapa', cls: 'pg-contra', html: `
        <div class="contra-anuncio">
          <span class="anuncio-tag">Anúncio da casa</span>
          <h2>Tem fita<br><em>na estante.</em></h2>
          <p>Os vídeos dos guias viram fitas VHS: tira o plástico, põe no aparelho e assiste.</p>
          <a href="fitas.html">Abrir a estante de fitas →</a>
        </div>
        <div class="contra-pe">
          <span class="capa-m-logo"><b>DETONA</b><i>DO</i></span>
          <p>Detonado Mensal sai uma vez por mês. Próxima edição: janeiro de 2027.</p>
          <p>Feito por fã, sem afiliação com editoras ou estúdios. Nomes de jogos são marcas dos donos.</p>
        </div>` }),
    ],

    // pôster central: calendário de lançamentos de novembro de 2026 (arte original)
    poster: {
      async desenhar(cv) {
        await Promise.all(['400 100px Anton', '700 30px "Space Mono"', '400 30px "Space Mono"', '700 40px Literata'].map(f => document.fonts.load(f).catch(() => null)));
        const c = cv.getContext('2d');
        const W = cv.width, Hh = cv.height;
        const TINTA = '#141210', PAPEL = '#f3ecdc', AMARELO = '#ffd400', MAGENTA = '#e5007d', CIANO = '#00a3e0';
        // fundo: degradê de pôr do sol com raios
        const g = c.createLinearGradient(0, 0, 0, Hh);
        g.addColorStop(0, '#2a0f4a'); g.addColorStop(.55, MAGENTA); g.addColorStop(1, '#ff7a2f');
        c.fillStyle = g; c.fillRect(0, 0, W, Hh);
        c.save(); c.translate(W / 2, Hh * 1.05); c.fillStyle = 'rgba(255,212,0,.13)';
        for (let i = 0; i < 24; i++) { c.rotate(Math.PI / 12); c.beginPath(); c.moveTo(0, 0); c.lineTo(-90, -2000); c.lineTo(90, -2000); c.closePath(); c.fill(); }
        c.restore();
        // retícula
        c.fillStyle = 'rgba(20,18,16,.12)';
        for (let y = 0; y < Hh; y += 14) for (let x = (y / 14) % 2 ? 7 : 0; x < W; x += 14) { c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill(); }
        // título
        c.textBaseline = 'alphabetic';
        c.font = '400 150px Anton'; c.fillStyle = TINTA; c.fillText('NOVEMBRO 2026', 66, 196);
        c.fillStyle = AMARELO; c.fillText('NOVEMBRO 2026', 58, 188);
        c.font = '700 30px "Space Mono"'; c.fillStyle = PAPEL;
        c.fillText('CALENDÁRIO DE LANÇAMENTOS · PÔSTER CENTRAL DETONADO MENSAL Nº 01', 62, 240);
        // grade do mês
        const x0 = 58, y0 = 280, cw = (W - 116) / 7, ch = 160;
        const dias = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
        c.font = '700 24px "Space Mono"';
        dias.forEach((d, i) => { c.fillStyle = TINTA; c.fillRect(x0 + i * cw + 4, y0, cw - 8, 40); c.fillStyle = AMARELO; c.fillText(d, x0 + i * cw + 18, y0 + 29); });
        const primeiro = new Date(2026, 10, 1).getDay();
        const porDia = {};
        NOV.forEach(([d, t]) => { const n = +d.slice(8); (porDia[n] = porDia[n] || []).push(CURTO[t] || t); });
        const quebrar = (txt, larg) => {
          const out = []; let at = '';
          txt.split(' ').forEach(p => { const t = at ? at + ' ' + p : p; if (c.measureText(t).width > larg && at) { out.push(at); at = p; } else at = t; });
          if (at) out.push(at); return out;
        };
        for (let n = 1; n <= 30; n++) {
          const pos = primeiro + n - 1, col = pos % 7, lin = Math.floor(pos / 7);
          const x = x0 + col * cw + 4, y = y0 + 48 + lin * ch, w = cw - 8, h = ch - 8;
          const gta = n === 19, oot = n === 5;
          c.fillStyle = TINTA; c.fillRect(x + 6, y + 6, w, h);
          c.fillStyle = gta ? AMARELO : oot ? CIANO : PAPEL; c.fillRect(x, y, w, h);
          c.lineWidth = 3; c.strokeStyle = TINTA; c.strokeRect(x, y, w, h);
          c.font = '400 52px Anton'; c.fillStyle = gta ? MAGENTA : TINTA; c.fillText(String(n), x + 12, y + 56);
          const jogos = porDia[n] || [];
          if (gta) {
            c.font = '400 64px Anton'; c.fillStyle = TINTA; c.fillText('GTA VI', x + 70, y + 60);
            c.font = '700 17px "Space Mono"'; c.fillText('Binding of Isaac R+', x + 12, y + 96); c.fillText('PS5 · XBOX SERIES', x + 12, y + 124);
            continue;
          }
          // cabe o que der: se forem muitas linhas, a letra diminui
          let tam = 20, ls;
          do { c.font = `700 ${tam}px "Space Mono"`; ls = jogos.flatMap(t => quebrar(t, w - 22)); tam--; } while (84 + ls.length * (tam + 2) > h - 4 && tam > 13);
          c.fillStyle = TINTA;
          let yy = y + 84;
          ls.forEach(l => { c.fillText(l, x + 12, yy); yy += tam + 2; });
        }
        // legenda no espaço vazio da última semana
        {
          const pos = primeiro + 30, col = pos % 7, lin = Math.floor(pos / 7);
          const x = x0 + col * cw + 4, y = y0 + 48 + lin * ch, w = (7 - col) * cw - 8, h = ch - 8;
          c.fillStyle = TINTA; c.fillRect(x, y, w, h);
          c.fillStyle = AMARELO; c.fillRect(x + 20, y + 26, 34, 34);
          c.fillStyle = CIANO; c.fillRect(x + 20, y + 78, 34, 34);
          c.font = '400 40px Anton'; c.fillStyle = PAPEL;
          c.fillText('GTA VI · PS5, XBOX SERIES', x + 70, y + 60);
          c.fillText('OCARINA OF TIME · SWITCH 2', x + 70, y + 112);
          c.font = '700 17px "Space Mono"'; c.fillStyle = AMARELO;
          c.fillText('Datas dos EUA · ScreenRant (1º/11/2026) e Wikipédia · destaques, não a lista toda', x + 20, y + 140);
        }
        // rodapé
        // dobra do meio
        const d = c.createLinearGradient(W / 2 - 40, 0, W / 2 + 40, 0);
        d.addColorStop(0, 'rgba(0,0,0,0)'); d.addColorStop(.5, 'rgba(0,0,0,.28)'); d.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = d; c.fillRect(W / 2 - 40, 0, 80, Hh);
      },
    },
  });
})();

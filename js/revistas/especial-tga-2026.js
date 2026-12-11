// DETONADO ESPECIAL — The Game Awards 2026 (10/12/2026, Peacock Theater, Los Angeles). Fechada em 11/12/2026.
// Regra da casa: nada inventado. Vencedores conferidos em Gematsu, VGC, Push Square e Wikipédia; onde as fontes
// discordam, a página diz. Anúncios: lista da VGC (e Push Square para os de PS5). Datas como os trailers deram.
(function () {
  const F = {
    w: ['Wikipédia: The Game Awards 2026', 'https://en.wikipedia.org/wiki/The_Game_Awards_2026'],
    gem: ['Gematsu', 'https://www.gematsu.com/2026/12/the-game-awards-2026-winners-announced'],
    vgc: ['VGC: vencedores', 'https://www.videogameschronicle.com/news/the-game-awards-2026-complete-list-of-winners-as-gta-6-wins-game-of-the-year-and-7-more-awards/'],
    ps: ['Push Square: vencedores', 'https://www.pushsquare.com/guides/all-the-game-awards-2026-winners'],
    vgcA: ['VGC: tudo o que foi anunciado', 'https://www.videogameschronicle.com/news/heres-everything-announced-at-the-game-awards-2026/'],
    psA: ['Push Square: anúncios de PS5', 'https://www.pushsquare.com/features/round-up-what-was-announced-at-the-game-awards-2026'],
  };
  const REPO = 'https://github.com/KenyonT/detonado';

  // [categoria em português, nome oficial, vencedor, detalhe, grupo]
  const PREMIOS = [
    ['Jogo do Ano', 'Game of the Year', 'Grand Theft Auto VI', 'Rockstar Games', 'top'],
    ['Direção de Jogo', 'Best Game Direction', 'Grand Theft Auto VI', '', 'top'],
    ['Narrativa', 'Best Narrative', 'Grand Theft Auto VI', '', 'top'],
    ['Direção de Arte', 'Best Art Direction', 'The Legend of Zelda: Ocarina of Time', '', 'top'],
    ['Trilha e Música', 'Best Score and Music', 'Grand Theft Auto VI', '', 'top'],
    ['Design de Áudio', 'Best Audio Design', 'Grand Theft Auto VI', '', 'top'],
    ['Atuação', 'Best Performance', 'Manni L. Perez', 'Lucia em GTA VI', 'top'],
    ['Players’ Voice', 'voto do público', 'Grand Theft Auto VI', '', 'top'],
    ['Jogo Mais Aguardado', 'Most Anticipated Game', 'The Witcher IV', '', 'top'],
    ['Ação', 'Best Action Game', 'Phantom Blade Zero', '', 'genero'],
    ['Ação/Aventura', 'Best Action/Adventure', 'Grand Theft Auto VI', '', 'genero'],
    ['RPG', 'Best Role Playing', 'The Blood of Dawnwalker', 'Rebel Wolves', 'genero'],
    ['Luta', 'Best Fighting', 'Marvel Tokon: Fighting Souls', '', 'genero'],
    ['Família', 'Best Family', 'Pokémon Pokopia', 'a VGC marca também Big Walk; as outras fontes, só Pokopia', 'genero'],
    ['Simulação/Estratégia', 'Best Sim/Strategy', 'Pokémon Pokopia', '', 'genero'],
    ['Esporte/Corrida', 'Best Sports/Racing', 'Star Wars: Galactic Racer', '', 'genero'],
    ['Multiplayer', 'Best Multiplayer', 'Big Walk', '', 'genero'],
    ['VR/AR', 'Best VR/AR', 'Little Nightmares VR: Altered Echoes', '', 'genero'],
    ['Mobile', 'Best Mobile Game', 'Where Winds Meet', '', 'genero'],
    ['Jogo Independente', 'Best Independent Game', 'Mina the Hollower', 'a VGC marca Big Walk; Gematsu, Push Square e Wikipédia, Mina', 'mais'],
    ['Estreia Indie', 'Best Debut Indie', 'Orbitals', 'Shapefarm', 'mais'],
    ['Games for Impact', 'Games for Impact', 'Big Walk', '', 'mais'],
    ['Jogo Contínuo', 'Best Ongoing Game', 'The Witcher 3: Wild Hunt', '', 'mais'],
    ['Apoio à Comunidade', 'Best Community Support', 'Crimson Desert', '', 'mais'],
    ['Acessibilidade', 'Innovation in Accessibility', 'Marvel’s Wolverine', '', 'mais'],
    ['Adaptação', 'Best Adaptation', 'Resident Evil', 'o filme de 2026', 'mais'],
    ['Criação de Usuário', 'Best User Creation', 'A Dream of Silence: Revamped', 'mod de Baldur’s Gate 3', 'mais'],
    ['Criador de Conteúdo', 'Content Creator of the Year', 'iShowSpeed', '', 'esports'],
    ['Jogo de eSports', 'Best Esports Game', 'League of Legends', '', 'esports'],
    ['Atleta de eSports', 'Best Esports Athlete', 'Yatoro', 'Team Spirit', 'esports'],
    ['Time de eSports', 'Best Esports Team', 'Team Vitality', 'Counter-Strike 2', 'esports'],
  ];
  const CURTO = { 'Grand Theft Auto VI': 'GTA VI', 'The Legend of Zelda: Ocarina of Time': 'Zelda: Ocarina of Time', 'Little Nightmares VR: Altered Echoes': 'Little Nightmares VR', 'A Dream of Silence: Revamped': 'A Dream of Silence', 'Marvel Tokon: Fighting Souls': 'Marvel Tokon' };

  const tabela = (H, grupo) => `<table class="tga-tab"><tbody>${PREMIOS.filter(p => p[4] === grupo).map(([pt, en, v, d]) =>
    `<tr${v === 'Grand Theft Auto VI' ? ' class="tga-gta"' : ''}><th>${H.esc(pt)}<small>${H.esc(en)}</small></th><td><b>${H.esc(v)}</b>${d ? `<small>${H.esc(d)}</small>` : ''}</td></tr>`).join('')}</tbody></table>`;

  // arte original da capa: raios dourados e uma estrela (não é a estatueta do prêmio)
  const ARTE = `<svg class="capa-arte" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="300" height="400" fill="#141210"/>
    <g transform="translate(150 250)">${Array.from({ length: 18 }, (_, i) => `<path d="M0 0 L-14 -420 L14 -420Z" fill="#d29b0c" opacity=".16" transform="rotate(${i * 20})"/>`).join('')}</g>
    <circle cx="150" cy="250" r="96" fill="none" stroke="#d29b0c" stroke-width="3" opacity=".5"/>
    <path d="M150 168 L170 228 L233 228 L182 264 L201 325 L150 288 L99 325 L118 264 L67 228 L130 228Z" fill="#ffd400" stroke="#141210" stroke-width="4"/>
  </svg>`;

  window.DetonadoMensal.edicao({
    ed: 'especial-tga-2026',
    especial: true,
    numero: 0,
    mes: 'The Game Awards 2026',
    mesCurto: 'TGA 2026',
    titulo: 'Detonado Especial',
    paginas: [
      // 1 — capa
      H => ({ nome: 'Capa', cls: 'pg-capa pg-capa-tga', html: `
        ${ARTE}
        <div class="capa-m-topo">
          <span class="capa-m-logo"><b>DETONA</b><i>DO</i></span>
          <span class="capa-m-mensal">ESPECIAL</span>
        </div>
        <div class="capa-m-faixa"><span>10/12/2026</span><span>Los Angeles</span><span>Grátis</span></div>
        <div class="capa-m-chamada">
          <span class="capa-m-selo">The Game Awards 2026</span>
          <h2>8 DE 9</h2>
          <p>GTA VI é o Jogo do Ano e o jogo mais premiado da noite</p>
        </div>
        <ul class="capa-m-linhas">
          <li><b>Todos</b> os 31 vencedores</li>
          <li><b>Ocarina</b> tira um prêmio de GTA VI</li>
          <li><b>Anúncios:</b> Witcher IV, BioShock e mais</li>
          <li><b>Pôster:</b> o quadro dos vencedores</li>
        </ul>
        <div class="capa-m-barras" aria-hidden="true"><i></i><small>DE-TGA · 12/2026</small></div>` }),

      // 2 — editorial, índice e ficha da noite
      H => ({ nome: 'Índice e ficha da noite', cls: 'pg-indice', html: `
        <span class="kicker">Edição especial</span>
        <ol class="ind-lista">
          ${[[2, 'Jogo do Ano: GTA VI'], [4, 'Todos os vencedores'], [7, 'Recordes da noite'], [8, 'Os grandes anúncios'], [9, 'Pôster central'], [11, 'Anúncios com data'], [12, 'Bastidores da noite']]
            .map(([i, t]) => `<li><a href="#p=${i + 1}" data-ir-pg="${i}"><b>${H.dois(i + 1)}</b> ${t}</a></li>`).join('')}
        </ol>
        <div class="editorial">
          <h2>Carta da redação</h2>
          <p>A revista do mês de dezembro sai no último dia do mês, para caber tudo o que saiu e foi anunciado. Mas a noite de ontem pedia uma edição só dela.</p>
          <p>Como sempre, nada inventado: os vencedores foram conferidos em quatro fontes, e onde elas discordam a página avisa. As fontes estão no pé de cada página.</p>
          <p class="editorial-ass">— A Redação · fechada em 11/12/2026</p>
        </div>
        <dl class="ficha-noite">
          <div><dt>Quando</dt><dd>10 de dezembro de 2026</dd></div>
          <div><dt>Onde</dt><dd>Peacock Theater, Los Angeles</dd></div>
          <div><dt>Apresentação</dt><dd>Geoff Keighley, na 13ª vez</dd></div>
          <div><dt>Duração</dt><dd>3 horas e 16 minutos</dd></div>
        </dl>
        ${H.fontes([F.w])}` }),

      // 3 e 4 — Jogo do Ano
      H => ({ nome: 'Jogo do Ano: GTA VI (1)', cls: 'pg-tga pg-goty', html: `
        <span class="kicker">Jogo do Ano</span>
        <h2 class="pg-titulo">Grand Theft Auto VI <em>leva a noite</em></h2>
        <p class="pg-lide">Foram 9 indicações e 8 prêmios, os dois maiores números da cerimônia. O único que escapou foi Direção de Arte, que ficou com o remake de Ocarina of Time.</p>
        <div class="tga-goty">
          <b>Indicados a Jogo do Ano</b>
          <ul>
            <li class="venceu">Grand Theft Auto VI <span>venceu</span></li>
            <li>007 First Light</li>
            <li>Control Resonant</li>
            <li>The Legend of Zelda: Ocarina of Time</li>
            <li>Phantom Blade Zero</li>
            <li>Resident Evil Requiem</li>
          </ul>
        </div>
        ${H.fontes([F.w, F.gem])}` }),
      H => ({ nome: 'Jogo do Ano: GTA VI (2)', cls: 'pg-tga pg-goty', html: `
        <h3 class="pg-sub tga-sub">Os 8 prêmios de GTA VI</h3>
        <ol class="tga-oito">
          ${['Jogo do Ano', 'Direção de Jogo', 'Narrativa', 'Trilha e Música', 'Design de Áudio', 'Atuação (Manni L. Perez, a Lucia)', 'Ação/Aventura', 'Players’ Voice, o voto do público'].map(x => `<li>${x}</li>`).join('')}
        </ol>
        <ul class="tga-outros">
          <li>Primeiro Jogo do Ano da Rockstar, e a primeira indicação de um GTA na categoria.</li>
          <li>É só o segundo jogo a levar Jogo do Ano e Players’ Voice na mesma noite. O primeiro foi Baldur’s Gate 3, em 2023.</li>
        </ul>
        ${H.fontes([F.w, F.vgc])}` }),

      // 5, 6 e 7 — todos os vencedores
      H => ({ nome: 'Vencedores: os principais', cls: 'pg-venc', html: `
        <span class="kicker">Todos os vencedores · 1</span>
        <h2 class="pg-titulo">Os <em>principais</em></h2>
        ${tabela(H, 'top')}
        ${H.fontes([F.gem, F.vgc, F.ps, F.w])}` }),
      H => ({ nome: 'Vencedores: por gênero', cls: 'pg-venc', html: `
        <span class="kicker">Todos os vencedores · 2</span>
        <h2 class="pg-titulo">Por <em>gênero</em></h2>
        ${tabela(H, 'genero')}
        ${H.fontes([F.gem, F.vgc, F.ps])}` }),
      H => ({ nome: 'Vencedores: indie, comunidade e eSports', cls: 'pg-venc', html: `
        <span class="kicker">Todos os vencedores · 3</span>
        <h2 class="pg-titulo">Indie <em>e eSports</em></h2>
        ${tabela(H, 'mais')}
        ${tabela(H, 'esports')}
        ${H.fontes([F.gem, F.vgc, F.ps, F.w])}` }),

      // 8 — recordes
      H => ({ nome: 'Recordes da noite', cls: 'pg-sabia', html: `
        <span class="kicker">Recordes e primeiras vezes</span>
        <h2 class="pg-titulo">Você <em>sabia?</em></h2>
        <div class="sabia-grade">
          <div class="sabia"><b>!</b><p>Resident Evil, o filme de 2026, é o primeiro filme a ganhar Melhor Adaptação.</p></div>
          <div class="sabia"><b>!</b><p>League of Legends levou Jogo de eSports pela quinta vez, um recorde.</p></div>
          <div class="sabia"><b>!</b><p>Pokémon Pokopia é o segundo Pokémon a ganhar um Game Award. O primeiro foi Pokémon Go, em 2016.</p></div>
          <div class="sabia"><b>!</b><p>The Witcher 3 ganhou Jogo Contínuo: o primeiro prêmio dele em dez anos.</p></div>
          <div class="sabia"><b>!</b><p>Star Wars: Galactic Racer quebrou a sequência de Forza em Esporte/Corrida: a primeira derrota da série na categoria desde 2015.</p></div>
          <div class="sabia"><b>!</b><p>A Sony não teve nenhum indicado a Jogo do Ano, coisa que não acontecia desde 2014.</p></div>
          <div class="sabia"><b>!</b><p>Ocarina of Time foi o quinto remake indicado a Jogo do Ano.</p></div>
          <div class="sabia"><b>!</b><p>A Insomniac ganhou o primeiro Game Award da história do estúdio, depois de 29 indicações.</p></div>
        </div>
        ${H.fontes([F.w])}` }),

      // 9 — anúncios grandes
      H => ({ nome: 'Os grandes anúncios', cls: 'pg-anun', html: `
        <span class="kicker">World premieres</span>
        <h2 class="pg-titulo">O que foi <em>anunciado</em></h2>
        <p class="pg-lide">Segundo a VGC, foram quase 60 anúncios durante a transmissão. Os maiores:</p>
        <div class="anun-grade">
          ${[
            ['The Witcher IV', 'CD Projekt Red', '2028', 'Ganhou o prêmio de Mais Aguardado e mostrou trailer novo, com Lady Gaga no papel de uma vilã.'],
            ['BioShock: Memento Mori', '', 'sem data', 'O quarto BioShock. Na mesma noite: um remake do primeiro, da Certain Affinity, para 2028.'],
            ['Resident Evil Veronica', 'Capcom', 'outono de 2027 (EUA)', 'O remake de Code: Veronica.'],
            ['Star Wars: KOTOR Remake', 'Saber Interactive', '2027', 'No Game Pass no lançamento, segundo a VGC.'],
            ['Armored Core: Prisoner’s Vigil', 'FromSoftware', '2027', 'Novo Armored Core anunciado.'],
            ['The Simpsons: Hit & Run', 'Activision', 'verão de 2027 (EUA)', 'O remake que muita gente pedia.'],
            ['Persona 6', 'Atlus', 'sem data', 'Uma olhada bem rápida, no meio da homenagem de 30 anos de Persona.'],
            ['Judas', 'Ken Levine', '2027', 'Voltou com trailer novo.'],
          ].map(([t, d, q, x]) => `<div class="anun"><b>${H.esc(t)}</b><span>${H.esc([d, q].filter(Boolean).join(' · '))}</span><p>${H.esc(x)}</p></div>`).join('')}
        </div>
        ${H.fontes([F.vgcA, F.psA])}` }),

      // 10 e 11 — pôster central
      H => ({ nome: 'Pôster central (esquerda)', cls: 'pg-poster esq', poster: true, html: `<div class="poster-metade" role="img" aria-label="Pôster central: quadro dos vencedores do The Game Awards 2026, metade esquerda"></div><span class="grampo g1"></span><span class="grampo g2"></span>` }),
      H => ({ nome: 'Pôster central (direita)', cls: 'pg-poster dir', poster: true, html: `<div class="poster-metade" role="img" aria-label="Pôster central: quadro dos vencedores do The Game Awards 2026, metade direita"></div><span class="grampo g1"></span><span class="grampo g2"></span>` }),

      // 12 — anúncios com data
      H => ({ nome: 'Anúncios com data', cls: 'pg-dez', html: `
        <span class="kicker">Anote na agenda</span>
        <h2 class="pg-titulo">Já tem <em>data</em></h2>
        <table class="nov-tabela"><tbody>
          ${[
            ['14/12/2026', 'Silver Palace', ''],
            ['04/02/2027', 'Metro 2039', 'trailer novo'],
            ['16/02/2027', 'Witchfire', 'versão completa'],
            ['18/03/2027', 'The Duskbloods', 'FromSoftware, só no Switch 2; com um Switch 2 de edição limitada'],
            ['27/04/2027', 'Injustice 3', 'NetherRealm'],
            ['27/05/2027', 'Back 4 Blood 2', ''],
            ['28/05/2027', 'Sword & Fairy: The Twin Blades', 'RPG de turno'],
            ['Março 2027', 'Resident Evil Requiem: Echoes of Spencer', 'DLC de história'],
            ['Primavera 2027 (EUA)', 'Turok: Origins', ''],
            ['2028', 'Dead Rising Wreckoning', 'Capcom'],
          ].map(([d, t, x]) => `<tr><td class="nov-d">${d}</td><td><b>${H.esc(t)}</b>${x ? `<small>${H.esc(x)}</small>` : ''}</td></tr>`).join('')}
        </tbody></table>
        <p class="nov-nota">Datas como os trailers e as matérias deram. Anúncio de data muda; a gente confere de novo na revista do mês.</p>
        ${H.fontes([F.vgcA, F.psA])}` }),

      // 13 — bastidores
      H => {
        const bg3 = H.jogos.find(j => j.slug === 'baldurs-gate-3');
        const zelda = H.jogos.find(j => j.slug === 'zelda-ocarina-of-time');
        return { nome: 'Bastidores da noite', cls: 'pg-tunel', html: `
          <span class="kicker">Bastidores</span>
          <h2 class="pg-titulo">A noite <em>por dentro</em></h2>
          <ul class="bast">
            <li><b>No palco:</b> Giancarlo Esposito, Josef Fares, Shinji Mikami e Keanu Reeves estavam entre os convidados.</li>
            <li><b>Música:</b> apresentações de Bear McCreary, Michael McDonald e The Weeknd.</li>
            <li><b>Onde passou:</b> YouTube, Twitch, TikTok, Steam, Disney+, Live TV do PS5 e, pela primeira vez, Roblox.</li>
            <li><b>Quem decide:</b> o júri vale 90% e o público 10%. Players’ Voice é só voto do público.</li>
            <li><b>Categoria nova:</b> Criação de Usuário, que volta a premiar o trabalho de fãs. O primeiro vencedor é um mod de Baldur’s Gate 3.</li>
          </ul>
          <div class="tunel-19"><b>Nos guias do Detonado</b><p>Dois jogos com guia aqui apareceram entre os premiados: Ocarina of Time levou Direção de Arte, e um mod de Baldur’s Gate 3, o A Dream of Silence: Revamped, levou Criação de Usuário.</p></div>
          <p class="bast-links">${zelda ? `<a href="guia.html?jogo=${zelda.slug}">Guia de 100% de Ocarina →</a>` : ''} ${bg3 ? `<a href="guia.html?jogo=${bg3.slug}">Guia de platina de BG3 →</a>` : ''}</p>
          ${H.fontes([F.w])}` };
      },

      // 14 — contracapa
      H => ({ nome: 'Contracapa', cls: 'pg-contra', html: `
        <div class="contra-anuncio">
          <span class="anuncio-tag">Anúncio da casa</span>
          <h2>Dezembro<br><em>inteiro.</em></h2>
          <p>A revista do mês sai no último dia de dezembro, com tudo o que lançou, foi anunciado e prestou no mês.</p>
          <a href="${REPO}/issues/new?template=carta.yml" target="_blank" rel="noopener">Mande sua carta para a edição →</a>
        </div>
        <div class="contra-pe">
          <span class="capa-m-logo"><b>DETONA</b><i>DO</i></span>
          <p>Detonado Especial · The Game Awards 2026.</p>
          <p>Feito por fã, sem afiliação com editoras, estúdios ou com o The Game Awards. Nomes de jogos são marcas dos donos.</p>
        </div>` }),
    ],

    // pôster central: o quadro dos vencedores (arte original)
    poster: {
      async desenhar(cv) {
        await Promise.all(['400 100px Anton', '700 30px "Space Mono"', '400 30px "Space Mono"'].map(f => document.fonts.load(f).catch(() => null)));
        const c = cv.getContext('2d');
        const W = cv.width, Hh = cv.height;
        const TINTA = '#141210', PAPEL = '#f3ecdc', AMARELO = '#ffd400', OURO = '#d29b0c', MAGENTA = '#e5007d';
        c.fillStyle = TINTA; c.fillRect(0, 0, W, Hh);
        // raios dourados atrás da estrela, na metade esquerda
        c.save(); c.translate(450, 640); c.fillStyle = 'rgba(210,155,12,.14)';
        for (let i = 0; i < 20; i++) { c.rotate(Math.PI / 10); c.beginPath(); c.moveTo(0, 0); c.lineTo(-60, -1400); c.lineTo(60, -1400); c.closePath(); c.fill(); }
        c.restore();
        // estrela
        c.save(); c.translate(450, 560);
        c.beginPath();
        for (let i = 0; i < 10; i++) { const r = i % 2 ? 95 : 230, a = -Math.PI / 2 + i * Math.PI / 5; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
        c.closePath(); c.fillStyle = AMARELO; c.fill(); c.lineWidth = 10; c.strokeStyle = TINTA; c.stroke();
        c.restore();
        c.textAlign = 'center';
        c.font = '700 30px "Space Mono"'; c.fillStyle = OURO; c.fillText('THE GAME AWARDS 2026 · JOGO DO ANO', 450, 110);
        c.font = '400 190px Anton'; c.fillStyle = MAGENTA; c.fillText('GTA VI', 458, 948); c.fillStyle = PAPEL; c.fillText('GTA VI', 450, 940);
        c.font = '700 30px "Space Mono"'; c.fillStyle = AMARELO; c.fillText('8 PRÊMIOS DE 9 INDICAÇÕES', 450, 1000);
        c.font = '400 24px "Space Mono"'; c.fillStyle = PAPEL; c.fillText('10/12/2026 · PEACOCK THEATER · LOS ANGELES', 450, 1046);
        c.font = '700 20px "Space Mono"'; c.fillStyle = OURO; c.fillText('PÔSTER CENTRAL · DETONADO ESPECIAL', 450, 1150);
        // metade direita: o quadro de vencedores em duas colunas
        c.textAlign = 'left';
        c.font = '400 64px Anton'; c.fillStyle = AMARELO; c.fillText('OS VENCEDORES', 960, 110);
        const lista = PREMIOS.slice(1);
        const porCol = Math.ceil(lista.length / 2);
        const linhaH = (Hh - 200) / porCol;
        lista.forEach(([pt, , v], i) => {
          const col = Math.floor(i / porCol), lin = i % porCol;
          const x = 960 + col * 410, y = 150 + lin * linhaH;
          c.fillStyle = v === 'Grand Theft Auto VI' ? AMARELO : PAPEL;
          c.fillRect(x, y, 392, linhaH - 8);
          c.font = '700 15px "Space Mono"'; c.fillStyle = v === 'Grand Theft Auto VI' ? TINTA : MAGENTA;
          c.fillText(pt.toUpperCase(), x + 12, y + 22);
          let t = CURTO[v] || v, tam = 30;
          do { c.font = `400 ${tam}px Anton`; tam--; } while (c.measureText(t).width > 368 && tam > 16);
          c.fillStyle = TINTA; c.fillText(t.toUpperCase(), x + 12, y + 22 + tam + 6);
        });
        c.font = '700 16px "Space Mono"'; c.fillStyle = PAPEL;
        c.fillText('Fontes: Gematsu, VGC, Push Square e Wikipédia.', 960, Hh - 22);
        // dobra
        const d = c.createLinearGradient(W / 2 - 40, 0, W / 2 + 40, 0);
        d.addColorStop(0, 'rgba(0,0,0,0)'); d.addColorStop(.5, 'rgba(0,0,0,.4)'); d.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = d; c.fillRect(W / 2 - 40, 0, 80, Hh);
      },
    },
  });
})();

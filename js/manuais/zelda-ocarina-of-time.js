// Manual do Detonado — The Legend of Zelda: Ocarina of Time (Switch 2, 2026). Feito por fã; não é o manual oficial.
// Conferido em 11/12/2026: Zelda Central (guia para iniciantes com a tabela de botões), página do jogo na Nintendo
// (lista das 12 canções), Wikipédia (o jogo de 1998 e o remake de 2026).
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

  // controle desenhado pela redação (genérico), com os botões que a tabela do Zelda Central usa
  const CONTROLE = `<svg class="mn-controle" viewBox="0 0 320 150" aria-hidden="true">
    <rect x="20" y="30" width="280" height="100" rx="40" fill="#f4f4f4" stroke="#141210" stroke-width="3"/>
    <rect x="104" y="44" width="112" height="72" rx="6" fill="#ddd" stroke="#141210" stroke-width="2"/>
    <g fill="#fff" stroke="#141210" stroke-width="2"><circle cx="66" cy="64" r="14"/><circle cx="246" cy="98" r="14"/></g>
    <g fill="#fff" stroke="#141210" stroke-width="2"><circle cx="252" cy="50" r="8"/><circle cx="252" cy="78" r="8"/><circle cx="238" cy="64" r="8"/><circle cx="266" cy="64" r="8"/></g>
    <g font-family="Space Mono, monospace" font-size="9" font-weight="700" text-anchor="middle" fill="#141210">
      <text x="252" y="53">X</text><text x="252" y="81">B</text><text x="238" y="67">Y</text><text x="266" y="67">A</text>
      <text x="50" y="22">L · ZL</text><text x="270" y="22">R · ZR</text><text x="92" y="46">−</text><text x="228" y="46">+</text>
    </g>
  </svg>`;

  window.DetonadoManuais.manual({
    slug: 'zelda-ocarina-of-time',
    plataforma: 'switch2',
    capa: 'assets/capas/zelda-ocarina-of-time.jpg?v=2',   // recortada da foto do estojo enviada pelo leitor
    lombada: 'The Legend of Zelda: Ocarina of Time',
    lombadaImg: 'assets/capas/zelda-ocarina-of-time-lombada.jpg?v=2',   // recortada da foto das lombadas enviada pelo leitor, com o vermelho igualado ao da frente
    capaManual: 'assets/manuais/zelda-ocarina-of-time.jpg',   // arte da capa do manual enviada pelo leitor (sem faixa)
    codigoCartucho: 'LB-AA9JA-USA-0',   // impresso no cartucho da foto enviada pelo leitor
    paginas: [
      (H, j) => ({ nome: 'Capa', cls: 'mn-capa', html: `
        ${H.capaManual()}` }),

      H => ({ nome: 'Aviso e índice', html: `
        <h2 class="mn-tit">Antes de jogar</h2>
        <p class="mn-aviso"><b>Aviso:</b> este manual foi feito pela redação do Detonado, de fã para fã. Não é o manual oficial do jogo. Tudo aqui saiu de uma fonte, listada no pé da página.</p>
        <h3 class="mn-sub">Índice</h3>
        <ol class="mn-indice">
          ${[['A história', 2], ['Controles', 3], ['Movimentos', 4], ['A ocarina', 5], ['Criança e adulto', 6], ['O que há de novo', 7], ['Dicas da redação', 8], ['Rumo aos 100%', 9], ['Ficha técnica', 10]].map(([t, p]) => `<li><span>${t}</span><i></i><b>${p}</b></li>`).join('')}
        </ol>` }),

      H => ({ nome: 'A história', html: `
        <h2 class="mn-tit">A história</h2>
        <p class="mn-lide">O reino de Hyrule corre perigo: o rei dos Gerudo, Ganondorf, quer roubar a Triforce do Sacred Realm.</p>
        <p>Na floresta Kokiri, cada criança tem uma fada, menos Link. Até o dia em que o Great Deku Tree, amaldiçoado por um “homem perverso do deserto”, manda a fada Navi guiá-lo.</p>
        <p>Link conhece a princesa Zelda, junta as três Spiritual Stones e, com a Ocarina of Time, abre a sala da Master Sword.</p>
        <p>Sete anos depois, Link acorda adulto no Sacred Realm. Para prender Ganondorf, vai precisar dos sete Sábios.</p>
        ${H.fontes([F.w98, F.nin])}` }),

      H => ({ nome: 'Controles', html: `
        <h2 class="mn-tit">Controles</h2>
        ${CONTROLE}
        <table class="mn-tab"><tbody>
          ${[['Analógico esquerdo', 'Andar'], ['Analógico direito', 'Girar a câmera; aperte para centralizar'], ['ZL (segurar)', 'Mirar no alvo; com escudo, levanta o escudo'], ['A', 'Ação: falar, abrir, pegar, ler. Segure para correr'], ['B', 'Guardar a arma; soltar ao escalar'], ['X', 'Pular'], ['Y', 'Golpe de espada'], ['ZR', 'Usar o item do canto superior direito'], ['+', 'Menu (salvar fica em System)'], ['−', 'Mapa'], ['L e R', 'Trocar de aba no menu']]
            .map(([b, a]) => `<tr><th>${b}</th><td>${a}</td></tr>`).join('')}
        </tbody></table>
        <p class="mn-nota">Desenho do controle feito pela redação.</p>
        ${H.fontes([F.zcIni])}` }),

      H => ({ nome: 'Movimentos', html: `
        <h2 class="mn-tit">Movimentos</h2>
        <dl class="mn-recursos">
          <div><dt>Corrida</dt><dd>Segure A andando: Link rola e dispara.</dd></div>
          <div><dt>Ataque com pulo</dt><dd>Segure ZL, aperte X e, no ar, Y.</dd></div>
          <div><dt>Pulo lateral</dt><dd>Segure ZL, incline o analógico para o lado e aperte X.</dd></div>
          <div><dt>Mortal para trás</dt><dd>Segure ZL, puxe o analógico para trás e aperte X.</dd></div>
          <div><dt>Escudo</dt><dd>Compre o Deku Shield por 40 rupias na Kokiri Shop e segure ZL para defender.</dd></div>
          <div><dt>Nadar</dt><dd>X nada mais rápido; segure A para mergulhar.</dd></div>
        </dl>
        <p class="mn-box">O Z-targeting do N64 continua aqui, no ZL: Link fica de frente para o alvo.</p>
        ${H.fontes([F.zcIni, F.w98])}` }),

      H => ({ nome: 'A ocarina', html: `
        <h2 class="mn-tit">A ocarina</h2>
        <p>Toque as notas com L, R, Y, X e A, seguindo a pauta, ou cantarole a música no microfone do Switch 2. As 12 canções resolvem quebra-cabeças e levam Link a lugares já visitados.</p>
        <ol class="mn-cancoes">${CANCOES.map(c => `<li>${c}</li>`).join('')}</ol>
        ${H.fontes([F.zcIni, F.nin, F.w98])}` }),

      H => ({ nome: 'Criança e adulto', html: `
        <h2 class="mn-tit">Criança e adulto</h2>
        <p>Depois de puxar a Master Sword, Link salta sete anos no tempo. Algumas coisas só uma das idades faz:</p>
        <ul class="mn-pontos">
          <li>Só o Link adulto usa o Fairy Bow.</li>
          <li>Só o Link criança passa por certas passagens pequenas.</li>
        </ul>
        <p>Existe ainda uma sequência de trocas com 10 itens que termina com a Biggoron Sword, a espada de duas mãos.</p>
        ${H.fontes([F.w98])}` }),

      H => ({ nome: 'O que há de novo', html: `
        <h2 class="mn-tit">O que há de novo</h2>
        <ul class="mn-pontos">
          <li>Corrida, nado mais rápido, mira por movimento e câmera livre.</li>
          <li>O pulo agora é num botão, em vez de automático.</li>
          <li>Hyrule Castle Town virou uma área para explorar por inteiro.</li>
          <li>O tempo passa sem parar em todas as áreas.</li>
          <li>O Threads of Time mostra o resumo da história e o objetivo atual.</li>
          <li>O Hall of Fallen Foes mostra estátuas dos inimigos derrotados e deixa lutar de novo com os chefes.</li>
          <li>Algumas cenas agora têm vozes.</li>
        </ul>
        ${H.fontes([F.w26])}` }),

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
          <div><dt>Lançamento</dt><dd>5 de novembro de 2026, Switch 2</dd></div>
          <div><dt>Anúncio</dt><dd>Nintendo Direct de 9 de junho de 2026</dd></div>
          <div><dt>O original</dt><dd>Nintendo 64, 1998</dd></div>
        </dl>
        ${H.fontes([F.w26, F.w98])}` }),

      (H, j) => ({ nome: 'Contracapa', cls: 'mn-contra', html: `
        <span class="mn-contra-logo"><b>DETONA</b><i>DO</i></span>
        <p>Manual Nº ${H.dois(j.edicao)} · ${H.esc(j.titulo)}</p>
        <p class="mn-nota">Feito por fã, sem afiliação com a Nintendo. Guarde o manual na caixa.</p>` }),
    ],
  });
})();

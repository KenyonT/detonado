// DETONADO — seção Jogos: a estante com os estojos dos jogos. Clicou, o estojo vem para a frente, abre,
// e o manual sai do grampo para você folhear, como os livrinhos que vinham na caixa.
// Os manuais são do Detonado (feitos por fã), não os oficiais. Cada um fica em js/manuais/<slug>.js e chama
// DetonadoManuais.manual({ slug, plataforma: 'ps5' | 'switch2', capa, paginas: [H => ({ nome, cls, html })] }).
// Regra da casa: nada inventado. Cada página que afirma alguma coisa leva a fonte no pé.
(function () {
  const { esc, cabecalho, rodape, progresso } = window.Detonado;
  cabecalho();
  rodape();
  const som = n => { const S = window.DetonadoSons; if (S && S[n]) S[n](); };
  const reduzir = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const espera = ms => new Promise(r => setTimeout(r, reduzir() ? 0 : ms));

  const MANUAIS = {};
  window.DetonadoManuais = { manual(def) { MANUAIS[def.slug] = def; }, todos: () => MANUAIS };

  const raiz = document.getElementById('jogos-secao');
  const jogos = () => Object.values(window.DETONADO_JOGOS || {}).filter(j => MANUAIS[j.slug]).sort((a, b) => a.edicao - b.edicao);
  const dois = n => String(n).padStart(2, '0');
  const fontes = lista => `<p class="mn-fontes"><b>Fontes:</b> ${lista.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(' · ')}</p>`;
  // retrato recortado de uma arte: (fx, fy) é o ponto da arte que fica no centro, de 0 a 1; z é o zoom
  // (1 = a arte inteira na largura); ar é a altura/largura da arte e q a altura/largura do quadro
  const retrato = (url, fx, fy, z, ar, q = 1) => {
    const px = (fx * z - .5) / (z - 1) * 100, py = (fy * z * ar - q / 2) / (z * ar - q) * 100;
    return `<span class="mn-foto" style="background-image:url('${esc(url)}');background-size:${z * 100}% auto;background-position:${px.toFixed(1)}% ${py.toFixed(1)}%"></span>`;
  };
  // controle desenhado com setas até cada botão, os nomes nas colunas dos lados (como nos manuais antigos)
  // pontos: [x, y, 'e' | 'd', 'botão', 'o que faz']
  const controle = (desenho, pontos, alt = 220, col = 100) => {
    const linhas = ['e', 'd'].map(lado => {
      const ps = pontos.filter(p => p[2] === lado).sort((a, b) => a[1] - b[1]);
      const passo = ps.length > 1 ? (alt - 30) / (ps.length - 1) : 0;
      return ps.map(([x, y, , b, a], k) => {
        const ly = ps.length > 1 ? 12 + k * passo : y;
        const tx = lado === 'e' ? 2 : 398, anc = lado === 'e' ? 'start' : 'end', fim = lado === 'e' ? col : 400 - col, cot = lado === 'e' ? col + 6 : 394 - col;
        return `<path class="cl" d="M${tx} ${ly + 14} L${cot} ${ly + 14} L${x} ${y}"/><circle class="cp" cx="${x}" cy="${y}" r="1.8"/>
          <text class="cb" x="${tx}" y="${ly}" text-anchor="${anc}">${esc(b)}</text><text class="ca" x="${tx}" y="${ly + 10}" text-anchor="${anc}">${esc(a)}</text>`;
      }).join('');
    }).join('');
    return `<svg class="mn-ctrl" viewBox="0 0 400 ${alt}" role="img" aria-label="Controle com o nome de cada botão">${desenho}${linhas}</svg>`;
  };
  const H = { esc, dois, fontes, progresso, retrato, controle, capaManual: () => capaManual(atual.j, atual.m) };

  // monta o livrinho: completa com páginas de anotações até um múltiplo de 4 (um livreto grampeado é feito de folhas dobradas)
  // e escreve o índice a partir dos nomes das páginas
  function montar(j, m) {
    const ps = m.paginas.map(fn => fn(H, j));
    const contra = ps.pop();
    while ((ps.length + 1) % 4) ps.push({ nome: 'Anotações', cls: 'mn-notas', html: '<h2 class="mn-tit">Anotações</h2><div class="mn-linhas"></div>' });
    ps.push(contra);
    const itens = ps.map((p, i) => [p, i]).filter(([p, i]) => i > 1 && i < ps.length - 1 && p.nome !== 'Anotações');
    const indice = `<ol class="mn-indice">${itens.map(([p, i]) => `<li><span>${esc(p.nome)}</span><i></i><b>${dois(i)}</b></li>`).join('')}</ol>`;
    ps.forEach(p => { p.html = p.html.replace('%INDICE%', indice); });
    return ps;
  }

  // ---------- a estante ----------
  function desenharEstante() {
    raiz.innerHTML = `
      <header class="jogos-topo">
        <span class="kicker">Seção</span>
        <h1>Jogos</h1>
        <p class="linha-fina">Os jogos que têm guia aqui, cada um no seu estojo. Abra a caixa e pegue o manual: um livrinho de instruções feito pela redação, como os que vinham dentro da caixa.</p>
      </header>
      <div class="prateleira-jogos">
        ${jogos().map(j => {
          const m = MANUAIS[j.slug];
          return `<button type="button" class="estojo-mini" data-plat="${esc(m.plataforma)}" data-jogo="${esc(j.slug)}" aria-label="Abrir o estojo de ${esc(j.titulo)}: ler o manual ou pegar ${m.plataforma === 'ps5' ? 'o disco' : 'o cartucho'}">
            <span class="em-caixa"><span class="em-fundo"></span>${paredes(m, 'inteira')}<span class="em-frente"><img src="${esc(m.capa)}" alt="" loading="lazy"><i class="em-brilho"></i></span></span>
            <span class="em-nome">${esc(j.titulo)}</span>
            <span class="em-plat">${esc(j.plataforma)} · Manual Nº ${dois(j.edicao)}</span>
          </button>`;
        }).join('')}
      </div>
      <p class="jogos-nota">Manuais do Detonado, feitos por fã. Não são os manuais oficiais dos jogos. As capas são as das caixas.</p>
      <div class="palco" id="palco" hidden role="dialog" aria-modal="true" aria-label="Estojo e manual">
        <button type="button" class="palco-fechar" id="palco-fechar" aria-label="Guardar o manual e fechar">✕</button>
        <div class="palco-cena" id="palco-cena"></div>
        <div class="palco-escolha" id="palco-escolha" hidden></div>
        <div class="palco-controles" id="palco-controles" hidden>
          <button type="button" class="mc-btn" id="mn-ant" aria-label="Página anterior">◀</button>
          <span class="mc-conta" id="mn-conta" aria-live="polite"></span>
          <button type="button" class="mc-btn" id="mn-prox" aria-label="Próxima página">▶</button>
        </div>
      </div>`;
    raiz.querySelectorAll('.estojo-mini').forEach(b => b.addEventListener('click', () => abrirEstojo(b.dataset.jogo, b)));
    document.getElementById('palco-fechar').addEventListener('click', fechar);
    document.getElementById('mn-ant').addEventListener('click', () => andar(-1));
    document.getElementById('mn-prox').addEventListener('click', () => andar(1));
    document.addEventListener('keydown', e => {
      if (document.getElementById('palco').hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); fechar(); }
      else if (!livro) return;
      else if (e.key === 'ArrowRight') { e.preventDefault(); andar(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); andar(-1); }
    });
    arrastar(document.getElementById('palco-cena'));
    // link direto: jogos.html#manual=slug
    const m = location.hash.match(/manual=([\w-]+)/);
    if (m && MANUAIS[m[1]]) abrirEstojo(m[1], raiz.querySelector(`[data-jogo="${m[1]}"]`), true);
  }

  // ---------- o estojo abrindo ----------
  let atual = null, livro = null, ocupado = false, voltarFoco = null;

  // Interior dos estojos, desenhado pela redação a partir de fotos de estojos reais:
  // PS5: dois grampos em U na tampa (prendem o manual) e o encaixe redondo do disco na base.
  // Switch 2: tampa lisa; na base, duas presilhas junto à lombada (prendem o manual) e o suporte do cartucho embaixo, à direita.
  // as quatro laterais de plástico que dão espessura ao estojo (cima, baixo, lombada e borda de abrir)
  // parte: 'inteira' (estante), 'tampa' ou 'base' (no palco cada metade tem metade da lombada)
  function paredes(m, parte, extra = '') {
    const lomb = m.lombadaImg
      ? `<span class="lomb-arte foto lomb-${parte}" style="background-image:url('${esc(m.lombadaImg)}')"></span>`
      : m.lombada
      ? `<span class="lomb-arte lomb-${parte}"><b class="la-logo"><i></i>2</b><span class="la-titulo">${esc(m.lombada)}</span><b class="la-pe"></b></span>`
      : '';
    return `<span class="paredes${extra}"><i class="pa pa-t"></i><i class="pa pa-b"></i><i class="pa pa-e">${lomb}</i><i class="pa pa-d"></i><i class="pa pc pc1"></i><i class="pa pc pc2"></i><i class="pa pc pc3"></i><i class="pa pc pc4"></i></span>`;
  }

  // bandeja do disco no PS5, como no estojo vazio da foto: aro grosso de plástico com dois rebaixos para os dedos
  // (em cima à direita e embaixo à esquerda) e, no meio, o encaixe com garras em volta e o triângulo no centro
  const CUBO = `<svg class="cubo bandeja" viewBox="0 0 100 100" aria-hidden="true">
    <defs><linearGradient id="aro-luz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></linearGradient></defs>
    <g class="rebaixo"><path d="M66 6 Q86 12 94 32 L86 36 Q79 20 62 14Z"/><path d="M34 94 Q14 88 6 68 L14 64 Q21 80 38 86Z"/></g>
    <circle cx="50" cy="50" r="46.5" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="1.2"/>
    <circle cx="50" cy="50" r="44" fill="none" stroke="url(#aro-luz)" stroke-width="4.2"/>
    <circle cx="50" cy="50" r="41.4" fill="none" stroke="rgba(0,0,0,.14)" stroke-width=".8"/>
    <circle cx="50" cy="50" r="17" class="cubo-base"/>
    <g class="garras">${Array.from({ length: 12 }, (_, i) => `<path d="M48.6 39 L47.6 31.5 Q50 30 52.4 31.5 L51.4 39Z" transform="rotate(${i * 30 + 15} 50 50)"/>`).join('')}</g>
    <circle cx="50" cy="50" r="9.5" class="cubo-centro"/>
    <path d="M45.6 53 L50 45.2 L54.4 53Z" class="cubo-tri"/>
    <rect x="47.4" y="59.5" width="5.2" height="6.5" rx="1" class="cubo-aba"/>
  </svg>`;

  function interior(j, m) {
    const manual = `<div class="manual-no-grampo">${capaManual(j, m, true)}</div>`;
    if (m.plataforma === 'ps5') {
      // disco no estilo do da foto: arte da capa no disco inteiro, miolo transparente e faixa branca com o logo PS5 embaixo
      const disco = m.disco
        ? `<div class="midia disco foto" aria-hidden="true" style="background-image:url('${esc(m.disco)}')"></div>`
        : `<div class="midia disco" aria-hidden="true"><span class="disco-arte" style="background-image:${[m.capaManual, m.capa].filter(Boolean).map(u => `url('${esc(u)}')`).join(', ')}"></span><span class="disco-faixa"><b>PS5</b></span><i class="disco-miolo"></i><i class="disco-furo"></i></div>`;
      return {
        base: `<i class="friso f1"></i><i class="friso f2"></i><div class="anel">${CUBO}${disco}</div>`,
        verso: `<i class="friso f1"></i><i class="friso f2"></i>${manual}<i class="grampo-u g1"></i><i class="grampo-u g2"></i>`,
      };
    }
    // cartucho no estilo do da foto: plástico vermelho, logo do Switch 2 em cima, arte e a faixa preta com o código
    const cart = `<div class="suporte-cart"><i class="aba a1"></i><i class="aba a2"></i><div class="midia cartucho" aria-hidden="true"><span class="cart-logo"><b>2</b><small>NINTENDO SWITCH</small></span><span class="cart-rotulo" style="background-image:${[m.capaManual, m.capa].filter(Boolean).map(u => `url('${esc(u)}')`).join(', ')}"></span>${m.codigoCartucho ? `<span class="cart-codigo">${esc(m.codigoCartucho)}</span>` : ''}</div></div>`;
    return {
      base: `<i class="trava t1"></i><i class="trava t2"></i>${manual}<i class="presilha p1"></i><i class="presilha p2"></i>${cart}`,
      verso: `<i class="trava t1"></i><i class="trava t2"></i>`,
    };
  }

  async function abrirEstojo(slug, origem, direto) {
    if (ocupado) return;
    ocupado = true;
    const j = window.DETONADO_JOGOS[slug], m = MANUAIS[slug];
    atual = { j, m };
    voltarFoco = origem;
    history.replaceState(null, '', `${location.pathname}#manual=${slug}`);
    const palco = document.getElementById('palco'), cena = document.getElementById('palco-cena');
    document.getElementById('palco-controles').hidden = true;
    document.getElementById('palco-escolha').hidden = true;
    palco.hidden = false;
    document.body.classList.add('palco-aberto');
    palco.dataset.plat = m.plataforma;
    const dentro = interior(j, m);
    cena.innerHTML = `
      <div class="estojo" data-plat="${esc(m.plataforma)}" style="--proporcao:${m.plataforma === 'ps5' ? '0.766' : '0.618'}">
        <div class="estojo-base">${dentro.base}</div>
        ${paredes(m, 'base', ' p-base')}
        <div class="estojo-tampa">
          ${paredes(m, 'tampa')}
          <div class="face frente"><img src="${esc(m.capa)}" alt="Capa de ${esc(j.titulo)}"><i class="em-brilho"></i></div>
          <div class="face verso">${dentro.verso}</div>
        </div>
        <i class="estojo-lombada"><i></i><i></i></i>
      </div>`;
    const estojo = cena.querySelector('.estojo');
    requestAnimationFrame(() => palco.classList.add('visivel'));
    document.getElementById('palco-fechar').focus();

    if (direto || reduzir()) {
      cena.querySelector('.estojo').classList.add('sem-animacao');
      estojo.classList.add('aberto');
      await espera(0);
      tirarManual(true);
      ocupado = false;
      return;
    }
    // 1. o estojo sai da estante e vem para o meio
    if (origem) {
      const de = origem.querySelector('.em-caixa').getBoundingClientRect();
      const para = estojo.getBoundingClientRect();
      const s = de.width / para.width;
      const pose = getComputedStyle(estojo).transform;
      estojo.animate([
        { transform: `translate(${de.left + de.width / 2 - (para.left + para.width / 2)}px, ${de.top + de.height / 2 - (para.top + para.height / 2)}px) scale(${s}) rotateX(4deg) rotateY(22deg)` },
        { transform: pose },
      ], { duration: 620, easing: 'cubic-bezier(.2,.75,.25,1)' });
    }
    som('puxar');
    await espera(700);
    // 2. abre a tampa (a dobradiça fica na lombada, à esquerda)
    som('abrir');
    estojo.classList.add('aberto');
    await espera(1050);
    // 3. com o estojo aberto, você escolhe: ler o manual ou pegar a mídia para jogar
    ocupado = false;
    mostrarEscolha();
  }

  // com o estojo aberto, você clica no que quer: no manual para ler, no disco (ou cartucho) para jogar
  function mostrarEscolha() {
    const { j, m } = atual, S = window.DetonadoSessoes;
    const nome = m.plataforma === 'ps5' ? 'disco' : 'cartucho';
    const st = S ? S.situacao(j.slug) : null;
    const cena = document.getElementById('palco-cena');
    const manual = cena.querySelector('.manual-no-grampo');
    const midia = cena.querySelector('.midia');
    // se a mídia está no videogame, o lugar dela no estojo fica vazio (e clicar ali leva até o console)
    const lugar = m.plataforma === 'ps5' ? cena.querySelector('.anel') : cena.querySelector('.suporte-cart');
    if (st && st.noConsole) midia.classList.add('fora');
    const alvoMidia = !st || st.bloqueio ? null : st.noConsole ? lugar : midia;
    const box = document.getElementById('palco-escolha');
    box.innerHTML = `<p class="pe-dica">${!st ? 'Clique no manual para ler.'
      : st.noConsole ? `Clique no manual para ler, ou no lugar do ${nome} para ir até o ${st.console}, onde ele está.`
      : st.bloqueio ? `Clique no manual para ler. ${esc(st.bloqueio)}`
      : `Clique no manual para ler, ou no ${nome} para jogar.`}</p>`;
    box.hidden = false;
    const marcar = (el, rot) => { el.classList.add('escolhivel'); el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', rot); };
    const desmarcar = () => cena.querySelectorAll('.escolhivel').forEach(el => { el.classList.remove('escolhivel'); el.removeAttribute('tabindex'); el.removeAttribute('role'); el.removeAttribute('aria-label'); el.onclick = el.onkeydown = null; });
    const escolher = async qual => {
      if (ocupado) return;
      ocupado = true;
      desmarcar();
      box.hidden = true;
      if (qual === 'manual') { await tirarManual(false); ocupado = false; return; }
      if (qual === 'ir') { ocupado = false; fechar(); await espera(320); S.irAte(j.slug); return; }
      // a mídia sobe do estojo, o palco fecha e ela voa até o videogame
      som('deslizar');
      await midia.animate([{ transform: 'none' }, { transform: 'translateY(-34px) scale(1.04)' }], { duration: reduzir() ? 1 : 420, easing: 'ease-out', fill: 'forwards' }).finished.catch(() => {});
      const de = midia.getBoundingClientRect();
      midia.style.visibility = 'hidden';
      ocupado = false;
      fechar(true);
      await espera(250);
      S.pegar(j.slug, de);
    };
    const ligar = (el, qual, rot) => {
      marcar(el, rot);
      el.onclick = e => { e.stopPropagation(); escolher(qual); };
      el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); escolher(qual); } };
    };
    ligar(manual, 'manual', 'Pegar o manual para ler');
    if (alvoMidia) ligar(alvoMidia, st.noConsole ? 'ir' : 'midia', st.noConsole ? `O ${nome} está no ${st.console}: ir até lá` : `Pegar o ${nome} e jogar`);
    manual.focus({ preventScroll: true });
  }


  function capaManual(j, m, mini) {
    // a arte própria do manual vem primeiro; se o arquivo ainda não existir, fica a capa do estojo por baixo
    const camadas = [m.capaManual, m.capa].filter(Boolean).map(u => `url('${esc(u)}')`).join(', ');
    return `<div class="mn-capa-arte${mini ? ' mini' : ''}" style="background-image:${camadas}"></div>`;
  }

  async function tirarManual(direto) {
    const { j, m } = atual;
    const cena = document.getElementById('palco-cena');
    const estojo = cena.querySelector('.estojo');
    const noGrampo = cena.querySelector('.manual-no-grampo');
    const de = noGrampo.getBoundingClientRect();
    paginas = montar(j, m);
    const box = document.createElement('div');
    box.className = 'livreto';
    box.dataset.plat = m.plataforma;
    box.innerHTML = `<div class="lado esq" id="mn-esq"></div><div class="lado dir" id="mn-dir"></div><div class="unica" id="mn-unica"></div><i class="grampo-livreto g1"></i><i class="grampo-livreto g2"></i>`;
    cena.appendChild(box);
    cena.classList.add('com-livreto');
    livro = box;
    pagAtual = 0;
    desenhar();
    if (!direto) {
      som('deslizar');
      // o manual sobe do grampo e vai para o centro; o estojo vai saindo de cena
      const capa = box.querySelector('.pg[data-n="0"]');
      const para = capa.getBoundingClientRect();
      noGrampo.style.visibility = 'hidden';
      const t0 = getComputedStyle(estojo).transform;
      estojo.animate([{ opacity: 1, transform: t0 }, { opacity: 0, transform: `translateY(40px) scale(.92) ${t0 === 'none' ? '' : t0}` }], { duration: 650, delay: 350, easing: 'ease-in', fill: 'forwards' });
      // sai exatamente do tamanho e da posição em que estava no estojo e cresce aos poucos até a página
      const sx = de.width / para.width, sy = de.height / para.height;
      const dx = de.left - para.left, dy = de.top - para.top;
      await capa.animate([
        { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, transformOrigin: '0 0' },
        { transform: `translate(${dx}px, ${dy - 24}px) scale(${sx}, ${sy}) rotate(-2deg)`, transformOrigin: '0 0', offset: .25 },
        { transform: `translate(${dx * .5}px, ${dy * .5 - 30}px) scale(${(sx + 1) / 2}, ${(sy + 1) / 2}) rotate(-3deg)`, transformOrigin: '0 0', offset: .6 },
        { transform: 'none', transformOrigin: '0 0' },
      ], { duration: 1300, easing: 'ease-in-out' }).finished.catch(() => {});
    }
    estojo.remove();
    box.classList.add('pronto');
    document.getElementById('palco-controles').hidden = false;
    atualizarControles();
  }

  function fechar(semSom) {
    const palco = document.getElementById('palco');
    if (palco.hidden) return;
    if (semSom !== true) som('fechar');
    palco.classList.remove('visivel');
    document.body.classList.remove('palco-aberto');
    history.replaceState(null, '', location.pathname);
    setTimeout(() => {
      palco.hidden = true;
      document.getElementById('palco-cena').innerHTML = '';
      document.getElementById('palco-cena').classList.remove('com-livreto');
      livro = null; atual = null; ocupado = false; virando = false;
      if (voltarFoco) voltarFoco.focus({ preventScroll: true });
    }, reduzir() ? 0 : 300);
  }

  // ---------- o livrinho (mesma técnica da revista: dupla no computador, uma página no celular) ----------
  let paginas = [], pagAtual = 0, virando = false, fila = null;
  const dupla = () => matchMedia('(min-width: 860px)').matches;
  const parDe = i => (i === 0 ? 0 : Math.ceil(i / 2));
  const doPar = k => (k === 0 ? [null, 0] : [2 * k - 1, 2 * k < paginas.length ? 2 * k : null]);
  const totalPares = () => parDe(paginas.length - 1) + 1;

  function htmlPg(i) {
    if (i === null || i === undefined) return '<div class="pg pg-nada" aria-hidden="true"></div>';
    const p = paginas[i];
    const capas = i === 0 || i === paginas.length - 1;
    // como nos livrinhos antigos: cabeçalho corrido com o jogo e a seção, e o número numa aba no canto de fora
    const num = capas ? '' : `<span class="mn-num ${i % 2 ? 'impar' : 'par'}">${dois(i)}</span>`;
    const cab = capas ? '' : `<header class="mn-cab"><span>${esc(atual.m.curto || atual.j.titulo)}</span><span>${esc(p.nome)}</span></header>`;
    return `<article class="pg ${p.cls || ''}" data-n="${i}" aria-label="Página ${i + 1}: ${esc(p.nome)}"><div class="pg-in">${cab}${p.html}</div>${num}</article>`;
  }

  function desenhar() {
    if (!livro) return;
    const esq = livro.querySelector('#mn-esq'), dir = livro.querySelector('#mn-dir'), uni = livro.querySelector('#mn-unica');
    livro.classList.toggle('dupla', dupla());
    if (dupla()) {
      const [l, r] = doPar(parDe(pagAtual));
      esq.innerHTML = htmlPg(l); dir.innerHTML = htmlPg(r); uni.innerHTML = '';
      livro.classList.toggle('fechado-frente', l === null);
      livro.classList.toggle('fechado-tras', r === null);
    } else {
      uni.innerHTML = htmlPg(pagAtual); esq.innerHTML = dir.innerHTML = '';
      livro.classList.remove('fechado-frente', 'fechado-tras');
    }
    atualizarControles();
  }
  matchMedia('(min-width: 860px)').addEventListener('change', desenhar);

  function atualizarControles() {
    if (!livro) return;
    const conta = document.getElementById('mn-conta');
    if (dupla()) {
      const [l, r] = doPar(parDe(pagAtual));
      conta.textContent = l === null ? 'Capa' : r === null ? 'Contracapa' : `Páginas ${l}–${r}`;
      document.getElementById('mn-ant').disabled = parDe(pagAtual) === 0;
      document.getElementById('mn-prox').disabled = parDe(pagAtual) === totalPares() - 1;
    } else {
      conta.textContent = pagAtual === 0 ? 'Capa' : pagAtual === paginas.length - 1 ? 'Contracapa' : `Página ${pagAtual}`;
      document.getElementById('mn-ant').disabled = pagAtual === 0;
      document.getElementById('mn-prox').disabled = pagAtual === paginas.length - 1;
    }
  }

  function andar(d) {
    if (!livro) return;
    if (dupla()) {
      const k = parDe(pagAtual) + d;
      if (k < 0 || k >= totalPares()) return;
      const [l, r] = doPar(k);
      ir(d > 0 ? (l ?? r) : (r ?? l));
    } else ir(pagAtual + d);
  }

  function ir(n) {
    n = Math.max(0, Math.min(paginas.length - 1, n));
    if (virando) { fila = n; return; }
    const de = pagAtual;
    if (dupla() ? parDe(n) === parDe(de) : n === de) return;
    pagAtual = n;
    som('pagina');
    if (reduzir()) { desenhar(); return; }
    virando = true;
    const fim = () => { virando = false; desenhar(); if (fila !== null) { const f = fila; fila = null; if (f !== pagAtual) ir(f); } };
    (dupla() ? virarFolha(parDe(de), parDe(n)) : deslizar(de, n)).then(fim);
  }

  function virarFolha(kDe, kPara) {
    const [l0, r0] = doPar(kDe), [l1, r1] = doPar(kPara);
    const frente = kPara > kDe;
    const esq = livro.querySelector('#mn-esq'), dir = livro.querySelector('#mn-dir');
    esq.innerHTML = htmlPg(frente ? l0 : l1);
    dir.innerHTML = htmlPg(frente ? r1 : r0);
    livro.classList.toggle('fechado-frente', (frente ? l0 : l1) === null);
    livro.classList.toggle('fechado-tras', (frente ? r1 : r0) === null);
    const folha = document.createElement('div');
    folha.className = `folha ${frente ? 'vai' : 'volta'}`;
    folha.innerHTML = `<div class="face frente">${htmlPg(frente ? r0 : l0)}<i class="luz"></i></div><div class="face verso">${htmlPg(frente ? l1 : r1)}<i class="luz"></i></div>`;
    livro.appendChild(folha);
    const ini = 0, ang = frente ? -180 : 180, dur = 680;
    folha.querySelectorAll('.luz').forEach((x, i) => x.animate(i === 0 ? [{ opacity: 0 }, { opacity: .5 }] : [{ opacity: .5 }, { opacity: 0 }], { duration: dur, fill: 'forwards' }));
    return folha.animate([{ transform: `rotateY(${ini}deg)` }, { transform: `rotateY(${ang}deg)` }], { duration: dur, easing: 'ease-in-out', fill: 'forwards' })
      .finished.then(() => folha.remove(), () => folha.remove());
  }

  function deslizar(de, para) {
    const uni = livro.querySelector('#mn-unica');
    const frente = para > de;
    const velha = uni.firstElementChild;
    uni.insertAdjacentHTML('beforeend', htmlPg(para));
    const nova = uni.lastElementChild;
    velha.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${frente ? -50 : 50}%) rotate(${frente ? -5 : 5}deg)`, opacity: 0 }], { duration: 320, fill: 'forwards' });
    return nova.animate([{ transform: `translateX(${frente ? 35 : -35}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }).finished;
  }

  function arrastar(el) {
    let x0 = null, y0 = 0;
    el.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') { x0 = e.clientX; y0 = e.clientY; } });
    el.addEventListener('pointerup', e => {
      if (x0 === null || !livro) return;
      const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) andar(dx < 0 ? 1 : -1);
    });
  }
  // clicar na metade direita/esquerda do livrinho também vira (menos em links)
  document.addEventListener('click', e => {
    if (!livro || !e.target.closest('.livreto') || e.target.closest('a, button')) return;
    const r = livro.getBoundingClientRect();
    andar(e.clientX > r.left + r.width / 2 ? 1 : -1);
  });

  // espera os arquivos dos manuais (carregados depois deste) e desenha
  window.addEventListener('DOMContentLoaded', desenharEstante);
})();

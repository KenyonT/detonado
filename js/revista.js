// DETONADO MENSAL — a revista do mês (e as edições especiais), para folhear.
// O motor fica aqui; cada edição é um arquivo em js/revistas/AAAA-MM.js que chama DetonadoMensal.edicao({...}).
// A lista de edições está em js/revistas/lista.js (a primeira é a mais nova).
// No computador as páginas aparecem aos pares (como a revista aberta na mesa) e viram com uma folha em 3D;
// no celular, uma página por vez, com arrasto para os lados. Setas do teclado, miniaturas e link #p=N.
(function () {
  const { esc, cabecalho, rodape, progresso } = window.Detonado;
  cabecalho();
  rodape();
  const som = () => window.DetonadoSons || {};

  const LISTA = window.DETONADO_MENSAIS || [];
  const pedida = new URLSearchParams(location.search).get('ed');
  const ED = LISTA.some(e => e.ed === pedida) ? pedida : (LISTA[0] && LISTA[0].ed);
  const raiz = document.getElementById('mensal');

  const dois = n => String(n).padStart(2, '0');
  const dataBR = iso => { const [a, m, d] = String(iso).split('-'); return `${d}/${m}/${a}`; };
  // lista de fontes no pé da página
  const fontes = lista => `<p class="pg-fontes"><b>Fontes:</b> ${lista.map(([nome, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(nome)}</a>`).join(' · ')}</p>`;
  const jogos = Object.values(window.DETONADO_JOGOS || {}).sort((a, b) => a.edicao - b.edicao);
  const H = { esc, dois, dataBR, fontes, jogos, progresso, cartas: window.DETONADO_CARTAS || [], detonadores: window.DETONADO_DETONADORES || [] };

  let E = null;          // a edição carregada
  let paginas = [];      // [{ nome, cls, html }]
  let modoDupla = false;
  let atual = 0;         // índice da página (na dupla, a vista é a do par que contém essa página)
  let virando = false, fila = null;
  let posterCanvas = null;

  window.DetonadoMensal = {
    edicao(def) {
      E = def;
      paginas = def.paginas.map(fn => fn(H));
      montar();
    },
  };

  if (!ED) { raiz.innerHTML = '<p class="mensal-vazio">Nenhuma edição no ar ainda.</p>'; return; }
  const info = LISTA.find(e => e.ed === ED);
  const s = document.createElement('script');
  s.src = `js/revistas/${ED}.js?v=${info.v || 1}`;
  s.onerror = () => { raiz.innerHTML = '<p class="mensal-vazio">Não deu para abrir esta edição. Recarregue a página.</p>'; };
  document.body.appendChild(s);

  // ---------- pares de páginas (computador) ----------
  // capa sozinha à direita; depois 2-3, 4-5...; a última sozinha à esquerda se o total for par.
  const parDe = i => (i === 0 ? 0 : Math.ceil(i / 2));
  const paginasDoPar = k => (k === 0 ? [null, 0] : [2 * k - 1, 2 * k < paginas.length ? 2 * k : null]);
  const totalPares = () => parDe(paginas.length - 1) + 1;

  function htmlPagina(i) {
    if (i === null || i === undefined) return '<div class="pg pg-nada" aria-hidden="true"></div>';
    const p = paginas[i];
    const folio = i === 0 || i === paginas.length - 1 || p.poster ? '' : `<span class="pg-folio">${i + 1} · Detonado ${E.especial ? 'Especial' : 'Mensal'} · ${esc(E.mesCurto)}</span>`;
    return `<article class="pg ${p.cls || ''}" data-n="${i}" aria-label="Página ${i + 1}: ${esc(p.nome)}"><div class="pg-in">${p.html}</div>${folio}</article>`;
  }

  function montar() {
    document.title = `${E.titulo} · ${E.mes} | Detonado`;
    raiz.innerHTML = `
      <header class="mensal-topo">
        <div>
          <span class="kicker">${E.especial ? 'Detonado Especial' : `Detonado Mensal · Nº ${dois(E.numero)}`}</span>
          <h1>${esc(E.mes)}</h1>
        </div>
        <label class="mensal-ed">Edição
          <select id="mensal-ed">${LISTA.map(e => `<option value="${esc(e.ed)}"${e.ed === ED ? ' selected' : ''}>${e.especial ? 'Especial' : `Nº ${dois(e.numero)}`} · ${esc(e.mes)}</option>`).join('')}</select>
        </label>
      </header>
      <div class="mesa">
        <div class="livro" id="livro" tabindex="-1">
          <div class="lado esq" id="lado-esq"></div>
          <div class="lado dir" id="lado-dir"></div>
          <div class="unica" id="unica"></div>
        </div>
      </div>
      <nav class="mensal-controles" aria-label="Folhear a revista">
        <button type="button" class="mc-btn" id="mc-ant" aria-label="Página anterior">◀</button>
        <span class="mc-conta" id="mc-conta" aria-live="polite"></span>
        <button type="button" class="mc-btn" id="mc-prox" aria-label="Próxima página">▶</button>
        <button type="button" class="mc-txt" id="mc-paginas" aria-expanded="false" aria-controls="mc-miniaturas">Páginas</button>
        <button type="button" class="mc-txt mc-poster" id="mc-poster">Baixar o pôster</button>
      </nav>
      <div class="mc-miniaturas" id="mc-miniaturas" hidden>
        ${paginas.map((p, i) => `<button type="button" data-ir="${i}"><b>${dois(i + 1)}</b> ${esc(p.nome)}</button>`).join('')}
      </div>
      <p class="mensal-dica">Setas do teclado viram a página. No celular, arraste para os lados.</p>`;

    document.getElementById('mensal-ed').addEventListener('change', e => { location.href = `revista.html?ed=${encodeURIComponent(e.target.value)}`; });
    document.getElementById('mc-ant').addEventListener('click', () => andar(-1));
    document.getElementById('mc-prox').addEventListener('click', () => andar(1));
    const mini = document.getElementById('mc-miniaturas');
    const botMini = document.getElementById('mc-paginas');
    botMini.addEventListener('click', () => {
      mini.hidden = !mini.hidden;
      botMini.setAttribute('aria-expanded', String(!mini.hidden));
    });
    mini.addEventListener('click', e => {
      const b = e.target.closest('[data-ir]'); if (!b) return;
      mini.hidden = true; botMini.setAttribute('aria-expanded', 'false');
      ir(+b.dataset.ir);
    });
    document.getElementById('mc-poster').addEventListener('click', baixarPoster);
    // links internos das páginas (índice): data-ir-pg
    raiz.addEventListener('click', e => {
      const a = e.target.closest('[data-ir-pg]'); if (!a) return;
      e.preventDefault(); ir(+a.dataset.irPg);
    });

    addEventListener('keydown', e => {
      if (e.target.closest('input, select, textarea') || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); andar(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); andar(-1); }
      else if (e.key === 'Home') { e.preventDefault(); ir(0); }
      else if (e.key === 'End') { e.preventDefault(); ir(paginas.length - 1); }
    });
    arrastar(document.getElementById('livro'));

    const mq = matchMedia('(min-width: 900px)');
    const trocarModo = () => { modoDupla = mq.matches; raiz.classList.toggle('dupla', modoDupla); desenhar(); };
    mq.addEventListener('change', trocarModo);
    addEventListener('hashchange', () => { const p = lerHash(); if (p !== null && p !== atual) ir(p); });

    atual = lerHash() ?? 0;
    trocarModo();
    prepararPoster();
    requestAnimationFrame(() => raiz.classList.add('aberta'));
  }

  function lerHash() {
    const m = location.hash.match(/p=(\d+)/);
    if (!m) return null;
    return Math.max(0, Math.min(paginas.length - 1, +m[1] - 1));
  }
  function gravarHash() {
    history.replaceState(null, '', `${location.pathname}${location.search}#p=${atual + 1}`);
  }

  // ---------- desenhar a vista atual ----------
  function desenhar() {
    const esq = document.getElementById('lado-esq'), dir = document.getElementById('lado-dir'), uni = document.getElementById('unica');
    if (modoDupla) {
      const [l, r] = paginasDoPar(parDe(atual));
      esq.innerHTML = htmlPagina(l); dir.innerHTML = htmlPagina(r); uni.innerHTML = '';
      raiz.classList.toggle('so-dir', l === null);
      raiz.classList.toggle('so-esq', r === null);
    } else {
      uni.innerHTML = htmlPagina(atual); esq.innerHTML = ''; dir.innerHTML = '';
      raiz.classList.remove('so-dir', 'so-esq');
    }
    atualizarControles();
  }

  function atualizarControles() {
    const conta = document.getElementById('mc-conta');
    if (modoDupla) {
      const [l, r] = paginasDoPar(parDe(atual)).map(x => (x === null ? null : x + 1));
      conta.textContent = l && r ? `Páginas ${l}–${r} de ${paginas.length}` : `Página ${l || r} de ${paginas.length}`;
    } else conta.textContent = `Página ${atual + 1} de ${paginas.length}`;
    const primeira = modoDupla ? parDe(atual) === 0 : atual === 0;
    const ultima = modoDupla ? parDe(atual) === totalPares() - 1 : atual === paginas.length - 1;
    document.getElementById('mc-ant').disabled = primeira;
    document.getElementById('mc-prox').disabled = ultima;
    const posterAberto = paginas.some((p, i) => p.poster && (modoDupla ? parDe(i) === parDe(atual) : i === atual));
    document.getElementById('mc-poster').classList.toggle('destaque', posterAberto);
    document.querySelectorAll('#mc-miniaturas [data-ir]').forEach(b => {
      const i = +b.dataset.ir;
      b.setAttribute('aria-current', String(modoDupla ? parDe(i) === parDe(atual) : i === atual));
    });
  }

  // ---------- virar ----------
  function andar(dir) {
    if (modoDupla) {
      const k = parDe(atual) + dir;
      if (k < 0 || k >= totalPares()) return;
      const [l, r] = paginasDoPar(k);
      ir(dir > 0 ? (l ?? r) : (r ?? l));
    } else ir(atual + dir);
  }

  function ir(n) {
    n = Math.max(0, Math.min(paginas.length - 1, n));
    if (virando) { fila = n; return; }
    const de = atual;
    const mesmaVista = modoDupla ? parDe(n) === parDe(de) : n === de;
    atual = n;
    gravarHash();
    if (mesmaVista) { atualizarControles(); return; }
    const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
    som().pagina && som().pagina();
    if (reduzir) { desenhar(); return; }
    virando = true;
    const fim = () => {
      virando = false;
      desenhar();
      if (fila !== null) { const f = fila; fila = null; if (f !== atual) ir(f); }
    };
    if (modoDupla) virarFolha(parDe(de), parDe(n)).then(fim);
    else deslizar(de, n).then(fim);
  }

  // folha em 3D: a página da direita gira por cima da dobra (para a frente) ou a da esquerda volta
  function virarFolha(kDe, kPara) {
    const [l0, r0] = paginasDoPar(kDe), [l1, r1] = paginasDoPar(kPara);
    const frente = kPara > kDe;
    const esq = document.getElementById('lado-esq'), dir = document.getElementById('lado-dir');
    // embaixo: o que fica parado e o que vai aparecer
    esq.innerHTML = htmlPagina(frente ? l0 : l1);
    dir.innerHTML = htmlPagina(frente ? r1 : r0);
    raiz.classList.toggle('so-dir', (frente ? l0 : l1) === null);
    raiz.classList.toggle('so-esq', (frente ? r1 : r0) === null);
    const folha = document.createElement('div');
    folha.className = `folha ${frente ? 'vai' : 'volta'}`;
    folha.innerHTML = `<div class="face frente">${htmlPagina(frente ? r0 : l0)}<i class="luz"></i></div><div class="face verso">${htmlPagina(frente ? l1 : r1)}<i class="luz"></i></div>`;
    document.getElementById('livro').appendChild(folha);
    const ang = frente ? -180 : 180;
    const dur = 760;
    const a = folha.animate([
      { transform: 'rotateY(0deg)' },
      { transform: `rotateY(${ang * 0.5}deg) translateZ(1px)`, offset: 0.5 },
      { transform: `rotateY(${ang}deg)` },
    ], { duration: dur, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards' });
    // sombra que corre pela página enquanto ela gira
    folha.querySelectorAll('.luz').forEach((l, i) => l.animate(
      i === 0 ? [{ opacity: 0 }, { opacity: .55 }] : [{ opacity: .55 }, { opacity: 0 }],
      { duration: dur, easing: 'ease-in-out', fill: 'forwards' }));
    return a.finished.then(() => folha.remove(), () => folha.remove());
  }

  // celular: a página sai para o lado e a nova entra
  function deslizar(de, para) {
    const uni = document.getElementById('unica');
    const frente = para > de;
    const velha = uni.firstElementChild;
    uni.insertAdjacentHTML('beforeend', htmlPagina(para));
    const nova = uni.lastElementChild;
    nova.classList.add('entrando');
    const dur = 360;
    velha.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${frente ? -60 : 60}%) rotate(${frente ? -4 : 4}deg)`, opacity: 0 }],
      { duration: dur, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' });
    const a = nova.animate([{ transform: `translateX(${frente ? 40 : -40}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: dur, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
    return a.finished.then(() => { uni.scrollIntoView && window.scrollY > uni.getBoundingClientRect().top + window.scrollY && uni.scrollIntoView({ block: 'start' }); });
  }

  // arrastar com o dedo (só toque; no mouse, selecionar texto continua funcionando)
  function arrastar(el) {
    let x0 = null, y0 = 0, t0 = 0;
    el.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') return; x0 = e.clientX; y0 = e.clientY; t0 = Date.now(); });
    el.addEventListener('pointerup', e => {
      if (x0 === null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4 && Date.now() - t0 < 800) andar(dx < 0 ? 1 : -1);
    });
    el.addEventListener('pointercancel', () => { x0 = null; });
  }

  // ---------- pôster central ----------
  function prepararPoster() {
    if (!E.poster) { document.getElementById('mc-poster').hidden = true; return; }
    posterCanvas = document.createElement('canvas');
    posterCanvas.width = 1800; posterCanvas.height = 1200;
    Promise.resolve(E.poster.desenhar(posterCanvas, H)).then(() => {
      const url = posterCanvas.toDataURL('image/jpeg', .9);
      document.documentElement.style.setProperty('--poster-img', `url("${url}")`);
      raiz.classList.add('poster-pronto');
    });
  }
  function baixarPoster() {
    if (!posterCanvas) return;
    som().toque && som().toque();
    posterCanvas.toBlob(blob => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `detonado-${ED}-poster.png`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, 'image/png');
  }
  window.DetonadoMensal.baixarPoster = baixarPoster;
})();

// DETONADO — página inicial: capa da edição em destaque, sumário e estante com o progresso.
(function () {
  // Conta só o grupo principal (com a platina): troféus extras de DLC/atualização ficam de fora.
  const naPlatina = j => (j.tipo === '100' ? window.Detonado.itens100(j).length : j.trofeus.filter(x => !(j.extras && j.extras[x.id])).length);
  const { progresso, esc, arte, unidade, cabecalho, rodape } = window.Detonado;
  // Outra página (Builds) pode usar a mesma banca: ela monta o HTML da capa e deixa em window.DETONADO_CAPA
  // a lista de revistas já no formato abaixo. Sem isso, a banca é a das edições de guia.
  const CFG = window.DETONADO_CAPA;
  if (!document.getElementById('capa-destaque')) return;
  if (!CFG) { cabecalho(); rodape(); }

  const link = j => `guia.html?jogo=${encodeURIComponent(j.slug)}`;
  const tipoTxt = j => (j.tipo === 'platina' ? 'Guia de platina' : 'Guia de 100%');
  const mes = new Date().toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' }).replace('.', '').toUpperCase();
  // cada revista da banca: o que vai na capa, no miolo ("Nesta edição") e no sumário
  const doGuia = d => ({
    d, edicao: d.edicao, titulo: d.titulo, tituloCurto: d.tituloCurto, cores: d.cores, chamada: d.chamada, recente: d.recente,
    capaLinhas: d.capaLinhas, href: link(d), plataforma: d.plataforma, arte: arte(d, d.cores.b),
    faixa: `${tipoTxt(d)} · do começo ao fim`,
    selo: d.tipo === 'platina' ? 'Platina<br>passo a<br>passo' : '100%<br>completo',
    barras: `${naPlatina(d)} ${unidade(d)}`,
    aria: `Edição ${d.edicao}, ${tipoTxt(d)}: ${d.titulo}`,
    sub: `${tipoTxt(d)} · ${d.plataforma} · ${naPlatina(d)} ${unidade(d)}`,
    miolo: [
      ...(d.roteiro || []).map(r => r.titulo),
      ...(d.checklists || []).slice(0, 4).map(c => `Checklist: ${c.titulo}`),
      d.tipo === 'platina' ? `Os ${naPlatina(d)} troféus, um por um` : `Os ${naPlatina(d)} itens do 100%`,
    ],
  });
  const jogos = CFG ? CFG.itens : Object.values(window.DETONADO_JOGOS || {}).sort((a, b) => b.edicao - a.edicao).map(doGuia);

  // capa: a edição da frente e a pilha por trás. As setas trocam qual fica na frente.
  const capa = document.getElementById('capa-destaque');
  const atras = document.getElementById('capa-atras');
  let atual = 0;
  function montarCapa() {
    const d = jogos[atual];
    capa.href = d.href;
    capa.style.background = d.cores.a;
    capa.setAttribute('aria-label', d.aria);
    capa.innerHTML = `
      <div class="capa-cabeca"><span>${esc(mes)}</span><span>${esc(d.plataforma)}</span><span>R$ 0,00</span></div>
      <div class="num-ed"><small>Nº</small><b>${String(d.edicao).padStart(2, '0')}</b></div>
      <div class="logo-gigante" aria-hidden="true">DETONADO</div>
      <div class="capa-faixa">${esc(d.faixa)}</div>
      <div class="capa-d20">${d.arte}</div>
      ${(d.capaLinhas || []).length ? `<ul class="capa-linhas">${d.capaLinhas.map(([n, t]) => `<li><b>${esc(n)}</b><span>${esc(t)}</span></li>`).join('')}</ul>` : ''}
      <div class="selo">${d.selo}</div>
      <div class="capa-pe">
        ${d.recente ? '<div class="selo-forno" aria-label="Edição recente: pode conter erros"><b>Acesso antecipado</b><small>pode conter erros</small></div>' : ''}
        <h1 class="capa-titulo">${esc(d.titulo)}</h1>
        <p class="capa-chamada">${esc(d.chamada)}</p>
      </div>
      <div class="codigo-barras"><span></span><small>${esc(d.barras)}</small></div>`;
    // As outras edições aparecem por trás, na ordem em que vêm depois da da frente.
    const resto = [];
    for (let k = 1; k < Math.min(jogos.length, 3); k++) resto.push(jogos[(atual + k) % jogos.length]);
    atras.innerHTML = resto.map((j, i) =>
      `<div class="capa-velha" style="--cor:${j.cores.a};--i:${i}"><span>DETONADO</span><small>Nº ${String(j.edicao).padStart(2, '0')} · ${esc(j.tituloCurto || j.titulo)}</small></div>`).join('');
    const pos = document.getElementById('capa-pos');
    if (pos) pos.textContent = `${atual + 1} de ${jogos.length}`;
  }

  // Animação: a capa da frente sai para o lado e a de baixo sobe. Sem animação se a pessoa pediu menos movimento.
  const semMovimento = matchMedia('(prefers-reduced-motion: reduce)');
  let trocando = false;
  function trocar(passo) {
    if (trocando || jogos.length < 2) return;
    atual = (atual + passo + jogos.length) % jogos.length;
    som.troca(passo > 0);
    if (semMovimento.matches) { montarCapa(); return; }
    trocando = true;
    const lado = passo > 0 ? 'dir' : 'esq';
    capa.classList.add('saindo-' + lado);
    setTimeout(() => {
      capa.classList.remove('saindo-' + lado);
      montarCapa();
      capa.classList.add('entrando-' + lado);
      setTimeout(() => { capa.classList.remove('entrando-' + lado); trocando = false; }, 340);
    }, 260);
  }

  if (jogos.length) {
    montarCapa();
    if (jogos.length > 1) {
      const banca = document.querySelector('.banca');
      banca.insertAdjacentHTML('beforeend', `
        <button type="button" class="seta-capa esq" aria-label="Edição de cima" data-passo="-1"><span aria-hidden="true">‹</span></button>
        <button type="button" class="seta-capa dir" aria-label="Ver a edição de baixo" data-passo="1"><span aria-hidden="true">›</span></button>
        <p class="capa-pos" id="capa-pos" aria-live="polite">${atual + 1} de ${jogos.length}</p>`);
      banca.addEventListener('click', e => {
        const b = e.target.closest('[data-passo]');
        if (b) trocar(Number(b.dataset.passo));
      });
      banca.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); trocar(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); trocar(-1); }
      });
      // No celular, arrastar o dedo para o lado também troca.
      let x0 = null;
      capa.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
      capa.addEventListener('touchend', e => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 50) { trocar(dx < 0 ? 1 : -1); capa.dataset.arrastou = '1'; setTimeout(() => delete capa.dataset.arrastou, 400); }
      });
      // Um arrasto não deve abrir o guia.
      capa.addEventListener('click', e => { if (capa.dataset.arrastou) e.preventDefault(); });
    }
  }

  // ---------- abrir a revista ----------
  // Clicar na capa: a revista sai da banca, a capa vira na lombada (como uma página de verdade) e mostra o miolo:
  // à esquerda o verso da capa (um anúncio, como nas revistas da época), à direita o "Nesta edição".
  // Depois a página aproxima e vira o guia. Com menos movimento pedido, o link abre direto.
  const som = window.DetonadoSons || { revista() {}, pagina() {}, troca() {} };
  let abrindo = false;
  const pag = n => String(n).padStart(2, '0');
  function miolo(d) {
    const itens = d.miolo.slice(0, 7);
    return `<div class="rev-cabeca"><b>DETONADO</b><span>Nº ${pag(d.edicao)} · ${esc(d.plataforma)}</span><span>p. 3</span></div>
      <p class="rev-kicker">Nesta edição</p>
      <h2 class="rev-titulo">${esc(d.titulo)}</h2>
      <ol class="rev-indice">${itens.map((t, i) => `<li><span>${esc(t)}</span><i></i><b>${pag(4 + i * 6)}</b></li>`).join('')}</ol>
      ${(d.capaLinhas || []).length ? `<div class="rev-numeros">${d.capaLinhas.map(([n, t]) => `<div><b>${esc(n)}</b><span>${esc(t)}</span></div>`).join('')}</div>` : ''}
      <p class="rev-carta"><b>Carta ao leitor.</b> ${esc(d.chamada)}</p>
      <span class="rev-num">3</span>`;
  }
  function verso(d) {
    return `<div class="rev-anuncio" style="--cor:${d.cores.a}">
        <span class="rev-anuncio-selo">Promoção!</span>
        <b>Assine o<br>Detonado</b>
        <p>12 edições por <s>R$ 59,90</s> <strong>R$ 0,00</strong></p>
        <small>Guias de platina e 100% na sua casa. Ligue já: 0800-DETONA</small>
      </div><span class="rev-num esq">2</span>`;
  }
  async function abrirRevista(e) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || capa.dataset.arrastou) return;
    if (semMovimento.matches || !capa.animate) return;
    e.preventDefault();
    if (abrindo || trocando) return;
    abrindo = true;
    const d = jogos[atual], url = capa.href;
    const r = capa.getBoundingClientRect(), w = r.width, h = r.height;
    const palco = document.createElement('div');
    palco.className = 'revista-palco';
    palco.innerHTML = `<div class="revista-fundo"></div>
      <div class="revista" style="left:${r.left}px;top:${r.top}px;width:${w}px;height:${h}px">
        <div class="rev-pagina rev-dir">${miolo(d)}<span class="rev-sombra"></span></div>
        <div class="rev-folha"><div class="rev-frente"></div><div class="rev-verso rev-pagina">${verso(d)}</div></div>
      </div>`;
    const frente = capa.cloneNode(true);
    frente.removeAttribute('id'); frente.removeAttribute('href'); frente.setAttribute('aria-hidden', 'true');
    palco.querySelector('.rev-frente').appendChild(frente);
    document.body.appendChild(palco);
    capa.style.visibility = 'hidden';
    const rev = palco.querySelector('.revista'), folha = palco.querySelector('.rev-folha');
    const anim = (el, q, ms, x) => el.animate(q, { duration: ms, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards', ...x }).finished;

    // aberta, a lombada fica no meio da tela e a página dupla cabe nela
    const esc2 = Math.min(1.25, (innerWidth - 24) / (2 * w), (innerHeight - 48) / h);
    const dx = innerWidth / 2 - r.left, dy = innerHeight / 2 - (r.top + h / 2);
    const aberta = `translate(${dx}px, ${dy}px) scale(${esc2})`;
    anim(palco.querySelector('.revista-fundo'), [{ opacity: 0 }, { opacity: 1 }], 500);
    // 1. sai da banca
    await anim(rev, [{ transform: 'translate(0, 0) scale(1)' }, { transform: 'translate(0, -8px) scale(1.03)' }], 180);
    // 2. a capa vira enquanto a revista vai para o meio
    setTimeout(() => som.revista(), 420);
    anim(rev, [{ transform: 'translate(0, -8px) scale(1.03)' }, { transform: aberta }], 950);
    anim(palco.querySelector('.rev-sombra'), [{ opacity: .55 }, { opacity: .35, offset: .5 }, { opacity: 0 }], 950);
    await anim(folha, [
      { transform: 'rotateY(0deg)' },
      { transform: 'rotateY(-95deg)', offset: .55 },
      { transform: 'rotateY(-180deg)' },
    ], 950);
    // 3. um tempo para ler o "Nesta edição"
    await new Promise(ok => setTimeout(ok, 650));
    // 4. a página da direita aproxima até encher a tela, e o papel vira a página do guia
    som.pagina();
    const zoom = Math.max(innerWidth / (w * esc2), innerHeight / (h * esc2)) * 1.15;
    sessionStorage.setItem('detonado-abriu', '1');
    anim(palco.querySelector('.revista-fundo'), [{ background: 'rgba(20,18,16,.55)' }, { background: 'var(--papel)' }], 520);
    await anim(rev, [{ transform: aberta }, { transform: `translate(${dx - (w / 2) * esc2 * zoom}px, ${dy}px) scale(${esc2 * zoom})`, opacity: 1, offset: .8 }, { transform: `translate(${dx - (w / 2) * esc2 * zoom}px, ${dy}px) scale(${esc2 * zoom})`, opacity: 0 }], 620, { easing: 'cubic-bezier(.6,0,.4,1)' });
    location.href = url;
  }
  capa.addEventListener('click', abrirRevista);
  // voltando pelo botão do navegador (página guardada em cache): a capa volta ao normal
  addEventListener('pageshow', ev => {
    if (!ev.persisted) return;
    document.querySelectorAll('.revista-palco').forEach(x => x.remove());
    capa.style.visibility = '';
    abrindo = false;
  });

  // sumário
  // Em ordem de edição, para o número da lista bater com o da edição.
  document.getElementById('sumario').innerHTML = [...jogos].reverse().map(j => `
      <li><div><a href="${j.href}"><strong>${esc(j.titulo)}</strong></a>
        <small>${esc(j.sub)}</small></div></li>`).join('') +
    `<li class="em-breve"><div><strong>${CFG ? 'Próxima build' : 'Próxima edição'}</strong><small>Em produção na redação</small></div></li>`;

  if (CFG) return;

  // estante
  function estante() {
    const el = document.getElementById('lista-estante');
    el.innerHTML = jogos.map(({ d: j }) => {
      const p = progresso.percentual(j);
      const cor = p.pct === 100 ? 'var(--platina)' : j.cores.a;
      return `<a class="lombada" href="${link(j)}">
          <div class="anel" style="--p:${p.pct};--cor:${cor}"><b>${p.pct}%</b></div>
          <div><strong>${esc(j.titulo)}</strong><small>${p.feitos} de ${p.total} ${unidade(j)}${p.pct === 100 ? (j.tipo === '100' ? ' · 100%' : ' · PLATINADO') : ''}</small></div>
        </a>`;
    }).join('');
  }
  estante();
  document.addEventListener('detonado:progresso', estante);
})();

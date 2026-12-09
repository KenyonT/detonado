// DETONADO — página inicial: capa da edição em destaque, sumário e estante com o progresso.
(function () {
  // Conta só o grupo principal (com a platina): troféus extras de DLC/atualização ficam de fora.
  const naPlatina = j => (j.tipo === '100' ? window.Detonado.itens100(j).length : j.trofeus.filter(x => !(j.extras && j.extras[x.id])).length);
  const { progresso, esc, arte, unidade, cabecalho, rodape } = window.Detonado;
  cabecalho();
  rodape();

  const jogos = Object.values(window.DETONADO_JOGOS || {}).sort((a, b) => b.edicao - a.edicao);
  const link = j => `guia.html?jogo=${encodeURIComponent(j.slug)}`;
  const tipoTxt = j => (j.tipo === 'platina' ? 'Guia de platina' : 'Guia de 100%');
  const mes = new Date().toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' }).replace('.', '').toUpperCase();

  // capa: a edição da frente e a pilha por trás. As setas trocam qual fica na frente.
  const capa = document.getElementById('capa-destaque');
  const atras = document.getElementById('capa-atras');
  let atual = 0;
  function montarCapa() {
    const d = jogos[atual];
    capa.href = link(d);
    capa.style.background = d.cores.a;
    capa.setAttribute('aria-label', `Edição ${d.edicao}, ${tipoTxt(d)}: ${d.titulo}`);
    capa.innerHTML = `
      <div class="capa-cabeca"><span>${esc(mes)}</span><span>${esc(d.plataforma)}</span><span>R$ 0,00</span></div>
      <div class="num-ed"><small>Nº</small><b>${String(d.edicao).padStart(2, '0')}</b></div>
      <div class="logo-gigante" aria-hidden="true">DETONADO</div>
      <div class="capa-faixa">${esc(tipoTxt(d))} · do começo ao fim</div>
      <div class="capa-d20">${arte(d, d.cores.b)}</div>
      ${(d.capaLinhas || []).length ? `<ul class="capa-linhas">${d.capaLinhas.map(([n, t]) => `<li><b>${esc(n)}</b><span>${esc(t)}</span></li>`).join('')}</ul>` : ''}
      <div class="selo">${d.tipo === 'platina' ? 'Platina<br>passo a<br>passo' : '100%<br>completo'}</div>
      <div class="capa-pe">
        <h1 class="capa-titulo">${esc(d.titulo)}</h1>
        <p class="capa-chamada">${esc(d.chamada)}</p>
      </div>
      <div class="codigo-barras"><span></span><small>${naPlatina(d)} ${unidade(d)}</small></div>`;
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

  // sumário
  // Em ordem de edição, para o número da lista bater com o da edição.
  document.getElementById('sumario').innerHTML = [...jogos].reverse().map(j => `
      <li><div><a href="${link(j)}"><strong>${esc(j.titulo)}</strong></a>
        <small>${esc(tipoTxt(j))} · ${esc(j.plataforma)} · ${naPlatina(j)} ${unidade(j)}</small></div></li>`).join('') +
    `<li class="em-breve"><div><strong>Próxima edição</strong><small>Em produção na redação</small></div></li>`;

  // estante
  function estante() {
    const el = document.getElementById('lista-estante');
    el.innerHTML = jogos.map(j => {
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

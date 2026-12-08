// DETONADO — página inicial: capa da edição em destaque, sumário e estante com o progresso.
(function () {
  // Conta só o grupo principal (com a platina): troféus extras de DLC/atualização ficam de fora.
  const naPlatina = j => j.trofeus.filter(x => !(j.extras && j.extras[x.id])).length;
  const { progresso, esc, d20, cabecalho, rodape } = window.Detonado;
  cabecalho();
  rodape();

  const jogos = Object.values(window.DETONADO_JOGOS || {}).sort((a, b) => b.edicao - a.edicao);
  const link = j => `guia.html?jogo=${encodeURIComponent(j.slug)}`;
  const tipoTxt = j => (j.tipo === 'platina' ? 'Guia de platina' : 'Guia de 100%');
  const mes = new Date().toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' }).replace('.', '').toUpperCase();

  // capa
  const destaque = jogos[0];
  const capa = document.getElementById('capa-destaque');
  if (destaque) {
    capa.href = link(destaque);
    capa.style.background = destaque.cores.a;
    capa.setAttribute('aria-label', `${tipoTxt(destaque)}: ${destaque.titulo}`);
    capa.innerHTML = `
      <div class="capa-cabeca"><span>Nº ${String(destaque.edicao).padStart(2, '0')} · ${esc(mes)}</span><span>${esc(destaque.plataforma)} · R$ 0,00</span></div>
      <div class="logo-gigante" aria-hidden="true">DETONADO</div>
      <div class="capa-d20">${d20(destaque.cores.b)}</div>
      <div class="selo">${destaque.tipo === 'platina' ? 'Platina<br>passo a<br>passo' : '100%<br>completo'}</div>
      <h1 class="capa-titulo">${esc(destaque.titulo)}</h1>
      <p class="capa-chamada">${esc(destaque.chamada)}</p>
      <div class="codigo-barras"><span></span>${esc(tipoTxt(destaque))} · ${naPlatina(destaque)} troféus</div>`;
  }

  // sumário
  document.getElementById('sumario').innerHTML = jogos.map(j => `
      <li><div><a href="${link(j)}"><strong>${esc(j.titulo)}</strong></a>
        <small>${esc(tipoTxt(j))} · ${esc(j.plataforma)} · ${naPlatina(j)} troféus</small></div></li>`).join('') +
    `<li class="em-breve"><div><strong>Próxima edição</strong><small>Em produção na redação</small></div></li>`;

  // estante
  function estante() {
    const el = document.getElementById('lista-estante');
    el.innerHTML = jogos.map(j => {
      const p = progresso.percentual(j);
      const cor = p.pct === 100 ? 'var(--platina)' : j.cores.a;
      return `<a class="lombada" href="${link(j)}">
          <div class="anel" style="--p:${p.pct};--cor:${cor}"><b>${p.pct}%</b></div>
          <div><strong>${esc(j.titulo)}</strong><small>${p.feitos} de ${p.total} troféus${p.pct === 100 ? ' · PLATINADO' : ''}</small></div>
        </a>`;
    }).join('');
  }
  estante();
  document.addEventListener('detonado:progresso', estante);
})();

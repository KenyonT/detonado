// DETONADO — progresso local, cabeçalho, conta e utilidades compartilhadas pelas páginas.
(function () {
  const CHAVE = 'detonado-progresso-v1';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- progresso ----------
  // Formato: { jogos: { slug: { t: { trofeuId: timestamp }, c: { checkId: 1 } } }, atualizado: ms }
  function ler() {
    try {
      const d = JSON.parse(localStorage.getItem(CHAVE));
      if (d && typeof d === 'object' && d.jogos) return d;
    } catch (e) { /* progresso corrompido: começa do zero */ }
    return { jogos: {}, atualizado: 0 };
  }
  let estado = ler();
  function salvar(origem) {
    estado.atualizado = Date.now();
    localStorage.setItem(CHAVE, JSON.stringify(estado));
    document.dispatchEvent(new CustomEvent('detonado:progresso', { detail: { origem: origem || 'local' } }));
  }
  function jogo(slug) {
    if (!estado.jogos[slug]) estado.jogos[slug] = { t: {}, c: {} };
    const j = estado.jogos[slug];
    j.t = j.t || {}; j.c = j.c || {};
    return j;
  }
  // Ids dos itens que contam para o 100% (grupos marcados como extra ficam de fora).
  const itens100 = dados => (dados.objetivos || []).filter(g => !g.extra).flatMap(g => g.itens.map(i => i[0]));
  const progresso = {
    chave: CHAVE,
    estado: () => estado,
    trofeus: slug => jogo(slug).t,
    checks: slug => jogo(slug).c,
    temTrofeu: (slug, id) => !!jogo(slug).t[id],
    alternarTrofeu(slug, id) {
      const t = jogo(slug).t;
      if (t[id]) delete t[id]; else t[id] = Date.now();
      salvar();
      return !!t[id];
    },
    marcarTrofeu(slug, id, quando) { jogo(slug).t[id] = quando || Date.now(); salvar(); },
    alternarCheck(slug, id, valor) {
      const c = jogo(slug).c;
      if (valor) c[id] = 1; else delete c[id];
      salvar();
    },
    // Usado pela sincronização: troca o estado inteiro sem disparar envio de volta.
    substituir(novo, origem) {
      estado = novo && novo.jogos ? novo : { jogos: {}, atualizado: 0 };
      localStorage.setItem(CHAVE, JSON.stringify(estado));
      document.dispatchEvent(new CustomEvent('detonado:progresso', { detail: { origem: origem || 'nuvem' } }));
    },
    // Mescla dois estados: troféus ficam com a data mais antiga, checklists são unidos.
    mesclar(a, b) {
      const out = { jogos: {}, atualizado: Math.max(a.atualizado || 0, b.atualizado || 0) };
      const slugs = new Set([...Object.keys(a.jogos || {}), ...Object.keys(b.jogos || {})]);
      slugs.forEach(s => {
        const ja = (a.jogos || {})[s] || {}, jb = (b.jogos || {})[s] || {};
        const t = { ...(ja.t || {}) };
        Object.entries(jb.t || {}).forEach(([k, v]) => { t[k] = t[k] ? Math.min(t[k], v) : v; });
        out.jogos[s] = { t, c: { ...(ja.c || {}), ...(jb.c || {}) } };
      });
      return out;
    },
    percentual(dados) {
      // Guia de 100%: conta os itens marcados nos grupos de objetivos (grupos extra ficam de fora).
      if (dados.tipo === '100') {
        const ids = itens100(dados);
        const c = jogo(dados.slug).c;
        const feitos = ids.filter(id => c[id]).length;
        return { feitos, total: ids.length, pct: ids.length ? Math.floor((feitos / ids.length) * 100) : 0 };
      }
      // Só o grupo principal (com a platina) entra na conta; troféus extras ficam de fora.
      const lista = dados.trofeus.filter(x => !(dados.extras && dados.extras[x.id]));
      const total = lista.length;
      const t = jogo(dados.slug).t;
      const feitos = lista.filter(x => t[x.id]).length;
      return { feitos, total, pct: total ? Math.round((feitos / total) * 100) : 0 };
    },
  };
  window.addEventListener('storage', e => {
    if (e.key === CHAVE) { estado = ler(); document.dispatchEvent(new CustomEvent('detonado:progresso', { detail: { origem: 'aba' } })); }
  });

  // ---------- arte: D20 desenhado à mão em SVG ----------
  const d20 = (cor = '#ffd400', tinta = '#141210') => `
    <svg viewBox="0 0 200 220" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <g stroke="${tinta}" stroke-width="5" stroke-linejoin="round">
        <polygon points="100,6 188,58 188,162 100,214 12,162 12,58" fill="${cor}"/>
        <polygon points="100,52 152,142 48,142" fill="#fff"/>
        <polyline points="100,6 100,52 12,58 48,142 12,162 100,214 152,142 188,162 188,58 100,52" fill="none"/>
        <line x1="48" y1="142" x2="100" y2="214"/><line x1="152" y1="142" x2="100" y2="214"/>
        <line x1="152" y1="142" x2="188" y2="58"/><line x1="48" y1="142" x2="12" y2="58"/>
      </g>
      <text x="100" y="128" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="46" fill="${tinta}">20</text>
    </svg>`;

  // ---------- arte: Triforce, para as edições de Zelda ----------
  const triforce = (cor = '#e8b923', tinta = '#141210') => `
    <svg viewBox="0 0 200 180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <g stroke="${tinta}" stroke-width="5" stroke-linejoin="round" fill="${cor}">
        <polygon points="100,8 146,90 54,90"/>
        <polygon points="54,90 100,172 8,172"/>
        <polygon points="146,90 192,172 100,172"/>
      </g>
    </svg>`;
  const arte = (j, cor) => (j.arte === 'triforce' ? triforce : d20)(cor);
  // Como chamar o que se conta: troféus num guia de platina, itens num guia de 100%.
  const unidade = j => (j.tipo === '100' ? 'itens' : 'troféus');

  // ---------- toast ----------
  function aviso(msg, ms = 2600) {
    const el = document.createElement('div');
    el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), ms);
  }

  // ---------- cabeçalho ----------
  function cabecalho() {
    const topo = document.createElement('header');
    topo.className = 'topo';
    topo.innerHTML = `
      <a class="marca" href="./" aria-label="Detonado, página inicial"><b>DETONA</b><i>DO</i></a>
      <nav aria-label="Seções"><a href="./#edicoes">Edições</a><a href="fitas.html" class="nav-fitas">Fitas</a><a href="./#estante">Minha estante</a><a href="./#manifesto">Sobre</a></nav>
      <span class="espaco"></span>
      <button class="conta-btn" type="button" data-status="local"><span class="bolinha"></span><span class="txt">Entrar</span></button>`;
    document.body.prepend(topo);
    topo.querySelector('.conta-btn').addEventListener('click', () => window.DetonadoConta && window.DetonadoConta.abrir());
    return topo;
  }

  function rodape() {
    const f = document.createElement('footer');
    f.className = 'rodape';
    f.innerHTML = `<span>DETONADO · guias de platina e 100% · feito por fã, sem afiliação com editoras ou estúdios</span>
      <span>Os troféus listados são só os oficiais. Nada de conquista inventada.</span>`;
    document.body.appendChild(f);
  }

  window.Detonado = { progresso, esc, d20, triforce, arte, unidade, itens100, aviso, cabecalho, rodape };
})();

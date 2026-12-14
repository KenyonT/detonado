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
    // sessões de jogo: s = [[início, fim], ...] em ms; sa = início da sessão em andamento
    sessoes: slug => (jogo(slug).s || []).slice(),
    sessaoAtiva: slug => jogo(slug).sa || null,
    comecarSessao(slug) { const j = jogo(slug); if (!j.sa) { j.sa = Date.now(); salvar(); } return j.sa; },
    pararSessao(slug) {
      const j = jogo(slug);
      if (!j.sa) return null;
      const sessao = [j.sa, Date.now()];
      (j.s = j.s || []).push(sessao);
      delete j.sa;
      salvar();
      return sessao;
    },
    apagarSessao(slug, inicio) { const j = jogo(slug); j.s = (j.s || []).filter(x => x[0] !== inicio); salvar(); },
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
        // sessões: junta as duas listas (a mesma sessão tem o mesmo início); a em andamento fica com o início mais antigo
        const ses = new Map([...(ja.s || []), ...(jb.s || [])].map(x => [x[0], x]));
        if (ses.size) out.jogos[s].s = [...ses.values()].sort((x, y) => x[0] - y[0]);
        const sa = [ja.sa, jb.sa].filter(Boolean);
        if (sa.length) out.jogos[s].sa = Math.min(...sa);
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
  // ---------- arte: gema lapidada, para Path of Exile ----------
  const gema = (cor = '#d9a441', tinta = '#141210') => `
    <svg viewBox="0 0 200 200" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <g stroke="${tinta}" stroke-width="5" stroke-linejoin="round">
        <polygon points="56,22 144,22 188,74 100,190 12,74" fill="${cor}"/>
        <polygon points="56,22 80,74 12,74" fill="#fff"/>
        <polygon points="80,74 120,74 100,190" fill="#fff" fill-opacity=".55"/>
        <polyline points="12,74 188,74" fill="none"/>
        <polyline points="56,22 80,74 100,22 120,74 144,22" fill="none"/>
        <polyline points="80,74 100,190 120,74" fill="none"/>
      </g>
    </svg>`;
  // ---------- arte: olho de Deadeye, para builds de gelo de arqueiro (Ice Shot Deadeye) ----------
  // No desenho do símbolo da ascendência: olho amendoado, íris em anel duplo e um retículo de mira que atravessa tudo.
  // No centro da mira, no lugar do ponto, um floco de gelo.
  // A margem à direita do viewBox evita que a capa (que deixa a arte vazar pela borda) corte o canto do olho.
  const olho = (cor = '#7fd6ff', tinta = '#141210') => {
    const braco = '<path d="M100,100 V84 M100,91 L94,86 M100,91 L106,86"/>';
    const floco = [0, 60, 120, 180, 240, 300].map(a => `<g transform="rotate(${a} 100 100)">${braco}</g>`).join('');
    const cruz = 'M100,0 V78 M100,122 V200 M22,100 H78 M122,100 H178';
    return `
    <svg viewBox="-4 0 240 200" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path d="M4,100 Q100,8 196,100 Q100,192 4,100 Z" fill="#eefaff" stroke="${tinta}" stroke-width="7" stroke-linejoin="round"/>
      <circle cx="100" cy="100" r="44" fill="${cor}" stroke="${tinta}" stroke-width="7"/>
      <path d="M118,62 A40,40 0 0 1 118,138" fill="none" stroke="${tinta}" stroke-width="4" stroke-linecap="round"/>
      <path d="M78,68 A36,36 0 0 0 80,134" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-opacity=".8"/>
      <path d="${cruz}" stroke="${tinta}" stroke-width="9" stroke-linecap="round"/>
      <path d="${cruz}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <circle cx="100" cy="100" r="22" fill="${tinta}" stroke="#fff" stroke-width="3"/>
      <g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${floco}</g>
    </svg>`;
  };
  // ---------- arte: armadilha de gelo, para builds de traps (Shadow Infiltrator) ----------
  // Disco de armadilha com dentes de aço em volta, anel de rebites e um floco de gelo no miolo (Freezing Trap).
  const armadilha = (cor = '#b8f0e0', tinta = '#141210') => {
    const dente = '<polygon points="88,32 100,4 112,32"/>';
    const dentes = Array.from({ length: 10 }, (_, i) => `<g transform="rotate(${i * 36} 100 100)">${dente}</g>`).join('');
    const rebites = Array.from({ length: 10 }, (_, i) => `<circle cx="100" cy="42" r="4" transform="rotate(${18 + i * 36} 100 100)"/>`).join('');
    const braco = '<path d="M100,100 V66 M100,84 L88,74 M100,84 L112,74 M100,72 L92,65 M100,72 L108,65"/>';
    const floco = [0, 60, 120, 180, 240, 300].map(a => `<g transform="rotate(${a} 100 100)">${braco}</g>`).join('');
    return `
    <svg viewBox="-4 0 240 200" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <g fill="#e4e8ea" stroke="${tinta}" stroke-width="5" stroke-linejoin="round">${dentes}</g>
      <circle cx="100" cy="100" r="70" fill="${cor}" stroke="${tinta}" stroke-width="6"/>
      <g fill="${tinta}">${rebites}</g>
      <circle cx="100" cy="100" r="48" fill="${tinta}"/>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <g stroke="#fff" stroke-width="5">${floco}</g>
      </g>
      <circle cx="100" cy="100" r="7" fill="${cor}" stroke="#fff" stroke-width="3"/>
    </svg>`;
  };
  const ARTES = { triforce, gema, olho, armadilha };
  const arte = (j, cor) => (ARTES[j.arte] || d20)(cor);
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
      <nav aria-label="Seções"><a href="./#edicoes">Edições</a><a href="jogos.html" class="nav-jogos">Jogos</a><a href="revista.html" class="nav-revista">Revista</a><a href="fitas.html" class="nav-fitas">Fitas</a><a href="builds.html" class="nav-builds">Builds</a><a href="secoes.html" class="nav-secoes">Seções</a><a href="./#estante">Minha estante</a><a href="./#manifesto">Sobre</a></nav>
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

  // ---------- versão nova no ar ----------
  // O GitHub Pages deixa o navegador guardar cada página por 10 minutos, e cada endereço (guia.html?jogo=...) tem a
  // sua cópia. Ao abrir, a página baixa a si mesma direto do servidor e compara os arquivos ?v= que ela carrega:
  // se mudou algum, ela se recarrega uma vez, já com a versão nova. Não há número de versão para manter à mão.
  const ENDERECO = location.href; // guardado antes de o guia trocar o endereço da barra
  const refs = html => new Set((html.match(/(?:src|href)="[^"]*\?v=\d+[^"]*"/g) || []).map(x => x.replace(/^(?:src|href)="|"$/g, '')));
  function conferirVersao() {
    if (!window.fetch || location.protocol === 'file:') return;
    const atuais = new Set([...document.querySelectorAll('script[src], link[href]')]
      .map(el => el.getAttribute('src') || el.getAttribute('href')).filter(u => /\?v=\d+/.test(u)));
    // cache: 'reload' busca no servidor e já atualiza a cópia guardada; o recarregamento usa essa cópia nova
    fetch(ENDERECO.split('#')[0], { cache: 'reload', credentials: 'same-origin' })
      .then(r => (r.ok ? r.text() : null))
      .then(html => {
        if (!html) return;
        const novas = [...refs(html)];
        if (!novas.length || novas.every(u => atuais.has(u))) return;
        const marca = novas.sort().join('|');
        // só uma vez por versão: se mesmo assim não vier a nova, não fica recarregando em volta
        try {
          if (sessionStorage.getItem('detonado-recarregou') === marca) return;
          sessionStorage.setItem('detonado-recarregou', marca);
        } catch (e) { return; }
        // a pessoa já começou a mexer (marcou um passo, abriu a revista): não recarrega no meio, só avisa
        if (navigator.userActivation && navigator.userActivation.hasBeenActive) {
          const el = document.createElement('div');
          el.className = 'toast versao-nova'; el.setAttribute('role', 'status');
          el.innerHTML = 'Saiu uma versão nova do Detonado. <button type="button">Atualizar</button>';
          el.querySelector('button').onclick = () => location.reload();
          document.body.appendChild(el);
          return;
        }
        location.reload();
      })
      .catch(() => { /* sem rede: segue com o que tem */ });
  }
  if (document.readyState === 'complete') setTimeout(conferirVersao, 0);
  else addEventListener('load', () => setTimeout(conferirVersao, 0));

  window.Detonado = { progresso, esc, d20, triforce, gema, olho, armadilha, arte, unidade, itens100, aviso, cabecalho, rodape };
})();

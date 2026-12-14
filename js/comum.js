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
  // A margem à direita do viewBox evita que a capa (que deixa a arte vazar pela borda) corte o canto do olho.
  // Olho amendoado de pálpebra afiada e sobrancelha franzida de quem mira; no centro da pupila, um floco de gelo.
  const olho = (cor = '#7fd6ff', tinta = '#141210') => {
    const braco = '<path d="M100,104 V84 M100,93 L93,87 M100,93 L107,87"/>';
    const floco = [0, 60, 120, 180, 240, 300].map(a => `<g transform="rotate(${a} 100 104)">${braco}</g>`).join('');
    const raios = Array.from({ length: 16 }, (_, i) => `<line x1="100" y1="66" x2="100" y2="76" transform="rotate(${i * 22.5} 100 104)"/>`).join('');
    return `
    <svg viewBox="-4 0 240 200" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path d="M14,52 L104,30 L186,50 L176,60 L104,44 L22,62 Z" fill="${tinta}"/>
      <path d="M8,104 Q100,22 192,98 L200,82 Q104,12 8,104 Z" fill="${tinta}"/>
      <path d="M8,104 Q100,22 192,98 Q100,186 8,104 Z" fill="#fff" stroke="${tinta}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="100" cy="104" r="40" fill="${cor}" stroke="${tinta}" stroke-width="5"/>
      <g stroke="${tinta}" stroke-width="2" stroke-opacity=".45">${raios}</g>
      <circle cx="100" cy="104" r="25" fill="${tinta}"/>
      <g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${floco}</g>
      <ellipse cx="82" cy="86" rx="7" ry="4.5" fill="#fff" transform="rotate(-35 82 86)"/>
      <path d="M8,104 Q100,22 192,98" fill="none" stroke="${tinta}" stroke-width="9" stroke-linecap="round"/>
      <path d="M40,138 L32,150 M70,152 L66,166 M130,152 L134,166 M160,138 L168,150" stroke="${tinta}" stroke-width="5" stroke-linecap="round"/>
    </svg>`;
  };
  const ARTES = { triforce, gema, olho };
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

  window.Detonado = { progresso, esc, d20, triforce, gema, olho, arte, unidade, itens100, aviso, cabecalho, rodape };
})();

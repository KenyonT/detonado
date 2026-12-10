// DETONADO — Fitas: coleções de um jogo (Heart Pieces, tieflings para salvar...) em fitas de vídeo VHS.
// Cada cena pode ter um vídeo (YouTube ou arquivo .mp4), que passa na TV do topo.
// Cada fita marca o progresso no mesmo lugar do guia do jogo, então o check vale nos dois.
(function () {
  const { progresso, esc, cabecalho, rodape } = window.Detonado;
  cabecalho();
  rodape();

  const FITAS = window.DETONADO_FITAS || [];
  const JOGOS = window.DETONADO_JOGOS || {};
  const raiz = document.getElementById('fitas');
  const PREF = 'detonado-pref-fita';
  let filtro = 'todas';
  let cena = null; // id da cena que está passando na TV
  let atual = (FITAS.find(f => f.id === new URLSearchParams(location.search).get('fita'))
    || FITAS.find(f => f.id === localStorage.getItem(PREF)) || FITAS[0] || {}).id;

  const idsDe = f => f.grupos.flatMap(g => g.itens.map(i => i.id));
  const feitos = (f, ids) => { const c = progresso.checks(f.jogo); return ids.filter(id => c[id]).length; };
  const dois = n => String(n).padStart(2, '0');

  // A fita: o rolo da esquerda esvazia e o da direita enche conforme o progresso.
  function k7(f, grande) {
    const ids = idsDe(f), p = ids.length ? feitos(f, ids) / ids.length : 0;
    return `<div class="k7${grande ? ' k7-grande' : ''}" style="--k7a:${f.cores.a};--k7b:${f.cores.b};--p:${p.toFixed(3)}" aria-hidden="true">
      <span class="k7-parafuso p1"></span><span class="k7-parafuso p2"></span><span class="k7-parafuso p3"></span><span class="k7-parafuso p4"></span>
      <div class="k7-etiqueta">
        <span class="k7-lado">VHS</span>
        <span class="k7-titulo">${esc(f.titulo)}</span>
        <span class="k7-sub">${esc(f.subtitulo)}</span>
        <span class="k7-min">${ids.length} cenas</span>
      </div>
      <div class="k7-janela"><span class="k7-rolo esq"></span><span class="k7-rolo dir"></span></div>
      <div class="k7-base"><i></i><i></i><i></i><i></i></div>
    </div>`;
  }

  function prateleira() {
    return FITAS.map(f => {
      const ids = idsDe(f), n = feitos(f, ids);
      return `<a class="estojo${f.id === atual ? ' na-vez' : ''}" href="?fita=${esc(f.id)}" data-fita="${esc(f.id)}" ${f.id === atual ? 'aria-current="true"' : ''}>
        ${k7(f)}
        <span class="estojo-txt"><b>${esc(f.titulo)}</b> <span>${esc(f.subtitulo)}</span> <span class="contador">${n}/${ids.length}</span></span>
      </a>`;
    }).join('');
  }

  function faixa(f, it, n, c) {
    const feito = !!c[it.id];
    if (filtro === 'faltando' && feito) return '';
    return `<li id="f-${esc(it.id)}" class="${feito ? 'feito' : ''}">
      <label>
        <input type="checkbox" data-check="${esc(it.id)}" ${feito ? 'checked' : ''} aria-label="${esc(it.nome)}">
        <span class="faixa-n" aria-hidden="true">${dois(n)}</span>
        <span class="faixa-txt">
          <span class="faixa-linha"><b>${esc(it.nome)}</b>${it.video ? ` <button type="button" class="play" data-play="${esc(it.id)}" aria-label="Assistir: ${esc(it.nome)}">▶ Assistir</button>` : ''}${(it.tags || []).filter(Boolean).map(t => ` <span class="tag">${esc(t)}</span>`).join('')}</span>
          ${it.texto ? `<span class="faixa-como">${esc(it.texto)}</span>` : ''}
          ${it.linhas ? `<span class="faixa-atos">${it.linhas.map(([r, t]) => `<span><i>${esc(r)}</i> ${esc(t)}</span>`).join('')}</span>` : ''}
          ${it.alerta ? `<span class="faixa-alerta">${esc(it.alerta)}</span>` : ''}
        </span>
      </label>
    </li>`;
  }

  // Endereço do vídeo: YouTube (com tempo de início, ?t=90) ou um arquivo de vídeo do próprio site.
  function tela(it) {
    const v = it && it.video;
    if (!v) return `<div class="tv-chiado"><b>Sem sinal</b><span>${it ? 'O vídeo desta cena ainda não foi gravado.' : 'Escolha uma cena com ▶ para assistir.'}</span></div>`;
    const yt = v.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    if (yt) {
      const t = (v.match(/[?&]t=(\d+)/) || [])[1];
      return `<iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0${t ? '&start=' + t : ''}" title="${esc(it.nome)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
    }
    return `<video src="${esc(v)}" controls preload="metadata" playsinline></video>`;
  }

  const fitaAtual = () => FITAS.find(x => x.id === atual);
  const itemDaCena = f => (cena === 'fita' ? { nome: f.titulo, video: f.video } : f.grupos.flatMap(g => g.itens).find(i => i.id === cena));
  // A TV só é trocada quando muda a cena: marcar um check não reinicia o vídeo.
  function ligarTV() {
    const f = fitaAtual(); if (!f) return;
    document.getElementById('tv-tela').innerHTML = tela(itemDaCena(f));
    const n = f.grupos.flatMap(g => g.itens).findIndex(i => i.id === cena) + 1;
    document.getElementById('tv-canal').textContent = cena === 'fita' ? 'AV' : 'CH ' + dois(Math.max(1, n));
  }

  // Partes que mudam com o progresso: a fita (rolos), o painel de informações e a lista de cenas.
  function info(f) {
    const J = JOGOS[f.jogo];
    const ids = idsDe(f), n = feitos(f, ids);
    return `<span class="kicker">No videocassete · ${esc(f.subtitulo)}</span>
      <h2>${esc(f.titulo)}</h2>
      <p>${esc(f.intro)}</p>
      <div class="deck-barra" role="progressbar" aria-valuemin="0" aria-valuemax="${ids.length}" aria-valuenow="${n}" aria-label="Progresso da fita"><span style="width:${ids.length ? (n / ids.length) * 100 : 0}%"></span></div>
      <p class="deck-num"><b>${n}</b> de ${ids.length} ${n === ids.length ? '· fita completa!' : ''}</p>
      ${f.video ? `<p><button type="button" class="play grande" data-play="fita">▶ Assistir a fita inteira</button></p>` : ''}
      <p class="deck-links">${J ? `<a href="guia.html?jogo=${esc(f.jogo)}">Abrir a edição nº ${dois(J.edicao)}</a>` : ''}${f.trofeu ? ` · Troféu: <a href="${esc(f.trofeu[1])}">${esc(f.trofeu[0])}</a>` : ''}</p>`;
  }
  function lista(f) {
    const c = progresso.checks(f.jogo);
    let num = 0;
    return `<div class="filtros" role="group" aria-label="Filtrar cenas">
        <button type="button" data-filtro="todas" aria-pressed="${filtro === 'todas'}">Todas</button>
        <button type="button" data-filtro="faltando" aria-pressed="${filtro === 'faltando'}">Só o que falta</button>
        <span class="pula">${f.grupos.map((g, gi) => `<a href="#g-${gi}">${esc(g.titulo)}</a>`).join('')}</span>
      </div>
      ${f.grupos.map((g, gi) => {
        const gIds = g.itens.map(i => i.id);
        const itens = g.itens.map(it => faixa(f, it, ++num, c)).join('');
        return `<section class="lado" id="g-${gi}">
          <h3>${esc(g.titulo)} <span class="contador">${feitos(f, gIds)}/${gIds.length}</span></h3>
          ${itens ? `<ol class="faixas checks">${itens}</ol>` : '<p class="grupo-nota">Tudo marcado.</p>'}
        </section>`;
      }).join('')}
      <p class="fontes">Fontes: ${f.fontes.map(([nome, u]) => `<a href="${esc(u)}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${esc(nome)}</a>`).join(' · ')}</p>`;
  }
  function atualizar() {
    const f = fitaAtual(); if (!f) return;
    document.getElementById('prateleira').innerHTML = prateleira();
    const df = document.getElementById('deck-fita');
    df.innerHTML = k7(f, true); df.classList.toggle('tocando', !!cena);
    document.getElementById('deck-info').innerHTML = info(f);
    document.getElementById('lista-fita').innerHTML = lista(f);
  }

  // Esqueleto: desenhado uma vez (e de novo só ao trocar de fita). A TV fica fixa dentro dele.
  function desenhar() {
    const f = fitaAtual();
    raiz.innerHTML = `
      <section class="secao fitas-topo">
        <span class="kicker">Videolocadora do Detonado</span>
        <h1>Fitas de <em>vídeo</em></h1>
        <p class="linha-fina">As revistas contam a história; as fitas mostram onde está cada coisa. Cada fita é uma coleção do jogo, cena por cena: aperte ▶ para ver o vídeo e marque o que já pegou. O que você marca aqui marca também no guia.</p>
        <div class="prateleira" id="prateleira"></div>
      </section>
      <section class="secao toca-fitas" id="toca-fitas">${f ? `
        <div class="deck">
          <div class="deck-tv">
            <div class="tv"><div class="tv-tela" id="tv-tela"></div>
              <div class="tv-painel"><span class="tv-canal" id="tv-canal"></span><span class="tv-luz"></span></div></div>
            <div class="deck-fita" id="deck-fita"></div>
          </div>
          <div class="deck-info" id="deck-info" aria-live="polite"></div>
        </div>
        <div id="lista-fita"></div>` : '<p>Nenhuma fita ainda.</p>'}</section>`;
    if (!f) return;
    document.title = `${f.titulo}: fitas | Detonado`;
    ligarTV(); atualizar();
  }

  raiz.addEventListener('click', e => {
    const a = e.target.closest('[data-fita]');
    if (a) {
      e.preventDefault();
      atual = a.dataset.fita; filtro = 'todas'; cena = null;
      localStorage.setItem(PREF, atual);
      history.replaceState(null, '', '?fita=' + atual);
      desenhar();
      document.getElementById('toca-fitas').scrollIntoView({ block: 'start' });
      return;
    }
    const pl = e.target.closest('[data-play]');
    if (pl) {
      e.preventDefault();
      cena = pl.dataset.play; ligarTV(); atualizar();
      document.getElementById('toca-fitas').scrollIntoView({ block: 'start' });
      return;
    }
    const b = e.target.closest('[data-filtro]');
    if (b) { filtro = b.dataset.filtro; atualizar(); }
  });
  raiz.addEventListener('change', e => {
    const i = e.target.closest('[data-check]');
    if (!i) return;
    const f = FITAS.find(x => x.id === atual);
    progresso.alternarCheck(f.jogo, i.dataset.check, i.checked);
  });
  // Qualquer mudança no progresso (aqui, em outra aba ou vinda da nuvem) redesenha sem perder a rolagem.
  document.addEventListener('detonado:progresso', () => {
    const y = scrollY; atualizar(); scrollTo(0, y);
  });

  desenhar();
})();

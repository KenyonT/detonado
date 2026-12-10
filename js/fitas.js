// DETONADO — Fitas: coleções de um jogo (Heart Pieces, tieflings para salvar...) em fitas de vídeo VHS.
// Cada jogo tem uma miniestante com as lombadas das fitas. Ao puxar uma, a caixa vira de frente, abre e a fita entra no videocassete.
// Cada cena pode ter um vídeo (YouTube ou arquivo .mp4), que passa na TV.
// Cada fita marca o progresso no mesmo lugar do guia do jogo, então o check vale nos dois.
(function () {
  const { progresso, esc, arte, cabecalho, rodape } = window.Detonado;
  // sons das animações (js/sons.js); sem o arquivo, nada toca e nada quebra
  const som = window.DetonadoSons || new Proxy({}, { get: () => () => {} });
  cabecalho();
  rodape();

  const FITAS = window.DETONADO_FITAS || [];
  const JOGOS = window.DETONADO_JOGOS || {};
  const raiz = document.getElementById('fitas');
  const semAnimacao = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let filtro = 'todas';
  let cena = null;      // id da cena que está passando na TV ('fita' = a fita inteira)
  let animando = false;
  let inicio = null;    // segundo em que a fita inteira começa (quando se pula para uma etapa)
  // Só entra fita no aparelho sozinha quando o endereço pede (?fita=). Senão, o leitor escolhe na estante.
  let atual = (FITAS.find(f => f.id === new URLSearchParams(location.search).get('fita')) || {}).id || null;

  const idsDe = f => f.grupos.flatMap(g => g.itens.map(i => i.id));
  const feitos = (f, ids) => { const c = progresso.checks(f.jogo); return ids.filter(id => c[id]).length; };
  const dois = n => String(n).padStart(2, '0');
  const fitaAtual = () => FITAS.find(x => x.id === atual);
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const animar = (el, quadros, ms, extra) => el.animate(quadros, { duration: ms, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards', ...extra }).finished;

  // A fita: o rolo da esquerda esvazia e o da direita enche conforme o progresso.
  function k7(f) {
    const ids = idsDe(f), p = ids.length ? feitos(f, ids) / ids.length : 0;
    return `<div class="k7" style="--k7a:${f.cores.a};--k7b:${f.cores.b};--p:${p.toFixed(3)}" aria-hidden="true">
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

  // A caixinha: caixa de plástico com espessura (lombada à esquerda), capa de locadora na frente
  // e, por dentro, a fita deitada no berço. A capa abre pela dobradiça da lombada.
  function caixa(f, i) {
    const ids = idsDe(f), n = feitos(f, ids);
    const J = JOGOS[f.jogo] || {};
    const tocando = f.id === atual;
    const completa = ids.length && n === ids.length;
    // nenhum passo feito: a fita ainda está lacrada (plástico e fita de abrir), e sai do lacre ao ser escolhida
    const lacrada = !tocando && n === 0;
    return `<button type="button" class="vhs-caixa${tocando ? ' vazia' : ''}${lacrada ? ' lacrada' : ''}" data-fita="${esc(f.id)}" style="--a:${f.cores.a};--b:${f.cores.b}"
        aria-label="${esc(f.titulo)}, ${esc(f.subtitulo)}: ${n} de ${ids.length}${tocando ? '. Está no videocassete' : lacrada ? '. Lacrada' : ''}">
      <span class="caixa-corpo" aria-hidden="true">
        <span class="caixa-fundo"><span class="caixa-fita">${k7(f)}</span></span>
        <span class="caixa-lombada">
          <b class="lomb-vhs">VHS</b>
          <span class="lomb-titulo">${esc(f.titulo)}</span>
          <span class="lomb-n">${dois(i + 1)}</span>
          ${lacrada ? '<span class="lacre-face"></span>' : ''}
        </span>
        <span class="caixa-topo">${lacrada ? '<span class="lacre-face"></span>' : ''}</span>
        <span class="caixa-capa">
          <span class="vhs-frente">
            <span class="vhs-topo"><b>VHS</b><span>Detonado<br>Vídeo</span><i>HQ</i></span>
            <span class="vhs-raios"></span>
            <span class="vhs-jogo">${esc(f.subtitulo)}</span>
            <span class="vhs-titulo">${esc(f.titulo)}</span>
            <span class="vhs-arte">${J.cores ? arte(J, f.cores.b) : ''}</span>
            <span class="vhs-pe">
              <span class="vhs-classif"><b>L</b><small>Livre</small></span>
              <span class="vhs-hifi">Hi-Fi<br>Stereo</span>
              <span class="vhs-cenas"><b>${ids.length}</b> cenas</span>
            </span>
            <span class="vhs-selo${tocando ? ' no-video' : completa ? ' completa' : ''}"><small>Locadora</small><b>${tocando ? 'No vídeo' : `${n}/${ids.length}`}</b><small>Detonado</small></span>
            <span class="vhs-brilho"></span>
          </span>
          <span class="vhs-verso"></span>
        </span>
        ${lacrada ? `<span class="caixa-lacre"><span class="lacre-plastico"></span><span class="lacre-selo"><b>Lacrado</b><small>★ original ★</small></span></span>` : ''}
      </span>
    </button>`;
  }

  // A lombada que fica à vista na estante (a caixa inteira só aparece quando sai para o videocassete).
  function lombada(f, i) {
    const ids = idsDe(f), n = feitos(f, ids);
    const tocando = f.id === atual, lacrada = !tocando && n === 0;
    const completa = ids.length && n === ids.length;
    return `<button type="button" class="vhs-lomb${tocando ? ' no-video' : ''}${lacrada ? ' lacrada' : ''}${completa ? ' completa' : ''}" data-fita="${esc(f.id)}" data-i="${i}"
        style="--a:${f.cores.a};--b:${f.cores.b};--p:${ids.length ? n / ids.length : 0}" title="${esc(f.titulo)}: ${n} de ${ids.length}"
        aria-label="${esc(f.titulo)}, ${esc(f.subtitulo)}: ${n} de ${ids.length}${tocando ? '. Está no videocassete' : lacrada ? '. Lacrada' : ''}">
      <b class="vl-vhs">VHS</b>
      <span class="vl-faixa"></span>
      <span class="vl-titulo">${esc(f.titulo)}</span>
      <span class="vl-prog" aria-hidden="true"><i></i></span>
      <span class="vl-n">${dois(i + 1)}</span>
      ${tocando ? '<span class="vl-tocando" aria-hidden="true">▶</span>' : ''}
      ${lacrada ? '<span class="vl-plastico" aria-hidden="true"></span>' : ''}
    </button>`;
  }
  // Uma miniestante por jogo, com as lombadas lado a lado.
  function estantes() {
    const jogos = [...new Set(FITAS.map(f => f.jogo))];
    return jogos.map(j => {
      const fs = FITAS.map((f, i) => [f, i]).filter(([f]) => f.jogo === j);
      const J = JOGOS[j] || {}, nome = J.titulo || fs[0][0].subtitulo;
      const total = fs.reduce((a, [f]) => a + idsDe(f).length, 0), feitosT = fs.reduce((a, [f]) => a + feitos(f, idsDe(f)), 0);
      return `<section class="mini-estante" aria-label="Fitas de ${esc(nome)}">
        <header class="mini-placa"><b>${esc(nome)}</b><span>${fs.length} ${fs.length === 1 ? 'fita' : 'fitas'} · ${feitosT}/${total}</span></header>
        <div class="mini-fileira">${fs.map(([f, i]) => lombada(f, i)).join('')}</div>
      </section>`;
    }).join('');
  }

  function faixa(it, n, c) {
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

  // O que a TV mostra: chiado sem fita, tela azul de PLAY com fita parada, ou o vídeo da cena.
  function tela(f, it) {
    if (!f) return `<div class="tv-chiado"><b>Sem sinal</b><span>Escolha uma fita na estante.</span></div>`;
    const v = it && it.video;
    if (!v) return `<div class="tv-azul"><b>▶ PLAY</b><span>${esc(f.titulo)}</span><small>${it ? 'O vídeo desta cena ainda não foi gravado.' : 'Aperte ▶ numa cena para assistir.'}</small></div>`;
    const yt = v.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    if (yt) {
      const t = (v.match(/[?&]t=(\d+)/) || [])[1];
      // Sem os controles do YouTube (controls=0); play, pausa, busca e som ficam na barra da TV e no videocassete.
      // O player é mais alto que a tela (corte em .yt-caixa): título, "Mais vídeos" e logo do YouTube ficam fora de vista.
      // Por cima, a .yt-capa pega os cliques e cobre o resto do que o YouTube desenha (botão de play, tela final).
      const q = `rel=0&autoplay=1&controls=0&playsinline=1&iv_load_policy=3&enablejsapi=1&origin=${encodeURIComponent(location.origin)}${t ? '&start=' + t : ''}`;
      return `<div class="yt-caixa"><iframe id="yt-tv" src="https://www.youtube-nocookie.com/embed/${yt[1]}?${q}" title="${esc(it.nome)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen tabindex="-1"></iframe>
        <button type="button" class="yt-capa" id="yt-capa" data-acao="play" data-estado="-1" aria-label="Tocar ou pausar"><span class="yt-osd"></span></button></div>`;
    }
    return `<video src="${esc(v)}" controls autoplay preload="metadata" playsinline></video>`;
  }
  const itemDaCena = f => (!f || !cena ? null : cena === 'fita' ? { nome: f.titulo, video: f.video && inicio ? `${f.video}?t=${inicio}` : f.video } : f.grupos.flatMap(g => g.itens).find(i => i.id === cena));

  // A TV só é trocada quando muda a cena ou a fita: marcar um check não reinicia o vídeo.
  // ---------- controle do player do YouTube por mensagens (sem carregar a API inteira) ----------
  const yt = { t: 0, estado: -1, dur: 0, mudo: false, arrastando: false }; // estado: 1 tocando, 2 pausado, 0 terminou
  const ytFrame = () => document.getElementById('yt-tv');
  function ytCmd(func, args) {
    const fr = ytFrame();
    if (fr && fr.contentWindow) fr.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args: args || [] }), '*');
  }
  window.addEventListener('message', e => {
    const fr = ytFrame();
    if (!fr || e.source !== fr.contentWindow) return;
    let d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
    const info = d && d.info;
    if (!info) return;
    if (typeof info.playerState === 'number' && info.playerState !== yt.estado) { yt.estado = info.playerState; marcarPlay(); }
    // antes de começar o player informa 0; só vale o tempo depois que tocou ou pausou
    if (typeof info.currentTime === 'number' && (yt.estado === 1 || yt.estado === 2 || info.currentTime > 0)) yt.t = info.currentTime;
    if (typeof info.duration === 'number' && info.duration > 0 && info.duration !== yt.dur) { yt.dur = info.duration; desenharMarcas(); }
    if (typeof info.muted === 'boolean') yt.mudo = info.muted;
    atualizarBarra(); marcarEtapa();
  });
  // ---------- barra de controle da TV ----------
  const mmss = t => { t = Math.max(0, Math.floor(t || 0)); const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, x = String(t % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
  const idYT = v => ((v || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1];
  function atualizarBarra() {
    const barra = document.getElementById('ctl-barra');
    if (!barra) return;
    barra.max = Math.floor(yt.dur) || 0;
    if (!yt.arrastando) barra.value = Math.floor(yt.t);
    barra.style.setProperty('--pct', (yt.dur ? (barra.value / yt.dur) * 100 : 0) + '%');
    document.getElementById('ctl-agora').textContent = mmss(barra.value);
    document.getElementById('ctl-total').textContent = mmss(yt.dur);
    const som = document.getElementById('ctl-som');
    som.textContent = yt.mudo ? '🔇' : '🔊';
    som.setAttribute('aria-label', yt.mudo ? 'Ligar o som' : 'Tirar o som');
  }
  // ---------- etapas do vídeo da fita ----------
  // f.etapas: [segundo, nome] (os capítulos do vídeo). Sem isso, saem das cenas da fita com ?t= no mesmo vídeo,
  // em ordem de tempo (cenas no mesmo ponto viram uma etapa só), somadas a f.etapasExtras.
  const segDe = v => +(((v || '').match(/[?&]t=(\d+)/) || [])[1] || 0);
  function etapasDe(f) {
    if (!f || !idYT(f.video)) return [];
    let lista = f.etapas;
    if (!lista) {
      const vid = idYT(f.video), porT = new Map();
      f.grupos.flatMap(g => g.itens).filter(i => idYT(i.video) === vid && segDe(i.video) > 0)
        .forEach(i => { const t = segDe(i.video); porT.set(t, porT.has(t) ? porT.get(t) + ' / ' + i.nome : i.nome); });
      lista = [...porT].concat(f.etapasExtras || []);
    }
    return lista.map(([t, nome]) => ({ t, nome })).sort((a, b) => a.t - b.t);
  }
  // o vídeo na TV é o da fita? (só aí dá para pular sem recarregar)
  const tvNaFita = f => { const it = itemDaCena(f); return !!(f && ytFrame() && it && idYT(it.video) === idYT(f.video)); };
  function desenharEtapas() {
    const el = document.getElementById('etapas'), f = fitaAtual(), lista = etapasDe(f);
    el.hidden = !lista.length;
    if (!lista.length) { el.innerHTML = ''; return; }
    el.innerHTML = `<div class="capitulos-topo"><b>Etapas do vídeo</b><span>${lista.length} · clique para pular</span></div>
      <ol class="capitulos-lista" id="etapas-lista">${lista.map((e, i) =>
        `<li><button type="button" data-etapa="${e.t}"><span class="etapa-n">${dois(i + 1)}</span><span class="etapa-nome">${esc(e.nome)}</span><time>${mmss(e.t)}</time></button></li>`).join('')}</ol>`;
    marcarEtapa(true);
  }
  // acende a etapa que está passando e rola só a lista (não a página) até ela
  let etapaAcesa = -1;
  function marcarEtapa(forcar) {
    const f = fitaAtual(), lista = etapasDe(f);
    const i = tvNaFita(f) ? lista.reduce((a, e, k) => (e.t <= yt.t + .5 ? k : a), -1) : -1;
    if (i === etapaAcesa && !forcar) return;
    etapaAcesa = i;
    document.querySelectorAll('#etapas-lista button').forEach((b, k) => b.classList.toggle('atual', k === i));
    document.querySelectorAll('.ctl-marca').forEach((m, k) => m.classList.toggle('atual', k === i));
    const ol = document.getElementById('etapas-lista'), b = ol && ol.children[i];
    if (b && (b.offsetTop < ol.scrollTop || b.offsetTop + b.offsetHeight > ol.scrollTop + ol.clientHeight)) ol.scrollTop = b.offsetTop - ol.clientHeight / 3;
  }
  function pularPara(t) {
    const f = fitaAtual();
    if (tvNaFita(f)) { yt.t = t; ytCmd('seekTo', [t, true]); ytCmd('playVideo'); atualizarBarra(); marcarEtapa(); return; }
    cena = 'fita'; inicio = t; ligarTV(); atualizar();
  }

  // Marcas na barra: onde começa cada etapa do vídeo.
  function desenharMarcas() {
    const el = document.getElementById('ctl-marcas'), f = fitaAtual();
    if (!el) return;
    if (!tvNaFita(f) || !yt.dur) { el.innerHTML = ''; return; }
    el.innerHTML = etapasDe(f).map(e => `<span class="ctl-marca" style="left:${Math.min(100, (e.t / yt.dur) * 100)}%" title="${esc(e.nome)} (${mmss(e.t)})"></span>`).join('');
    marcarEtapa(true);
  }

  function marcarPlay() {
    const toca = yt.estado === 1;
    document.querySelectorAll('[data-acao="play"]:not(.yt-capa)').forEach(b => { b.textContent = toca ? '❚❚' : '▶'; b.setAttribute('aria-label', toca ? 'Pausar' : 'Tocar'); });
    const v = document.getElementById('vcr-visor');
    if (v) v.innerHTML = visor(fitaAtual());
    // a capa sobre o vídeo: transparente tocando; PAUSE no meio (tapa o botão do YouTube); tela cheia no início e no fim
    const capa = document.getElementById('yt-capa');
    if (capa) {
      const e = yt.estado, f = fitaAtual(), it = itemDaCena(f);
      capa.dataset.estado = e === 1 || e === 3 ? 'toca' : e === 2 ? 'pausa' : e === 0 ? 'fim' : 'parado';
      capa.querySelector('.yt-osd').innerHTML = e === 2 ? '❚❚ PAUSE' : e === 0 ? '<b>■ FIM DA CENA</b><small>Aperte ▶ para ver de novo</small>'
        : e === 1 || e === 3 ? '' : `<b>▶ PLAY</b><small>${esc(it ? it.nome : '')}</small>`;
    }
  }

  function ligarTV() {
    const f = fitaAtual();
    yt.t = 0; yt.estado = -1; yt.dur = 0; yt.arrastando = false;
    const it0 = itemDaCena(f);
    if (!f) som.tvDesliga(); else if (it0 && it0.video) som.tvLiga();
    document.getElementById('tv-tela').innerHTML = tela(f, it0);
    const fr = ytFrame();
    if (fr) {
      const t0 = (((itemDaCena(f) || {}).video || '').match(/[?&]t=(\d+)/) || [])[1];
      yt.t = +t0 || 0;
      // pede ao player para mandar tempo e estado
      fr.addEventListener('load', () => fr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'tv', channel: 'widget' }), '*'));
    }
    // a barra própria só aparece com vídeo do YouTube (um .mp4 usa os controles do navegador)
    document.getElementById('tv-controle').hidden = !fr;
    desenharMarcas(); atualizarBarra();
    marcarPlay();
    const todas = f ? f.grupos.flatMap(g => g.itens) : [];
    const n = todas.findIndex(i => i.id === cena) + 1;
    document.getElementById('tv-canal').textContent = !f ? 'CH --' : cena === 'fita' ? 'AV' : 'CH ' + dois(Math.max(1, n));
  }

  function visor(f) {
    if (!f) return '<span>--:--</span><small>SEM FITA</small>';
    const ids = idsDe(f), n = feitos(f, ids);
    const icone = !cena ? '■' : yt.estado === 2 ? '❚❚' : '▶';
    return `<span>${icone} ${dois(n)}/${dois(ids.length)}</span><small>${esc(f.titulo.toUpperCase())}</small>`;
  }

  function info(f) {
    if (!f) return `<span class="kicker">Videocassete vazio</span>
      <h2>Escolha uma fita</h2>
      <p>Puxe uma fita pela lombada: a caixa sai da estante, abre, e a fita vai para o videocassete. Cada fita é uma coleção do jogo, cena por cena, com vídeo.</p>`;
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
    if (!f) return '';
    const c = progresso.checks(f.jogo);
    let num = 0;
    return `<div class="filtros" role="group" aria-label="Filtrar cenas">
        <button type="button" data-filtro="todas" aria-pressed="${filtro === 'todas'}">Todas</button>
        <button type="button" data-filtro="faltando" aria-pressed="${filtro === 'faltando'}">Só o que falta</button>
        <span class="pula">${f.grupos.map((g, gi) => `<a href="#g-${gi}">${esc(g.titulo)}</a>`).join('')}</span>
      </div>
      ${f.grupos.map((g, gi) => {
        const gIds = g.itens.map(i => i.id);
        const itens = g.itens.map(it => faixa(it, ++num, c)).join('');
        return `<section class="lado" id="g-${gi}">
          <h3>${esc(g.titulo)} <span class="contador">${feitos(f, gIds)}/${gIds.length}</span></h3>
          ${itens ? `<ol class="faixas checks">${itens}</ol>` : '<p class="grupo-nota">Tudo marcado.</p>'}
        </section>`;
      }).join('')}
      <p class="fontes">Fontes: ${f.fontes.map(([nome, u]) => `<a href="${esc(u)}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${esc(nome)}</a>`).join(' · ')}</p>`;
  }

  // Partes que mudam com o progresso. A TV fica de fora (ver ligarTV).
  function atualizar() {
    const f = fitaAtual();
    document.getElementById('estante-vhs').innerHTML = estantes();
    document.getElementById('vcr').classList.toggle('com-fita', !!f);
    document.getElementById('vcr-visor').innerHTML = visor(f);
    document.getElementById('deck-info').innerHTML = info(f);
    document.getElementById('lista-fita').innerHTML = lista(f);
    desenharEtapas();
    document.title = f ? `${f.titulo}: fitas | Detonado` : 'Fitas de vídeo | Detonado';
  }

  // Esqueleto: desenhado uma vez. A TV e o videocassete ficam fixos dentro dele.
  raiz.innerHTML = `
    <section class="secao fitas-topo">
      <span class="kicker">Videolocadora do Detonado</span>
      <h1>Fitas de <em>vídeo</em></h1>
      <p class="linha-fina">As revistas contam a história; as fitas mostram onde está cada coisa. Cada jogo tem sua estante: puxe uma fita pela lombada, ponha no videocassete e assista cena por cena. O que você marca aqui marca também no guia.</p>
      <button type="button" class="sons-botao" id="sons-botao" data-acao="sons" aria-pressed="true"></button>
      <div class="estantes" id="estante-vhs"></div>
    </section>
    <section class="secao toca-fitas" id="toca-fitas">
      <div class="deck">
        <div class="deck-tv">
          <div class="tv" id="tv"><div class="tv-tela" id="tv-tela"></div>
            <div class="tv-controle" id="tv-controle" hidden>
              <button type="button" class="ctl-play" data-acao="play" aria-label="Tocar">▶</button>
              <span class="ctl-tempo" id="ctl-agora">0:00</span>
              <span class="ctl-trilho">
                <span class="ctl-marcas" id="ctl-marcas"></span>
                <input type="range" id="ctl-barra" min="0" max="0" step="1" value="0" aria-label="Posição do vídeo">
              </span>
              <span class="ctl-tempo" id="ctl-total">0:00</span>
              <button type="button" data-acao="som" id="ctl-som" aria-label="Tirar o som">🔊</button>
            </div>
            <div class="tv-painel"><span class="tv-canal" id="tv-canal"></span>
              <span class="tv-botoes"><button type="button" data-acao="tela-cheia" aria-label="Tela cheia">⛶</button><span class="tv-luz"></span></span></div></div>
          <div class="vcr" id="vcr">
            <div class="vcr-boca" id="vcr-boca"><span class="vcr-porta"></span></div>
            <div class="vcr-lado">
              <div class="vcr-visor" id="vcr-visor" aria-live="polite"></div>
              <div class="vcr-botoes">
                <button type="button" data-acao="ejetar" aria-label="Ejetar a fita">⏏</button>
                <button type="button" data-acao="voltar" aria-label="Voltar 10 segundos">◀◀</button>
                <button type="button" data-acao="play" aria-label="Tocar">▶</button>
                <button type="button" data-acao="avancar" aria-label="Avançar 10 segundos">▶▶</button>
              </div>
            </div>
            <span class="vcr-marca">DETONADO · HQ VIDEO</span>
          </div>
          <div class="capitulos" id="etapas" hidden></div>
        </div>
        <div class="deck-info" id="deck-info" aria-live="polite"></div>
      </div>
      <div id="lista-fita"></div>
    </section>`;

  // ---------- animações ----------
  // A fita sai do aparelho para cima e some.
  async function ejetar() {
    const f = fitaAtual();
    if (!f) return;
    // o mecanismo trabalha um pouco antes de a fita aparecer na boca
    som.ejetar();
    if (!semAnimacao()) {
      if (som.ligado && som.ligado()) await espera(330);
      const boca = document.getElementById('vcr-boca').getBoundingClientRect();
      const larg = boca.width * 0.92, alt = larg / 1.75;
      const fita = document.createElement('div');
      fita.className = 'fita-voando';
      fita.innerHTML = k7(f);
      Object.assign(fita.style, { width: larg + 'px', left: (boca.left + (boca.width - larg) / 2) + 'px', top: (boca.top + boca.height / 2 - alt) + 'px' });
      document.body.appendChild(fita);
      document.getElementById('vcr').classList.remove('com-fita');
      await animar(fita, [
        { transform: `translateY(${alt}px)`, clipPath: `inset(0 0 ${alt}px 0)`, opacity: 1 },
        { transform: 'translateY(0)', clipPath: 'inset(0 0 0 0)', opacity: 1, offset: .55 },
        { transform: 'translateY(-40px) scale(.9)', clipPath: 'inset(0 0 0 0)', opacity: 0 },
      ], 650);
      fita.remove();
    }
    atual = null; cena = null;
  }

  // A caixa voa da estante, abre, e a fita entra no videocassete.
  // Unboxing: o selo holográfico da beira da caixa descola e sai voando,
  // depois o plástico solta pelo canto de cima e vai embora amassado. Tudo em elementos planos.
  async function tirarLacre(cx) {
    const lacre = cx.querySelector('.caixa-lacre');
    if (!lacre) return;
    const selo = lacre.querySelector('.lacre-selo'), plast = lacre.querySelector('.lacre-plastico');
    // a unha pega o selo pela ponta e ele começa a descolar
    som.selo();
    await animar(selo, [
      { transform: 'none' },
      { transform: 'translateX(-4%) rotate(-3deg)', offset: .5 },
      { transform: 'translateX(10%) rotate(4deg) scaleX(.92)' },
    ], 380);
    await animar(selo, [
      { transform: 'translateX(10%) rotate(4deg) scaleX(.92)', opacity: 1 },
      { transform: 'translate(70%, -30%) rotate(24deg) scaleX(.75)', opacity: 1, offset: .5 },
      { transform: 'translate(170%, -90%) rotate(55deg) scaleX(.6)', opacity: 0 },
    ], 560);
    // o plástico solta pelo canto e sai amassando
    lacre.classList.add('rasgando');
    som.plastico();
    // o plástico da lombada e do topo vai junto
    cx.querySelectorAll('.lacre-face').forEach(el => animar(el, [{ opacity: 1 }, { opacity: 1, offset: .25 }, { opacity: 0 }], 600));
    await animar(plast, [
      { transform: 'none', opacity: 1 },
      { transform: 'translate(4%, -4%) rotate(3deg) skewX(-2deg)', opacity: 1, offset: .3 },
      { transform: 'translate(55%, -45%) rotate(20deg) scale(.82) skewX(-6deg)', opacity: 0 },
    ], 780);
    lacre.remove();
    cx.querySelectorAll('.lacre-face').forEach(el => el.remove());
    cx.classList.remove('lacrada');
  }

  async function colocar(id, botao) {
    if (animando || id === atual) {
      document.getElementById('toca-fitas').scrollIntoView({ behavior: semAnimacao() ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    animando = true;
    const f = FITAS.find(x => x.id === id);
    try {
      if (semAnimacao() || !botao || !botao.animate) {
        atual = null; await ejetar();
        atual = id;
      } else {
        // A cópia da caixa voa dentro de um "carrinho" plano (posição, escala e transparência);
        // a caixa em si só gira em 3D. Assim o esmaecer não achata o 3D.
        const r = botao.getBoundingClientRect();
        const daLombada = botao.classList.contains('vhs-lomb');
        // Da estante sai só a lombada: a caixa inteira é montada aqui, girada 90° (de lado, só a lombada à vista)
        // e do tamanho da lombada; no caminho ela vira de frente.
        const w = daLombada ? 170 : botao.offsetWidth, h = daLombada ? Math.round(170 / .66) : botao.offsetHeight;
        const sL = daLombada ? r.height / h : 1;
        const cx0 = daLombada ? r.left + (w * sL) / 2 : r.left + r.width / 2, cy0 = r.top + r.height / 2;
        const voo = document.createElement('div');
        voo.className = 'caixa-voando';
        Object.assign(voo.style, { left: (cx0 - w / 2) + 'px', top: (cy0 - h / 2) + 'px', width: w + 'px', height: h + 'px' });
        let cx;
        if (daLombada) {
          const t = document.createElement('div');
          t.innerHTML = caixa(f, +botao.dataset.i);
          cx = t.firstElementChild;
          cx.style.transformOrigin = 'left center';
        } else cx = botao.cloneNode(true);
        cx.removeAttribute('data-fita');
        cx.tabIndex = -1;
        voo.appendChild(cx);
        voo.style.transform = `scale(${sL})`;
        document.body.appendChild(voo);
        botao.style.visibility = 'hidden';
        const giro0 = daLombada ? 'perspective(900px) rotateY(90deg)' : 'perspective(900px) rotateY(26deg)';
        if (daLombada) cx.style.transform = giro0;
        // puxa a fita da prateleira (para cima) antes de tudo, ainda à vista
        const puxada = daLombada ? `translate(0px, -${Math.round(r.height * .4)}px) scale(${sL}) rotate(0deg)` : 'translate(0px, 0px) scale(1) rotate(0deg)';
        if (daLombada) { som.puxar(); await animar(voo, [{ transform: `translate(0px, 0px) scale(${sL}) rotate(0deg)` }, { transform: puxada }], 280); }

        if (atual) await ejetar();
        // leva o aparelho para a tela; o carrinho está em posição fixa e não se mexe com a rolagem
        document.getElementById('toca-fitas').scrollIntoView({ behavior: 'instant', block: 'start' });
        await espera(30);
        const boca = document.getElementById('vcr-boca').getBoundingClientRect();
        // tamanho final: cabe na tela com folga, deixando espaço à esquerda para a capa abrir
        const escala = Math.max(.6, Math.min(1.35, (innerHeight * 0.36) / h, (innerWidth * 0.34) / w));
        const wF = w * escala, hF = h * escala;
        const cxT = Math.max(wF + 12, Math.min(innerWidth - wF / 2 - 12, boca.left + boca.width / 2 + wF * .3));
        const cyT = Math.max(64 + hF / 2, boca.top - 20 - hF / 2);
        // vira de frente enquanto vai até o aparelho (saindo da lombada, primeiro ela sai um pouco da prateleira)
        const tempo = daLombada ? 700 : 520;
        som.voo(tempo / 1000);
        animar(cx, [{ transform: giro0 }, { transform: 'perspective(900px) rotateY(0deg)' }], tempo);
        await animar(voo, [
          { transform: puxada },
          { transform: `translate(${cxT - cx0}px, ${cyT - cy0}px) scale(${escala}) rotate(-2deg)` },
        ], tempo);
        // fita nova: tira o lacre antes de abrir
        if (cx.classList.contains('lacrada')) await tirarLacre(cx);
        // abre a capa
        som.abrir();
        cx.classList.add('aberta');
        await espera(520);

        // a fita sai da caixa, gira para ficar deitada e desce até a boca do aparelho
        const dentro = cx.querySelector('.caixa-fita').getBoundingClientRect();
        const larg0 = Math.max(dentro.width, dentro.height); // dentro da caixa ela está girada 90°
        const larg1 = boca.width * 0.92, alt1 = larg1 / 1.75;
        const fita = document.createElement('div');
        fita.className = 'fita-voando';
        fita.innerHTML = k7(f);
        Object.assign(fita.style, { width: larg1 + 'px', left: '0px', top: '0px' });
        document.body.appendChild(fita);
        cx.querySelector('.caixa-fita').style.visibility = 'hidden';
        const x0 = dentro.left + dentro.width / 2 - larg1 / 2, y0 = dentro.top + dentro.height / 2 - alt1 / 2;
        const x1 = boca.left + (boca.width - larg1) / 2, y1 = boca.top + boca.height / 2 - alt1;
        const s0 = larg0 / larg1;
        // a caixa fecha e some enquanto a fita desce
        setTimeout(() => { cx.classList.remove('aberta'); som.fechar(); }, 380);
        som.deslizar();
        // o som da fita entrando começa quando ela chega na boca do aparelho (70% do caminho)
        setTimeout(() => som.engolir(), 820);
        animar(voo, [
          { transform: `translate(${cxT - cx0}px, ${cyT - cy0}px) scale(${escala}) rotate(-2deg)`, opacity: 1 },
          { transform: `translate(${cxT - cx0}px, ${cyT - cy0 - 40}px) scale(${escala * .8}) rotate(-6deg)`, opacity: 0 },
        ], 520, { delay: 700 });
        await animar(fita, [
          { transform: `translate(${x0}px, ${y0}px) rotate(90deg) scale(${s0})`, clipPath: 'inset(0 0 0 0)' },
          { transform: `translate(${x0 - 30}px, ${y0 - 20}px) rotate(90deg) scale(${s0 * 1.05})`, clipPath: 'inset(0 0 0 0)', offset: .2 },
          { transform: `translate(${x1}px, ${y1}px) rotate(0deg) scale(1)`, clipPath: 'inset(0 0 0 0)', offset: .7 },
          { transform: `translate(${x1}px, ${y1 + alt1}px) rotate(0deg) scale(1)`, clipPath: `inset(0 0 ${alt1}px 0)` },
        ], 1300);
        fita.remove(); voo.remove();
        atual = id;
      }
      cena = null;
      history.replaceState(null, '', '?fita=' + id);
      ligarTV(); atualizar();
      const vcr = document.getElementById('vcr');
      vcr.classList.add('engoliu');
      setTimeout(() => vcr.classList.remove('engoliu'), 400);
    } finally {
      animando = false;
    }
  }

  async function botaoEjetar() {
    if (animando || !atual) return;
    animando = true;
    try {
      await ejetar();
      history.replaceState(null, '', location.pathname);
      ligarTV(); atualizar();
    } finally { animando = false; }
  }

  // ---------- eventos ----------
  raiz.addEventListener('click', e => {
    const cx = e.target.closest('[data-fita]');
    if (cx) { colocar(cx.dataset.fita, cx); return; }
    const ac = e.target.closest('[data-acao]');
    if (ac) {
      const acao = ac.dataset.acao, f = fitaAtual();
      if (acao === 'sons') { marcarSons(som.alternar()); return; }
      if (acao === 'play') som[yt.estado === 1 && ytFrame() ? 'pausa' : 'play']();
      else if (acao === 'voltar' || acao === 'avancar') som.bobina(acao === 'avancar');
      else if (acao === 'tela-cheia' || acao === 'som') som.toque();
      if (acao === 'ejetar') botaoEjetar();
      else if (acao === 'tela-cheia') {
        // tela cheia na TV inteira (vídeo + barra de controle); no iPhone só o vídeo nativo entra em tela cheia
        const tv = document.getElementById('tv');
        if (document.fullscreenElement) document.exitFullscreen();
        else if (tv.requestFullscreen) tv.requestFullscreen();
        else if (tv.webkitRequestFullscreen) tv.webkitRequestFullscreen();
        else { const fr = ytFrame(); if (fr && fr.webkitEnterFullscreen) fr.webkitEnterFullscreen(); }
      } else if (ytFrame()) {
        if (acao === 'play' && yt.estado === 0) {
          // acabou: volta para o começo da cena e toca de novo
          const it = itemDaCena(fitaAtual());
          ytCmd('seekTo', [+(((it && it.video) || '').match(/[?&]t=(\d+)/) || [])[1] || 0, true]); ytCmd('playVideo');
        } else if (acao === 'play') ytCmd(yt.estado === 1 ? 'pauseVideo' : 'playVideo');
        if (acao === 'som') { yt.mudo = !yt.mudo; ytCmd(yt.mudo ? 'mute' : 'unMute'); atualizarBarra(); }
        if (acao === 'voltar' || acao === 'avancar') {
          yt.t = Math.max(0, yt.t + (acao === 'voltar' ? -10 : 10));
          ytCmd('seekTo', [yt.t, true]);
        }
      } else if (acao === 'play' && f && f.video) { cena = 'fita'; ligarTV(); atualizar(); }
      return;
    }
    const et = e.target.closest('[data-etapa]');
    if (et) { som.bobina(+et.dataset.etapa > yt.t); pularPara(+et.dataset.etapa); return; }
    const pl = e.target.closest('[data-play]');
    if (pl) {
      e.preventDefault();
      cena = pl.dataset.play; inicio = null; ligarTV(); atualizar();
      document.getElementById('toca-fitas').scrollIntoView({ block: 'start' });
      return;
    }
    const b = e.target.closest('[data-filtro]');
    if (b) { som.toque(); filtro = b.dataset.filtro; atualizar(); }
  });
  // passar o mouse pelas lombadas: um toque de madeira por lombada
  let lombSob = null;
  raiz.addEventListener('pointerover', e => {
    const l = e.target.closest('.vhs-lomb');
    if (l && l !== lombSob && e.pointerType === 'mouse' && !animando) som.tique();
    lombSob = l;
  });
  function marcarSons(on) {
    const b = document.getElementById('sons-botao');
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.innerHTML = on ? '🔊 Sons ligados' : '🔇 Sons desligados';
  }
  marcarSons(som.ligado ? som.ligado() : false);
  // arrastar a barra: mostra o tempo enquanto arrasta e só pula ao soltar
  raiz.addEventListener('input', e => {
    if (e.target.id !== 'ctl-barra') return;
    yt.arrastando = true;
    e.target.style.setProperty('--pct', (yt.dur ? (e.target.value / yt.dur) * 100 : 0) + '%');
    document.getElementById('ctl-agora').textContent = mmss(e.target.value);
  });
  raiz.addEventListener('change', e => {
    if (e.target.id === 'ctl-barra') {
      yt.t = +e.target.value; yt.arrastando = false;
      ytCmd('seekTo', [yt.t, true]);
      return;
    }
    const i = e.target.closest('[data-check]');
    const f = fitaAtual();
    if (i && f) {
      progresso.alternarCheck(f.jogo, i.dataset.check, i.checked);
      const ids = idsDe(f);
      if (i.checked && feitos(f, ids) === ids.length) som.completa(); else som.check(i.checked);
    }
  });
  // Qualquer mudança no progresso (aqui, em outra aba ou vinda da nuvem) redesenha sem perder a rolagem.
  document.addEventListener('detonado:progresso', () => {
    const y = scrollY; atualizar(); scrollTo(0, y);
  });

  ligarTV(); atualizar();
})();

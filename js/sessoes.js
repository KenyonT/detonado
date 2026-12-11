// DETONADO — seção Jogos: "Iniciar sessão". Você escolhe o jogo, o disco ou o cartucho sai do estojo e entra no
// videogame (PS5 ligado na TV, ou o Switch 2). Começar abre a contagem; Parar fecha a sessão e guarda no histórico do jogo.
// As sessões ficam no progresso (js/comum.js) e sobem para a conta junto com troféus e checklists.
(function () {
  const { esc, progresso } = window.Detonado;
  const som = n => { const S = window.DetonadoSons; if (S && S[n]) S[n](); };
  const reduzir = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const espera = ms => new Promise(r => setTimeout(r, reduzir() ? 0 : ms));
  const CHAVE_CONSOLES = 'detonado-consoles';
  const PLATS = { ps5: 'PS5', switch2: 'Switch 2' };

  let M = {}, jogos = [], raiz = null, selecionado = null, ocupado = false, relogio = null;
  // o que está dentro de cada videogame (lembrado neste navegador)
  let noConsole = {};
  try { noConsole = JSON.parse(localStorage.getItem(CHAVE_CONSOLES)) || {}; } catch (e) { noConsole = {}; }
  const lembrar = () => localStorage.setItem(CHAVE_CONSOLES, JSON.stringify(noConsole));

  // ---------- tempo ----------
  const doisD = n => String(n).padStart(2, '0');
  const cronometro = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return `${doisD(Math.floor(s / 3600))}:${doisD(Math.floor(s / 60) % 60)}:${doisD(s % 60)}`; };
  const duracao = ms => {
    const min = Math.floor(ms / 60000);
    if (min < 1) return 'menos de 1 min';
    const h = Math.floor(min / 60), m = min % 60;
    return h ? `${h}h${m ? ` ${doisD(m)}min` : ''}` : `${m} min`;
  };
  const hora = t => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const data = t => new Date(t).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
  const total = slug => {
    const ativa = progresso.sessaoAtiva(slug);
    return progresso.sessoes(slug).reduce((a, [i, f]) => a + (f - i), 0) + (ativa ? Date.now() - ativa : 0);
  };

  // ---------- desenhos ----------
  const midia = (m, cls = '') => m.plataforma === 'ps5'
    ? `<span class="sm-disco ${cls}" style="background-image:url('${esc(m.disco || m.capaManual || m.capa)}')"><i></i></span>`
    : `<span class="sm-cart ${cls}"><b>2</b><span style="background-image:url('${esc(m.capaManual || m.capa)}')"></span>${m.codigoCartucho ? `<small>${esc(m.codigoCartucho)}</small>` : ''}</span>`;

  // PS5 em pé, visto de frente: as duas tampas brancas abrindo no alto, o miolo preto com a luz azul,
  // a fenda do disco na tampa da direita, embaixo, e a base
  const PS5 = `<svg class="ps5-corpo" viewBox="0 0 84 214" aria-hidden="true">
    <ellipse class="p5-base" cx="42" cy="207" rx="22" ry="4.5"/>
    <rect class="p5-nucleo" x="31" y="8" width="22" height="194" rx="2"/>
    <path class="p5-luz" d="M32 10 V200 M52 10 V200"/>
    <path class="p5-branco" d="M31 6 C17 4 5 10 3 26 C5 88 9 150 12 194 C13 201 20 203 31 202 Z"/>
    <path class="p5-branco" d="M53 6 C67 4 79 10 81 26 C79 88 75 150 72 194 C71 201 64 203 53 202 Z"/>
    <rect class="p5-fenda" x="66.4" y="128" width="2.4" height="56" rx="1.2"/>
    <rect class="p5-tecla" x="38" y="186" width="8" height="2.2" rx="1"/><rect class="p5-tecla" x="38" y="192" width="8" height="2.2" rx="1"/>
  </svg>`;

  function htmlConsoles() {
    return `
      <div class="console" data-plat="ps5">
        <div class="sala">
          <div class="tv-col"><div class="tv"><div class="tela" data-tela="ps5"></div><i class="tv-luz"></i></div><i class="tv-pe"></i></div>
          <div class="ps5">${PS5}<i class="alvo-ps5"></i></div>
        </div>
        <span class="console-nome">PlayStation 5</span>
        <div class="console-botoes" data-botoes="ps5"></div>
      </div>
      <div class="console" data-plat="switch2">
        <div class="sw2">
          <i class="sw2-fenda"><i class="alvo-switch2"></i></i>
          <span class="sw2-jc esq"><i class="st"></i><i class="cruz"></i><i class="trilho"></i></span>
          <span class="sw2-meio"><span class="tela" data-tela="switch2"></span></span>
          <span class="sw2-jc dir"><i class="bt"></i><i class="st"></i><i class="trilho"></i></span>
        </div>
        <span class="console-nome">Nintendo Switch 2</span>
        <div class="console-botoes" data-botoes="switch2"></div>
      </div>`;
  }

  // ---------- desenhar ----------
  function montar() {
    M = window.DetonadoManuais ? window.DetonadoManuais.todos() : {};
    jogos = Object.values(window.DETONADO_JOGOS || {}).filter(j => M[j.slug]).sort((a, b) => a.edicao - b.edicao);
    const secao = document.getElementById('jogos-secao');
    if (!secao || !jogos.length) return;
    // o que estava rodando continua no console, mesmo depois de recarregar a página
    jogos.forEach(j => { if (progresso.sessaoAtiva(j.slug)) noConsole[M[j.slug].plataforma] = j.slug; });
    Object.keys(noConsole).forEach(p => { if (!M[noConsole[p]]) delete noConsole[p]; });
    lembrar();
    selecionado = jogos.find(j => progresso.sessaoAtiva(j.slug)) || jogos.find(j => Object.values(noConsole).includes(j.slug)) || jogos[0];
    raiz = document.createElement('section');
    raiz.className = 'sessao';
    raiz.id = 'sessao';
    raiz.setAttribute('aria-labelledby', 'sessao-tit');
    raiz.innerHTML = `
      <header class="jogos-topo sessao-topo">
        <span class="kicker">Hora de jogar</span>
        <h2 id="sessao-tit">Iniciar sessão</h2>
        <p class="linha-fina">Abra um estojo na estante e escolha <b>pegar o disco</b> (ou o cartucho): ele vai para o videogame. Aperte Começar quando pegar o controle e Parar quando largar. Cada sessão fica guardada no histórico daquele jogo.</p>
      </header>
      <div class="sessao-consoles">${htmlConsoles()}</div>
      <div class="sessao-hist" id="sessao-hist" aria-live="polite"></div>`;
    const nota = secao.querySelector('.jogos-nota');
    secao.insertBefore(raiz, nota ? nota.nextSibling : null);
    raiz.addEventListener('click', clique);
    const topo = secao.querySelector('.jogos-topo');
    if (topo) topo.insertAdjacentHTML('beforeend', '<a class="btn sessao-atalho" href="#sessao">▶ Sessões de jogo</a>');
    desenharTudo();
    relogio = setInterval(tique, 1000);
    document.addEventListener('detonado:progresso', e => {
      if (e.detail && e.detail.origem === 'local') return;
      jogos.forEach(j => { if (progresso.sessaoAtiva(j.slug)) noConsole[M[j.slug].plataforma] = j.slug; });
      lembrar();
      desenharTudo();
    });
  }

  function desenharTudo() { desenharEstante(); ['ps5', 'switch2'].forEach(desenharConsole); desenharHist(); }

  // na estante, embaixo de cada estojo: onde está a mídia e quanto tempo de jogo
  function desenharEstante() {
    jogos.forEach(j => {
      const b = document.querySelector(`.estojo-mini[data-jogo="${j.slug}"]`);
      if (!b) return;
      const m = M[j.slug], dentro = noConsole[m.plataforma] === j.slug, rodando = !!progresso.sessaoAtiva(j.slug);
      let el = b.querySelector('.em-sessao');
      if (!el) { el = document.createElement('span'); el.className = 'em-sessao'; b.appendChild(el); }
      el.innerHTML = `${dentro ? (rodando ? '<em class="ao-vivo">● jogando agora</em>' : `${m.plataforma === 'ps5' ? 'disco' : 'cartucho'} no ${PLATS[m.plataforma]}`) : ''}<small data-total="${esc(j.slug)}">${duracao(total(j.slug))} jogados</small>`;
    });
  }

  function desenharConsole(plat) {
    const c = raiz.querySelector(`.console[data-plat="${plat}"]`);
    const slug = noConsole[plat], j = slug && window.DETONADO_JOGOS[slug], m = slug && M[slug];
    const ativa = slug && progresso.sessaoAtiva(slug);
    c.classList.toggle('ligado', !!slug);
    c.classList.toggle('rodando', !!ativa);
    const tela = c.querySelector('.tela');
    tela.innerHTML = slug ? `
      <span class="tela-jogo" style="background-image:url('${esc(m.capaManual || m.capa)}')"></span>
      <span class="tela-info"><b>${esc(j.titulo)}</b>
        <span class="tela-status">${ativa ? `<i class="rec"></i>Sessão desde ${hora(ativa)}` : 'Pronto para começar'}</span>
        <span class="tela-tempo" data-tempo="${esc(slug)}">${cronometro(ativa ? Date.now() - ativa : 0)}</span></span>`
      : `<span class="tela-vazia">${plat === 'ps5' ? 'Sem disco' : 'Sem cartucho'}</span>`;
    c.querySelector('.console-botoes').innerHTML = slug ? `
      <button type="button" class="btn sb-comecar" data-acao="comecar" data-jogo="${esc(slug)}" ${ativa ? 'disabled' : ''}>▶ Começar</button>
      <button type="button" class="btn sb-parar" data-acao="parar" data-jogo="${esc(slug)}" ${ativa ? '' : 'disabled'}>■ Parar</button>
      <button type="button" class="btn sec" data-acao="ejetar" data-plat="${plat}" ${ativa ? 'disabled' : ''}>⏏ ${plat === 'ps5' ? 'Ejetar' : 'Tirar'}</button>`
      : `<p class="console-dica">Abra um estojo de ${PLATS[plat]} e pegue ${plat === 'ps5' ? 'o disco' : 'o cartucho'}.</p>`;
  }

  function desenharHist() {
    const j = selecionado, m = M[j.slug];
    const lista = progresso.sessoes(j.slug).sort((a, b) => b[0] - a[0]);
    const ativa = progresso.sessaoAtiva(j.slug);
    const tempos = lista.map(([i, f]) => f - i);
    const tot = total(j.slug);
    const n = lista.length + (ativa ? 1 : 0);
    raiz.querySelector('#sessao-hist').innerHTML = `
      <div class="sh-abas" role="group" aria-label="Histórico de qual jogo">${jogos.map(x => `<button type="button" class="sh-aba" data-hist="${esc(x.slug)}" aria-pressed="${x.slug === j.slug}">${esc(x.titulo)}</button>`).join('')}</div>
      <h3 class="sh-tit">Sessões de ${esc(j.titulo)}</h3>
      <div class="sh-numeros">
        <div><b data-total="${esc(j.slug)}">${duracao(tot)}</b><span>tempo total</span></div>
        <div><b>${n}</b><span>${n === 1 ? 'sessão' : 'sessões'}</span></div>
        <div><b>${tempos.length ? duracao(tempos.reduce((a, b) => a + b, 0) / tempos.length) : '—'}</b><span>média</span></div>
        <div><b>${tempos.length ? duracao(Math.max(...tempos)) : '—'}</b><span>a mais longa</span></div>
      </div>
      ${n ? `<ol class="sh-lista">
        ${ativa ? `<li class="agora"><span class="sh-data">${data(ativa)}</span><span class="sh-hora">${hora(ativa)} – agora</span><span class="sh-dur" data-tempo-curto="${esc(j.slug)}">${duracao(Date.now() - ativa)}</span><i></i></li>` : ''}
        ${lista.map(([i, f], k) => `<li><span class="sh-data">${data(i)}</span><span class="sh-hora">${hora(i)} – ${hora(f)}</span><span class="sh-dur">${duracao(f - i)}</span>
          <button type="button" class="sh-apagar" data-acao="apagar" data-jogo="${esc(j.slug)}" data-inicio="${i}" aria-label="Apagar a sessão de ${esc(data(i))}, ${hora(i)}">✕</button></li>`).join('')}
      </ol>` : `<p class="sh-vazio">Nenhuma sessão ainda. Abra o estojo, pegue ${m.plataforma === 'ps5' ? 'o disco' : 'o cartucho'} e aperte Começar.</p>`}`;
  }

  // a cada segundo: o cronômetro da tela, o tempo da sessão em andamento e os totais
  function tique() {
    if (!raiz) return;
    raiz.querySelectorAll('[data-tempo]').forEach(el => { const a = progresso.sessaoAtiva(el.dataset.tempo); if (a) el.textContent = cronometro(Date.now() - a); });
    raiz.querySelectorAll('[data-tempo-curto]').forEach(el => { const a = progresso.sessaoAtiva(el.dataset.tempoCurto); if (a) el.textContent = duracao(Date.now() - a); });
    raiz.querySelectorAll('[data-total]').forEach(el => {
      if (!progresso.sessaoAtiva(el.dataset.total)) return;
      el.textContent = duracao(total(el.dataset.total)) + (el.tagName === 'SMALL' ? ' jogados' : '');
    });
    document.querySelectorAll('.em-sessao [data-total]').forEach(el => {
      if (progresso.sessaoAtiva(el.dataset.total)) el.textContent = duracao(total(el.dataset.total)) + ' jogados';
    });
  }

  // ---------- ações ----------
  async function clique(e) {
    const b = e.target.closest('button');
    if (!b || ocupado) return;
    const acao = b.dataset.acao;
    if (b.dataset.hist) { selecionado = window.DETONADO_JOGOS[b.dataset.hist]; desenharHist(); foco(`[data-hist="${b.dataset.hist}"]`); return; }
    if (acao === 'comecar') { som('botao'); progresso.comecarSessao(b.dataset.jogo); selecionado = window.DETONADO_JOGOS[b.dataset.jogo]; desenharTudo(); foco(`[data-acao="parar"][data-jogo="${b.dataset.jogo}"]`); }
    else if (acao === 'parar') { som('botao'); progresso.pararSessao(b.dataset.jogo); desenharTudo(); foco(`[data-acao="comecar"][data-jogo="${b.dataset.jogo}"]`); }
    else if (acao === 'ejetar') { await ejetar(b.dataset.plat); desenharTudo(); }
    else if (acao === 'apagar') {
      const i = +b.dataset.inicio;
      if (confirm(`Apagar a sessão de ${data(i)}, ${hora(i)}?`)) { progresso.apagarSessao(b.dataset.jogo, i); desenharTudo(); }
    }
  }
  const foco = sel => { const el = raiz.querySelector(sel); if (el) el.focus(); };

  // o que o estojo pode oferecer: a mídia já está no console? há outra sessão rodando nele?
  function situacao(slug) {
    const m = M[slug], plat = m.plataforma, outro = noConsole[plat];
    return {
      console: PLATS[plat],
      noConsole: outro === slug,
      bloqueio: outro && outro !== slug && progresso.sessaoAtiva(outro)
        ? `Tem uma sessão de ${window.DETONADO_JOGOS[outro].titulo} rodando no ${PLATS[plat]}. Pare ela antes de trocar o jogo.` : null,
    };
  }

  async function irAte(plat) {
    const cons = raiz.querySelector(`.console[data-plat="${plat}"]`), r = cons.getBoundingClientRect();
    if (r.top < 60 || r.bottom > innerHeight) { cons.scrollIntoView({ behavior: reduzir() ? 'auto' : 'smooth', block: 'center' }); await espera(600); }
  }

  // chamado pelo estojo: a mídia sai de onde estava (de: retângulo na tela) e vai para o videogame
  async function pegar(slug, de) {
    const m = M[slug], plat = m.plataforma;
    selecionado = window.DETONADO_JOGOS[slug];
    if (situacao(slug).bloqueio) return false;
    ocupado = true;
    await irAte(plat);
    if (noConsole[plat] !== slug) {
      if (noConsole[plat]) await ejetar(plat);
      await colocar(slug, de);
    }
    ocupado = false;
    desenharTudo();
    foco(`[data-acao="comecar"][data-jogo="${slug}"]`);
    return true;
  }

  function avisar(txt) {
    const a = window.Detonado.aviso;
    if (a) a(txt); else alert(txt);
  }

  // a mídia sai da capa do jogo e voa até a entrada do videogame
  async function colocar(slug, de) {
    const m = M[slug], plat = m.plataforma;
    const alvo = raiz.querySelector(`.alvo-${plat}`).getBoundingClientRect();
    const voa = document.createElement('div');
    voa.className = 'sm-voo';
    voa.innerHTML = midia(m);
    Object.assign(voa.style, { left: de.left + 'px', top: de.top + 'px', width: de.width + 'px', height: de.height + 'px' });
    document.body.appendChild(voa);
    // tamanho final: o do disco junto à fenda do PS5, ou o do cartucho sobre a entrada do Switch 2
    const k = (plat === 'ps5' ? 60 : 34) / de.width;
    const dx = alvo.left + alvo.width / 2 - (de.left + de.width / 2), dy = alvo.top + alvo.height / 2 - (de.top + de.height / 2);
    // disco: chega em pé junto à fenda e entra deslizando; cartucho: chega por cima da fenda e desce
    const fim = plat === 'ps5'
      ? [{ transform: `translate(${dx + 30}px, ${dy}px) scale(${k * .08}, ${k})`, opacity: 1, offset: .72 }, { transform: `translate(${dx}px, ${dy}px) scale(${k * .03}, ${k})`, opacity: 0 }]
      : [{ transform: `translate(${dx}px, ${dy - 46}px) scale(${k})`, opacity: 1, offset: .72 }, { transform: `translate(${dx}px, ${dy + 4}px) scale(${k})`, opacity: 0 }];
    await voa.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * .5}px, ${dy * .5 - 70}px) scale(${(1 + k) / 2}) rotate(${plat === 'ps5' ? 90 : -6}deg)`, opacity: 1, offset: .38 }, ...fim],
      { duration: reduzir() ? 1 : 1100, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'forwards' }).finished.catch(() => {});
    voa.remove();
    som('engolir');
    noConsole[plat] = slug;
    lembrar();
    // liga: a tela mostra o nome do videogame e depois o jogo
    const c = raiz.querySelector(`.console[data-plat="${plat}"]`);
    c.classList.add('ligado', 'bootando');
    c.querySelector('.tela').innerHTML = `<span class="tela-boot">${plat === 'ps5' ? 'PS5' : 'Nintendo Switch 2'}</span>`;
    await espera(1100);
    c.classList.remove('bootando');
  }

  async function ejetar(plat) {
    const slug = noConsole[plat];
    if (!slug) return;
    som('ejetar');
    const c = raiz.querySelector(`.console[data-plat="${plat}"]`);
    const alvo = raiz.querySelector(`.alvo-${plat}`).getBoundingClientRect();
    const voa = document.createElement('div');
    voa.className = 'sm-voo';
    voa.innerHTML = midia(M[slug]);
    const w = plat === 'ps5' ? 64 : 40, h = plat === 'ps5' ? 64 : 50;
    Object.assign(voa.style, { left: alvo.left + alvo.width / 2 - w / 2 + 'px', top: alvo.top + alvo.height / 2 - h / 2 + 'px', width: w + 'px', height: h + 'px' });
    document.body.appendChild(voa);
    c.classList.remove('ligado', 'rodando');
    c.querySelector('.tela').innerHTML = '';
    await voa.animate(plat === 'ps5'
      ? [{ transform: 'scale(.05, 1)', opacity: 0 }, { transform: 'translateX(46px) scale(1)', opacity: 1, offset: .55 }, { transform: 'translateX(80px)', opacity: 0 }]
      : [{ transform: 'translateY(10px)', opacity: 0 }, { transform: 'translateY(-50px)', opacity: 1, offset: .55 }, { transform: 'translateY(-70px)', opacity: 0 }],
      { duration: reduzir() ? 1 : 750, easing: 'ease-out', fill: 'forwards' }).finished.catch(() => {});
    voa.remove();
    delete noConsole[plat];
    lembrar();
  }

  window.DetonadoSessoes = { situacao, pegar, irAte: async slug => { selecionado = window.DETONADO_JOGOS[slug]; desenharHist(); await irAte(M[slug].plataforma); }, noConsole: slug => noConsole[M[slug].plataforma] === slug };
  window.addEventListener('DOMContentLoaded', montar);
})();

// DETONADO — página de um guia: abertura, roteiro, perdíveis, troféus comentados e checklists.
(function () {
  const { progresso, esc, d20, aviso, cabecalho, rodape } = window.Detonado;
  cabecalho();
  rodape();

  const raiz = document.getElementById('guia');
  const slug = new URLSearchParams(location.search).get('jogo') || 'baldurs-gate-3';
  const J = (window.DETONADO_JOGOS || {})[slug];
  if (!J) {
    raiz.innerHTML = `<section class="secao"><h2>Edição não encontrada</h2><p>Esse guia ainda não existe. <a href="./">Voltar para a capa</a>.</p></section>`;
    return;
  }
  document.title = `${J.titulo}: ${J.tipo === 'platina' ? 'guia de platina' : 'guia de 100%'} | Detonado`;

  const ATOS = J.atos.map(([k]) => k);
  const NOME_ATO = Object.fromEntries(J.atos);
  const GRAU = { bronze: ['B', 'Bronze'], prata: ['P', 'Prata'], ouro: ['O', 'Ouro'], platina: ['★', 'Platina'] };
  const PREF_SPOILER = 'detonado-pref-ocultos';
  const platina = J.trofeus.find(t => t.grau === 'platina');
  const semPlatina = J.trofeus.filter(t => t.grau !== 'platina');
  const revelados = new Set();
  let filtro = 'todos';
  let mostrarOcultos = localStorage.getItem(PREF_SPOILER) === '1';

  const dataBR = ms => new Date(ms).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const pctBR = n => String(n).replace('.', ',') + '%';
  const checkbox = (id, texto) => {
    const marcado = progresso.checks(slug)[id] ? 'checked' : '';
    return `<li><label><input type="checkbox" data-check="${esc(id)}" ${marcado}><span>${esc(texto)}</span></label></li>`;
  };

  // ---------- esqueleto fixo ----------
  raiz.innerHTML = `
    <header class="abertura" style="--cor-a:${J.cores.a}">
      <div class="d20">${d20(J.cores.b)}</div>
      <div class="abertura-in">
        <div>
          <span class="kicker">Edição nº ${String(J.edicao).padStart(2, '0')} · ${J.tipo === 'platina' ? 'Guia de platina' : 'Guia de 100%'}</span>
          <h1>${esc(J.titulo)}</h1>
          <p class="linha-fina">${esc(J.chamada)}</p>
        </div>
        <aside class="ficha" aria-label="Ficha técnica">
          <h2>Ficha técnica</h2>
          <dl>
            <dt>Plataforma</dt><dd>${esc(J.plataforma)}</dd>
            <dt>Estúdio</dt><dd>${esc(J.estudio)} · ${J.ano}</dd>
            ${Object.entries(J.ficha).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}
          </dl>
          <div class="progresso" id="meu-progresso"></div>
        </aside>
      </div>
    </header>
    <div class="miolo">
      <nav class="indice" aria-label="Nesta matéria">
        <strong>Nesta matéria</strong>
        <a href="#roteiro">1. Roteiro</a>
        <a href="#perdiveis">2. Perdíveis</a>
        <a href="#trofeus">3. Troféus</a>
        <a href="#checklists">4. Checklists</a>
        <a href="#fontes">5. Fontes</a>
      </nav>
      <div class="conteudo">
        <section id="roteiro" aria-labelledby="roteiro-t">
          <span class="kicker">Parte 1</span>
          <h2 id="roteiro-t">O <em>roteiro</em> da platina</h2>
          <div class="box dica" style="margin-bottom:28px">
            <span class="rotulo">Antes de começar</span>
            <p style="margin:6px 0 0">Esta é a rota sugerida pela redação, não uma regra do jogo. Os finais se excluem entre si, por isso o save manual antes da escolha final economiza uma zerada inteira. No Honour Mode não existe essa saída: é um save só.</p>
          </div>
          <div class="etapas" id="etapas"></div>
        </section>
        <section id="perdiveis" aria-labelledby="perdiveis-t">
          <span class="kicker">Parte 2</span>
          <h2 id="perdiveis-t">Atenção: <em>perdíveis</em></h2>
          <div class="box alerta">
            <span class="rotulo">Não diga que não avisamos</span>
            <p style="margin:6px 0 12px">Troféus que somem se você avançar a história ou fizer a escolha errada. Os riscados você já pegou.</p>
            <div class="perdiveis" id="lista-perdiveis"></div>
          </div>
        </section>
        <section id="trofeus" aria-labelledby="trofeus-t">
          <span class="kicker">Parte 3</span>
          <h2 id="trofeus-t">Os <em>${J.trofeus.length}</em> troféus, um por um</h2>
          <div class="filtros" role="group" aria-label="Filtrar troféus" id="filtros"></div>
          <div class="lista" id="lista-trofeus"></div>
        </section>
        <section id="checklists" aria-labelledby="checklists-t">
          <span class="kicker">Parte 4</span>
          <h2 id="checklists-t">Checklists de <em>campo</em></h2>
          <div class="etapas" id="lista-checklists"></div>
        </section>
        <section id="fontes" aria-labelledby="fontes-t">
          <span class="kicker">Parte 5</span>
          <h2 id="fontes-t">Fontes</h2>
          <p class="fontes">Nomes e descrições oficiais em inglês vêm da lista de conquistas da Steam. Tipo de troféu e porcentagem no PSN vêm do PlatPursuit. As traduções e as dicas são da redação, conferidas nas páginas abaixo.</p>
          <ul class="fontes">${J.fontes.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join('')}</ul>
        </section>
      </div>
    </div>`;

  // ---------- partes que mudam com o progresso ----------
  function desenharProgresso() {
    const p = progresso.percentual(J);
    const cor = p.pct === 100 ? 'var(--platina)' : J.cores.a;
    document.getElementById('meu-progresso').innerHTML = `
      <div class="anel grande" style="--p:${p.pct};--cor:${cor}"><b>${p.pct}%</b></div>
      <p><b>${p.feitos} de ${p.total}</b> troféus.<br>${p.pct === 100 ? 'Platinado! Pode emoldurar.' : `Faltam ${p.total - p.feitos}.`}</p>`;
  }

  function desenharRoteiro() {
    document.getElementById('etapas').innerHTML = J.roteiro.map((e, i) => {
      const feitos = e.passos.filter(([id]) => progresso.checks(slug)[id]).length;
      return `<article class="etapa">
        <div class="num" aria-hidden="true">${i + 1}</div>
        <div>
          <h3>${esc(e.titulo)} <span class="contador">${feitos}/${e.passos.length}</span></h3>
          <p>${esc(e.resumo)}</p>
          <ul class="checks">${e.passos.map(([id, txt]) => checkbox(id, txt)).join('')}</ul>
          ${e.nota ? `<p class="nota">${esc(e.nota)}</p>` : ''}
        </div>
      </article>`;
    }).join('');
  }

  function desenharPerdiveis() {
    const t = progresso.trofeus(slug);
    const porAto = {};
    J.trofeus.filter(x => x.tags.includes('PERDÍVEL')).forEach(x => { (porAto[x.ato] = porAto[x.ato] || []).push(x); });
    document.getElementById('lista-perdiveis').innerHTML = ATOS.filter(a => porAto[a]).map(a => `
      <div><h4>${esc(NOME_ATO[a])}</h4><ul>${porAto[a].map(x =>
        `<li class="${t[x.id] ? 'feito' : ''}"><a href="#t-${x.id}" data-ir="${x.id}">${esc(x.nome)}</a></li>`).join('')}</ul></div>`).join('');
  }

  const FILTROS = [
    ['todos', 'Todos'], ['faltando', 'Faltando'], ['perdiveis', 'Perdíveis'],
    ...J.atos.map(([k, v]) => ['ato:' + k, v]),
  ];
  function desenharFiltros() {
    document.getElementById('filtros').innerHTML = FILTROS.map(([k, v]) =>
      `<button type="button" data-filtro="${k}" aria-pressed="${filtro === k}">${esc(v)}</button>`).join('') +
      `<label><input type="checkbox" id="ver-ocultos" ${mostrarOcultos ? 'checked' : ''}> Mostrar ocultos (spoiler)</label>`;
  }

  function passaFiltro(x, t) {
    if (filtro === 'faltando') return !t[x.id];
    if (filtro === 'perdiveis') return x.tags.includes('PERDÍVEL');
    if (filtro.startsWith('ato:')) return x.ato === filtro.slice(4);
    return true;
  }

  function desenharTrofeus() {
    const t = progresso.trofeus(slug);
    const lista = J.trofeus.filter(x => passaFiltro(x, t));
    document.getElementById('lista-trofeus').innerHTML = lista.length ? lista.map(x => {
      const ganho = !!t[x.id];
      const spoiler = x.oculto && !ganho && !mostrarOcultos && !revelados.has(x.id);
      const [sigla, nomeGrau] = GRAU[x.grau];
      const auto = x.grau === 'platina';
      return `<article class="trofeu${ganho ? ' ganho' : ''}${spoiler ? ' spoiler' : ''}" id="t-${x.id}">
        <div class="grau" data-g="${x.grau}" title="${nomeGrau}"><span><b>${sigla}</b></span></div>
        <div class="corpo-spoiler">
          <h3>${esc(x.nome)}</h3>
          <p class="oficial">“${esc(x.desc)}”</p>
          <p class="pt">${esc(x.pt)}</p>
          <div class="meta">
            <span class="tag">${esc(NOME_ATO[x.ato])}</span>
            ${x.tags.map(g => `<span class="tag" data-t="${esc(g)}">${esc(g)}</span>`).join('')}
            ${x.oculto ? '<span class="tag">Oculto</span>' : ''}
            <span class="raridade">${nomeGrau} · ${pctBR(x.psn)} no PSN</span>
          </div>
          <p class="dica-t"><b>Dica:</b>${esc(x.dica)}</p>
        </div>
        <div class="acao">
          <button class="peguei" type="button" data-trofeu="${x.id}" aria-pressed="${ganho}" ${auto ? 'disabled title="Sai sozinha com os outros troféus"' : ''}>${ganho ? 'Peguei' : (auto ? 'Automática' : 'Marcar')}</button>
          ${ganho ? `<span class="data">${dataBR(t[x.id])}</span>` : ''}
        </div>
        ${spoiler ? `<button class="revelar" type="button" data-revelar="${x.id}">Spoiler! Clique para ver</button>` : ''}
      </article>`;
    }).join('') : '<p>Nada aqui. Bom sinal?</p>';
  }

  function desenharChecklists() {
    const c = progresso.checks(slug);
    document.getElementById('lista-checklists').innerHTML = J.checklists.map(cl => {
      const feitos = cl.itens.filter(([id]) => c[id]).length;
      const tr = J.trofeus.find(x => x.id === cl.trofeu);
      return `<article class="box">
        <span class="rotulo">${esc(cl.titulo)}</span>
        <p style="margin:8px 0 6px;font-size:14px">Para <a href="#t-${cl.trofeu}" data-ir="${cl.trofeu}">${esc(tr ? tr.nome : cl.trofeu)}</a> <span class="contador">${feitos}/${cl.itens.length}</span></p>
        <ul class="checks">${cl.itens.map(([id, txt]) => checkbox(id, txt)).join('')}</ul>
        <p style="margin:8px 0 0;font-size:13px">Conferido em <a href="${esc(cl.fonte)}" target="_blank" rel="noopener">${esc(cl.fonte.replace('https://', ''))}</a></p>
      </article>`;
    }).join('');
  }

  function tudo() { desenharProgresso(); desenharRoteiro(); desenharPerdiveis(); desenharFiltros(); desenharTrofeus(); desenharChecklists(); }
  tudo();

  // ---------- platina automática ----------
  function conferirPlatina() {
    if (!platina) return;
    const t = progresso.trofeus(slug);
    const completo = semPlatina.every(x => t[x.id]);
    if (completo && !t[platina.id]) {
      progresso.marcarTrofeu(slug, platina.id);
      const el = document.createElement('div');
      el.className = 'platinou';
      el.innerHTML = '<div class="selo">Platinou!</div>';
      el.onclick = () => el.remove();
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3500);
    } else if (!completo && t[platina.id]) {
      progresso.alternarTrofeu(slug, platina.id);
    }
  }

  // ---------- eventos ----------
  raiz.addEventListener('click', e => {
    const b = e.target.closest('[data-trofeu]');
    if (b) {
      const ganhou = progresso.alternarTrofeu(slug, b.dataset.trofeu);
      if (ganhou) aviso('Troféu marcado!', 1400);
      conferirPlatina();
      return;
    }
    const r = e.target.closest('[data-revelar]');
    if (r) { revelados.add(r.dataset.revelar); desenharTrofeus(); return; }
    const f = e.target.closest('[data-filtro]');
    if (f) { filtro = f.dataset.filtro; desenharFiltros(); desenharTrofeus(); return; }
    const ir = e.target.closest('[data-ir]');
    if (ir && !document.getElementById('t-' + ir.dataset.ir)) {
      // o troféu está escondido pelo filtro: volta para "todos"
      filtro = 'todos'; desenharFiltros(); desenharTrofeus();
    }
  });
  raiz.addEventListener('change', e => {
    if (e.target.id === 'ver-ocultos') {
      mostrarOcultos = e.target.checked;
      localStorage.setItem(PREF_SPOILER, mostrarOcultos ? '1' : '0');
      desenharTrofeus();
      return;
    }
    const ch = e.target.closest('[data-check]');
    if (ch) progresso.alternarCheck(slug, ch.dataset.check, ch.checked);
  });
  // Redesenha só o que depende do progresso, para não perder o foco do teclado nos checkboxes.
  document.addEventListener('detonado:progresso', e => {
    desenharProgresso(); desenharPerdiveis(); desenharTrofeus();
    const ativo = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.check;
    if (e.detail.origem !== 'local' || !ativo) { desenharRoteiro(); desenharChecklists(); }
    else {
      // atualiza só os contadores
      document.querySelectorAll('.etapa').forEach((el, i) => {
        const e2 = J.roteiro[i]; const n = e2.passos.filter(([id]) => progresso.checks(slug)[id]).length;
        el.querySelector('.contador').textContent = `${n}/${e2.passos.length}`;
      });
      document.querySelectorAll('#lista-checklists .box').forEach((el, i) => {
        const cl = J.checklists[i]; const n = cl.itens.filter(([id]) => progresso.checks(slug)[id]).length;
        el.querySelector('.contador').textContent = `${n}/${cl.itens.length}`;
      });
    }
  });

  if (location.hash) setTimeout(() => { const el = document.querySelector(location.hash); if (el) el.scrollIntoView(); }, 50);
})();

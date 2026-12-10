// DETONADO — página de um guia: abertura, roteiro, perdíveis, troféus comentados e checklists.
(function () {
  const { progresso, esc, arte, unidade, aviso, cabecalho, rodape } = window.Detonado;
  cabecalho();
  rodape();

  const raiz = document.getElementById('guia');
  const slug = new URLSearchParams(location.search).get('jogo') || 'baldurs-gate-3';
  const J = (window.DETONADO_JOGOS || {})[slug];
  if (!J) {
    raiz.innerHTML = `<section class="secao"><h2>Edição não encontrada</h2><p>Esse guia ainda não existe. <a href="./">Voltar para a capa</a>.</p></section>`;
    return;
  }
  // O endereço vira o da página de compartilhamento da edição (zelda-ocarina-of-time.html etc.), que tem a prévia
  // com a capa: assim o link que o leitor copia da barra já chega bonito no WhatsApp. Fica na mesma pasta, então os
  // links relativos não mudam; ao recarregar, essa página manda de volta para cá.
  if ((window.DETONADO_PAGINAS || []).includes(slug)) {
    try { history.replaceState(history.state, '', `${slug}.html${location.hash}`); } catch (e) { /* sem history: fica o endereço normal */ }
  }
  document.title = `${J.titulo}: ${J.tipo === 'platina' ? 'guia de platina' : 'guia de 100%'} | Detonado`;

  const eh100 = J.tipo === '100';
  const ATOS = (J.atos || []).map(([k]) => k);
  const NOME_ATO = Object.fromEntries(J.atos || []);
  // Guia de 100%: grupos de objetivos. Cada item diz em que capítulo do roteiro ele é pego.
  const OBJ = J.objetivos || [];
  const OBJ_CORE = OBJ.filter(g => !g.extra), OBJ_EXTRA = OBJ.filter(g => g.extra);
  const totalCore = OBJ_CORE.reduce((n, g) => n + g.itens.length, 0);
  const objsDoCap = cap => OBJ.flatMap(g => g.itens.filter(i => i[2] === cap).map(i => [i[0], i[1], [], g.curto + (g.extra ? ' · extra' : '')]));
  // Passos de um capítulo: os da história e, num guia de 100%, os coletáveis daquele trecho.
  const passosCap = c => (c.cap ? [...c.passos, ...objsDoCap(c.cap)] : c.passos);
  const GRAU = { bronze: ['B', 'Bronze'], prata: ['P', 'Prata'], ouro: ['O', 'Ouro'], platina: ['★', 'Platina'] };
  const PREF_SPOILER = 'detonado-pref-ocultos';
  const platina = J.trofeus.find(t => t.grau === 'platina');
  const ehExtra = t => !!(J.extras && J.extras[t.id]);
  const semPlatina = J.trofeus.filter(t => t.grau !== 'platina' && !ehExtra(t));
  const revelados = new Set();
  let filtro = 'todos';
  let mostrarOcultos = localStorage.getItem(PREF_SPOILER) === '1';

  const dataBR = ms => new Date(ms).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const pctBR = n => String(n).replace('.', ',') + '%';
  const PREF_CAPS = 'detonado-pref-capitulos-' + slug;
  let capsAbertos = null;
  try { capsAbertos = JSON.parse(localStorage.getItem(PREF_CAPS)); } catch (e) { capsAbertos = null; }
  const trofeuPorId = id => J.trofeus.find(t => t.id === id);
  const chips = ids => (ids && ids.length) ? `<span class="chips">${ids.map(tid => {
    const t = trofeuPorId(tid);
    return t ? `<a class="chip" data-g="${t.grau}" href="#t-${t.id}" data-ir="${t.id}">${esc(t.nome)}</a>` : '';
  }).join('')}</span>` : '';
  const checkbox = (id, texto, trofeus, rotulo, prefixo = 'p') => {
    const marcado = progresso.checks(slug)[id] ? 'checked' : '';
    return `<li id="${prefixo}-${esc(id)}"><label><input type="checkbox" data-check="${esc(id)}" ${marcado}><span>${rotulo ? `<span class="tag">${esc(rotulo)}</span> ` : ''}${esc(texto)}</span></label>${chips(trofeus)}</li>`;
  };
  const feitosDe = ids => ids.filter(id => progresso.checks(slug)[id]).length;
  const contador = ids => `<span class="contador" data-ids="${ids.join(' ')}">${feitosDe(ids)}/${ids.length}</span>`;
  const passosDa = z => z.capitulos.flatMap(passosCap);
  const temBuilds = Array.isArray(J.builds) && J.builds.length > 0;
  const PREF_BUILD = 'detonado-pref-build-' + slug;
  const idsBuild = b => [...b.niveis.map(x => `b-${b.id}-${x.n}`), ...b.itens.map((_, i) => `b-${b.id}-i${i + 1}`)];
  let buildAtual = temBuilds ? (J.builds.find(b => location.hash === '#build-' + b.id) || J.builds.find(b => b.id === localStorage.getItem(PREF_BUILD)) || J.builds[0]).id : null;

  // ---------- esqueleto fixo ----------
  raiz.innerHTML = `
    <header class="abertura" style="--cor-a:${J.cores.a}">
      <div class="d20">${arte(J, J.cores.b)}</div>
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
        <a href="#perdiveis">2. ${eh100 ? 'Cuidados' : 'Perdíveis'}</a>
        <a href="#trofeus">3. ${eh100 ? 'Checklist de 100%' : 'Troféus'}</a>
        <a href="#checklists">4. ${eh100 ? 'Extras' : 'Checklists'}</a>
        ${temBuilds ? '<a href="#builds">5. Builds do grupo</a>' : ''}
        <a href="#fontes">${temBuilds ? 6 : 5}. Fontes</a>
      </nav>
      <div class="conteudo">
        <section id="roteiro" aria-labelledby="roteiro-t">
          <span class="kicker">Parte 1</span>
          <h2 id="roteiro-t">O <em>roteiro</em> ${eh100 ? 'do 100%' : 'da platina'}</h2>
          ${J.antes ? `<div class="box dica" style="margin-bottom:28px">
            <span class="rotulo">Antes de começar</span>
            <p style="margin:6px 0 0">${esc(J.antes)}</p>
          </div>` : ''}
          <div class="box proximo" id="proximo" aria-live="polite"></div>
          <div class="etapas" id="etapas"></div>
        </section>
        <section id="perdiveis" aria-labelledby="perdiveis-t">
          <span class="kicker">Parte 2</span>
          <h2 id="perdiveis-t">Atenção: <em>${eh100 ? 'cuidados' : 'perdíveis'}</em></h2>
          <div class="box alerta">
            <span class="rotulo">Não diga que não avisamos</span>
            <p style="margin:6px 0 12px">${eh100 ? 'O que pode atrapalhar o 100%.' : 'Troféus que somem se você avançar a história ou fizer a escolha errada. Os riscados você já pegou.'}</p>
            <div class="perdiveis" id="lista-perdiveis"></div>
          </div>
        </section>
        <section id="trofeus" aria-labelledby="trofeus-t">
          <span class="kicker">Parte 3</span>
          ${eh100 ? `<h2 id="trofeus-t">Os <em>${totalCore}</em> itens do 100%</h2>
          <nav class="grupos-100" aria-label="Grupos do checklist" id="grupos-100"></nav>
          <div class="filtros" role="group" aria-label="Filtrar itens" id="filtros"></div>
          <div class="cem" id="lista-cem"></div>` : `<h2 id="trofeus-t">Os <em>${semPlatina.length + 1}</em> troféus, um por um${J.trofeus.length > semPlatina.length + 1 ? ` <small class="extra-h">+ ${J.trofeus.length - semPlatina.length - 1} extra fora da platina</small>` : ''}</h2>
          <div class="filtros" role="group" aria-label="Filtrar troféus" id="filtros"></div>
          <div class="lista" id="lista-trofeus"></div>`}
        </section>
        <section id="checklists" aria-labelledby="checklists-t">
          <span class="kicker">Parte 4</span>
          <h2 id="checklists-t">${eh100 ? 'Extras <em>fora da conta</em>' : 'Checklists de <em>campo</em>'}</h2>
          ${eh100 ? '<p class="nota">Coisas que as fontes listam, mas que não entram na porcentagem desta edição.</p>' : ''}
          <div class="etapas" id="lista-checklists"></div>
        </section>
        ${temBuilds ? `<section id="builds" aria-labelledby="builds-t">
          <span class="kicker">Parte 5</span>
          <h2 id="builds-t">Builds do <em>grupo</em></h2>
          <div class="box dica" style="margin-bottom:22px">
            <span class="rotulo">Como ler</span>
            <p style="margin:6px 0 0">${esc(J.buildsIntro || '')}</p>
          </div>
          <div class="abas" role="tablist" aria-label="Escolha o personagem" id="abas-builds"></div>
          <div class="painel-build" role="tabpanel" id="painel-build" aria-live="polite"></div>
        </section>` : ''}
        <section id="fontes" aria-labelledby="fontes-t">
          <span class="kicker">Parte ${temBuilds ? 6 : 5}</span>
          <h2 id="fontes-t">Fontes</h2>
          <p class="fontes">${esc(J.fontesNota || 'Nomes e descrições oficiais em inglês vêm da lista de conquistas da Steam. Tipo de troféu e porcentagem no PSN vêm do PlatPursuit. As traduções e as dicas são da redação, conferidas nas páginas abaixo.')}</p>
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
      <p><b>${p.feitos} de ${p.total}</b> ${unidade(J)}.<br>${p.feitos === p.total && p.total ? (eh100 ? '100%! Pode emoldurar.' : 'Platinado! Pode emoldurar.') : `Faltam ${p.total - p.feitos}.`}</p>`;
  }

  // Próximo passo: o primeiro item não marcado, na ordem do roteiro.
  function proximoPasso() {
    for (const [zi, z] of J.roteiro.entries()) {
      for (const [ci, c] of z.capitulos.entries()) {
        if (c.continuo || z.extra) continue;
        for (const p of passosCap(c)) if (!progresso.checks(slug)[p[0]]) return { zi, ci, z, c, p };
      }
    }
    return null;
  }
  function desenharProximo() {
    const el = document.getElementById('proximo');
    const nx = proximoPasso();
    el.innerHTML = nx
      ? `<span class="rotulo">Você está aqui</span>
         <p class="onde">${esc(nx.z.titulo)} · ${esc(nx.c.titulo)}</p>
         <p class="oque">${esc(nx.p[1])}</p>
         <button class="btn" type="button" data-continuar="${esc(nx.p[0])}" data-cap="${nx.zi}-${nx.ci}">Ir para este passo</button>`
      : `<span class="rotulo">Fim da linha</span><p class="oque">Roteiro inteiro marcado. ${eh100 ? 'Confira o checklist de 100%.' : 'Confira a lista de troféus.'}</p>`;
  }
  function capAberto(chave, c) {
    if (capsAbertos && chave in capsAbertos) return capsAbertos[chave];
    const nx = proximoPasso();
    return !!nx && `${nx.zi}-${nx.ci}` === chave;
  }
  function desenharRoteiro() {
    document.getElementById('etapas').innerHTML = J.roteiro.map((z, zi) => {
      const ids = passosDa(z).map(p => p[0]);
      return `<article class="etapa">
        <div class="num" aria-hidden="true">${zi + 1}</div>
        <div>
          <h3>${esc(z.titulo)} ${contador(ids)}</h3>
          <p>${esc(z.resumo)}</p>
          ${z.capitulos.map((c, ci) => {
            const chave = `${zi}-${ci}`;
            const ps = passosCap(c);
            const cids = ps.map(p => p[0]);
            return `<details class="capitulo" data-cap="${chave}" ${capAberto(chave, c) ? 'open' : ''}>
              <summary><span class="cap-num">${zi + 1}.${ci + 1}</span> <span class="cap-titulo">${esc(c.titulo)}</span> ${contador(cids)}</summary>
              ${c.continuo ? '<p class="nota">Vale a zerada inteira: vá marcando conforme acontecer.</p>' : ''}
              ${c.aviso ? `<p class="sem-volta"><b>Ponto sem volta</b> ${esc(c.aviso)}</p>` : ''}
              <ul class="checks">${ps.map(([id, txt, tr, rot]) => checkbox(id, txt, tr, rot)).join('')}</ul>
            </details>`;
          }).join('')}
          ${z.nota ? `<p class="nota">${esc(z.nota)}</p>` : ''}
        </div>
      </article>`;
    }).join('');
    desenharProximo();
  }
  function atualizarContadores() {
    document.querySelectorAll('.contador[data-ids]').forEach(el => {
      const ids = el.dataset.ids.split(' ');
      el.textContent = `${feitosDe(ids)}/${ids.length}`;
    });
    desenharProximo();
  }

  function desenharPerdiveis() {
    if (eh100) {
      document.getElementById('lista-perdiveis').innerHTML = (J.cuidados || []).map(([titulo, txt]) =>
        `<div><h4>${esc(titulo)}</h4><p style="margin:4px 0 0;font-size:14px">${esc(txt)}</p></div>`).join('');
      return;
    }
    const t = progresso.trofeus(slug);
    const porAto = {};
    J.trofeus.filter(x => x.tags.includes('PERDÍVEL')).forEach(x => { (porAto[x.ato] = porAto[x.ato] || []).push(x); });
    document.getElementById('lista-perdiveis').innerHTML = ATOS.filter(a => porAto[a]).map(a => `
      <div><h4>${esc(NOME_ATO[a])}</h4><ul>${porAto[a].map(x =>
        `<li class="${t[x.id] ? 'feito' : ''}"><a href="#t-${x.id}" data-ir="${x.id}">${esc(x.nome)}</a></li>`).join('')}</ul></div>`).join('');
  }

  const FILTROS = eh100 ? [['todos', 'Todos'], ['faltando', 'Só o que falta']] : [
    ['todos', 'Todos'], ['faltando', 'Faltando'], ['perdiveis', 'Perdíveis'],
    ...J.atos.map(([k, v]) => ['ato:' + k, v]),
  ];
  function desenharFiltros() {
    document.getElementById('filtros').innerHTML = FILTROS.map(([k, v]) =>
      `<button type="button" data-filtro="${k}" aria-pressed="${filtro === k}">${esc(v)}</button>`).join('') +
      (eh100 ? '' : `<label><input type="checkbox" id="ver-ocultos" ${mostrarOcultos ? 'checked' : ''}> Mostrar ocultos (spoiler)</label>`);
  }

  function passaFiltro(x, t) {
    if (filtro === 'faltando') return !t[x.id];
    if (filtro === 'perdiveis') return x.tags.includes('PERDÍVEL');
    if (filtro.startsWith('ato:')) return x.ato === filtro.slice(4);
    return true;
  }

  // Nome do capítulo do roteiro onde cada item é pego, para o checklist de 100%.
  const NOME_CAP = Object.fromEntries((J.roteiro || []).flatMap((z, zi) => z.capitulos.map((c, ci) => [c.cap, `${zi + 1}.${ci + 1} ${c.titulo}`])));
  const grupoBox = g => {
    const c = progresso.checks(slug);
    const ids = g.itens.map(i => i[0]);
    const itens = filtro === 'faltando' ? g.itens.filter(i => !c[i[0]]) : g.itens;
    return `<article class="box grupo-100" id="g-${g.id}">
        <span class="rotulo">${esc(g.titulo)}</span> ${contador(ids)}
        ${g.nota ? `<p class="grupo-nota">${esc(g.nota)}</p>` : ''}
        ${itens.length ? `<ul class="checks">${itens.map(([id, txt, cap]) => checkbox(id, txt, [], null, 'o').replace('</span></label>', ` <small class="onde-cap">${esc(NOME_CAP[cap] || '')}</small></span></label>`)).join('')}</ul>` : '<p class="grupo-nota">Tudo marcado.</p>'}
        <p class="grupo-fonte">Conferido em <a href="${esc(g.fonte)}" target="_blank" rel="noopener">${esc(g.fonte.replace('https://', ''))}</a></p>
      </article>`;
  };
  function desenharCem() {
    if (!eh100) return;
    document.getElementById('grupos-100').innerHTML = OBJ_CORE.map(g =>
      `<a href="#g-${g.id}">${esc(g.titulo)} ${contador(g.itens.map(i => i[0]))}</a>`).join('');
    document.getElementById('lista-cem').innerHTML = OBJ_CORE.map(grupoBox).join('');
  }

  function desenharTrofeus() {
    if (eh100) return desenharCem();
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
    if (eh100) { document.getElementById('lista-checklists').innerHTML = OBJ_EXTRA.map(grupoBox).join(''); return; }
    const c = progresso.checks(slug);
    document.getElementById('lista-checklists').innerHTML = J.checklists.map(cl => {
      const tr = J.trofeus.find(x => x.id === cl.trofeu);
      return `<article class="box">
        <span class="rotulo">${esc(cl.titulo)}</span>
        <p style="margin:8px 0 6px;font-size:14px">Para <a href="#t-${cl.trofeu}" data-ir="${cl.trofeu}">${esc(tr ? tr.nome : cl.trofeu)}</a> ${contador(cl.itens.map(i => i[0]))}</p>
        <ul class="checks">${cl.itens.map(([id, txt]) => checkbox(id, txt)).join('')}</ul>
        <p style="margin:8px 0 0;font-size:13px">Conferido em <a href="${esc(cl.fonte)}" target="_blank" rel="noopener">${esc(cl.fonte.replace('https://', ''))}</a></p>
      </article>`;
    }).join('');
  }

  // ---------- builds dos companheiros ----------
  function desenharAbas() {
    if (!temBuilds) return;
    document.getElementById('abas-builds').innerHTML = J.builds.map(b => {
      const ids = idsBuild(b);
      const sel = b.id === buildAtual;
      return `<button type="button" role="tab" class="aba" id="aba-${b.id}" data-build="${b.id}" aria-selected="${sel}" aria-controls="painel-build" tabindex="${sel ? 0 : -1}">
        <span class="aba-nome">${esc(b.nome)}</span>
        <span class="aba-info">${esc(NOME_ATO[b.ato] || '')} · ${contador(ids)}</span>
      </button>`;
    }).join('');
    // No celular as abas rolam de lado: deixa a escolhida à vista.
    const box = document.getElementById('abas-builds'), sel = document.getElementById('aba-' + buildAtual);
    if (box.scrollWidth > box.clientWidth && sel) box.scrollLeft = sel.offsetLeft - box.offsetLeft - 8;
  }
  function desenharBuild() {
    if (!temBuilds) return;
    const b = J.builds.find(x => x.id === buildAtual);
    const c = progresso.checks(slug);
    const nivelIds = b.niveis.map(x => `b-${b.id}-${x.n}`);
    const itemIds = b.itens.map((_, i) => `b-${b.id}-i${i + 1}`);
    const temSlot = b.itens.some(it => it.slot);
    const proximo = b.niveis.find(x => !c[`b-${b.id}-${x.n}`]);
    const painel = document.getElementById('painel-build');
    painel.setAttribute('aria-labelledby', 'aba-' + b.id);
    painel.innerHTML = `
      <header class="build-topo">
        <div>
          <span class="kicker">${esc(NOME_ATO[b.ato] || '')} · ${esc(b.papel)}</span>
          <h3>${esc(b.nome)}</h3>
          <p class="build-troca"><span>Vem como</span> ${esc(b.origem)} <b aria-hidden="true">→</b> <span>Build</span> <strong>${esc(b.build)}</strong></p>
        </div>
        ${proximo ? `<p class="build-proximo"><span>Próximo nível</span><b>${proximo.n}</b></p>` : '<p class="build-proximo pronto"><span>Build</span><b>✓</b></p>'}
      </header>
      <dl class="build-ficha">
        <dt>Como recrutar</dt><dd>${esc(b.recruta)}</dd>
        <dt>Atributos</dt><dd>${esc(b.atributos)}</dd>
        <dt>A ideia</dt><dd>${esc(b.resumo)}</dd>
      </dl>
      ${b.aviso ? `<div class="box alerta"><span class="rotulo">Atenção</span><p style="margin:6px 0 0">${esc(b.aviso)}</p></div>` : ''}
      <h4 class="build-sub">Nível a nível ${contador(nivelIds)}</h4>
      <ol class="niveis">${b.niveis.map(x => {
        const id = `b-${b.id}-${x.n}`;
        return `<li id="p-${id}" class="nivel${c[id] ? ' feito' : ''}${proximo === x ? ' agora' : ''}">
          <label>
            <input type="checkbox" data-check="${id}" ${c[id] ? 'checked' : ''} aria-label="Nível ${x.n} feito">
            <span class="nivel-n" aria-hidden="true">${x.n}</span>
            <span class="nivel-txt">
              <b>${esc(x.ganha)}</b>
              <span class="escolha">${esc(x.escolha)}</span>
              ${x.magias.length ? `<span class="magias">${x.magias.map(m => `<span class="magia">${esc(m)}</span>`).join('')}</span>` : ''}
              ${x.opcoes ? `<span class="opcoes">${x.opcoes.map(([t, d]) => `<span class="opcao"><b>${esc(t)}</b> ${esc(d)}</span>`).join('')}</span>` : ''}
            </span>
          </label>
        </li>`;
      }).join('')}</ol>
      <h4 class="build-sub">${temSlot ? 'Equipamento, ato por ato' : 'Equipamento, na ordem em que aparece'} ${contador(itemIds)}</h4>
      ${temSlot ? '<p class="legenda-itens"><span class="tag tipo-rec">Recomendado</span> a escolha principal do guia para o espaço. <span class="tag tipo-alt">Alternativa</span> serve no mesmo espaço; fica a seu critério.</p>' : ''}
      <ul class="checks itens-build">${b.itens.map((it, i) => {
        const id = `b-${b.id}-i${i + 1}`;
        const sep = temSlot && (i === 0 || b.itens[i - 1].ato !== it.ato) ? `<li class="ato-sep" aria-hidden="true">${esc(NOME_ATO[it.ato] || it.ato)}</li>` : '';
        const marca = it.slot ? `<span class="tag slot">${esc(it.slot)}</span>${it.tipo ? ` <span class="tag tipo-${it.tipo}">${it.tipo === 'alt' ? 'Alternativa' : 'Recomendado'}</span>` : ''}` : `<span class="tag">${esc(NOME_ATO[it.ato] || it.ato)}</span>`;
        return `${sep}<li id="p-${id}" class="${it.tipo === 'alt' ? 'item-alt' : ''}"><label><input type="checkbox" data-check="${id}" ${c[id] ? 'checked' : ''}><span>${marca} <b>${esc(it.item)}</b>: ${esc(it.porque)} <small>Onde: ${esc(it.onde)}.</small></span></label></li>`;
      }).join('')}</ul>
      ${b.consumiveis ? `<div class="box"><span class="rotulo">Consumíveis</span><p style="margin:6px 0 0">${esc(b.consumiveis)}</p></div>` : ''}
      ${b.variacao ? `<div class="box"><span class="rotulo">Outro caminho</span><p style="margin:6px 0 0">${esc(b.variacao)}</p></div>` : ''}`;
  }
  function selecionarBuild(id, focar) {
    buildAtual = id;
    localStorage.setItem(PREF_BUILD, id);
    history.replaceState(null, '', '#build-' + id);
    desenharAbas(); desenharBuild();
    if (focar) document.getElementById('aba-' + id).focus();
  }

  function tudo() { desenharProgresso(); desenharRoteiro(); desenharPerdiveis(); desenharFiltros(); desenharTrofeus(); desenharChecklists(); desenharAbas(); desenharBuild(); }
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
    const cont = e.target.closest('[data-continuar]');
    if (cont) {
      const det = document.querySelector(`details[data-cap="${cont.dataset.cap}"]`);
      if (det) det.open = true;
      const li = document.getElementById('p-' + cont.dataset.continuar);
      if (li) { li.scrollIntoView({ block: 'center' }); li.classList.add('piscar'); setTimeout(() => li.classList.remove('piscar'), 1600); const inp = li.querySelector('input'); if (inp) inp.focus({ preventScroll: true }); }
      return;
    }
    const ab = e.target.closest('[data-build]');
    if (ab) { selecionarBuild(ab.dataset.build); return; }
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
  // Lembra os capítulos que a pessoa abriu ou fechou (só cliques, não a abertura automática).
  raiz.addEventListener('click', e => {
    const sum = e.target.closest('details[data-cap] > summary');
    if (!sum) return;
    const d = sum.parentElement;
    setTimeout(() => {
      capsAbertos = capsAbertos || {};
      capsAbertos[d.dataset.cap] = d.open;
      localStorage.setItem(PREF_CAPS, JSON.stringify(capsAbertos));
    }, 0);
  });
  raiz.addEventListener('change', e => {
    if (e.target.id === 'ver-ocultos') {
      mostrarOcultos = e.target.checked;
      localStorage.setItem(PREF_SPOILER, mostrarOcultos ? '1' : '0');
      desenharTrofeus();
      return;
    }
    const ch = e.target.closest('[data-check]');
    if (ch) {
      // O mesmo item pode aparecer no roteiro e no checklist: mantém as duas caixas iguais.
      document.querySelectorAll(`[data-check="${CSS.escape(ch.dataset.check)}"]`).forEach(x => { x.checked = ch.checked; });
      progresso.alternarCheck(slug, ch.dataset.check, ch.checked);
    }
  });
  // Setas do teclado trocam de personagem nas abas.
  raiz.addEventListener('keydown', e => {
    const ab = e.target.closest('[data-build]');
    if (!ab || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const i = J.builds.findIndex(b => b.id === ab.dataset.build), n = J.builds.length;
    const j = e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + n) % n;
    selecionarBuild(J.builds[j].id, true);
  });
  // Redesenha só o que depende do progresso, para não perder o foco do teclado nos checkboxes.
  document.addEventListener('detonado:progresso', e => {
    const ativo = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.check;
    desenharProgresso(); desenharPerdiveis();
    if (!eh100 || e.detail.origem !== 'local' || !ativo) desenharTrofeus();
    // Mudança local num checkbox: só os contadores. Mudança da nuvem ou de outra aba: redesenha tudo.
    if (e.detail.origem !== 'local' || !ativo) { desenharRoteiro(); desenharChecklists(); desenharAbas(); desenharBuild(); }
    else {
      atualizarContadores();
      // Marca de nível nas builds: atualiza destaque do "próximo nível" sem perder o foco.
      if (ativo.startsWith('b-')) {
        const li = document.activeElement.closest('.nivel');
        if (li) li.classList.toggle('feito', document.activeElement.checked);
        const b = J.builds.find(x => x.id === buildAtual);
        const prox = b && b.niveis.find(x => !progresso.checks(slug)[`b-${b.id}-${x.n}`]);
        document.querySelectorAll('.nivel.agora').forEach(el => el.classList.remove('agora'));
        if (prox) { const el = document.getElementById(`p-b-${b.id}-${prox.n}`); if (el) el.classList.add('agora'); }
        const tp = document.querySelector('.build-proximo');
        if (tp) { tp.classList.toggle('pronto', !prox); tp.innerHTML = prox ? `<span>Próximo nível</span><b>${prox.n}</b>` : '<span>Build</span><b>✓</b>'; }
      }
    }
  });

  if (location.hash) setTimeout(() => {
    const alvo = location.hash.startsWith('#build-') ? '#builds' : location.hash;
    const el = document.querySelector(alvo); if (el) el.scrollIntoView();
  }, 50);
})();

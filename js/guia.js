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
  // "Só o que falta": esconde o que já foi marcado no roteiro, nos checklists e nas builds. Vale para todos os guias.
  const PREF_FALTA = 'detonado-pref-so-falta';
  let soFalta = localStorage.getItem(PREF_FALTA) === '1';
  let filtro = soFalta ? 'faltando' : 'todos';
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
  // Passo perdível: ligado a um troféu com a tag PERDÍVEL (só o que os dados dizem; nada é inventado).
  const PERDIVEIS = new Set(J.trofeus.filter(t => t.tags.includes('PERDÍVEL')).map(t => t.id));
  const ehPerdivel = trofeus => (trofeus || []).some(t => PERDIVEIS.has(t));
  const checkbox = (id, texto, trofeus, rotulo, prefixo = 'p') => {
    const feito = !!progresso.checks(slug)[id];
    const perd = ehPerdivel(trofeus);
    // a classe "feito" é fixada no desenho: marcar agora não some com o passo na hora, só no próximo desenho
    const cls = [feito && 'feito', perd && 'perdivel'].filter(Boolean).join(' ');
    return `<li id="${prefixo}-${esc(id)}"${cls ? ` class="${cls}"` : ''}><label><input type="checkbox" data-check="${esc(id)}" ${feito ? 'checked' : ''}><span>${perd ? '<span class="carimbo-perdivel">Perdível</span> ' : ''}${rotulo ? `<span class="tag">${esc(rotulo)}</span> ` : ''}${esc(texto)}</span></label>${chips(trofeus)}</li>`;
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
    <div class="cabeca-impressao" id="cabeca-impressao" aria-hidden="true"></div>
    <header class="abertura" style="--cor-a:${J.cores.a}">
      <div class="d20">${arte(J, J.cores.b)}</div>
      <div class="abertura-in">
        <div>
          <span class="kicker">Edição nº ${String(J.edicao).padStart(2, '0')} · ${J.tipo === 'platina' ? 'Guia de platina' : 'Guia de 100%'}</span>
          <h1>${esc(J.titulo)}</h1>
          <p class="linha-fina">${esc(J.chamada)}</p>
          ${J.recente ? `<div class="aviso-forno"><div class="selo-forno" aria-hidden="true"><b>Acesso antecipado</b><small>pode conter erros</small></div><p>${esc(J.recente)}</p></div>` : ''}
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
        <div class="ferramentas-guia">
          <div class="busca" role="search">
            <label for="busca-guia" class="sr">Buscar no guia</label>
            <input id="busca-guia" type="search" placeholder="Buscar no guia…" autocomplete="off" spellcheck="false"
              role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="busca-res">
            <kbd aria-hidden="true">/</kbd>
            <ul id="busca-res" class="busca-res" role="listbox" aria-label="Resultados" hidden></ul>
          </div>
          <button type="button" class="so-falta-btn" id="so-falta" aria-pressed="${soFalta}">
            <span class="sf-kicker">Esconder os feitos</span>
            <span class="sf-titulo">Só o que falta</span>
            <span class="sf-conta" id="so-falta-conta"></span>
            <span class="sf-dica" id="so-falta-n"></span>
            <span class="sf-carimbo" aria-hidden="true">Ligado</span>
          </button>
          <button type="button" class="imprimir-btn" id="imprimir"><span aria-hidden="true">⎙</span> Imprimir checklist</button>
        </div>
        <strong>Nesta matéria</strong>
        <a href="#roteiro">1. Roteiro</a>
        <a href="#perdiveis">2. ${eh100 ? 'Cuidados' : 'Perdíveis'}</a>
        <a href="#trofeus">3. ${eh100 ? 'Checklist de 100%' : 'Troféus'}</a>
        <a href="#checklists">4. ${eh100 ? 'Extras' : 'Checklists'}</a>
        ${temBuilds ? '<a href="#builds">5. Builds do grupo</a>' : ''}
        <a href="#brinde">${temBuilds ? 6 : 5}. Brinde: pôster</a>
        <a href="#fontes">${temBuilds ? 7 : 6}. Fontes</a>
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
        <section id="brinde" aria-labelledby="brinde-t">
          <span class="kicker">Parte ${temBuilds ? 6 : 5}</span>
          <h2 id="brinde-t">Brinde: <em>pôster central</em></h2>
          <div class="brinde" id="brinde-corpo"></div>
        </section>
        <section id="fontes" aria-labelledby="fontes-t">
          <span class="kicker">Parte ${temBuilds ? 7 : 6}</span>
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
         ${nx.c.aviso ? `<p class="proximo-alerta"><span class="carimbo-chance">Última chance</span> Este capítulo tem um ponto sem volta. Leia o aviso antes de seguir.</p>` : ''}
         <button class="btn" type="button" data-continuar="${esc(nx.p[0])}" data-cap="${nx.zi}-${nx.ci}">Ir para este passo</button>`
      : `<span class="rotulo">Fim da linha</span><p class="oque">Roteiro inteiro marcado. ${eh100 ? 'Confira o checklist de 100%.' : 'Confira a lista de troféus.'}</p>`;
  }
  function capAberto(chave, c) {
    if (capsAbertos && chave in capsAbertos) return capsAbertos[chave];
    const nx = proximoPasso();
    return !!nx && `${nx.zi}-${nx.ci}` === chave;
  }
  // Perdíveis do roteiro, do começo da zerada até este capítulo, ainda sem marcar.
  function perdiveisAte(zi, ci) {
    const c = progresso.checks(slug);
    return J.roteiro[zi].capitulos.slice(0, ci + 1).flatMap((cap, k) =>
      cap.passos.filter(p => ehPerdivel(p[2]) && !c[p[0]]).map(p => ({ id: p[0], txt: p[1], onde: `${zi + 1}.${k + 1}`, chave: `${zi}-${k}` })));
  }
  function caixaChance(zi, ci, aviso) {
    const pend = perdiveisAte(zi, ci);
    const MAX = 6;
    return `<div class="ultima-chance" role="note">
      <span class="carimbo-chance grande" aria-hidden="true">Última chance</span>
      <p class="uc-aviso"><b>Ponto sem volta.</b> ${esc(aviso)}</p>
      ${pend.length ? `<p class="uc-pend">Antes de passar daqui, confira: <b>${pend.length} ${pend.length === 1 ? 'passo perdível' : 'passos perdíveis'}</b> desta zerada até aqui ainda sem marcar.</p>
      <ul class="uc-lista">${pend.slice(0, MAX).map(x => `<li><a href="#p-${esc(x.id)}" data-continuar="${esc(x.id)}" data-cap="${x.chave}"><span>${x.onde}</span> ${esc(x.txt.length > 90 ? x.txt.slice(0, 88) + '…' : x.txt)}</a></li>`).join('')}
        ${pend.length > MAX ? `<li class="uc-mais">e mais ${pend.length - MAX}.</li>` : ''}</ul>`
      : '<p class="uc-ok">✓ Todos os passos perdíveis desta zerada até aqui estão marcados.</p>'}
    </div>`;
  }
  function desenharRoteiro() {
    const marc = progresso.checks(slug);
    document.getElementById('etapas').innerHTML = J.roteiro.map((z, zi) => {
      const ids = passosDa(z).map(p => p[0]);
      const zonaFeita = ids.length > 0 && ids.every(id => marc[id]);
      return `<article class="etapa${zonaFeita ? ' completa' : ''}">
        <div class="num" aria-hidden="true">${zi + 1}</div>
        <div>
          <h3>${esc(z.titulo)} ${contador(ids)}</h3>
          <p>${esc(z.resumo)}</p>
          ${z.capitulos.map((c, ci) => {
            const chave = `${zi}-${ci}`;
            const ps = passosCap(c);
            const cids = ps.map(p => p[0]);
            const capFeito = cids.length > 0 && cids.every(id => marc[id]);
            return `<details class="capitulo${capFeito ? ' completo' : ''}" id="cap-${chave}" data-cap="${chave}" ${capAberto(chave, c) ? 'open' : ''}>
              <summary>${c.aviso ? `<span class="cap-marcas"><span class="cap-num">${zi + 1}.${ci + 1}</span><span class="cap-sem-volta" title="Ponto sem volta">Sem volta</span></span>` : `<span class="cap-num">${zi + 1}.${ci + 1}</span>`} <span class="cap-titulo">${esc(c.titulo)}</span> ${contador(cids)}</summary>
              ${c.continuo ? '<p class="nota">Vale a zerada inteira: vá marcando conforme acontecer.</p>' : ''}
              ${c.aviso ? caixaChance(zi, ci, c.aviso) : ''}
              <ul class="checks">${ps.map(([id, txt, tr, rot]) => checkbox(id, txt, tr, rot)).join('')}</ul>
            </details>`;
          }).join('')}
          ${z.nota ? `<p class="nota">${esc(z.nota)}</p>` : ''}
        </div>
      </article>`;
    }).join('');
    desenharProximo();
    contarEscondidos();
  }
  // passos do roteiro principal (sem as zeradas extras), para o "faltam N de M" do botão
  const IDS_ROTEIRO = [...new Set(J.roteiro.filter(z => !z.extra).flatMap(z => passosDa(z).map(p => p[0])))];
  function contarEscondidos() {
    raiz.classList.toggle('so-falta', soFalta);
    const c = progresso.checks(slug);
    const faltam = IDS_ROTEIRO.filter(id => !c[id]).length;
    const conta = document.getElementById('so-falta-conta');
    if (conta) conta.innerHTML = faltam ? `Faltam <b>${faltam}</b> de ${IDS_ROTEIRO.length} passos` : `<b>✓</b> Roteiro completo`;
    const n = new Set([...raiz.querySelectorAll('.checks li.feito input, .nivel.feito input')].map(i => i.dataset.check)).size;
    const el = document.getElementById('so-falta-n');
    if (el) el.textContent = soFalta ? (n ? `${n} ${n === 1 ? 'feito escondido' : 'feitos escondidos'} · toque para ver tudo` : 'Nada escondido ainda · toque para desligar') : 'Toque para esconder o que já fez';
  }
  // Marcou com o modo ligado: o passo some depois de um instante (dá para ver o risco), e o capítulo fecha se acabou.
  function sumirFeito(id, marcou) {
    const lis = [...raiz.querySelectorAll(`[data-check="${CSS.escape(id)}"]`)].map(i => i.closest('li')).filter(Boolean);
    if (!marcou) {
      lis.forEach(li => { clearTimeout(li._sumir); li.classList.remove('feito', 'sumindo'); fecharContainers(li); });
      contarEscondidos();
      return;
    }
    if (!soFalta) { lis.forEach(li => { li.classList.add('feito'); fecharContainers(li); }); contarEscondidos(); return; }
    lis.forEach(li => {
      clearTimeout(li._sumir);
      li._sumir = setTimeout(() => {
        if (!li.querySelector('input').checked) return;
        // o foco não pode sumir junto: passa para o próximo passo à vista
        const tinhaFoco = li.contains(document.activeElement);
        li.classList.add('sumindo');
        setTimeout(() => {
          if (!li.querySelector('input').checked) { li.classList.remove('sumindo'); return; }
          const prox = tinhaFoco && proximoVisivel(li);
          li.classList.remove('sumindo', 'achado');
          li.classList.add('feito');
          fecharContainers(li);
          if (tinhaFoco) (prox || li.closest('.capitulo')?.querySelector('summary') || document.getElementById('so-falta')).focus({ preventScroll: true });
          contarEscondidos();
        }, 320);
      }, 650);
    });
  }
  function proximoVisivel(li) {
    const todos = [...raiz.querySelectorAll('#etapas input[data-check], #lista-checklists input[data-check], #lista-cem input[data-check], #painel-build input[data-check]')];
    const i = todos.indexOf(li.querySelector('input'));
    return todos.slice(i + 1).find(x => x.offsetParent !== null && !x.closest('li.sumindo')) || null;
  }
  // capítulo e zerada viram "completos" quando todos os passos estão marcados (no modo ligado, somem)
  function fecharContainers(li) {
    const c = progresso.checks(slug);
    const tudoFeito = el => [...el.querySelectorAll('input[data-check]')].every(x => c[x.dataset.check]);
    const cap = li.closest('.capitulo');
    if (cap) { cap.classList.toggle('completo', tudoFeito(cap)); if (!cap.classList.contains('completo')) cap.classList.remove('achado'); }
    const zona = li.closest('.etapa');
    if (zona) zona.classList.toggle('completa', tudoFeito(zona));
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
        return `${sep}<li id="p-${id}" class="${[it.tipo === 'alt' && 'item-alt', c[id] && 'feito'].filter(Boolean).join(' ')}"><label><input type="checkbox" data-check="${id}" ${c[id] ? 'checked' : ''}><span>${marca} <b>${esc(it.item)}</b>: ${esc(it.porque)} <small>Onde: ${esc(it.onde)}.</small></span></label></li>`;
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

  function tudo() { desenharProgresso(); desenharRoteiro(); desenharPerdiveis(); desenharFiltros(); desenharTrofeus(); desenharChecklists(); desenharAbas(); desenharBuild(); contarEscondidos(); desenharBrinde(); }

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

  // ---------- brinde: pôster central ----------
  // Lacrado até o guia fechar (todos os troféus da platina, ou todos os itens do 100%). Aí sai com o nome do leitor.
  const PREF_NOME = 'detonado-nome';
  const CHAVE_CONCLUIU = 'detonado-concluiu-' + slug;
  const completo = () => { const p = progresso.percentual(J); return p.total > 0 && p.feitos === p.total; };
  function dataConclusao() {
    if (platina) { const ts = progresso.trofeus(slug)[platina.id]; if (ts) return dataBR(ts); }
    let ts = +localStorage.getItem(CHAVE_CONCLUIU);
    if (!ts && completo()) { ts = Date.now(); localStorage.setItem(CHAVE_CONCLUIU, String(ts)); }
    return ts ? dataBR(ts) : '';
  }
  const nomeLeitor = () => localStorage.getItem(PREF_NOME) || '';
  const pintarPoster = (canvas, vazio) => window.DetonadoPoster
    ? window.DetonadoPoster.desenhar(canvas, J, { nome: vazio ? '' : nomeLeitor(), data: vazio ? '' : dataConclusao(), arteSvg: arte(J, J.cores.b) })
    : Promise.resolve();
  const baixarPoster = canvas => window.DetonadoPoster.baixar(canvas, `detonado-${String(J.edicao).padStart(2, '0')}-${slug}-poster.png`);
  let brindeEstado = null;
  function desenharBrinde() {
    const el = document.getElementById('brinde-corpo');
    if (!el) return;
    const ok = completo();
    const p = progresso.percentual(J);
    if (brindeEstado === ok) { // só os números mudam: não refaz o formulário (não perde o foco)
      const f = document.getElementById('brinde-faltam');
      if (f) f.textContent = `${p.total - p.feitos}`;
      const b = document.getElementById('brinde-barra');
      if (b) b.style.width = `${p.pct}%`;
      return;
    }
    brindeEstado = ok;
    el.innerHTML = `
      <div class="brinde-poster${ok ? '' : ' lacrado'}">
        <canvas id="poster-canvas" width="1800" height="1200" role="img" aria-label="Pôster central da edição ${J.edicao}: ${esc(J.titulo)}"></canvas>
        ${ok ? '' : '<div class="brinde-plastico" aria-hidden="true"></div><span class="brinde-selo" aria-hidden="true">Lacrado<small>abre no ' + (eh100 ? '100%' : 'platinado') + '</small></span>'}
      </div>
      <div class="brinde-lado">
        ${ok ? `
          <p class="brinde-chamada">Destaque e pendure!</p>
          <p>Você fechou a edição${dataConclusao() ? ` em <b>${dataConclusao()}</b>` : ''}. O pôster central é seu: escreva o nome do jeito que quer ver impresso e baixe.</p>
          <label class="brinde-nome">Seu nome no pôster<input id="poster-nome" type="text" maxlength="28" autocomplete="nickname" value="${esc(nomeLeitor())}" placeholder="Seu nome ou apelido"></label>
          <p class="btn-linha"><button type="button" class="btn" id="poster-baixar">Baixar pôster (PNG)</button>
          <a class="btn sec" href="secoes.html#detonador">Detonador do mês</a></p>
          <p class="nota-pequena">O pôster fica só no seu aparelho até você baixar. Para sair na seção Detonador do mês, mande o print da conquista.</p>`
        : `
          <p class="brinde-chamada">Vem lacrado nesta edição.</p>
          <p>Feche o guia e o pôster central sai do plástico com o seu nome e a data em que você terminou, pronto para baixar.</p>
          <div class="brinde-progresso" aria-hidden="true"><span id="brinde-barra" style="width:${p.pct}%"></span></div>
          <p class="brinde-falta">Faltam <b id="brinde-faltam">${p.total - p.feitos}</b> ${unidade(J)}.</p>`}
      </div>`;
    pintarPoster(document.getElementById('poster-canvas'), !ok);
  }
  let pintando = null;
  raiz.addEventListener('input', e => {
    if (e.target.id !== 'poster-nome' && e.target.id !== 'poster-nome-dlg') return;
    localStorage.setItem(PREF_NOME, e.target.value);
    clearTimeout(pintando);
    pintando = setTimeout(() => {
      const c = e.target.id === 'poster-nome' ? document.getElementById('poster-canvas') : document.getElementById('poster-canvas-dlg');
      if (c) pintarPoster(c, false);
    }, 180);
  });
  raiz.addEventListener('click', e => {
    if (e.target.id === 'poster-baixar') baixarPoster(document.getElementById('poster-canvas'));
  });

  // Fechou agora: o pôster pula da revista, com o som de "completa" das fitas.
  let estavaCompleto = completo();
  function celebrar() {
    const dlg = document.createElement('dialog');
    dlg.className = 'brinde-dlg';
    dlg.innerHTML = `
      <span class="carimbo-chance grande brinde-dlg-carimbo">${eh100 ? '100%!' : 'Platinou!'}</span>
      <h2>Brinde destacado: <em>pôster central</em></h2>
      <canvas id="poster-canvas-dlg" width="1800" height="1200" role="img" aria-label="Seu pôster central"></canvas>
      <label class="brinde-nome">Seu nome no pôster<input id="poster-nome-dlg" type="text" maxlength="28" autocomplete="nickname" value="${esc(nomeLeitor())}" placeholder="Seu nome ou apelido"></label>
      <p class="btn-linha">
        <button type="button" class="btn" data-dlg="baixar">Baixar pôster (PNG)</button>
        <button type="button" class="btn sec" data-dlg="fechar">Depois</button>
      </p>`;
    raiz.appendChild(dlg); // dentro do #guia, para os ouvintes de input valerem
    pintarPoster(dlg.querySelector('canvas'), false);
    dlg.addEventListener('click', ev => {
      const a = ev.target.closest('[data-dlg]');
      if (a && a.dataset.dlg === 'baixar') baixarPoster(dlg.querySelector('canvas'));
      if ((a && a.dataset.dlg === 'fechar') || ev.target === dlg) dlg.close();
    });
    dlg.addEventListener('close', () => { dlg.remove(); brindeEstado = null; desenharBrinde(); });
    dlg.showModal();
    const som = window.DetonadoSons;
    if (som && som.completa) som.completa();
  }
  function conferirBrinde(origem) {
    const agora = completo();
    if (agora && !estavaCompleto && origem === 'local') {
      dataConclusao(); // guarda a data de hoje
      // na platina, deixa o carimbo "Platinou!" aparecer primeiro
      setTimeout(celebrar, platina ? 1900 : 350);
    }
    if (!agora) localStorage.removeItem(CHAVE_CONCLUIU);
    estavaCompleto = agora;
  }

  // ---------- impressão ----------
  // Vira folha de papel: o checklist para riscar à caneta. Dá para escolher as partes e imprimir só o que falta.
  const PARTES = [
    ['roteiro', 'Roteiro'], ['perdiveis', eh100 ? 'Cuidados' : 'Perdíveis'], ['trofeus', eh100 ? 'Checklist de 100%' : 'Troféus'],
    ['checklists', eh100 ? 'Extras' : 'Checklists de campo'], ...(temBuilds ? [['builds', 'Build do personagem aberto']] : []), ['fontes', 'Fontes'],
  ];
  const PREF_IMP = 'detonado-pref-impressao';
  let impressaoPreparada = false, estadoAntes = null;
  function lerPrefImp() {
    try { return JSON.parse(localStorage.getItem(PREF_IMP)) || {}; } catch (e) { return {}; }
  }
  function prepararImpressao(op) {
    if (impressaoPreparada) return;
    impressaoPreparada = true;
    estadoAntes = { soFalta, filtro };
    const html = document.documentElement;
    PARTES.forEach(([k]) => html.classList.toggle('imp-sem-' + k, op.partes ? !op.partes.includes(k) : false));
    html.classList.add('imprimindo');
    if (op.soFalta !== undefined) { soFalta = op.soFalta; filtro = soFalta ? 'faltando' : 'todos'; }
    tudo();
    raiz.querySelectorAll('details.capitulo').forEach(d => { d.open = true; });
    const p = progresso.percentual(J);
    document.getElementById('cabeca-impressao').innerHTML = `
      <div><b class="ci-logo">DETONADO</b> <span>Nº ${String(J.edicao).padStart(2, '0')} · ${eh100 ? 'Guia de 100%' : 'Guia de platina'} · checklist de campo${soFalta ? ' · só o que falta' : ''}</span>
        <strong class="ci-titulo">${esc(J.titulo)}</strong></div>
      <div class="ci-campos"><span>Jogador: ______________________</span><span>Começou em: ___/___/______</span>
        <small>Impresso em ${dataBR(Date.now())} · ${p.feitos} de ${p.total} ${unidade(J)} · kenyont.github.io/detonado/${esc(slug)}.html</small></div>`;
  }
  function desfazerImpressao() {
    if (!impressaoPreparada) return;
    impressaoPreparada = false;
    const html = document.documentElement;
    html.classList.remove('imprimindo');
    PARTES.forEach(([k]) => html.classList.remove('imp-sem-' + k));
    if (estadoAntes) { soFalta = estadoAntes.soFalta; filtro = estadoAntes.filtro; }
    tudo(); // os capítulos voltam a abrir e fechar como estavam
  }
  // Ctrl+P direto, sem o painel: imprime com as escolhas da última vez
  addEventListener('beforeprint', () => prepararImpressao(lerPrefImp()));
  addEventListener('afterprint', desfazerImpressao);
  let dlgImp = null;
  function abrirImpressao() {
    const pref = lerPrefImp();
    const marcada = k => (pref.partes ? pref.partes.includes(k) : k !== 'builds');
    if (!dlgImp) { dlgImp = document.createElement('dialog'); dlgImp.className = 'impressao-dlg'; document.body.appendChild(dlgImp); }
    dlgImp.innerHTML = `
      <form method="dialog">
        <span class="kicker">Folha de papel</span>
        <h2>Imprimir o checklist</h2>
        <p>Sai em preto e branco, com quadradinhos para riscar à caneta do lado do videogame. Os capítulos saem todos abertos.</p>
        <fieldset><legend>O que entra</legend>
          ${PARTES.map(([k, v]) => `<label><input type="checkbox" name="parte" value="${k}" ${marcada(k) ? 'checked' : ''}> ${esc(v)}</label>`).join('')}
        </fieldset>
        <label class="imp-falta"><input type="checkbox" name="falta" ${(pref.soFalta ?? soFalta) ? 'checked' : ''}> Só o que falta <small>(esconde o que você já marcou)</small></label>
        <p class="btn-linha"><button class="btn" value="imprimir">Imprimir</button><button class="btn sec" value="cancelar" formnovalidate>Cancelar</button></p>
      </form>`;
    dlgImp.onclose = () => {
      if (dlgImp.returnValue !== 'imprimir') return;
      const f = dlgImp.querySelector('form');
      const op = { partes: [...f.querySelectorAll('[name=parte]:checked')].map(x => x.value), soFalta: f.querySelector('[name=falta]').checked };
      localStorage.setItem(PREF_IMP, JSON.stringify(op));
      prepararImpressao(op);
      setTimeout(() => { window.print(); }, 60);
    };
    dlgImp.returnValue = '';
    dlgImp.showModal();
  }
  document.getElementById('imprimir').addEventListener('click', abrirImpressao);

  // primeiro desenho: depois de tudo o que ele usa estar declarado
  tudo();

  // ---------- busca ----------
  // Procura em tudo o que o guia tem: capítulos, passos, troféus, itens do 100%, checklists e builds.
  // Sem acento e sem diferença de maiúscula; todas as palavras digitadas precisam aparecer.
  const norm = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  // Os guias guardam nomes de lugares e itens em inglês, como no jogo: "lago" também acha "lake", e vice-versa.
  const GLOSSARIO = {
    lago: 'lake', castelo: 'castle', floresta: 'forest woods', bosque: 'woods grove', templo: 'temple', montanha: 'mountain',
    rio: 'river', vila: 'village', aldeia: 'village', deserto: 'desert', cemiterio: 'graveyard', fortaleza: 'fortress',
    caverna: 'cavern cave', gruta: 'grotto cave', coracao: 'heart', coracoes: 'hearts heart', peca: 'piece', pedaco: 'piece',
    cidade: 'town city', campo: 'field', fazenda: 'ranch', gelo: 'ice', fogo: 'fire', agua: 'water', sombra: 'shadow',
    espirito: 'spirit', poco: 'well', cratera: 'crater', garrafa: 'bottle', espada: 'sword', escudo: 'shield',
    mascara: 'mask', fada: 'fairy', fadas: 'fairies fairy', musica: 'song', cancao: 'song', arvore: 'tree', sapo: 'frog',
    pesca: 'fishing', peixe: 'fish', galinha: 'cucco chicken', vaca: 'cow', cavalo: 'horse', flecha: 'arrow', bomba: 'bomb',
    botas: 'boots', luvas: 'gauntlets gloves', tunica: 'tunic', aranha: 'skulltula spider', dragao: 'dragon', torre: 'tower',
    ponte: 'bridge', portao: 'gate', cripta: 'crypt', pantano: 'swamp', mina: 'mine', ruinas: 'ruins',
  };
  const ALTERNATIVAS = {};
  Object.entries(GLOSSARIO).forEach(([pt, en]) => en.split(' ').forEach(e => {
    (ALTERNATIVAS[pt] = ALTERNATIVAS[pt] || []).push(e);
    (ALTERNATIVAS[e] = ALTERNATIVAS[e] || []).push(pt);
  }));
  const formas = p => [p, ...(ALTERNATIVAS[p] || [])];
  function indiceBusca() {
    const c = progresso.checks(slug), t = progresso.trofeus(slug);
    const r = [];
    J.roteiro.forEach((z, zi) => z.capitulos.forEach((cap, ci) => {
      const chave = `${zi}-${ci}`, onde = `${zi + 1}.${ci + 1} ${cap.titulo}`;
      r.push({ tipo: 'Capítulo', onde: z.titulo, titulo: `${zi + 1}.${ci + 1} ${cap.titulo}`, busca: cap.titulo, peso: 3, ir: { cap: chave } });
      cap.passos.forEach(p => r.push({ tipo: 'Roteiro', onde, titulo: p[1], busca: `${p[1]} ${p[3] || ''}`, feito: !!c[p[0]], perd: ehPerdivel(p[2]), ir: { cap: chave, el: 'p-' + p[0] } }));
    }));
    if (eh100) {
      OBJ.forEach(g => g.itens.forEach(([id, txt, cap]) => r.push({ tipo: g.extra ? 'Extra' : 'Checklist de 100%', onde: `${g.titulo}${NOME_CAP[cap] ? ' · ' + NOME_CAP[cap] : ''}`, titulo: txt, busca: `${txt} ${g.titulo} ${NOME_CAP[cap] || ''}`, feito: !!c[id], ir: { el: 'o-' + id, filtro: true } })));
    } else {
      J.trofeus.forEach(x => {
        const ganho = !!t[x.id];
        // troféu oculto não aparece na busca enquanto for spoiler
        if (x.oculto && !ganho && !mostrarOcultos && !revelados.has(x.id)) return;
        r.push({ tipo: 'Troféu', onde: `${GRAU[x.grau][1]} · ${NOME_ATO[x.ato] || ''}`, titulo: x.nome, sub: x.pt, busca: `${x.nome} ${x.pt} ${x.desc} ${x.dica} ${x.tags.join(' ')}`, peso: 2, feito: ganho, perd: x.tags.includes('PERDÍVEL'), ir: { el: 't-' + x.id, filtro: true } });
      });
      (J.checklists || []).forEach(cl => cl.itens.forEach(([id, txt]) => r.push({ tipo: 'Checklist', onde: cl.titulo, titulo: txt, busca: `${txt} ${cl.titulo}`, feito: !!c[id], ir: { el: 'p-' + id } })));
    }
    if (temBuilds) J.builds.forEach(b => {
      b.niveis.forEach(x => r.push({ tipo: 'Build', onde: `${b.nome} · nível ${x.n}`, titulo: `${x.ganha}: ${x.escolha}`, busca: `${b.nome} ${x.ganha} ${x.escolha} ${x.magias.join(' ')} ${(x.opcoes || []).map(o => o.join(' ')).join(' ')}`, feito: !!c[`b-${b.id}-${x.n}`], ir: { build: b.id, el: `p-b-${b.id}-${x.n}` } }));
      b.itens.forEach((it, i) => r.push({ tipo: 'Equipamento', onde: `${b.nome}${it.slot ? ' · ' + it.slot : ''}`, titulo: it.item, sub: it.porque, busca: `${it.item} ${b.nome} ${it.slot || ''} ${it.porque} ${it.onde}`, peso: 2, feito: !!c[`b-${b.id}-i${i + 1}`], ir: { build: b.id, el: `p-b-${b.id}-i${i + 1}` } }));
    });
    r.forEach(x => { x.n = norm(x.busca); x.nt = norm(x.titulo); });
    return r;
  }
  // trecho do texto em volta da primeira palavra achada, com as palavras marcadas
  function trecho(txt, palavras, max = 120) {
    const n = norm(txt);
    let i = Math.min(...palavras.map(p => { const k = n.indexOf(p); return k < 0 ? Infinity : k; }));
    if (!isFinite(i)) i = 0;
    let ini = Math.max(0, i - 40), fim = Math.min(txt.length, ini + max);
    if (fim - ini < max) ini = Math.max(0, fim - max);
    const pedaco = txt.slice(ini, fim), pn = norm(pedaco);
    const marcas = new Array(pedaco.length).fill(false);
    palavras.forEach(p => { let k = pn.indexOf(p); while (k >= 0) { for (let m = k; m < k + p.length; m++) marcas[m] = true; k = pn.indexOf(p, k + 1); } });
    let out = '', aberto = false;
    // a normalização tira só os acentos (um caractere vira um), então as posições batem
    [...pedaco].forEach((ch, m) => {
      if (marcas[m] && !aberto) { out += '<mark>'; aberto = true; }
      if (!marcas[m] && aberto) { out += '</mark>'; aberto = false; }
      out += esc(ch);
    });
    if (aberto) out += '</mark>';
    return (ini > 0 ? '…' : '') + out + (fim < txt.length ? '…' : '');
  }
  const campo = document.getElementById('busca-guia');
  const lista = document.getElementById('busca-res');
  let achados = [], ativo = -1;
  function buscar() {
    const q = norm(campo.value).trim();
    const palavras = q.split(/\s+/).filter(Boolean);
    if (!palavras.length) { fecharBusca(); return; }
    const todos = indiceBusca();
    const tem = (txt, p) => formas(p).some(f => txt.includes(f));
    achados = todos.filter(x => palavras.every(p => tem(x.n, p)))
      .map(x => ({ x, nota: (x.peso || 1) + (palavras.every(p => tem(x.nt, p)) ? 3 : 0) + (formas(palavras[0]).some(f => x.nt.startsWith(f)) ? 2 : 0) - (x.feito ? 0.5 : 0) }))
      .sort((a, b) => b.nota - a.nota).slice(0, 40).map(a => a.x);
    ativo = achados.length ? 0 : -1;
    const realce = palavras.flatMap(formas);
    lista.innerHTML = achados.length ? achados.map((x, i) => `
      <li role="option" id="br-${i}" data-br="${i}" aria-selected="${i === ativo}" class="${x.feito ? 'br-feito' : ''}">
        <span class="br-tipo">${esc(x.tipo)}${x.perd ? ' <span class="carimbo-perdivel">Perdível</span>' : ''}${x.feito ? ' <span class="br-ok">✓ feito</span>' : ''}</span>
        <span class="br-titulo">${trecho(x.titulo, realce, 110)}</span>
        ${x.sub ? `<span class="br-sub">${trecho(x.sub, realce, 90)}</span>` : ''}
        <span class="br-onde">${esc(x.onde)}</span>
      </li>`).join('') + (achados.length === 40 ? '<li class="br-nada">Mostrando os 40 primeiros. Digite mais uma palavra para afinar.</li>' : '')
      : `<li class="br-nada">Nada com “${esc(campo.value.trim())}”. Tente outra palavra, em inglês ou em português.</li>`;
    lista.hidden = false;
    campo.setAttribute('aria-expanded', 'true');
    marcarAtivo();
  }
  function marcarAtivo() {
    lista.querySelectorAll('[data-br]').forEach(li => li.setAttribute('aria-selected', String(+li.dataset.br === ativo)));
    if (ativo >= 0) { campo.setAttribute('aria-activedescendant', 'br-' + ativo); const li = document.getElementById('br-' + ativo); if (li) li.scrollIntoView({ block: 'nearest' }); }
    else campo.removeAttribute('aria-activedescendant');
  }
  function fecharBusca() {
    lista.hidden = true; lista.innerHTML = ''; achados = []; ativo = -1;
    campo.setAttribute('aria-expanded', 'false'); campo.removeAttribute('aria-activedescendant');
  }
  function irPara(x) {
    fecharBusca();
    const alvo = x.ir;
    if (alvo.build && alvo.build !== buildAtual) selecionarBuild(alvo.build);
    // escondido pelo filtro de troféus ou do 100%: volta para "todos"
    if (alvo.filtro && !document.getElementById(alvo.el)) { filtro = 'todos'; desenharFiltros(); desenharTrofeus(); }
    let el = alvo.el ? document.getElementById(alvo.el) : null;
    const det = alvo.cap ? document.getElementById('cap-' + alvo.cap) : null;
    if (det) det.open = true;
    if (!el && det) el = det.querySelector('summary');
    if (!el) return;
    // no modo "só o que falta" o que já foi feito fica escondido: mostra só este, até o próximo desenho
    [el, el.closest('.capitulo'), el.closest('.etapa')].forEach(n => n && n.classList.add('achado'));
    const piscante = el.tagName === 'SUMMARY' ? el.parentElement : el;
    el.scrollIntoView({ block: 'center', behavior: semMovimento ? 'auto' : 'smooth' });
    piscante.classList.remove('piscar'); void piscante.offsetWidth; piscante.classList.add('piscar');
    setTimeout(() => piscante.classList.remove('piscar'), 1700);
    const foco = el.querySelector && el.querySelector('input, button');
    if (foco) foco.focus({ preventScroll: true }); else campo.blur();
  }
  const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  campo.addEventListener('input', buscar);
  campo.addEventListener('focus', () => { if (campo.value.trim()) buscar(); });
  campo.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!achados.length) return;
      e.preventDefault();
      ativo = (ativo + (e.key === 'ArrowDown' ? 1 : -1) + achados.length) % achados.length;
      marcarAtivo();
    } else if (e.key === 'Enter') {
      if (ativo >= 0 && achados[ativo]) { e.preventDefault(); irPara(achados[ativo]); }
    } else if (e.key === 'Escape') {
      if (!lista.hidden) { e.preventDefault(); fecharBusca(); } else if (campo.value) { campo.value = ''; } else campo.blur();
    }
  });
  lista.addEventListener('mousedown', e => e.preventDefault()); // não tira o foco do campo antes do clique
  lista.addEventListener('click', e => {
    const li = e.target.closest('[data-br]');
    if (li) irPara(achados[+li.dataset.br]);
  });
  document.addEventListener('click', e => { if (!e.target.closest('.busca')) fecharBusca(); });
  // "/" em qualquer lugar da página leva para a busca (como em muitos sites)
  document.addEventListener('keydown', e => {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && t.type !== 'checkbox')) return;
    e.preventDefault();
    campo.focus(); campo.select();
  });
  // no celular o índice fica lá em cima: um botão flutuante leva até a busca
  document.body.insertAdjacentHTML('beforeend', '<button type="button" class="busca-flutuante" id="busca-flutuante" aria-label="Buscar no guia"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg></button>');
  document.getElementById('busca-flutuante').addEventListener('click', () => {
    campo.scrollIntoView({ block: 'center' });
    campo.focus({ preventScroll: true });
  });

  // ---------- só o que falta ----------
  document.getElementById('so-falta').addEventListener('click', e => {
    soFalta = !soFalta;
    localStorage.setItem(PREF_FALTA, soFalta ? '1' : '0');
    e.currentTarget.setAttribute('aria-pressed', String(soFalta));
    filtro = soFalta ? 'faltando' : 'todos';
    tudo();
    aviso(soFalta ? 'Escondendo o que você já fez.' : 'Mostrando tudo de novo.', 1600);
  });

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
      e.preventDefault();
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
      sumirFeito(ch.dataset.check, ch.checked);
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
        const b = J.builds.find(x => x.id === buildAtual);
        const prox = b && b.niveis.find(x => !progresso.checks(slug)[`b-${b.id}-${x.n}`]);
        document.querySelectorAll('.nivel.agora').forEach(el => el.classList.remove('agora'));
        if (prox) { const el = document.getElementById(`p-b-${b.id}-${prox.n}`); if (el) el.classList.add('agora'); }
        const tp = document.querySelector('.build-proximo');
        if (tp) { tp.classList.toggle('pronto', !prox); tp.innerHTML = prox ? `<span>Próximo nível</span><b>${prox.n}</b>` : '<span>Build</span><b>✓</b>'; }
      }
    }
    contarEscondidos();
    desenharBrinde();
    conferirBrinde(e.detail.origem);
  });

  if (location.hash) setTimeout(() => {
    const alvo = location.hash.startsWith('#build-') ? '#builds' : location.hash;
    const el = document.querySelector(alvo); if (el) el.scrollIntoView();
  }, 50);
})();

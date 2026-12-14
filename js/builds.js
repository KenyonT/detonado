// DETONADO — seção Builds. Cada build vem de js/builds/<slug>.js (window.DETONADO_BUILDS).
// Quatro áreas: Campanha, Endgame, Recompensas e Crafting. No computador a navegação fica fixa ao lado;
// no celular vira uma barra de abas no topo. Nível, etapa, variante e checks ficam salvos no navegador.
(function () {
  const { esc, cabecalho, rodape, aviso } = window.Detonado;
  cabecalho();
  rodape();
  document.querySelector('.topo .nav-builds')?.setAttribute('aria-current', 'page');
  // a navegação fixa da build começa logo abaixo do cabeçalho do site (que também é fixo)
  const medirTopo = () => document.documentElement.style.setProperty('--topo-h', (document.querySelector('.topo')?.offsetHeight || 0) + 'px');
  medirTopo(); window.addEventListener('resize', medirTopo);

  const BUILDS = (window.DETONADO_BUILDS || []).slice().sort((a, b) => b.edicao - a.edicao);
  const raiz = document.getElementById('builds');
  const pedida = new URLSearchParams(location.search).get('build');
  if (!BUILDS.length) { raiz.innerHTML = '<p class="bd-vazio">Nenhuma build publicada ainda.</p>'; return; }
  const dois = n => String(n).padStart(2, '0');
  const linkBuild = b => `builds.html?build=${encodeURIComponent(b.slug)}`;

  // ---------- banca: sem ?build=, cada build é uma revista, como na página das edições ----------
  // O HTML é o mesmo da página inicial; js/capa.js (carregado depois) monta a capa, as setas e a abertura.
  const B = BUILDS.find(b => b.slug === pedida);
  if (!B) {
    if (pedida) history.replaceState(null, '', 'builds.html');
    raiz.innerHTML = `
      <div class="capa" id="edicoes">
        <div class="banca">
          <div class="capa-atras" id="capa-atras" aria-hidden="true"></div>
          <a class="capa-principal" id="capa-destaque" href="#"></a>
        </div>
        <div class="lateral">
          <section class="sumario" aria-labelledby="sumario-t">
            <span class="kicker">Builds</span>
            <h2 id="sumario-t">Sumário</h2>
            <ol id="sumario"></ol>
          </section>
          <aside class="box dica">
            <span class="rotulo">Como usar</span>
            <p style="margin:6px 0 0">Cada build é uma edição: abra a revista e diga em que nível você está. Ela mostra o que fazer agora, as gemas com os suportes em ordem e o que vem depois, da campanha ao endgame. Tudo fica salvo no navegador.</p>
          </aside>
        </div>
      </div>`;
    window.DETONADO_CAPA = {
      itens: BUILDS.map(b => ({
        edicao: b.edicao, titulo: b.titulo, tituloCurto: b.titulo, cores: b.cores, chamada: b.chamada, recente: b.recente,
        href: linkBuild(b), plataforma: `${b.jogoCurto || b.jogo} ${b.versao}`, arte: window.Detonado.arte({ arte: b.arte || 'gema' }, b.cores.b),
        capaLinhas: [
          [b.etapas.length, 'etapas de campanha'],
          [b.variantes.length, b.variantes.length === 1 ? 'setup de endgame' : 'variantes de endgame'],
          (b.crafting || []).length ? [b.crafting.length, 'receitas de crafting'] : [b.recompensas.length, 'recompensas da campanha'],
        ],
        faixa: `Build · ${b.classe} ${b.ascendencia}`,
        selo: 'Build<br>nível 1<br>ao fim',
        barras: `Build de ${b.autor}`,
        aria: `Build nº ${b.edicao}: ${b.titulo}, de ${b.autor}, para ${b.jogo} ${b.versao}`,
        sub: `${b.jogo} ${b.versao} · ${b.ascendencia} · de ${b.autor}`,
        miolo: [
          `Campanha: ${b.etapas.length} etapas, níveis ${b.etapas[0].de} a ${b.etapas[b.etapas.length - 1].ate}`,
          'O que fazer agora, no seu nível',
          'Gemas e suportes por prioridade',
          `Endgame: ${b.variantes.map(v => v.nome).join(', ')}`,
          ...(b.arvore ? [b.ascensao ? `Árvore interativa e ascendência ${b.ascendencia}` : 'Árvore interativa de cada etapa'] : []),
          `Recompensas: ${b.recompensas.length} marcos da campanha`,
          ...((b.crafting || []).length ? [`Crafting: ${b.crafting.length} receitas`] : []),
        ],
      })),
    };
    return;
  }
  // Áreas: Campanha, Endgame, Árvore (se a build tem o mapa interativo), Recompensas e Crafting (se tem receitas).
  const AREAS = [['campanha', 'Campanha'], ['endgame', 'Endgame'], ...(B.arvore ? [['arvore', 'Árvore']] : []),
    ['recompensas', 'Recompensas'], ...((B.crafting || []).length ? [['crafting', 'Crafting']] : [])];
  const numArea = id => dois(AREAS.findIndex(a => a[0] === id) + 1);
  const TIPO = { gema: 'Gema', arma: 'Arma', frasco: 'Frasco', fim: 'Endgame' };

  // ---------- estado salvo ----------
  const CHAVE = 'detonado-build-' + B.slug;
  const ler = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { return {}; } };
  const est = Object.assign({ area: 'campanha', nivel: 1, etapa: null, variante: 'early', rec: {}, mapa: {}, arv: null, arvAsc: false, rota: {}, atlas: {}, esc: {} }, ler());
  if (!AREAS.some(a => a[0] === est.area)) est.area = 'campanha';
  const gravar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(est)); } catch (e) { /* sem espaço: segue sem salvar */ } };
  const hashArea = location.hash.slice(1);
  if (AREAS.some(a => a[0] === hashArea)) est.area = hashArea;
  const etapaDoNivel = n => B.etapas.find(e => n >= e.de && n <= e.ate) || B.etapas[B.etapas.length - 1];
  if (!B.etapas.some(e => e.id === est.etapa)) est.etapa = etapaDoNivel(est.nivel).id;
  if (!B.variantes.some(v => v.id === est.variante)) est.variante = B.variantes[0].id;

  // ---------- pedaços reaproveitados ----------
  const setTxt = s => (s ? (/^\d$/.test(s) ? `Set ${s}` : s) : '');
  const cardGema = g => `
    <li class="bd-gema${g.mudou ? ' mudou' : ''}">
      <div class="bd-gema-topo"><b>${esc(g.nome)}</b>${g.set ? `<span class="bd-set" data-set="${esc(g.set)}">${esc(setTxt(g.set))}</span>` : ''}${g.mudou ? '<span class="bd-novo">mudou</span>' : ''}</div>
      ${g.sup.length
        ? `<ol class="bd-sup" aria-label="Suportes de ${esc(g.nome)}, da esquerda para a direita por prioridade">${g.sup.map((s, i) => `<li><small>${i + 1}</small>${esc(s)}</li>`).join('')}</ol>`
        : '<p class="bd-sem">Sem suporte listado</p>'}
    </li>`;
  const listaGemas = (gemas, legenda) => `
    <p class="bd-legenda">${legenda || 'Suportes da esquerda para a direita, por prioridade: se faltar encaixe, o último da fila é o primeiro a sair.'}</p>
    <ul class="bd-gemas">${gemas.map(cardGema).join('')}</ul>`;
  const rotacao = (titulo, passos, cls) => `
    <div class="bd-rot ${cls}">
      <h4>${titulo}</h4>
      <ol>${passos.map(p => `<li>${esc(p)}</li>`).join('')}</ol>
    </div>`;
  const tabela = (cab, linhas) => `
    <div class="bd-tabela-wrap"><table class="bd-tabela">
      <thead><tr>${cab.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${linhas.map(l => `<tr>${l.map((c, i) => i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
  // Árvore: se a build tem o mapa interativo (arvores/<slug>.html), ele entra embutido, já na variante certa.
  // Ordem das variantes do mapa: as etapas da campanha e depois as variantes de endgame.
  const caixaArvore = (titulo, url, variante, n) => `
    <div class="bd-arvore${B.arvore ? ' tem-mapa' : ''}">
      <div>
        <h4>${esc(titulo)}</h4>
        ${B.arvore
          ? `<p>Mapa interativo com as alocações de Fubgun sobre a árvore oficial da GGG. Arraste, use o zoom e toque num nó para ver o que ele faz; a numeração segue a ordem sugerida e o seletor de pontos separa o Set 1 do Set 2. Para importar no planner, use o <b>Download Build File</b> da página original${variante ? `, com <b>${esc(variante)}</b> escolhida` : ''}.</p>`
          : `<p>A redação não desenhou a árvore nem preencheu os itens do planner: não deu para conferir os dados exatos ${variante ? `da variante <b>${esc(variante)}</b>` : 'de cada etapa'}. Abra no Mobalytics${variante ? `, escolha <b>${esc(variante)}</b>` : ', escolha a etapa'} e use o botão <b>Download Build File</b> da página original: ele exporta a variante selecionada.</p>`}
      </div>
      <a class="bd-btn" href="${esc(url)}" target="_blank" rel="noopener">Abrir árvore no Mobalytics ↗</a>
      ${B.arvore ? `<iframe class="bd-arvore-mapa" src="${esc(B.arvore)}${B.arvore.includes("?") ? "&amp;" : "?"}embed=1&amp;visao=build&amp;variante=${n}" title="Árvore interativa: ${esc(variante || titulo)}" loading="lazy"></iframe>` : ''}
    </div>`;
  // o iframe é da mesma origem: a altura acompanha o conteúdo, sem barra de rolagem dupla
  raiz.addEventListener('load', ev => {
    const f = ev.target;
    if (!f.classList || !f.classList.contains('bd-arvore-mapa')) return;
    try {
      const doc = f.contentDocument, ajustar = () => { f.style.height = doc.documentElement.scrollHeight + 'px'; };
      ajustar(); new ResizeObserver(ajustar).observe(doc.body);
    } catch (e) { /* outra origem: fica a altura do CSS */ }
  }, true);
  const checklistMapas = () => `
    <div class="bd-check-bloco">
      <h4>${esc(B.tituloEntrada || 'Checklist de entrada nos mapas')}</h4>
      <ul class="bd-check">${B.entradaMapas.map(([id, t]) => `
        <li><label><input type="checkbox" data-mapa="${esc(id)}"${est.mapa[id] ? ' checked' : ''}><span>${esc(t)}</span></label></li>`).join('')}
      </ul>
      <p class="bd-nota">A mesma lista aparece na Campanha (${esc(B.etapas[B.etapas.length - 1].titulo)}) e no Endgame (${esc(B.variantes[0].nome)}): marcar num lugar marca no outro.</p>
    </div>`;

  // Rota por área (tarefas com gatilho de área, não de nível) e entrada nos mapas (fim da campanha): checklists salvas.
  const checklist = (titulo, chave, itens, nota, fonte) => `
    <div class="bd-check-bloco">
      <h4>${esc(titulo)}</h4>
      <ol class="bd-check bd-rota">${itens.map(it => {
        const [id, a, b] = it;
        return `<li><label><input type="checkbox" data-lista="${chave}" data-item="${esc(id)}"${est[chave][id] ? ' checked' : ''}><span>${b ? `<b>${esc(a)}</b><em>${esc(b)}</em>` : esc(a)}</span></label></li>`;
      }).join('')}</ol>
      ${nota ? `<p class="bd-nota">${esc(nota)}${fonte ? ` <a href="${esc(fonte[1])}" target="_blank" rel="noopener">${esc(fonte[0])} ↗</a>` : ''}</p>` : ''}
    </div>`;
  const blocoRota = () => (B.rota ? checklist(B.rota.titulo, 'rota', B.rota.itens, B.rota.nota) : '');
  const blocoAtlas = () => (B.atlas ? checklist(B.atlas.titulo, 'atlas', B.atlas.itens, B.atlas.nota, B.atlas.fonte) : '');

  // Totais das recompensas: só o que a tabela lista, sem somar resistências nem defesas automaticamente.
  function totais() {
    const t = { feitos: 0, total: B.recompensas.length, pts: 0, ptsTot: 0, sp: 0, spTot: 0 };
    for (const [id, , , , p, s] of B.recompensas) {
      t.ptsTot += p; t.spTot += s;
      if (est.rec[id]) { t.feitos++; t.pts += p; t.sp += s; }
    }
    return t;
  }
  const resumoRec = () => {
    const t = totais();
    return `<a class="bd-resumo-rec" href="#recompensas" data-ir-area="recompensas">
      <span><b data-tot="feitos">${t.feitos}</b>/${t.total} recompensas</span>
      <span><b data-tot="pts">${t.pts}</b>/${t.ptsTot} pontos de conjunto</span>
      <span><b data-tot="sp">${t.sp}</b>/${t.spTot} Spirit</span>
      <em>Ver checklist →</em>
    </a>`;
  };

  // ---------- esqueleto ----------
  const outras = BUILDS.filter(b => b !== B);
  raiz.style.setProperty('--bd-a', B.cores.a);
  raiz.style.setProperty('--bd-b', B.cores.b);
  raiz.innerHTML = `
    <header class="bd-abertura">
      <div class="bd-abertura-in">
        <span class="kicker">Builds · Edição nº ${dois(B.edicao)} · ${esc(B.jogo)} ${esc(B.versao)}</span>
        <h1>${esc(B.titulo)}</h1>
        <p class="linha-fina">${esc(B.chamada)}</p>
        ${B.recente ? `<div class="aviso-forno"><div class="selo-forno" aria-hidden="true"><b>Acesso antecipado</b><small>pode conter erros</small></div><p>${esc(B.recente)}</p></div>` : ''}
      </div>
      <aside class="ficha bd-ficha" aria-label="Ficha da build">
        <h2>Ficha da build</h2>
        <dl>
          <dt>Jogo</dt><dd>${esc(B.jogo)} ${esc(B.versao)}</dd>
          <dt>Classe</dt><dd>${esc(B.classe)}</dd>
          <dt>Ascendência</dt><dd>${esc(B.ascendencia)}</dd>
          <dt>Autor</dt><dd>${esc(B.autor)}</dd>
        </dl>
        <p class="bd-originais">Guias originais: <a href="${esc(B.links.leveling)}" target="_blank" rel="noopener">leveling ↗</a> · <a href="${esc(B.links.endgame)}" target="_blank" rel="noopener">endgame ↗</a></p>
      </aside>
    </header>
    <nav class="bd-outras" aria-label="Outras builds"><a href="builds.html">‹ Banca de builds</a>${outras.map(o => `<a href="${linkBuild(o)}">Nº ${dois(o.edicao)} · ${esc(o.titulo)}</a>`).join('')}</nav>
    <div class="bd-corpo">
      <nav class="bd-nav" aria-label="Áreas da build">
        <div class="bd-abas" role="tablist" aria-label="Áreas">
          ${AREAS.map(([id, nome], i) => `<button type="button" role="tab" id="aba-${id}" aria-controls="area-${id}" data-area="${id}"><b>${dois(i + 1)}</b> ${nome}</button>`).join('')}
        </div>
        <div class="bd-sub" id="bd-sub"></div>
      </nav>
      <div class="bd-areas">
        ${AREAS.map(([id, nome]) => `<section class="bd-area" role="tabpanel" id="area-${id}" aria-labelledby="aba-${id}" tabindex="-1" hidden></section>`).join('')}
      </div>
    </div>
    <p class="bd-credito">Build de <b>${esc(B.autor)}</b> · Adaptação em português para consulta durante o jogo, com links para os dois guias originais:
      <a href="${esc(B.links.leveling)}" target="_blank" rel="noopener">leveling</a> e <a href="${esc(B.links.endgame)}" target="_blank" rel="noopener">endgame</a> (Mobalytics).</p>`;

  const area = id => document.getElementById('area-' + id);

  // ---------- Campanha ----------
  function proximos(ref) {
    // as próximas trocas a partir do nível de referência: as do próprio nível e as três seguintes
    const vindo = B.marcos.filter(m => m[0] >= ref);
    const niveis = [...new Set(vindo.map(m => m[0]))].slice(0, 3);
    return vindo.filter(m => niveis.includes(m[0]));
  }
  function desenharCampanha() {
    const e = B.etapas.find(x => x.id === est.etapa);
    const noNivel = est.nivel >= e.de && est.nivel <= e.ate;
    const ref = noNivel ? est.nivel : e.de;
    const prox = proximos(ref);
    const reuso = B.etapas.find(x => x.config === e.config && x.id !== e.id && x.de < e.de);
    const gemas = B.configs[e.config];
    area('campanha').innerHTML = `
      <div class="bd-area-cab">
        <span class="kicker">Área ${numArea('campanha')}</span>
        <h2>Campanha</h2>
      </div>
      <div class="bd-nivel">
        <label for="bd-nivel-in">Seu nível</label>
        <div class="bd-nivel-ctrl">
          <button type="button" data-nivel="-1" aria-label="Diminuir nível">−</button>
          <input id="bd-nivel-in" type="number" inputmode="numeric" min="1" max="100" value="${est.nivel}">
          <button type="button" data-nivel="1" aria-label="Aumentar nível">+</button>
        </div>
        <p>Abre a etapa do seu nível. Ou escolha uma etapa:</p>
        <div class="bd-etapas" role="group" aria-label="Etapas da campanha">
          ${B.etapas.map(x => `<button type="button" data-etapa="${x.id}" aria-pressed="${x.id === e.id}">${esc(x.titulo.replace('Níveis ', '').replace('Nível ', ''))}</button>`).join('')}
        </div>
      </div>

      <article class="bd-etapa" aria-labelledby="bd-etapa-t">
        <div class="bd-agora">
          <h3>O que fazer agora <small>${noNivel ? `no nível ${est.nivel}` : `a partir do nível ${e.de}`}</small></h3>
          ${prox.length ? `<ul>${prox.map(([n, tipo, t]) => `<li class="${n === est.nivel && noNivel ? 'ja' : ''}"><span class="bd-tipo" data-tipo="${tipo}">${TIPO[tipo]}</span><b>Nv ${n}</b> ${esc(t)}</li>`).join('')}</ul>` : '<p>Sem trocas marcadas daqui em diante.</p>'}
        </div>
        <span class="kicker">${esc(e.sub)}</span>
        <h3 class="bd-etapa-t" id="bd-etapa-t" tabindex="-1">${esc(e.titulo)}</h3>
        ${e.destaque ? `<p class="bd-destaque">${esc(e.destaque)}</p>` : ''}
        ${e.atalho ? `<p><button type="button" class="bd-limpar bd-atalho" data-etapa="${esc(e.atalho[1])}">${esc(e.atalho[0])} →</button></p>` : ''}
        <ol class="bd-passos">${e.passos.map(p => `<li>${esc(p)}</li>`).join('')}</ol>
        ${B.rota && B.rota.etapa === e.id ? blocoRota() : ''}

        <h4 class="bd-sub-t">Rotações</h4>
        <div class="bd-rots">
          ${e.limpeza ? rotacao('Limpeza', e.limpeza, 'limpeza') : ''}
          ${e.chefe ? rotacao('Chefe', e.chefe, 'chefe') : ''}
        </div>
        ${e.notaRotacao ? `<p class="bd-nota">${esc(e.notaRotacao)}</p>` : ''}

        <h4 class="bd-sub-t">Gemas desta etapa</h4>
        ${reuso ? `<p class="bd-reuso">Mesma configuração da etapa <b>${esc(reuso.titulo)}</b>. A lista completa está aqui embaixo, para não precisar voltar.</p>` : ''}
        ${listaGemas(gemas)}

        ${e.mapas ? `
          ${blocoAtlas()}
          ${checklistMapas()}
          ${resumoRec()}
          <button type="button" class="bd-btn bd-continuar" data-ir-endgame="${esc(B.variantes[0].id)}">Continuar para Endgame — ${esc(B.variantes[0].nome)} →</button>` : ''}
      </article>

      <section class="bd-bloco" aria-labelledby="bd-marcos-t">
        <h3 id="bd-marcos-t">Marcos da progressão</h3>
        <p class="bd-nota">Toque num nível para abrir a etapa dele.</p>
        <ol class="bd-marcos">${B.marcos.map(([n, tipo, t]) => `
          <li class="${n <= est.nivel ? 'passou' : ''}"><button type="button" data-ir-nivel="${n}" aria-label="Ir para o nível ${n}">Nv ${n}</button><span class="bd-tipo" data-tipo="${tipo}">${TIPO[tipo]}</span><span>${esc(t)}</span></li>`).join('')}
        </ol>
        ${B.notaMarcos ? `<p class="bd-nota">${esc(B.notaMarcos)}</p>` : ''}
      </section>

      ${B.moedas ? `<section class="bd-bloco" aria-labelledby="bd-moedas-t">
        <h3 id="bd-moedas-t">Moedas e qualidade na campanha</h3>
        <ul class="bd-fila">${B.moedas.map(([o, fila]) => `<li><b>${esc(o)}</b><span>${fila.map(esc).join(' <i>→</i> ')}</span></li>`).join('')}</ul>
        ${B.notaMoedas ? `<p class="bd-nota">${esc(B.notaMoedas)}</p>` : ''}
      </section>` : ''}

      <section class="bd-bloco" aria-labelledby="bd-equip-t">
        <h3 id="bd-equip-t">Equipamento de campanha</h3>
        ${tabela(['Slot', 'O que procurar'], B.equipCampanha)}
        <h4 class="bd-sub-t">Buscas de vendedor</h4>
        <p class="bd-nota">Copie e cole na busca da janela do vendedor.</p>
        <div class="bd-buscas">${B.buscas.map(([nome, txt], i) => `
          <div class="bd-busca">
            <b>${esc(nome)}</b>
            <code id="bd-busca-${i}">${esc(txt)}</code>
            <button type="button" class="bd-btn" data-copiar="${i}">Copiar busca</button>
          </div>`).join('')}
        </div>
        <p>${B.filtro
          ? `<a class="bd-btn bd-btn-claro" href="${esc(B.filtro[1])}" target="_blank" rel="noopener">${esc(B.filtro[0])} ↗</a> <small class="bd-nota">Abre no site oficial do Path of Exile, onde dá para seguir o filtro.</small>`
          : `<a class="bd-btn bd-btn-claro" href="${esc(B.links.leveling)}" target="_blank" rel="noopener">Abrir filtro de itens ↗</a> <small class="bd-nota">O filtro fica na página original do guia de leveling.</small>`}</p>
        <h4 class="bd-sub-t">${esc(B.tituloInvestir || 'Como investir no arco')}</h4>
        <p>${esc(B.investirArco)}</p>
      </section>

      ${caixaArvore(`Árvore da campanha: ${e.titulo}`, B.links.leveling, null, B.etapas.indexOf(e))}`;
  }

  // ---------- Endgame ----------
  function desenharEndgame() {
    const v = B.variantes.find(x => x.id === est.variante);
    const gemas = B.gemasVariante(v.id);
    const muda = B.mudancas(v.id);
    const base = v.base && B.variantes.find(x => x.id === v.base);
    area('endgame').innerHTML = `
      <div class="bd-area-cab">
        <span class="kicker">Área ${numArea('endgame')}</span>
        <h2>Endgame</h2>
      </div>
      <section class="bd-bloco" aria-labelledby="bd-quando-t">
        <h3 id="bd-quando-t">Quando mudar de configuração</h3>
        ${tabela(['Variante', 'Quando usar', 'O que muda'], B.variantes.map(x => [x.nome, x.quando, x.muda]))}
        ${B.notaVariantes ? `<p class="bd-nota">${esc(B.notaVariantes)}</p>` : ''}
      </section>

      <div class="bd-variantes" role="group" aria-label="Variantes"${B.variantes.length < 2 ? ' hidden' : ''}>
        ${B.variantes.map(x => `<button type="button" data-variante="${x.id}" aria-pressed="${x.id === v.id}">${esc(x.nome)}</button>`).join('')}
      </div>

      <article class="bd-etapa" aria-labelledby="bd-var-t">
        <span class="kicker">Variante</span>
        <h3 class="bd-etapa-t" id="bd-var-t">${esc(v.nome)}</h3>
        <p><b>Quando:</b> ${esc(v.quando)} <b>O que muda:</b> ${esc(v.muda)}</p>
        ${caixaArvore('Árvore e itens desta variante', B.links.endgame, v.nome, B.etapas.length + B.variantes.indexOf(v))}
        ${muda.length ? `
          <div class="bd-mudancas">
            <h4>Mudanças em relação à ${esc(base.nome)}</h4>
            <ul>${muda.map(m => `<li>${esc(m)}</li>`).join('')}</ul>
          </div>` : ''}
        ${(v.notas || []).length ? `<ul class="bd-notas">${v.notas.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
        <h4 class="bd-sub-t">Gemas · ${esc(v.nome)} <small>(lista completa)</small></h4>
        ${listaGemas(gemas)}
        ${v.mapas ? blocoAtlas() + checklistMapas() : ''}
      </article>

      <section class="bd-bloco" aria-labelledby="bd-rot-t">
        <h3 id="bd-rot-t">Rotação de mapas e chefes</h3>
        <div class="bd-rots">
          ${rotacao('Mapas', B.rotacaoMapas, 'limpeza')}
          ${rotacao('Chefes', B.rotacaoChefe, 'chefe')}
        </div>
        ${B.notaChefe ? `<p class="bd-nota">${esc(B.notaChefe)}</p>` : ''}
      </section>

      <section class="bd-bloco" aria-labelledby="bd-prio-t">
        <h3 id="bd-prio-t">Prioridades gerais</h3>
        <ul class="bd-lista">${B.prioridades.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      </section>

      <section class="bd-bloco" aria-labelledby="bd-eqe-t">
        <h3 id="bd-eqe-t">Equipamento de endgame</h3>
        ${tabela(['Slot ou objetivo', 'Prioridade'], B.equipEndgame)}
        ${B.mana ? `<h4 class="bd-sub-t">Mana</h4>
        <p>${esc(B.mana)}</p>` : ''}
        ${B.manaCondicional ? `<div class="bd-condicional"><span class="rotulo">Opção condicional</span><p>${esc(B.manaCondicional)}</p></div>` : ''}
      </section>

      ${B.diagnostico ? `<section class="bd-bloco" aria-labelledby="bd-diag-t">
        <h3 id="bd-diag-t">Diagnóstico rápido</h3>
        ${tabela(['Sintoma', 'O que conferir'], B.diagnostico)}
      </section>` : ''}

      ${resumoRec()}`;
  }

  // ---------- Árvore ----------
  // Um mapa grande com todas as variantes do arquivo (etapas da campanha e depois endgame) e o atalho para a ascendência.
  const OPC_ARV = [...B.etapas.map(e => `Campanha · ${e.titulo}`), ...B.variantes.map(v => `Endgame · ${v.nome}`)];
  function desenharArvore() {
    if (est.arv == null || !OPC_ARV[est.arv]) est.arv = B.etapas.findIndex(x => x.id === est.etapa);
    const url = est.arv < B.etapas.length ? B.links.leveling : B.links.endgame;
    area('arvore').innerHTML = `
      <div class="bd-area-cab">
        <span class="kicker">Área ${numArea('arvore')}</span>
        <h2>Árvore de passivas</h2>
      </div>
      <p>Mapa interativo com as alocações de Fubgun sobre a árvore oficial da GGG. Arraste, use o zoom e toque num nó para ver o que ele faz. A numeração segue a ordem sugerida; o seletor de pontos separa o Set 1 do Set 2.</p>
      <div class="bd-etapas" role="group" aria-label="Qual árvore mostrar">
        ${OPC_ARV.map((t, i) => `<button type="button" data-arv="${i}" aria-pressed="${i === est.arv}">${esc(t.replace('Campanha · Níveis ', '').replace('Campanha · Nível ', '').replace('Endgame · ', 'Endgame: '))}</button>`).join('')}
      </div>
      <div class="bd-variantes" role="group" aria-label="Mapa">
        <button type="button" data-arv-asc="0" aria-pressed="${!est.arvAsc}">Passivas</button>
        <button type="button" data-arv-asc="1" aria-pressed="${!!est.arvAsc}">Ascendência ${esc(B.ascendencia)}</button>
      </div>
      <div class="bd-arvore tem-mapa">
        <div><h4>${esc(OPC_ARV[est.arv])}${est.arvAsc ? ' · ascendência' : ''}</h4>
        <p>Para importar no planner, use o <b>Download Build File</b> da página original.</p></div>
        <a class="bd-btn" href="${esc(url)}" target="_blank" rel="noopener">Abrir árvore no Mobalytics ↗</a>
        <iframe class="bd-arvore-mapa" src="${esc(B.arvore)}${B.arvore.includes("?") ? "&amp;" : "?"}embed=1&amp;visao=build&amp;variante=${est.arv}${est.arvAsc ? `&amp;aba=ascendencia${B.arvoreAsc ? `&amp;asc=${esc(B.arvoreAsc)}` : ''}` : ''}" title="Árvore interativa: ${esc(OPC_ARV[est.arv])}"></iframe>
      </div>
      ${B.ascensao ? `<section class="bd-bloco" aria-labelledby="bd-asc-t">
        <h3 id="bd-asc-t">Ascendência · ${esc(B.ascendencia)}</h3>
        ${tabela(['Ordem', 'Campanha e transição para mapas'], B.ascensao)}
        ${B.notaAscensao ? `<p class="bd-nota">${esc(B.notaAscensao)}</p>` : ''}
      </section>` : ''}`;
  }

  // ---------- Recompensas ----------
  function desenharRecompensas() {
    const t = totais();
    const grupos = [];
    for (const r of B.recompensas) {
      let g = grupos.find(x => x.nome === r[1]);
      if (!g) grupos.push(g = { nome: r[1], itens: [] });
      g.itens.push(r);
    }
    area('recompensas').innerHTML = `
      <div class="bd-area-cab">
        <span class="kicker">Área ${numArea('recompensas')}</span>
        <h2>Recompensas da campanha</h2>
      </div>
      <div class="bd-totais" aria-live="polite">
        <div><b data-tot="pts">${t.pts}</b><small>de ${t.ptsTot}</small><span>pontos de conjunto de armas</span></div>
        <div><b data-tot="sp">${t.sp}</b><small>de ${t.spTot}</small><span>Spirit</span></div>
        <div><b data-tot="feitos">${t.feitos}</b><small>de ${t.total}</small><span>recompensas marcadas</span></div>
      </div>
      <p class="bd-nota">${esc(B.notaRecompensas || '“+2 pontos” são dois pontos passivos de conjunto de armas. A lista original mostra bônus de teste e de missão em linhas separadas, e os nomes foram mantidos. Resistências e defesas não são somadas aqui: confira as escolhas no jogo.')}</p>
      ${B.notaInterludio ? `<div class="bd-condicional"><span class="rotulo">Atenção</span><p>${esc(B.notaInterludio)} <a href="${esc(B.fonteInterludio[1])}" target="_blank" rel="noopener">${esc(B.fonteInterludio[0])} ↗</a></p></div>` : ''}
      ${B.avisoRecompensas ? `<div class="bd-condicional"><span class="rotulo">Atenção</span><p>${esc(B.avisoRecompensas[0])} <a href="${esc(B.avisoRecompensas[2])}" target="_blank" rel="noopener">${esc(B.avisoRecompensas[1])} ↗</a></p></div>` : ''}
      ${grupos.map(g => `
        <h3 class="bd-sub-t">${esc(g.nome)}</h3>
        <ul class="bd-check bd-rec">${g.itens.map(([id, , onde, rec, , , op]) => `
          <li><label><input type="checkbox" data-rec="${esc(id)}"${est.rec[id] ? ' checked' : ''}><span><b>${esc(onde)}</b><em>${esc(rec)}</em></span></label>
          ${op ? `<fieldset class="bd-escolha">
            <legend>Sua escolha</legend>
            ${op.opcoes.map((o, i) => `<label><input type="radio" name="esc-${esc(id)}" data-esc="${esc(id)}" value="${i}"${est.esc[id] === i ? ' checked' : ''}><span>${esc(o)}</span></label>`).join('')}
            ${op.dica ? `<p class="bd-dica"><b>Indicação:</b> ${esc(op.dica)}</p>` : ''}
            <button type="button" class="bd-limpar" data-limpar-esc="${esc(id)}"${est.esc[id] == null ? ' hidden' : ''}>Limpar escolha</button>
          </fieldset>` : ''}</li>`).join('')}
        </ul>`).join('')}
      <p class="bd-nota">Esta lista é a mesma que aparece resumida na Campanha e no Endgame.</p>`;
  }

  // ---------- Crafting ----------
  function desenharCrafting() {
    area('crafting').innerHTML = `
      <div class="bd-area-cab">
        <span class="kicker">Área ${numArea('crafting')}</span>
        <h2>Crafting de endgame</h2>
      </div>
      <p class="bd-nota">Os nomes das moedas ficam em inglês, como no jogo. Confira cada nome no cliente e na <a href="${esc(B.links.endgame)}" target="_blank" rel="noopener">seção de crafting do guia original ↗</a> antes de gastar.</p>
      <div class="bd-crafts">${B.crafting.map(c => `
        <details class="bd-craft" id="craft-${esc(c.id)}">
          <summary><b>${esc(c.nome)}</b><span>ilvl ${esc(c.ilvl)}</span></summary>
          <dl class="bd-craft-ficha">
            <dt>Base</dt><dd>${esc(c.base)}</dd>
            <dt>Item level</dt><dd>${esc(c.ilvl)}</dd>
            <dt>Afixo inicial</dt><dd>${esc(c.inicial)}</dd>
          </dl>
          <h4>Passos</h4>
          <ol class="bd-passos">${c.passos.map(p => `<li>${esc(p)}</li>`).join('')}</ol>
          <div class="bd-rng"><h4>Onde entra a sorte</h4><ul>${c.rng.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
        </details>`).join('')}
      </div>`;
  }

  // ---------- navegação ----------
  const DESENHA = { campanha: desenharCampanha, endgame: desenharEndgame, arvore: desenharArvore, recompensas: desenharRecompensas, crafting: desenharCrafting };
  function subNav() {
    const sub = document.getElementById('bd-sub');
    if (est.area === 'campanha') {
      sub.innerHTML = `<label for="bd-sub-sel">Etapa</label><select id="bd-sub-sel" data-sub="etapa">${B.etapas.map(e => `<option value="${e.id}"${e.id === est.etapa ? ' selected' : ''}>${esc(e.titulo)} · ${esc(e.sub)}</option>`).join('')}</select>`;
    } else if (est.area === 'endgame') {
      sub.innerHTML = `<label for="bd-sub-sel">Variante</label><select id="bd-sub-sel" data-sub="variante">${B.variantes.map(v => `<option value="${v.id}"${v.id === est.variante ? ' selected' : ''}>${esc(v.nome)}</option>`).join('')}</select>`;
    } else if (est.area === 'arvore') {
      sub.innerHTML = `<label for="bd-sub-sel">Árvore</label><select id="bd-sub-sel" data-sub="arv">${OPC_ARV.map((t, i) => `<option value="${i}"${i === est.arv ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
    } else if (est.area === 'crafting') {
      sub.innerHTML = `<label for="bd-sub-sel">Receita</label><select id="bd-sub-sel" data-sub="craft"><option value="">Escolha…</option>${B.crafting.map(c => `<option value="${c.id}">${esc(c.nome)}</option>`).join('')}</select>`;
    } else {
      const t = totais();
      sub.innerHTML = `<p class="bd-sub-tot"><b data-tot="pts">${t.pts}</b>/${t.ptsTot} pontos · <b data-tot="sp">${t.sp}</b>/${t.spTot} Spirit</p>`;
    }
  }
  function mostrar(id, foco) {
    est.area = id; gravar();
    document.querySelectorAll('.bd-abas [role="tab"]').forEach(b => {
      const sel = b.dataset.area === id;
      b.setAttribute('aria-selected', sel); b.tabIndex = sel ? 0 : -1;
    });
    AREAS.forEach(([a]) => { area(a).hidden = a !== id; });
    DESENHA[id]();
    subNav();
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search + '#' + id);
    if (foco) area(id).focus({ preventScroll: true });
  }
  function rolarAoTopo() {
    const alvo = document.querySelector('.bd-corpo');
    if (alvo.getBoundingClientRect().top < 0) alvo.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  function irNivel(n) {
    est.nivel = Math.max(1, Math.min(100, n | 0 || 1));
    est.etapa = etapaDoNivel(est.nivel).id;
    gravar(); desenharCampanha(); subNav();
  }
  function atualizarTotais() {
    const t = totais();
    document.querySelectorAll('[data-tot]').forEach(el => { el.textContent = t[el.dataset.tot]; });
  }
  function copiar(txt) {
    const ok = () => aviso('Busca copiada. Cole na janela do vendedor.');
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt).then(ok, () => copiarVelho(txt, ok));
    copiarVelho(txt, ok);
  }
  function copiarVelho(txt, ok) {
    const ta = document.createElement('textarea');
    ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); ok(); } catch (e) { aviso('Não deu para copiar. Selecione o texto e copie à mão.'); }
    ta.remove();
  }

  raiz.addEventListener('click', e => {
    const t = e.target.closest('button, a[data-ir-area]');
    if (!t) return;
    if (t.matches('[role="tab"]')) { mostrar(t.dataset.area, false); return; }
    if (t.dataset.irArea) { e.preventDefault(); mostrar(t.dataset.irArea, true); rolarAoTopo(); return; }
    if (t.dataset.nivel) { irNivel(est.nivel + Number(t.dataset.nivel)); document.getElementById('bd-nivel-in').focus(); return; }
    if (t.dataset.irNivel) { irNivel(Number(t.dataset.irNivel)); rolarAoTopo(); document.getElementById('bd-etapa-t').focus?.(); return; }
    if (t.dataset.etapa) { est.etapa = t.dataset.etapa; gravar(); desenharCampanha(); subNav(); document.querySelector(`[data-etapa="${t.dataset.etapa}"]`).focus(); return; }
    if (t.dataset.variante) { est.variante = t.dataset.variante; gravar(); desenharEndgame(); subNav(); document.querySelector(`[data-variante="${t.dataset.variante}"]`).focus(); return; }
    if (t.dataset.irEndgame) { est.variante = t.dataset.irEndgame; mostrar('endgame', true); rolarAoTopo(); return; }
    if (t.dataset.arv) { est.arv = Number(t.dataset.arv); gravar(); desenharArvore(); subNav(); document.querySelector(`[data-arv="${t.dataset.arv}"]`).focus(); return; }
    if (t.dataset.arvAsc) { est.arvAsc = t.dataset.arvAsc === '1'; gravar(); desenharArvore(); document.querySelector(`[data-arv-asc="${t.dataset.arvAsc}"]`).focus(); return; }
    if (t.dataset.limparEsc) {
      const id = t.dataset.limparEsc;
      delete est.esc[id]; gravar();
      document.querySelectorAll(`[data-esc="${id}"]`).forEach(x => { x.checked = false; });
      t.hidden = true; return;
    }
    if (t.dataset.copiar) copiar(B.buscas[Number(t.dataset.copiar)][1]);
  });
  // setas do teclado entre as abas (padrão de tablist)
  raiz.querySelector('.bd-abas').addEventListener('keydown', e => {
    const abas = [...raiz.querySelectorAll('.bd-abas [role="tab"]')];
    const i = abas.indexOf(document.activeElement);
    if (i < 0) return;
    let j = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % abas.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + abas.length) % abas.length;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = abas.length - 1;
    if (j === null) return;
    e.preventDefault();
    abas[j].focus(); mostrar(abas[j].dataset.area, false);
  });
  raiz.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'bd-nivel-in') { irNivel(Number(t.value)); document.getElementById('bd-nivel-in').focus(); return; }
    if (t.dataset.lista) {
      const l = est[t.dataset.lista];
      if (t.checked) l[t.dataset.item] = 1; else delete l[t.dataset.item];
      gravar(); document.querySelectorAll(`[data-lista="${t.dataset.lista}"][data-item="${t.dataset.item}"]`).forEach(x => { x.checked = t.checked; }); return;
    }
    if (t.dataset.esc) {
      // escolher uma opção conta como recompensa feita
      est.esc[t.dataset.esc] = Number(t.value); est.rec[t.dataset.esc] = 1; gravar();
      const cb = document.querySelector(`[data-rec="${t.dataset.esc}"]`); if (cb) cb.checked = true;
      const lb = document.querySelector(`[data-limpar-esc="${t.dataset.esc}"]`); if (lb) lb.hidden = false;
      atualizarTotais(); return;
    }
    if (t.dataset.rec) { if (t.checked) est.rec[t.dataset.rec] = 1; else delete est.rec[t.dataset.rec]; gravar(); atualizarTotais(); return; }
    if (t.dataset.mapa) {
      if (t.checked) est.mapa[t.dataset.mapa] = 1; else delete est.mapa[t.dataset.mapa];
      gravar(); document.querySelectorAll(`[data-mapa="${t.dataset.mapa}"]`).forEach(x => { x.checked = t.checked; }); return;
    }
    if (t.dataset.sub === 'etapa') { est.etapa = t.value; gravar(); desenharCampanha(); rolarAoTopo(); return; }
    if (t.dataset.sub === 'arv') { est.arv = Number(t.value); gravar(); desenharArvore(); rolarAoTopo(); return; }
    if (t.dataset.sub === 'variante') { est.variante = t.value; gravar(); desenharEndgame(); rolarAoTopo(); return; }
    if (t.dataset.sub === 'craft' && t.value) {
      const d = document.getElementById('craft-' + t.value);
      d.open = true; d.scrollIntoView({ block: 'start' }); d.querySelector('summary').focus();
    }
  });
  // outra aba do navegador mexeu no mesmo build: acompanha
  window.addEventListener('storage', e => {
    if (e.key !== CHAVE) return;
    Object.assign(est, ler()); DESENHA[est.area](); subNav();
  });

  mostrar(est.area, false);
})();

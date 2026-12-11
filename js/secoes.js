// DETONADO — página Seções: Dicas & Macetes, Cartas dos leitores e Detonador do mês.
// As dicas vêm do campo `macetes` de cada guia (sempre com a fonte). Cartas e detonadores vêm de js/cartas.js:
// só entra o que um leitor mandou de verdade pelos formulários do GitHub. Seção vazia diz que está vazia.
(function () {
  const { progresso, esc, cabecalho, rodape } = window.Detonado;
  cabecalho();
  rodape();

  const REPO = 'https://github.com/KenyonT/detonado';
  const FORM_CARTA = `${REPO}/issues/new?template=carta.yml`;
  const FORM_DETONADOR = `${REPO}/issues/new?template=detonador.yml`;
  const jogos = Object.values(window.DETONADO_JOGOS || {}).sort((a, b) => b.edicao - a.edicao);
  const J = Object.fromEntries(jogos.map(j => [j.slug, j]));
  const cartas = window.DETONADO_CARTAS || [];
  const detonadores = window.DETONADO_DETONADORES || [];
  const dois = n => String(n).padStart(2, '0');
  const dataBR = iso => { const [a, m, d] = String(iso || '').split('-'); return d ? `${d}/${m}/${a}` : esc(iso || ''); };
  const linkGuia = j => `guia.html?jogo=${encodeURIComponent(j.slug)}`;
  const CARIMBO = { dica: 'Dica', macete: 'Macete', segredo: 'Segredo', glitch: 'Glitch' };
  let filtro = 'todas';

  const raiz = document.getElementById('secoes');
  raiz.innerHTML = `
    <header class="secoes-topo">
      <div class="secoes-topo-in">
        <span class="kicker">Toda edição tem</span>
        <h1>Seções</h1>
        <p class="linha-fina">As páginas de sempre das revistas de games: os truques que circulam no recreio, o correio dos leitores e quem fechou o jogo.</p>
        <nav class="secoes-nav" aria-label="Seções">
          <a href="#dicas"><b>01</b> Dicas &amp; Macetes</a>
          <a href="#cartas"><b>02</b> Cartas dos leitores</a>
          <a href="#detonador"><b>03</b> Detonador do mês</a>
        </nav>
      </div>
    </header>

    <section class="secao" id="dicas" aria-labelledby="dicas-t">
      <span class="kicker">Seção 01</span>
      <h2 class="secao-titulo" id="dicas-t">Dicas &amp; <em>Macetes</em></h2>
      <p class="secao-lide">Truques, segredos e glitches de cada edição, com a fonte ao lado. O que é glitch vem com aviso: a redação não testou.</p>
      <div class="filtros" role="group" aria-label="Escolher a edição" id="filtro-dicas"></div>
      <div id="lista-dicas"></div>
    </section>

    <section class="secao" id="cartas" aria-labelledby="cartas-t">
      <span class="kicker">Seção 02</span>
      <h2 class="secao-titulo" id="cartas-t">Cartas dos <em>leitores</em></h2>
      <div id="lista-cartas"></div>
    </section>

    <section class="secao" id="detonador" aria-labelledby="detonador-t">
      <span class="kicker">Seção 03</span>
      <h2 class="secao-titulo" id="detonador-t">Detonador do <em>mês</em></h2>
      <div id="lista-detonador"></div>
    </section>`;

  // ---------- Dicas & Macetes ----------
  function desenharDicas() {
    const comDicas = jogos.filter(j => (j.macetes || []).length);
    document.getElementById('filtro-dicas').innerHTML = [['todas', 'Todas as edições'], ...comDicas.map(j => [j.slug, `Nº ${dois(j.edicao)} · ${j.tituloCurto || j.titulo}`])]
      .map(([k, v]) => `<button type="button" data-filtro="${esc(k)}" aria-pressed="${filtro === k}">${esc(v)}</button>`).join('');
    document.getElementById('lista-dicas').innerHTML = comDicas.filter(j => filtro === 'todas' || filtro === j.slug).map(j => {
      const glitches = j.macetes.some(m => m[0] === 'glitch');
      return `<article class="dicas-jogo" style="--cor:${j.cores.a};--cor-b:${j.cores.b}">
        <header class="dicas-cabeca">
          <span class="dicas-ed">Nº ${dois(j.edicao)}</span>
          <h3>${esc(j.titulo)}</h3>
          <a href="${linkGuia(j)}">Abrir o guia →</a>
        </header>
        ${glitches ? `<p class="dicas-aviso"><b>Glitch é por sua conta.</b> Salve antes. ${j.slug === 'zelda-ocarina-of-time' ? 'O remake tem um save por perfil do Switch: teste num perfil reserva.' : 'Teste num save reserva.'} Um patch pode mudar ou tirar qualquer um deles.</p>` : ''}
        <div class="dicas-grade">${j.macetes.map(([tipo, titulo, texto, [fonteNome, fonteUrl], trofeus]) => {
          const tr = (trofeus || []).map(id => j.trofeus.find(t => t.id === id)).filter(Boolean);
          return `<div class="dica-card" data-tipo="${esc(tipo)}">
            <span class="dica-carimbo">${CARIMBO[tipo] || esc(tipo)}</span>
            <h4>${esc(titulo)}</h4>
            <p>${esc(texto)}</p>
            ${tipo === 'glitch' ? '<p class="dica-nao-testado">Não testado pela redação</p>' : ''}
            ${tr.length ? `<p class="dica-trofeu">Ajuda no troféu ${tr.map(t => `<a href="${linkGuia(j)}#t-${esc(t.id)}">${esc(t.nome)}</a>`).join(', ')}</p>` : ''}
            <p class="dica-fonte">Fonte: <a href="${esc(fonteUrl)}" target="_blank" rel="noopener">${esc(fonteNome)}</a></p>
          </div>`;
        }).join('')}</div>
      </article>`;
    }).join('') || '<p>Nenhuma dica publicada ainda.</p>';
  }

  // ---------- Cartas ----------
  function desenharCartas() {
    const el = document.getElementById('lista-cartas');
    const convite = `<div class="cartas-convite">
        <div class="envelope" aria-hidden="true"><span class="envelope-selo">R$ 0,00</span><span class="envelope-para">Redação do<br><b>DETONADO</b></span></div>
        <div>
          <p class="cartas-chamada">${cartas.length ? 'Escreva você também.' : 'A caixa de correio está esperando a primeira carta.'}</p>
          <p>Elogio, bronca, pergunta, pedido de jogo ou aquela dica que não está no guia. A redação lê todas e publica as melhores aqui, com resposta.</p>
          <p class="btn-linha"><a class="btn" href="${FORM_CARTA}" target="_blank" rel="noopener">Escrever para a redação</a></p>
          <p class="nota-pequena">A carta vira uma mensagem pública no GitHub do Detonado. Para escrever, é preciso ter uma conta lá (é de graça).</p>
        </div>
      </div>`;
    el.innerHTML = (cartas.length ? `<div class="cartas-lista">${cartas.map(c => `
      <article class="carta">
        <p class="carta-texto">${esc(c.texto)}</p>
        <p class="carta-assina"><b>${esc(c.nome)}</b>${c.cidade ? `, ${esc(c.cidade)}` : ''}${c.edicao && J[c.edicao] ? ` · sobre o Nº ${dois(J[c.edicao].edicao)}` : ''} · ${dataBR(c.data)}</p>
        ${c.resposta ? `<p class="carta-resposta"><b>Redação:</b> ${esc(c.resposta)}</p>` : ''}
        ${c.issue ? `<a class="carta-link" href="${REPO}/issues/${+c.issue}" target="_blank" rel="noopener">ver a carta original</a>` : ''}
      </article>`).join('')}</div>` : '') + convite;
  }

  // ---------- Detonador do mês ----------
  function desenharDetonador() {
    const el = document.getElementById('lista-detonador');
    // os guias que este leitor já fechou, neste aparelho (ou na conta)
    const fechados = jogos.filter(j => { const p = progresso.percentual(j); return p.total && p.feitos === p.total; });
    const meu = fechados.length ? `<div class="box dica detonador-voce">
        <span class="rotulo">Você já pode se candidatar</span>
        <p style="margin:6px 0 0">Pelo seu progresso, você fechou ${fechados.map(j => `<a href="${linkGuia(j)}#brinde"><b>${esc(j.tituloCurto || j.titulo)}</b></a>`).join(' e ')}. Baixe o seu pôster no guia e mande o print da conquista.</p>
      </div>` : '';
    const cta = `<p class="btn-linha"><a class="btn" href="${FORM_DETONADOR}" target="_blank" rel="noopener">Mandar minha conquista</a></p>
      <p class="nota-pequena">Vale platina ou 100% de uma edição do Detonado, com prova (print ou perfil). O envio fica público no GitHub do Detonado.</p>`;
    if (!detonadores.length) {
      el.innerHTML = `<div class="detonador-vazio">
          <div class="moldura vazia" aria-hidden="true"><span class="silhueta"></span><span class="moldura-placa">Seu nome aqui</span></div>
          <div>
            <p class="cartas-chamada">Ninguém ainda. A vaga está aberta.</p>
            <p>Fechou a platina ou o 100% de uma edição? Mande a prova e o seu nome sai aqui, em destaque, no mês em que chegar.</p>
            ${meu}${cta}
          </div>
        </div>`;
      return;
    }
    const [mes, ...hall] = detonadores;
    const jm = J[mes.jogo];
    el.innerHTML = `<div class="detonador-vazio">
        <div class="moldura" style="--cor:${jm ? jm.cores.a : 'var(--magenta)'}"><span class="moldura-tipo">${mes.tipo === '100' ? '100%' : 'Platina'}</span><span class="moldura-nome">${esc(mes.nome)}</span><span class="moldura-placa">${jm ? esc(jm.tituloCurto || jm.titulo) : ''}</span></div>
        <div>
          <p class="cartas-chamada">${esc(mes.nome)} fechou ${jm ? esc(jm.titulo) : 'uma edição'} em ${dataBR(mes.data)}.</p>
          ${mes.recado ? `<blockquote class="detonador-recado">“${esc(mes.recado)}”</blockquote>` : ''}
          ${mes.prova ? `<p><a href="${esc(mes.prova)}" target="_blank" rel="noopener">Ver a prova</a></p>` : ''}
          ${meu}${cta}
        </div>
      </div>
      ${hall.length ? `<h3 class="hall-t">Hall da fama</h3><ul class="hall">${hall.map(d => `<li><b>${esc(d.nome)}</b> · ${J[d.jogo] ? esc(J[d.jogo].tituloCurto || J[d.jogo].titulo) : ''} · ${d.tipo === '100' ? '100%' : 'platina'} · ${dataBR(d.data)}</li>`).join('')}</ul>` : ''}`;
  }

  raiz.addEventListener('click', e => {
    const f = e.target.closest('[data-filtro]');
    if (f) { filtro = f.dataset.filtro; desenharDicas(); }
  });
  desenharDicas(); desenharCartas(); desenharDetonador();
  document.addEventListener('detonado:progresso', desenharDetonador);
  if (location.hash) setTimeout(() => { const el = document.querySelector(location.hash); if (el) el.scrollIntoView(); }, 50);
})();

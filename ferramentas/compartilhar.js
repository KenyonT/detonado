// DETONADO — gera as prévias de link (WhatsApp, Discord, X...) de cada edição.
//
// Robôs de prévia não rodam JavaScript, e todo guia é o mesmo guia.html?jogo=..., então cada edição
// ganha uma página própria na raiz (zelda-ocarina-of-time.html etc.) com as tags og:/twitter: dela.
// Essa página só manda o leitor para o guia; o guia, por sua vez, troca o endereço da barra para ela,
// então o link que a pessoa copia já leva a capa certa.
//
// O que este script escreve:
//   assets/og/detonado.jpg      imagem do site (index, fitas e guia.html sem edição)
//   assets/og/<slug>.jpg        imagem de cada edição, tirada da capa de verdade da página inicial
//   <slug>.html                 página de compartilhamento de cada edição
//   js/paginas.js               lista das edições que têm essa página (o guia só troca o endereço dessas)
//
// Como rodar (precisa do Playwright e do site servido localmente), a partir da pasta do projeto:
//   python3 -m http.server 8765        (num terminal)
//   node ferramentas/compartilhar.js   (em outro)
// Rode de novo sempre que entrar uma edição nova ou a capa de uma mudar.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const SITE = 'https://kenyont.github.io/detonado/';
const LOCAL = process.env.DETONADO_LOCAL || 'http://localhost:8765/';
const RAIZ = path.resolve(__dirname, '..');
const W = 1200, H = 630;

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dois = n => String(n).padStart(2, '0');
const tipoTxt = j => (j.tipo === 'platina' ? 'Guia de platina' : 'Guia de 100%');

// a arte de compartilhamento: papel da revista, capa à esquerda, chamada à direita
const ESTILO = `
  html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; }
  .og { position: relative; width: ${W}px; height: ${H}px; display: flex; align-items: center; gap: 56px; padding: 0 64px 0 70px; box-sizing: border-box; }
  .og-faixa { position: absolute; left: 0; right: 0; top: 0; height: 14px; background: var(--tinta); }
  .og-faixa::after { content: ''; position: absolute; left: 0; right: 0; top: 14px; height: 6px; background: var(--amarelo); }
  .og-capa { position: relative; flex: none; height: 520px; margin-top: 22px; transform: rotate(-3deg); }
  .og-capa img { display: block; height: 100%; border: 0; box-shadow: 12px 12px 0 var(--tinta); }
  .og-capa .og-velha { position: absolute; inset: 0; border: 4px solid var(--tinta); transform: translate(18px, 12px) rotate(5deg); z-index: -1; box-shadow: 6px 6px 0 var(--tinta); }
  .og-texto { flex: 1; min-width: 0; margin-top: 22px; }
  .og-logo { font-family: var(--fonte-titulo); font-size: 112px; line-height: .9; letter-spacing: .01em; color: var(--magenta); -webkit-text-stroke: 3px var(--tinta); text-shadow: 6px 6px 0 var(--tinta); margin: 0 0 22px; }
  .og-kicker { display: inline-block; background: var(--tinta); color: var(--amarelo); font-family: var(--fonte-mono); font-weight: 700; font-size: 22px; letter-spacing: .08em; text-transform: uppercase; padding: 6px 14px; margin-bottom: 18px; }
  .og-titulo { font-family: var(--fonte-titulo); font-size: 66px; line-height: 1; text-transform: uppercase; margin: 0 0 16px; }
  .og-titulo.longo { font-size: 54px; }
  .og-chamada { font-family: var(--fonte-texto); font-size: 25px; line-height: 1.35; margin: 0; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  .og-pe { position: absolute; right: 64px; bottom: 30px; font-family: var(--fonte-mono); font-size: 18px; font-weight: 700; letter-spacing: .06em; }
  .og-selo { position: absolute; right: 52px; top: 52px; width: 132px; height: 132px; border-radius: 50%; background: var(--amarelo); border: 4px solid var(--tinta); box-shadow: 5px 5px 0 var(--tinta);
    display: grid; place-items: center; text-align: center; font-family: var(--fonte-titulo); font-size: 26px; line-height: 1; transform: rotate(10deg); }
  .og-selo b { display: block; font-size: 40px; margin-bottom: 2px; }
  .og-lista { list-style: none; padding: 0; margin: 0; font-family: var(--fonte-mono); font-size: 21px; font-weight: 700; }
  .og-lista li { margin: 6px 0; }
  .og-lista b { display: inline-block; background: var(--magenta); color: #fff; padding: 2px 8px; margin-right: 10px; }`;

function arte({ capa, atras, kicker, titulo, chamada, selo, lista }) {
  return `<style>${ESTILO}</style>
  <div class="og">
    <div class="og-faixa"></div>
    <div class="og-capa">${atras ? `<div class="og-velha" style="background:${atras}"></div>` : ''}<img src="${capa}" alt=""></div>
    <div class="og-texto">
      <p class="og-logo">DETONADO</p>
      <span class="og-kicker">${esc(kicker)}</span>
      ${titulo ? `<h1 class="og-titulo${titulo.length > 28 ? ' longo' : ''}">${esc(titulo)}</h1>` : ''}
      ${chamada ? `<p class="og-chamada">${esc(chamada)}</p>` : ''}
      ${lista || ''}
    </div>
    ${selo ? `<div class="og-selo">${selo}</div>` : ''}
    <div class="og-pe">kenyont.github.io/detonado</div>
  </div>`;
}

function paginaEdicao(j) {
  const titulo = `${j.titulo}: ${tipoTxt(j).toLowerCase()} | Detonado nº ${dois(j.edicao)}`;
  const desc = `${tipoTxt(j)} em português: ${j.chamada}`;
  const url = `${SITE}${j.slug}.html`;
  const img = `${SITE}assets/og/${j.slug}.jpg`;
  const guia = `guia.html?jogo=${encodeURIComponent(j.slug)}`;
  return `<!DOCTYPE html>
<!-- Gerado por ferramentas/compartilhar.js: não edite à mão. Só existe para a prévia do link; o leitor vai direto para o guia. -->
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(titulo)}</title>
  <script>location.replace(${JSON.stringify(guia)} + location.hash);</script>
  <meta http-equiv="refresh" content="0; url=${esc(guia)}">
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${esc(url)}">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Detonado">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:title" content="${esc(titulo)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:image" content="${esc(img)}">
  <meta property="og:image:width" content="${W}">
  <meta property="og:image:height" content="${H}">
  <meta property="og:image:alt" content="${esc(`Capa do Detonado nº ${dois(j.edicao)}: ${j.titulo}`)}">
  <meta name="twitter:card" content="summary_large_image">
</head>
<body>
  <p><a href="${esc(guia)}">Abrir o guia de ${esc(j.titulo)}</a></p>
</body>
</html>
`;
}

(async () => {
  const b = await chromium.launch();
  // 1) as capas de verdade, tiradas da página inicial em alta resolução
  const site = await b.newPage({ viewport: { width: 1280, height: 1100 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  await site.goto(LOCAL + 'index.html');
  await site.evaluate(() => document.fonts.ready);
  await site.addStyleTag({ content: '.seta-capa, .capa-pos { visibility: hidden !important; } .capa-principal { box-shadow: none !important; }' });
  const jogos = await site.evaluate(() => Object.values(window.DETONADO_JOGOS).sort((a, b) => b.edicao - a.edicao)
    .map(j => ({ slug: j.slug, titulo: j.titulo, tituloCurto: j.tituloCurto, edicao: j.edicao, tipo: j.tipo, chamada: j.chamada, cor: j.cores.a })));
  const capas = {};
  for (let i = 0; i < jogos.length; i++) {
    const slug = await site.evaluate(() => new URL(document.getElementById('capa-destaque').href).searchParams.get('jogo'));
    await site.waitForTimeout(300);
    capas[slug] = 'data:image/png;base64,' + (await site.locator('#capa-destaque').screenshot()).toString('base64');
    if (i < jogos.length - 1) { await site.evaluate(() => document.querySelector('.seta-capa.dir').click()); await site.waitForTimeout(500); }
  }

  // 2) a arte 1200x630 de cada uma
  const tela = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await tela.goto(LOCAL + 'index.html');
  const pintar = async (html, arquivo) => {
    await tela.evaluate(h => {
      document.body.className = '';
      document.body.innerHTML = h;
      return Promise.all([...document.images].map(i => i.decode())).then(() => document.fonts.ready);
    }, html);
    fs.mkdirSync(path.dirname(arquivo), { recursive: true });
    await tela.screenshot({ path: arquivo, type: 'jpeg', quality: 86 });
    console.log('escrito', path.relative(RAIZ, arquivo));
  };

  for (const [k, j] of jogos.entries()) {
    const prox = jogos[(k + 1) % jogos.length];
    await pintar(arte({
      capa: capas[j.slug], atras: jogos.length > 1 ? prox.cor : null,
      kicker: `Nº ${dois(j.edicao)} · ${tipoTxt(j)}`, titulo: j.titulo, chamada: j.chamada,
      selo: j.tipo === 'platina' ? 'Platina<br>passo a<br>passo' : '<b>100%</b>completo',
    }), path.join(RAIZ, 'assets/og', `${j.slug}.jpg`));
    fs.writeFileSync(path.join(RAIZ, `${j.slug}.html`), paginaEdicao(j));
    console.log('escrito', `${j.slug}.html`);
  }

  const topo = jogos[0];
  await pintar(arte({
    capa: capas[topo.slug], atras: jogos.length > 1 ? jogos[1].cor : null,
    kicker: 'Guias de platina e 100%',
    chamada: 'Em português, com roteiro, perdíveis e checklist que sincroniza entre aparelhos.',
    lista: `<ul class="og-lista" style="margin-top:22px">${jogos.slice(0, 4).map(j => `<li><b>Nº ${dois(j.edicao)}</b>${esc(j.titulo)}</li>`).join('')}</ul>`,
  }), path.join(RAIZ, 'assets/og/detonado.jpg'));

  fs.writeFileSync(path.join(RAIZ, 'js/paginas.js'),
    `// Gerado por ferramentas/compartilhar.js: edições que têm página própria de compartilhamento (<slug>.html).\n` +
    `window.DETONADO_PAGINAS = ${JSON.stringify(jogos.map(j => j.slug))};\n`);
  console.log('escrito js/paginas.js');
  await b.close();
})();

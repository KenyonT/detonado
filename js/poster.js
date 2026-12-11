// DETONADO — o brinde de quem fecha um guia: o pôster central da edição, com o nome do leitor e a data.
// Desenhado num <canvas> (1800×1200, como as duas páginas do meio da revista, com a dobra e os grampos),
// para baixar como PNG. Usa as fontes do site e a arte da capa (D20, Triforce...).
(function () {
  const W = 1800, H = 1200, MEIO = W / 2;
  const TINTA = '#141210', PAPEL = '#f3ecdc', AMARELO = '#ffd400', MAGENTA = '#e5007d';

  const carregarFontes = () => Promise.all([
    '400 100px Anton', '400 40px Literata', 'italic 400 40px Literata', '700 40px Literata', '700 30px "Space Mono"', '400 30px "Space Mono"',
  ].map(f => document.fonts.load(f).catch(() => null))).then(() => document.fonts.ready);

  function imagemSvg(svg) {
    return new Promise(res => {
      const img = new Image();
      img.onload = () => res(img);
      img.onerror = () => res(null);
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.includes('xmlns') ? svg : svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'));
    });
  }

  // texto que encolhe até caber na largura
  function caber(ctx, txt, fonte, tamanho, largura, min = 20) {
    let t = tamanho;
    do { ctx.font = fonte.replace('#', t); t -= 2; } while (ctx.measureText(txt).width > largura && t > min);
    return t + 2;
  }
  // quebra em linhas
  function linhas(ctx, txt, largura) {
    const out = []; let atual = '';
    txt.split(/\s+/).forEach(p => {
      const teste = atual ? atual + ' ' + p : p;
      if (ctx.measureText(teste).width > largura && atual) { out.push(atual); atual = p; } else atual = teste;
    });
    if (atual) out.push(atual);
    return out;
  }
  function textoContorno(ctx, txt, x, y, cor, contorno, larguraContorno, sombra) {
    if (sombra) { ctx.fillStyle = TINTA; ctx.fillText(txt, x + sombra, y + sombra); }
    if (contorno) { ctx.lineJoin = 'round'; ctx.lineWidth = larguraContorno; ctx.strokeStyle = contorno; ctx.strokeText(txt, x, y); }
    ctx.fillStyle = cor; ctx.fillText(txt, x, y);
  }

  async function desenhar(canvas, J, { nome, data, arteSvg }) {
    await carregarFontes();
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const corA = J.cores.a, corB = J.cores.b || AMARELO;
    const platina = J.tipo === 'platina';

    // ---- metade esquerda: a arte da edição sobre raios de sol
    ctx.fillStyle = corA; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, MEIO, H); ctx.clip();
    ctx.translate(MEIO * .5, H * .56);
    for (let i = 0; i < 24; i++) {
      ctx.rotate(Math.PI / 12);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1400, -110); ctx.lineTo(1400, 110); ctx.closePath();
      ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.08)'; ctx.fill();
    }
    ctx.restore();
    // retícula de impressão, mais forte para baixo
    ctx.save();
    for (let y = 8; y < H; y += 16) for (let x = 8 + (y / 16 % 2) * 8; x < W; x += 16) {
      const r = 1 + 3.2 * (y / H) * (y / H);
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fill();
    }
    ctx.restore();
    const arte = arteSvg ? await imagemSvg(arteSvg) : null;
    if (arte) {
      const lado = 600, prop = arte.naturalHeight && arte.naturalWidth ? arte.naturalHeight / arte.naturalWidth : 1;
      ctx.save(); ctx.translate(MEIO * .5, H * .58); ctx.rotate(-.08);
      ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowOffsetX = 16; ctx.shadowOffsetY = 16;
      ctx.drawImage(arte, -lado / 2, -lado * prop / 2, lado, lado * prop);
      ctx.restore();
    }
    // logo
    ctx.textBaseline = 'alphabetic';
    ctx.font = '400 150px Anton';
    textoContorno(ctx, 'DETONADO', 60, 190, AMARELO, TINTA, 10, 10);
    ctx.font = '700 26px "Space Mono"'; ctx.fillStyle = TINTA;
    const faixa = `PÔSTER CENTRAL · Nº ${String(J.edicao).padStart(2, '0')}`;
    const lf = ctx.measureText(faixa).width + 28;
    ctx.fillRect(60, 220, lf, 44); ctx.fillStyle = AMARELO; ctx.fillText(faixa, 74, 251);

    // ---- metade direita: o certificado
    const X = MEIO + 80, L = W - X - 80;
    ctx.save();
    ctx.fillStyle = PAPEL; ctx.translate(X - 30, 90); ctx.rotate(.012);
    ctx.shadowColor = TINTA; ctx.shadowOffsetX = 14; ctx.shadowOffsetY = 14;
    ctx.fillRect(0, 0, L + 60, H - 190);
    ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = TINTA; ctx.strokeRect(0, 0, L + 60, H - 190);
    ctx.restore();

    let y = 175;
    ctx.font = '700 24px "Space Mono"'; ctx.fillStyle = MAGENTA;
    ctx.fillText(platina ? 'CERTIFICADO DE PLATINA' : 'CERTIFICADO DE 100%', X, y);
    y += 140;
    caber(ctx, platina ? 'PLATINADO!' : '100% COMPLETO', '400 #px Anton', 150, L, 60);
    textoContorno(ctx, platina ? 'PLATINADO!' : '100% COMPLETO', X, y, platina ? '#4fb6d6' : AMARELO, TINTA, 9, 8);
    y += 70;
    ctx.font = 'italic 400 36px Literata'; ctx.fillStyle = TINTA; ctx.fillText('Certificamos que', X, y);
    // o nome numa fita amarela
    y += 26;
    const nm = (nome || '').trim() || 'Seu nome aqui';
    const tn = caber(ctx, nm.toUpperCase(), '400 #px Anton', 110, L - 40, 40);
    ctx.save(); ctx.translate(X - 14, y); ctx.rotate(-.015);
    ctx.fillStyle = AMARELO; ctx.fillRect(0, 0, Math.min(L + 20, ctx.measureText(nm.toUpperCase()).width + 44), tn + 30);
    ctx.fillStyle = TINTA; ctx.fillText(nm.toUpperCase(), 22, tn + 6);
    ctx.restore();
    y += tn + 30 + 62;
    ctx.font = '400 34px Literata'; ctx.fillStyle = TINTA;
    const frase = `${platina ? 'conquistou a platina de' : 'fechou o 100% de'} ${J.titulo}${data ? `, em ${data}` : ''}.`;
    linhas(ctx, frase, L).forEach((ln, i) => ctx.fillText(ln, X, y + i * 46));
    y += linhas(ctx, frase, L).length * 46 + 26;
    // números da capa
    const nums = (J.capaLinhas || []).slice(0, 3);
    if (nums.length) {
      const g = 18, w = (L - g * (nums.length - 1)) / nums.length;
      nums.forEach(([n, t], i) => {
        const bx = X + i * (w + g);
        ctx.fillStyle = i === 1 ? AMARELO : '#fff'; ctx.fillRect(bx, y, w, 120);
        ctx.lineWidth = 4; ctx.strokeStyle = TINTA; ctx.strokeRect(bx, y, w, 120);
        ctx.font = '400 62px Anton'; ctx.fillStyle = MAGENTA; ctx.textAlign = 'center'; ctx.fillText(n, bx + w / 2, y + 70);
        caber(ctx, t.toUpperCase(), '700 #px "Space Mono"', 18, w - 16, 10); ctx.fillStyle = TINTA; ctx.fillText(t.toUpperCase(), bx + w / 2, y + 102);
        ctx.textAlign = 'left';
      });
      y += 150;
    }
    // assinatura e endereço
    ctx.font = 'italic 400 30px Literata'; ctx.fillStyle = TINTA; ctx.fillText('A Redação', X, H - 150);
    ctx.fillRect(X, H - 140, 260, 3);
    ctx.font = '700 20px "Space Mono"'; ctx.fillText('kenyont.github.io/detonado', X, H - 118);

    // selo
    ctx.save(); ctx.translate(W - 245, H - 205); ctx.rotate(-.22);
    ctx.beginPath(); ctx.arc(0, 0, 112, 0, Math.PI * 2); ctx.fillStyle = platina ? '#4fb6d6' : MAGENTA; ctx.fill();
    ctx.lineWidth = 8; ctx.strokeStyle = TINTA; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 92, 0, Math.PI * 2); ctx.setLineDash([6, 8]); ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.setLineDash([]);
    ctx.textAlign = 'center'; ctx.fillStyle = '#fff';
    ctx.font = '400 30px Anton'; ctx.fillText(platina ? 'PLATINA' : 'COMPLETO', 0, -30);
    ctx.font = '400 74px Anton'; ctx.fillText(platina ? '★' : '100%', 0, 42);
    ctx.font = '700 16px "Space Mono"'; ctx.fillText('DETONADO', 0, 72);
    ctx.restore(); ctx.textAlign = 'left';

    // ---- a dobra do meio e os grampos
    const dobra = ctx.createLinearGradient(MEIO - 60, 0, MEIO + 60, 0);
    dobra.addColorStop(0, 'rgba(0,0,0,0)'); dobra.addColorStop(.42, 'rgba(0,0,0,.22)'); dobra.addColorStop(.5, 'rgba(0,0,0,.38)');
    dobra.addColorStop(.53, 'rgba(255,255,255,.22)'); dobra.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = dobra; ctx.fillRect(MEIO - 60, 0, 120, H);
    [H * .27, H * .73].forEach(gy => {
      const gr = ctx.createLinearGradient(0, gy - 40, 0, gy + 40);
      gr.addColorStop(0, '#e9ecef'); gr.addColorStop(.5, '#8e959c'); gr.addColorStop(1, '#dfe3e6');
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(MEIO - 4, gy - 38, 12, 84);
      ctx.fillStyle = gr; ctx.fillRect(MEIO - 7, gy - 42, 12, 84);
    });
    // borda de página
    ctx.lineWidth = 10; ctx.strokeStyle = TINTA; ctx.strokeRect(5, 5, W - 10, H - 10);
    return canvas;
  }

  function baixar(canvas, arquivo) {
    return new Promise(res => canvas.toBlob(blob => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = arquivo;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      res();
    }, 'image/png'));
  }

  window.DetonadoPoster = { desenhar, baixar, largura: W, altura: H };
})();

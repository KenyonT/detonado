// DETONADO — sons das fitas. Gravações reais (Freesound, licença CC0), recortadas e niveladas;
// a lista de origem de cada uma está em sons/CREDITOS.md.
// Toca com Web Audio (sem atraso); cada vez com uma variação mínima de velocidade, para não soar repetido.
// O áudio só liga depois do primeiro toque/clique do leitor (regra dos navegadores).
// Liga/desliga fica salvo em localStorage ('detonado-sons'); o padrão é ligado.
(function () {
  const CHAVE = 'detonado-sons';
  // cada página diz no <script data-sons="..."> quais sons usa; sem isso, baixa os das fitas
  const pedido = document.currentScript && document.currentScript.dataset.sons;
  const ARQUIVOS = pedido ? pedido.split(',').map(x => x.trim()).filter(Boolean) : ['puxar', 'caixa-abre', 'caixa-fecha', 'fita-sai', 'selo', 'plastico', 'engolir', 'ejetar',
    'botao', 'play', 'bobina', 'tv-liga', 'tv-desliga', 'check'];
  let ctx = null, mestre = null;
  let ligado = localStorage.getItem(CHAVE) !== 'off';
  const brutos = {};   // ArrayBuffer baixado
  const buffers = {};  // AudioBuffer decodificado

  // baixa os arquivos (são pequenos, ~190 KB no total) assim que a página abre, se o som estiver ligado
  function baixar() {
    ARQUIVOS.forEach(n => {
      if (brutos[n]) return;
      brutos[n] = fetch(`sons/${n}.mp3?v=2`).then(r => (r.ok ? r.arrayBuffer() : null)).catch(() => null);
    });
  }
  function decodificar() {
    ARQUIVOS.forEach(n => {
      if (buffers[n]) return;
      buffers[n] = brutos[n].then(ab => (ab ? ctx.decodeAudioData(ab.slice(0)) : null)).then(b => (buffers[n] = b), () => (buffers[n] = null));
    });
  }

  function audio() {
    if (!ligado) return null;
    // antes do primeiro gesto do leitor o navegador não deixa tocar: nem cria o áudio
    if (!ctx && navigator.userActivation && !navigator.userActivation.hasBeenActive) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      mestre = ctx.createGain();
      mestre.gain.value = 0.8;
      mestre.connect(ctx.destination);
      baixar(); decodificar();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const destravar = () => { if (ligado) audio(); };
  addEventListener('pointerdown', destravar, { once: true, capture: true });
  addEventListener('keydown', destravar, { once: true, capture: true });
  if (ligado) baixar();

  // toca um som: vol (0..1), atraso (s), vel (velocidade; 1 = normal), varia (variação aleatória de velocidade)
  function tocar(nome, { vol = 1, atraso = 0, vel = 1, varia = .03 } = {}) {
    const c = audio(); if (!c) return;
    const b = buffers[nome];
    if (!b) return;
    if (typeof b.then === 'function') {
      // ainda decodificando: toca se ficar pronto logo, senão deixa passar
      const t0 = performance.now();
      b.then(x => { if (x && performance.now() - t0 < 250) tocar(nome, { vol, atraso, vel, varia }); });
      return;
    }
    const src = c.createBufferSource();
    src.buffer = b;
    src.playbackRate.value = vel * (1 + (Math.random() * 2 - 1) * varia);
    const g = c.createGain(); g.gain.value = vol;
    src.connect(g).connect(mestre);
    src.start(c.currentTime + atraso);
  }

  const S = {
    // passar o mouse numa lombada: sem som (fica mais natural em silêncio)
    tique() {},
    // puxar a fita da prateleira: caixa raspando na madeira
    puxar() { tocar('puxar', { vol: .9 }); },
    // a caixa no ar: nada (o puxar e a caixa abrindo já contam a história)
    voo() {},
    // selo descolando (fita adesiva)
    selo() { tocar('selo', { vol: .85 }); },
    // tirando o plástico de uma fita lacrada
    plastico() { tocar('plastico', { vol: .9 }); },
    // a capa da caixa abre e fecha (estojo de plástico)
    abrir() { tocar('caixa-abre'); },
    fechar() { tocar('caixa-fecha', { vol: .8 }); },
    // a fita sai da caixa
    deslizar() { tocar('fita-sai', { vol: .8 }); },
    // a fita entra no videocassete e o mecanismo puxa (gravação de um S-VHS de verdade)
    engolir() { tocar('engolir', { varia: .01 }); },
    // ejetar (Panasonic PV-V4020)
    ejetar() { tocar('ejetar', { varia: .01 }); },
    // botões do videocassete
    botao() { tocar('botao', { vol: .8, varia: .05 }); },
    play() { tocar('play', { varia: .04 }); },
    pausa() { tocar('play', { vol: .85, vel: .94, varia: .04 }); },
    // bobina correndo: voltar e avançar soam um pouco diferentes
    bobina(frente = true) { tocar('botao', { vol: .7 }); tocar('bobina', { vol: .7, atraso: .05, vel: frente ? 1.04 : .96 }); },
    // TV de tubo ligando (com o chiado agudo do tubo) e desligando
    tvLiga() { tocar('tv-liga', { vol: .75, varia: .01 }); },
    tvDesliga() { tocar('tv-desliga', { vol: .7, varia: .01 }); },
    // marcar um passo: lápis riscando o "certo"; desmarcar: o mesmo, mais baixo e grave
    check(marcou) { tocar('check', marcou ? { vol: .9 } : { vol: .5, vel: .85 }); },
    // fita completa: o "certo" do último passo e o botão do aparelho
    completa() { tocar('check'); tocar('play', { atraso: .35, vel: .9 }); },
    // a revista abre (capa virando e batendo na mesa) e uma página vira
    revista() { tocar('revista-abre', { varia: .02 }); },
    pagina() { tocar('pagina', { vol: .8, varia: .05 }); },
    // trocar a revista da frente da pilha: ela desliza de lado sobre as outras
    troca(frente) { tocar('revista-troca', { vel: frente ? 1.03 : .97, varia: .04 }); },
    // filtros e botões pequenos
    toque() { tocar('botao', { vol: .45, vel: 1.15 }); },

    ligado: () => ligado,
    alternar() {
      ligado = !ligado;
      localStorage.setItem(CHAVE, ligado ? 'on' : 'off');
      if (ligado) { baixar(); audio(); S.botao(); }
      else if (ctx) ctx.suspend();
      return ligado;
    },
  };
  Object.keys(S).forEach(k => {
    if (k === 'ligado' || k === 'alternar') return;
    const fn = S[k];
    S[k] = (...a) => { try { if (ligado) fn(...a); } catch (e) { /* som nunca quebra a página */ } };
  });
  window.DetonadoSons = S;
})();

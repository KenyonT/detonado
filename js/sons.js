// DETONADO — sons das fitas. Tudo sintetizado na hora com Web Audio (nenhum arquivo de áudio):
// ruído filtrado para plástico, papelão e madeira; osciladores para motor, cliques e bipes.
// O áudio só liga depois do primeiro toque/clique do leitor (regra dos navegadores).
// Liga/desliga fica salvo em localStorage ('detonado-sons'); o padrão é ligado.
(function () {
  const CHAVE = 'detonado-sons';
  let ctx = null, mestre = null, ruidoBuf = null;
  let ligado = localStorage.getItem(CHAVE) !== 'off';

  function audio() {
    if (!ligado) return null;
    // antes do primeiro gesto do leitor o navegador não deixa tocar: nem cria o áudio
    if (!ctx && navigator.userActivation && !navigator.userActivation.hasBeenActive) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      mestre = ctx.createGain();
      mestre.gain.value = 1.8;
      // um compressor leve segura picos quando vários sons tocam juntos
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.ratio.value = 4;
      mestre.connect(comp).connect(ctx.destination);
      // 2 s de ruído branco, reaproveitado por todos os sons
      ruidoBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = ruidoBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  // destrava o áudio no primeiro gesto do leitor
  const destravar = () => { if (ligado) audio(); };
  addEventListener('pointerdown', destravar, { once: true, capture: true });
  addEventListener('keydown', destravar, { once: true, capture: true });

  const agora = () => ctx.currentTime;
  const rnd = (a, b) => a + Math.random() * (b - a);

  // envelope: sobe em `ataque`, segura e cai até `dur`
  function env(g, t, pico, ataque, dur, curva) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(pico, t + ataque);
    if (curva === 'lin') g.gain.linearRampToValueAtTime(0.0001, t + dur);
    else g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  }

  // ruído filtrado (a base de quase tudo)
  function ruido({ t = 0, dur = .2, tipo = 'bandpass', f = 1000, f2, q = 1, ganho = .3, ataque = .005, curva, pan = 0 }) {
    const c = audio(); if (!c) return;
    const t0 = agora() + t;
    const src = c.createBufferSource(); src.buffer = ruidoBuf;
    src.loop = true;
    const fil = c.createBiquadFilter(); fil.type = tipo; fil.Q.value = q;
    fil.frequency.setValueAtTime(f, t0);
    if (f2) fil.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
    const g = c.createGain(); env(g, t0, ganho, ataque, dur, curva);
    let saida = g;
    if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); saida = p; }
    src.connect(fil).connect(g); saida.connect(mestre);
    src.start(t0, Math.random() * 1.5); src.stop(t0 + dur + .05);
  }
  // tom (osciladores)
  function tom({ t = 0, dur = .15, tipo = 'sine', f = 440, f2, ganho = .2, ataque = .004, curva, filtro }) {
    const c = audio(); if (!c) return;
    const t0 = agora() + t;
    const o = c.createOscillator(); o.type = tipo;
    o.frequency.setValueAtTime(f, t0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
    const g = c.createGain(); env(g, t0, ganho, ataque, dur, curva);
    if (filtro) { const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = filtro; o.connect(fl).connect(g); }
    else o.connect(g);
    g.connect(mestre);
    o.start(t0); o.stop(t0 + dur + .05);
  }
  // clique de plástico duro: estalo curto de ruído agudo + "corpo" grave bem curto
  function clique(t = 0, f = 2400, ganho = .35, corpo = 900) {
    ruido({ t, dur: .025, tipo: 'bandpass', f, q: 2.5, ganho, ataque: .001 });
    tom({ t, dur: .05, tipo: 'triangle', f: corpo, f2: corpo * .6, ganho: ganho * .45, ataque: .001 });
  }
  // baque surdo (coisa encaixando)
  function baque(t = 0, f = 140, ganho = .45) {
    tom({ t, dur: .18, tipo: 'sine', f, f2: f * .45, ganho, ataque: .002 });
    ruido({ t, dur: .06, tipo: 'lowpass', f: 700, ganho: ganho * .5, ataque: .001 });
  }

  const S = {
    // passar o mouse numa lombada: um toque de madeira, bem baixinho
    tique() { tom({ dur: .04, tipo: 'triangle', f: rnd(1500, 1800), f2: 1100, ganho: .02, ataque: .001 }); },

    // puxar a fita da prateleira: papelão raspando na madeira, e solta
    puxar() {
      ruido({ dur: .28, tipo: 'bandpass', f: 650, f2: 1500, q: 1.4, ganho: .22, ataque: .03, curva: 'lin' });
      ruido({ dur: .28, tipo: 'highpass', f: 3500, ganho: .05, ataque: .03, curva: 'lin' });
      for (let i = 0; i < 5; i++) clique(.02 + i * .045 + rnd(0, .02), rnd(900, 1400), .05, 300);
      tom({ t: .26, dur: .09, tipo: 'sine', f: 220, f2: 160, ganho: .12 });
    },

    // a caixa atravessa a tela
    voo(dur = .6) {
      ruido({ dur, tipo: 'bandpass', f: 280, f2: 1600, q: .8, ganho: .16, ataque: dur * .45, curva: 'lin' });
      ruido({ t: dur * .45, dur: dur * .55, tipo: 'bandpass', f: 1600, f2: 500, q: .8, ganho: .1, ataque: .01, curva: 'lin' });
    },

    // selo holográfico descolando: cola soltando (estalinhos) enquanto o som sobe
    selo() {
      ruido({ dur: .5, tipo: 'bandpass', f: 1800, f2: 5200, q: 3, ganho: .1, ataque: .12, curva: 'lin' });
      const n = 26;
      for (let i = 0; i < n; i++) {
        const t = .06 + (i / n) * .42 + rnd(-.01, .01);
        ruido({ t, dur: .012, tipo: 'highpass', f: rnd(3000, 7000), ganho: rnd(.06, .16), ataque: .0008 });
      }
      // a ponta solta: um "tlec"
      clique(.5, 4200, .14, 1300);
    },

    // plástico do lacre amassando e saindo
    plastico() {
      const n = 46;
      for (let i = 0; i < n; i++) {
        const t = Math.pow(i / n, 1.25) * .78 + rnd(0, .03);
        ruido({ t, dur: rnd(.012, .04), tipo: 'bandpass', f: rnd(2500, 9000), q: rnd(1, 4), ganho: rnd(.05, .22), ataque: .001, pan: rnd(-.5, .5) });
      }
      ruido({ dur: .8, tipo: 'highpass', f: 4000, ganho: .05, ataque: .1, curva: 'lin' });
      // o plástico vai embora num sopro
      ruido({ t: .45, dur: .4, tipo: 'bandpass', f: 1200, f2: 400, q: .7, ganho: .08, ataque: .05, curva: 'lin' });
    },

    // a capa da caixa abre: trava soltando + dobradiça + batida da capa
    abrir() {
      clique(0, 2800, .32, 1100);
      ruido({ t: .02, dur: .3, tipo: 'bandpass', f: 900, f2: 1400, q: 6, ganho: .05, ataque: .05, curva: 'lin' });
      clique(.3, 1500, .22, 520);
    },
    // e fecha: batida mais grave
    fechar() { clique(0, 1700, .28, 420); tom({ dur: .1, tipo: 'sine', f: 180, f2: 120, ganho: .12 }); },

    // a fita sai da caixa e desce até o aparelho
    deslizar(dur = 1.1) {
      ruido({ dur: dur * .65, tipo: 'bandpass', f: 500, f2: 1100, q: 1.2, ganho: .09, ataque: .05, curva: 'lin' });
      // a portinhola do videocassete abre
      clique(dur * .7, 1900, .2, 700);
    },

    // o videocassete engole a fita: motor puxa, mecanismo encaixa (clunk), cabeça começa a girar
    engolir() {
      const c = audio(); if (!c) return;
      const t0 = agora();
      // motor: dente de serra grave filtrado, subindo
      const o = c.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(55, t0); o.frequency.linearRampToValueAtTime(95, t0 + .5); o.frequency.linearRampToValueAtTime(70, t0 + .75);
      const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 420; fl.Q.value = 4;
      const g = c.createGain(); g.gain.setValueAtTime(.0001, t0); g.gain.linearRampToValueAtTime(.1, t0 + .06); g.gain.setValueAtTime(.1, t0 + .62); g.gain.linearRampToValueAtTime(.0001, t0 + .8);
      o.connect(fl).connect(g).connect(mestre); o.start(t0); o.stop(t0 + .85);
      ruido({ dur: .75, tipo: 'bandpass', f: 1400, q: 5, ganho: .05, ataque: .05, curva: 'lin' });
      // engrenagens
      for (let i = 0; i < 6; i++) clique(.08 + i * .09, rnd(1800, 2600), .06, 500);
      baque(.78, 130, .3);
      clique(.8, 2200, .25, 600);
      // cabeça de vídeo girando: zumbido agudo que some
      tom({ t: .9, dur: .7, tipo: 'sine', f: 1900, f2: 2050, ganho: .018, ataque: .15, curva: 'lin' });
    },

    // ejetar: botão, motor ao contrário, a fita sobe com um "pop"
    ejetar() {
      clique(0, 2000, .28, 650);
      tom({ t: .05, dur: .4, tipo: 'sawtooth', f: 90, f2: 50, ganho: .08, filtro: 380 });
      ruido({ t: .05, dur: .35, tipo: 'bandpass', f: 1200, q: 4, ganho: .04, curva: 'lin' });
      baque(.36, 170, .2);
      ruido({ t: .38, dur: .12, tipo: 'bandpass', f: 1800, f2: 900, q: 1, ganho: .12, ataque: .005 });
    },

    // botões do videocassete
    botao() { clique(0, 2600, .26, 750); tom({ t: .012, dur: .05, tipo: 'sine', f: 140, f2: 100, ganho: .1 }); },
    // tocar: botão + motor pegando
    play() {
      S.botao();
      tom({ t: .04, dur: .35, tipo: 'sawtooth', f: 60, f2: 85, ganho: .09, filtro: 320 });
      clique(.3, 2100, .12, 600);
    },
    pausa() { S.botao(); clique(.06, 1500, .12, 400); },
    // bobina correndo (voltar / avançar / pular para uma etapa)
    bobina(frente = true) {
      S.botao();
      tom({ t: .03, dur: .32, tipo: 'sawtooth', f: frente ? 300 : 360, f2: frente ? 620 : 220, ganho: .05, filtro: 1500 });
      ruido({ t: .03, dur: .32, tipo: 'bandpass', f: frente ? 2500 : 3200, f2: frente ? 4200 : 1900, q: 3, ganho: .06, curva: 'lin' });
      clique(.36, 1700, .1, 500);
    },

    // a TV liga: estalo do tubo, chiado que abaixa, zumbido grave
    tvLiga() {
      clique(0, 1200, .22, 300);
      ruido({ t: .02, dur: .45, tipo: 'highpass', f: 1500, f2: 6000, ganho: .1, ataque: .01 });
      tom({ t: .02, dur: .5, tipo: 'sine', f: 60, ganho: .07, ataque: .02 });
      tom({ t: .05, dur: .35, tipo: 'sine', f: 7800, f2: 8200, ganho: .008, ataque: .05, curva: 'lin' });
    },
    // a TV fica sem sinal: estalo e um chiado curto
    tvDesliga() {
      clique(0, 1000, .15, 260);
      ruido({ t: .01, dur: .3, tipo: 'highpass', f: 2500, ganho: .07, ataque: .005, curva: 'lin' });
    },

    // marcar um passo: bipe de duas notas, subindo; desmarcar: descendo
    check(marcou) {
      const [a, b] = marcou ? [880, 1320] : [700, 470];
      tom({ dur: .08, tipo: 'square', f: a, ganho: .045, filtro: 3000 });
      tom({ t: .07, dur: .13, tipo: 'square', f: b, ganho: .045, filtro: 3000 });
    },
    // fita completa: fanfarrinha de 8 bits
    completa() {
      [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tom({ t: i * .09, dur: i === 5 ? .5 : .1, tipo: 'square', f, ganho: .05, filtro: 3500 }));
      tom({ t: .45, dur: .55, tipo: 'triangle', f: 262, ganho: .08 });
    },

    // filtros e outros botões pequenos
    toque() { clique(0, 3200, .1, 1200); },

    ligado: () => ligado,
    alternar() {
      ligado = !ligado;
      localStorage.setItem(CHAVE, ligado ? 'on' : 'off');
      if (ligado) { audio(); S.botao(); }
      else if (ctx) ctx.suspend();
      return ligado;
    },
  };
  // com o som desligado, toda função vira nada (sem criar o áudio)
  Object.keys(S).forEach(k => {
    if (typeof S[k] !== 'function' || k === 'ligado' || k === 'alternar') return;
    const fn = S[k];
    S[k] = (...a) => { try { if (ligado && audio()) fn(...a); } catch (e) { /* som nunca quebra a página */ } };
  });
  window.DetonadoSons = S;
})();

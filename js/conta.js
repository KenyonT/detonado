// DETONADO — login (Google ou e-mail e senha) e sincronização do progresso pelo Firebase.
// O progresso fica em detonado/{uid} no Firestore. Sem configuração, o site funciona só com o navegador.
(function () {
  const { progresso, esc, aviso } = window.Detonado;
  const config = window.DETONADO_FIREBASE;
  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const VINCULO = 'detonado-sync-uid', DISPOSITIVO = 'detonado-dispositivo';
  const COLECAO = 'detonado';

  let dispositivo = localStorage.getItem(DISPOSITIVO);
  if (!dispositivo) { dispositivo = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem(DISPOSITIVO, dispositivo); }

  let fb = null, usuario = null, status = config ? 'local' : 'sem-config', timer = null, cancelarEscuta = null, erroRegras = false;

  // ---------- botão do cabeçalho ----------
  function desenharBotao() {
    const b = document.querySelector('.conta-btn');
    if (!b) return;
    b.dataset.status = status;
    const txt = b.querySelector('.txt');
    if (!usuario) txt.textContent = 'Entrar';
    else {
      const nome = (usuario.displayName || usuario.email || 'Conta').split(/[ @]/)[0];
      txt.textContent = { salvando: 'Salvando…', offline: 'Offline', erro: 'Erro ao salvar' }[status] || nome;
    }
  }
  function mudarStatus(s) { status = s; desenharBotao(); desenharDialogo(); }

  // ---------- diálogo ----------
  let dlg = null;
  function criarDialogo() {
    dlg = document.createElement('dialog');
    dlg.className = 'conta';
    dlg.setAttribute('aria-labelledby', 'conta-titulo');
    document.body.appendChild(dlg);
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  }
  function desenharDialogo() {
    if (!dlg) return;
    let corpo;
    if (!config) {
      corpo = `<p>O login ainda não foi configurado neste site. Seu progresso fica salvo só neste navegador.</p>`;
    } else if (!usuario) {
      corpo = `
        <p>Entre para guardar seus troféus e checklists na nuvem e abrir em qualquer aparelho. Sem conta, o progresso fica só neste navegador.</p>
        <button class="btn" data-acao="google" type="button">Entrar com Google</button>
        <form data-form="email" class="conta-corpo" style="padding:0">
          <input name="email" type="email" autocomplete="email" placeholder="e-mail" required>
          <input name="senha" type="password" autocomplete="current-password" placeholder="senha (6+ caracteres)" minlength="6" required>
          <div class="btn-linha">
            <button class="btn" type="submit" data-modo="entrar">Entrar</button>
            <button class="btn sec" type="submit" data-modo="criar">Criar conta</button>
            <button class="btn sec" type="button" data-acao="senha">Esqueci</button>
          </div>
        </form>
        <p class="erro-msg" aria-live="polite"></p>`;
    } else {
      const txt = {
        sincronizado: 'Tudo salvo na nuvem.',
        salvando: 'Salvando…',
        offline: 'Sem conexão. Salvo neste navegador, sobe quando a internet voltar.',
        erro: erroRegras
          ? 'A nuvem recusou o salvamento: as regras do Firestore ainda não liberam a coleção “detonado”. Veja o README.'
          : 'Não deu para salvar na nuvem agora. Seu progresso continua neste navegador.',
      }[status] || '';
      corpo = `
        <p>Conectado como <b>${esc(usuario.email || usuario.displayName || 'você')}</b>.</p>
        <p>${esc(txt)}</p>
        <p style="font-size:13px">Ao sair, o progresso some deste navegador mas continua guardado na conta.</p>
        <div class="btn-linha"><button class="btn sec" data-acao="sair" type="button">Sair</button></div>`;
    }
    dlg.innerHTML = `<div class="conta-cab"><h2 id="conta-titulo">Sua conta</h2><button type="button" aria-label="Fechar" data-acao="fechar">×</button></div>
      <div class="conta-corpo">${corpo}</div>`;
    dlg.querySelector('[data-acao="fechar"]').onclick = () => dlg.close();
    const g = dlg.querySelector('[data-acao="google"]');
    if (g) g.onclick = () => entrarGoogle();
    const s = dlg.querySelector('[data-acao="sair"]');
    if (s) s.onclick = () => sair();
    const f = dlg.querySelector('[data-form="email"]');
    if (f) {
      let modo = 'entrar';
      f.querySelectorAll('[data-modo]').forEach(b => b.onclick = () => { modo = b.dataset.modo; });
      f.onsubmit = e => { e.preventDefault(); entrarEmail(f.email.value.trim(), f.senha.value, modo); };
      dlg.querySelector('[data-acao="senha"]').onclick = () => recuperarSenha(f.email.value.trim());
    }
  }
  function erroNoDialogo(msg) { const el = dlg && dlg.querySelector('.erro-msg'); if (el) el.textContent = msg; }

  function traduzirErro(e) {
    const c = (e && e.code) || '';
    if (c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found')) return 'E-mail ou senha incorretos.';
    if (c.includes('email-already-in-use')) return 'Esse e-mail já tem conta. Use “Entrar”.';
    if (c.includes('weak-password')) return 'A senha precisa de pelo menos 6 caracteres.';
    if (c.includes('invalid-email')) return 'E-mail inválido.';
    if (c.includes('popup-closed') || c.includes('cancelled-popup')) return 'Login cancelado.';
    if (c.includes('unauthorized-domain')) return 'Este endereço não está autorizado no Firebase (Authorized domains).';
    if (c.includes('network')) return 'Sem conexão.';
    return 'Não deu certo: ' + (e && e.message ? e.message : 'erro desconhecido');
  }

  // ---------- Firebase ----------
  async function carregarFirebase() {
    if (fb) return fb;
    const [app, auth, fs] = await Promise.all([
      import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js'),
    ]);
    const a = app.initializeApp(config, 'detonado');
    fb = { authMod: auth, fs, auth: auth.getAuth(a), db: fs.getFirestore(a) };
    return fb;
  }

  async function entrarGoogle() {
    try {
      const f = await carregarFirebase();
      await f.authMod.signInWithPopup(f.auth, new f.authMod.GoogleAuthProvider());
    } catch (e) { erroNoDialogo(traduzirErro(e)); }
  }
  async function entrarEmail(email, senha, modo) {
    try {
      const f = await carregarFirebase();
      if (modo === 'criar') await f.authMod.createUserWithEmailAndPassword(f.auth, email, senha);
      else await f.authMod.signInWithEmailAndPassword(f.auth, email, senha);
    } catch (e) { erroNoDialogo(traduzirErro(e)); }
  }
  async function recuperarSenha(email) {
    if (!email) { erroNoDialogo('Digite o e-mail primeiro.'); return; }
    try {
      const f = await carregarFirebase();
      await f.authMod.sendPasswordResetEmail(f.auth, email);
      erroNoDialogo('Mandamos um link de nova senha para ' + email + '.');
    } catch (e) { erroNoDialogo(traduzirErro(e)); }
  }
  async function sair() {
    if (!fb) return;
    if (timer) await enviar();
    await fb.authMod.signOut(fb.auth);
    localStorage.removeItem(VINCULO);
    progresso.substituir({ jogos: {}, atualizado: 0 }, 'saida');
    aviso('Você saiu. Seu progresso continua na conta.');
  }

  const docRef = () => fb.fs.doc(fb.db, COLECAO, usuario.uid);
  const lerRemoto = dados => {
    try { return dados && dados.progresso ? JSON.parse(dados.progresso) : null; } catch (e) { return null; }
  };

  async function enviar() {
    clearTimeout(timer); timer = null;
    if (!usuario || !fb) return;
    try {
      await fb.fs.setDoc(docRef(), {
        progresso: JSON.stringify(progresso.estado()),
        atualizado: progresso.estado().atualizado || Date.now(),
        dispositivo,
      });
      erroRegras = false;
      mudarStatus('sincronizado');
    } catch (e) {
      console.warn('Detonado: falha ao salvar na nuvem', e);
      erroRegras = e && e.code === 'permission-denied';
      mudarStatus(navigator.onLine ? 'erro' : 'offline');
    }
  }

  async function aoMudarUsuario(u) {
    if (cancelarEscuta) { cancelarEscuta(); cancelarEscuta = null; }
    usuario = u;
    if (!u) { mudarStatus('local'); return; }
    mudarStatus('salvando');
    let remoto = null;
    try {
      const snap = await fb.fs.getDoc(docRef());
      remoto = snap.exists() ? lerRemoto(snap.data()) : null;
    } catch (e) {
      console.warn('Detonado: falha ao ler a nuvem', e);
      erroRegras = e && e.code === 'permission-denied';
      mudarStatus(navigator.onLine ? 'erro' : 'offline');
      return;
    }
    const local = progresso.estado();
    const primeiroLogin = localStorage.getItem(VINCULO) !== u.uid;
    let final = local;
    if (remoto) {
      // Primeiro login neste aparelho: junta tudo. Depois disso, vale o mais recente.
      if (primeiroLogin) final = progresso.mesclar(local, remoto);
      else if ((remoto.atualizado || 0) > (local.atualizado || 0)) final = remoto;
    }
    localStorage.setItem(VINCULO, u.uid);
    if (final !== local) progresso.substituir(final, 'nuvem');
    await enviar();
    if (dlg && dlg.open) dlg.close();
    if (primeiroLogin) aviso('Conectado! Progresso sincronizado.');

    cancelarEscuta = fb.fs.onSnapshot(docRef(), snap => {
      if (!snap.exists() || snap.metadata.hasPendingWrites) return;
      const d = snap.data();
      if (d.dispositivo === dispositivo) return;
      const r = lerRemoto(d);
      if (r && (r.atualizado || 0) > (progresso.estado().atualizado || 0)) {
        progresso.substituir(r, 'nuvem');
        aviso('Progresso atualizado de outro aparelho.');
      }
    }, e => console.warn('Detonado: escuta da nuvem falhou', e));
  }

  document.addEventListener('detonado:progresso', e => {
    if (!usuario || e.detail.origem !== 'local') return;
    mudarStatus('salvando');
    clearTimeout(timer);
    timer = setTimeout(enviar, 700);
  });
  window.addEventListener('online', () => { if (usuario && status !== 'sincronizado') enviar(); });
  window.addEventListener('pagehide', () => { if (timer) enviar(); });

  window.DetonadoConta = {
    abrir() { if (!dlg) criarDialogo(); desenharDialogo(); dlg.showModal(); },
  };

  document.addEventListener('DOMContentLoaded', () => {
    desenharBotao();
    if (!config) return;
    carregarFirebase()
      .then(f => f.authMod.onAuthStateChanged(f.auth, aoMudarUsuario))
      .catch(e => { console.warn('Detonado: Firebase não carregou', e); mudarStatus('offline'); });
  });
})();

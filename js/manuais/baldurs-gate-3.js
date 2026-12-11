// Manual do Detonado — Baldur's Gate 3 (PS5). Feito por fã; não é o manual oficial.
// Conferido em 11/12/2026: Wikipédia (Baldur's Gate 3) e bg3.wiki (Options, Classes, Races, Resting, Difficulty).
// Controles: a tabela da bg3.wiki só lista alguns comandos do controle; o resto o jogo faz pelos menus. Só entrou o que a tabela diz.
(function () {
  const F = {
    wiki: ['Wikipédia: Baldur’s Gate 3', 'https://en.wikipedia.org/wiki/Baldur%27s_Gate_3'],
    opt: ['bg3.wiki: Options', 'https://bg3.wiki/wiki/Options'],
    cls: ['bg3.wiki: Classes', 'https://bg3.wiki/wiki/Classes'],
    rac: ['bg3.wiki: Races', 'https://bg3.wiki/wiki/Races'],
    rest: ['bg3.wiki: Resting', 'https://bg3.wiki/wiki/Resting'],
    dif: ['bg3.wiki: Difficulty', 'https://bg3.wiki/wiki/Difficulty'],
  };
  const CLASSES = ['Barbarian', 'Bard', 'Cleric', 'Druid', 'Fighter', 'Monk', 'Paladin', 'Ranger', 'Rogue', 'Sorcerer', 'Warlock', 'Wizard'];
  const RACAS = ['Human', 'Elf', 'Drow', 'Half-Elf', 'Half-Orc', 'Halfling', 'Dwarf', 'Gnome', 'Tiefling', 'Githyanki', 'Dragonborn'];

  // controle desenhado pela redação, com só os comandos que a fonte confirma
  const CONTROLE = `<svg class="mn-controle" viewBox="0 0 320 170" aria-hidden="true">
    <path d="M70 40 Q160 22 250 40 Q300 52 306 120 Q310 160 278 160 Q258 160 240 128 L80 128 Q62 160 42 160 Q10 160 14 120 Q20 52 70 40Z" fill="#f4f4f4" stroke="#141210" stroke-width="3"/>
    <rect x="112" y="42" width="96" height="40" rx="6" fill="#ddd" stroke="#141210" stroke-width="2"/>
    <g fill="#fff" stroke="#141210" stroke-width="2"><circle cx="118" cy="106" r="14"/><circle cx="202" cy="106" r="14"/></g>
    <g fill="#141210"><rect x="56" y="62" width="10" height="30" rx="2"/><rect x="46" y="72" width="30" height="10" rx="2"/></g>
    <g stroke="#141210" stroke-width="2" fill="#fff"><circle cx="258" cy="60" r="9"/><circle cx="258" cy="96" r="9"/><circle cx="240" cy="78" r="9"/><circle cx="276" cy="78" r="9"/></g>
    <path d="M253 64 L258 55 L263 64Z" fill="none" stroke="#1f9d55" stroke-width="2"/>
    <g stroke="#2a6fdb" stroke-width="2"><path d="M253 91 L263 101 M263 91 L253 101"/></g>
    <circle cx="276" cy="78" r="4" fill="none" stroke="#d7261e" stroke-width="2"/>
    <rect x="236" y="74" width="8" height="8" fill="none" stroke="#c03d9a" stroke-width="2"/>
    <g fill="#141210" font-family="Space Mono, monospace" font-size="11" font-weight="700"><text x="60" y="30">L2</text><text x="246" y="30">R2</text></g>
  </svg>`;

  window.DetonadoManuais.manual({
    slug: 'baldurs-gate-3',
    plataforma: 'ps5',
    capa: 'assets/capas/baldurs-gate-3.jpg',
    lombadaImg: 'assets/capas/baldurs-gate-3-lombada.jpg?v=2',   // recortada da foto do estojo enviada pelo leitor, como veio (no PS5 a faixa branca da lombada não precisa alinhar com a da frente)
    capaManual: 'assets/manuais/baldurs-gate-3.jpg',
    disco: 'assets/manuais/baldurs-gate-3-disco.jpg',   // recorte da foto do disco enviada pelo leitor   // arte da capa do manual, enviada pelo leitor (sem faixa)
    paginas: [
      // capa
      (H, j) => ({ nome: 'Capa', cls: 'mn-capa', html: `
        ${H.capaManual()}` }),

      // aviso e índice
      H => ({ nome: 'Aviso e índice', html: `
        <h2 class="mn-tit">Antes de jogar</h2>
        <p class="mn-aviso"><b>Aviso:</b> este manual foi feito pela redação do Detonado, de fã para fã. Não é o manual oficial do jogo. Tudo aqui saiu de uma fonte, listada no pé da página.</p>
        <h3 class="mn-sub">Índice</h3>
        <ol class="mn-indice">
          ${[['A história', 2], ['Seu personagem', 3], ['Controles', 4], ['Combate', 5], ['Descanso e acampamento', 6], ['Dificuldades', 7], ['Dicas da redação', 8], ['Troféus', 9], ['Ficha técnica', 10]].map(([t, p]) => `<li><span>${t}</span><i></i><b>${p}</b></li>`).join('')}
        </ol>` }),

      // história
      H => ({ nome: 'A história', html: `
        <h2 class="mn-tit">A história</h2>
        <p class="mn-lide">Tudo começa a bordo de uma nave de devoradores de mentes, os mind flayers.</p>
        <p>Você foi infectado com um girino parasita, que escraviza quem o carrega e o transforma em um illithid, um devorador de mentes. A tripulação teleporta a nave até os Nove Infernos.</p>
        <p>Com o girino na cabeça, a aventura atravessa a Sword Coast, que alguém quer dominar manipulando todos os infectados. Boa parte do jogo se passa nas ruas da cidade de Baldur’s Gate.</p>
        <p class="mn-box">O jogo adapta as regras da 5ª edição de Dungeons &amp; Dragons e se passa nos Forgotten Realms.</p>
        ${H.fontes([F.wiki])}` }),

      // personagem
      H => ({ nome: 'Seu personagem', html: `
        <h2 class="mn-tit">Seu personagem</h2>
        <p>Escolha a raça e a classe do seu personagem. O nível máximo é o 12.</p>
        <h3 class="mn-sub">12 classes</h3>
        <ul class="mn-lista-2">${CLASSES.map(c => `<li>${c}</li>`).join('')}</ul>
        <h3 class="mn-sub">11 raças</h3>
        <ul class="mn-lista-2">${RACAS.map(c => `<li>${c}</li>`).join('')}</ul>
        ${H.fontes([F.cls, F.rac, F.wiki])}` }),

      // controles
      H => ({ nome: 'Controles', html: `
        <h2 class="mn-tit">Controles</h2>
        ${CONTROLE}
        <table class="mn-tab"><tbody>
          ${[['✕ (Cross)', 'Interagir'], ['△ (Triangle)', 'Encerrar o turno (e cancelar)'], ['Analógico esquerdo', 'Mover a câmera'], ['Analógico direito', 'Girar e aproximar a câmera'], ['Apertar o analógico direito', 'Destacar personagens e itens; mostrar o cone de visão'], ['Segurar o analógico direito para baixo', 'Câmera tática (para cima, sai)'], ['L2', 'Centralizar a câmera no personagem'], ['Segurar ↓ no direcional', 'Esconder ou mostrar o grupo'], ['R2 + L2 + ✕', 'Marcar um ponto (ping)']]
            .map(([b, a]) => `<tr><th>${b}</th><td>${a}</td></tr>`).join('')}
        </tbody></table>
        <p class="mn-nota">A tabela da fonte só lista estes atalhos. O que não tem botão próprio se faz pelos menus. Desenho do controle feito pela redação.</p>
        ${H.fontes([F.opt])}` }),

      // combate
      H => ({ nome: 'Combate', html: `
        <h2 class="mn-tit">Combate</h2>
        <p>Quando a luta começa, o jogo passa para o modo por turnos. Em cada turno, o personagem tem três recursos:</p>
        <dl class="mn-recursos">
          <div><dt>Ação</dt><dd>Atacar ou lançar uma magia.</dd></div>
          <div><dt>Ação bônus</dt><dd>Pular ou beber uma poção, por exemplo.</dd></div>
          <div><dt>Movimento</dt><dd>Andar até uma distância fixa.</dd></div>
        </dl>
        <h3 class="mn-sub">O dado de 20 lados</h3>
        <p>Quase tudo se decide rolando um d20. No ataque, se o resultado ficar abaixo da classe de armadura do alvo, o golpe erra.</p>
        <p><b>Vantagem</b> rola dois d20 e fica com o melhor. <b>Desvantagem</b> rola dois e fica com o pior.</p>
        ${H.fontes([F.wiki])}` }),

      // descanso
      H => ({ nome: 'Descanso e acampamento', html: `
        <h2 class="mn-tit">Descanso</h2>
        <h3 class="mn-sub">Descanso curto</h3>
        <p>Pode ser feito duas vezes entre um descanso longo e outro, sem ir ao acampamento. Recupera até metade da vida máxima e alguns recursos de classe.</p>
        <h3 class="mn-sub">Descanso longo</h3>
        <p>No acampamento. Custa 40 de suprimentos (80 no Tactician e no Honour). Recupera toda a vida, todos os espaços de magia e todos os recursos, e devolve os dois descansos curtos.</p>
        <p class="mn-box">Sem suprimentos suficientes, o descanso longo é parcial: a vida volta só até a metade.</p>
        ${H.fontes([F.rest])}` }),

      // dificuldades
      H => ({ nome: 'Dificuldades', html: `
        <h2 class="mn-tit">Dificuldades</h2>
        <dl class="mn-recursos">
          <div><dt>Explorer</dt><dd>Inimigos com menos vida. Não deixa usar multiclasse.</dd></div>
          <div><dt>Balanced</dt><dd>O modo padrão, a régua das outras.</dd></div>
          <div><dt>Tactician</dt><dd>Inimigos mais agressivos, com +2 nas jogadas de ataque.</dd></div>
          <div><dt>Honour</dt><dd>Chefes com ações lendárias e um único save para a campanha inteira.</dd></div>
          <div><dt>Custom</dt><dd>Você ajusta as regras do seu jeito.</dd></div>
        </dl>
        ${H.fontes([F.dif])}` }),

      // dicas
      (H, j) => ({ nome: 'Dicas da redação', html: `
        <h2 class="mn-tit">Dicas da redação</h2>
        ${(j.macetes || []).filter(m => m[0] !== 'glitch').slice(0, 3).map(([, t, x, [fn, fu]]) => `<div class="mn-dica"><b>${H.esc(t)}</b><p>${H.esc(x)}</p><small>Fonte: <a href="${H.esc(fu)}" target="_blank" rel="noopener">${H.esc(fn)}</a></small></div>`).join('')}` }),

      // troféus
      (H, j) => {
        const extras = j.extras || {};
        const principais = j.trofeus.filter(t => !extras[t.id]);
        const p = H.progresso.percentual(j);
        return { nome: 'Troféus', html: `
          <h2 class="mn-tit">Troféus</h2>
          <p>O grupo principal tem ${principais.length - 1} troféus mais a platina. O Foehammer, do Honour Mode, fica num grupo à parte e não conta para a platina.</p>
          <div class="mn-placar"><b>${p.pct}%</b><span>do seu caminho até a platina, marcado no guia</span></div>
          <a class="mn-link" href="guia.html?jogo=${j.slug}">Abrir o guia de platina →</a>` };
      },

      // ficha técnica
      (H, j) => ({ nome: 'Ficha técnica', html: `
        <h2 class="mn-tit">Ficha técnica</h2>
        <dl class="mn-ficha">
          <div><dt>Desenvolvimento</dt><dd>Larian Studios</dd></div>
          <div><dt>Lançamento no PS5</dt><dd>6 de setembro de 2023</dd></div>
          <div><dt>No PC</dt><dd>3 de agosto de 2023</dd></div>
          <div><dt>Regras</dt><dd>Dungeons &amp; Dragons, 5ª edição</dd></div>
        </dl>
        <p class="mn-nota">A capa do estojo é a da edição japonesa de PS5, distribuída pela Spike Chunsoft.</p>
        ${H.fontes([F.wiki])}` }),

      // contracapa
      (H, j) => ({ nome: 'Contracapa', cls: 'mn-contra', html: `
        <span class="mn-contra-logo"><b>DETONA</b><i>DO</i></span>
        <p>Manual Nº ${H.dois(j.edicao)} · ${H.esc(j.titulo)}</p>
        <p class="mn-nota">Feito por fã, sem afiliação com a Larian Studios. Guarde o manual na caixa.</p>` }),
    ],
  });
})();

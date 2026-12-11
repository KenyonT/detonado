// Manual do Detonado — Baldur's Gate 3 (PS5). Feito por fã; não é o manual oficial.
// Conferido em 11/12/2026: Wikipédia (Baldur's Gate 3: companheiros, atos, créditos) e bg3.wiki (Options, Classes, Races, Resting,
// Difficulty, Companions, Origins, Abilities). Os retratos são recortes da arte da capa do manual enviada pelo leitor.
// Controles: a tabela da bg3.wiki só lista alguns comandos do controle; o resto o jogo faz pelos menus. Só entrou o que a tabela diz.
(function () {
  const F = {
    wiki: ['Wikipédia: Baldur’s Gate 3', 'https://en.wikipedia.org/wiki/Baldur%27s_Gate_3'],
    opt: ['bg3.wiki: Options', 'https://bg3.wiki/wiki/Options'],
    cls: ['bg3.wiki: Classes', 'https://bg3.wiki/wiki/Classes'],
    rac: ['bg3.wiki: Races', 'https://bg3.wiki/wiki/Races'],
    rest: ['bg3.wiki: Resting', 'https://bg3.wiki/wiki/Resting'],
    dif: ['bg3.wiki: Difficulty', 'https://bg3.wiki/wiki/Difficulty'],
    comp: ['bg3.wiki: Companions', 'https://bg3.wiki/wiki/Companions'],
    ori: ['bg3.wiki: Origins', 'https://bg3.wiki/wiki/Origins'],
    abi: ['bg3.wiki: Abilities', 'https://bg3.wiki/wiki/Abilities'],
  };
  const CLASSES = ['Barbarian', 'Bard', 'Cleric', 'Druid', 'Fighter', 'Monk', 'Paladin', 'Ranger', 'Rogue', 'Sorcerer', 'Warlock', 'Wizard'];
  const RACAS = ['Human', 'Elf', 'Drow', 'Half-Elf', 'Half-Orc', 'Halfling', 'Dwarf', 'Gnome', 'Tiefling', 'Githyanki', 'Dragonborn'];

  // DualSense desenhado pela redação em traço, como os diagramas de controle dos manuais; setas só até os comandos que a fonte confirma
  const CONTROLE = `<g transform="translate(92 8) scale(.72)" fill="#fbfbf9" stroke="#141210" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
      <rect x="50" y="14" width="30" height="16" rx="7"/><rect x="220" y="14" width="30" height="16" rx="7"/>
      <rect x="44" y="27" width="42" height="13" rx="6"/><rect x="214" y="27" width="42" height="13" rx="6"/>
      <path d="M48 42 C26 46 14 64 10 96 C6 132 6 168 24 182 C42 196 62 190 74 172 C84 158 96 156 112 156 L188 156 C204 156 216 158 226 172 C238 190 258 196 276 182 C294 168 294 132 290 96 C286 64 274 46 252 42 C232 38 214 36 200 40 L100 40 C86 36 68 38 48 42 Z"/>
      <path d="M100 40 L200 40 L195 97 Q194 104 186 104 L114 104 Q106 104 105 97 Z"/>
      <path d="M94 44 Q98 76 106 104 M206 44 Q202 76 194 104" fill="none" stroke-width="1.6"/>
      <rect x="84" y="46" width="6" height="14" rx="3"/><rect x="210" y="46" width="6" height="14" rx="3"/>
      <path d="M54 60 h12 v12 l-6 6 l-6 -6 Z M54 100 h12 v-12 l-6 -6 l-6 6 Z M36 74 v12 h12 l6 -6 l-6 -6 Z M84 74 v12 h-12 l-6 -6 l6 -6 Z"/>
      <g><circle cx="240" cy="60" r="9.5"/><circle cx="260" cy="80" r="9.5"/><circle cx="240" cy="100" r="9.5"/><circle cx="220" cy="80" r="9.5"/></g>
      <g fill="none" stroke-width="1.8"><path d="M235 64 L240 55 L245 64 Z"/><circle cx="260" cy="80" r="4.5"/><path d="M236 96 L244 104 M244 96 L236 104"/><rect x="216" y="76" width="8" height="8"/></g>
      <g><circle cx="108" cy="128" r="18"/><circle cx="192" cy="128" r="18"/></g>
      <g fill="none" stroke-width="1.6"><circle cx="108" cy="128" r="11"/><circle cx="192" cy="128" r="11"/></g>
      <g fill="#141210" stroke="none">${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="${139 + k * 4.4}" cy="113" r="1.2"/>`).join('')}</g>
      <circle cx="150" cy="127" r="5.5" fill="none" stroke-width="1.8"/><rect x="143" y="140" width="14" height="3" rx="1.5" stroke-width="1.6"/>
    </g>`;
  const BOTOES = [[138, 19, 'e', 'L2', 'Centralizar câmera'], [135, 73, 'e', 'Direcional ↓', 'Segure: oculta o grupo'],
    [170, 100, 'e', 'Analógico esq.', 'Mover a câmera'],
    [265, 51, 'd', '△ (Triangle)', 'Encerrar o turno'], [265, 80, 'd', '✕ (Cross)', 'Interagir'], [230, 100, 'd', 'Analógico dir.', 'Girar e aproximar']];
  const ARTE = 'assets/manuais/baldurs-gate-3.jpg', AR = 900 / 626;
  const ORIGENS = [
    ['Astarion', 'Alto elfo · Rogue', 'Vampire spawn hedonista.', 245, 560],
    ['Gale', 'Humano · Wizard', 'Mago de Waterdeep.', 305, 320],
    ['Karlach', 'Tiefling · Barbarian', 'Ex-soldado de Avernus.', 86, 228],
    ['Lae’zel', 'Githyanki · Fighter', 'Githyanki fanática.', 415, 540],
    ['Shadowheart', 'Meio-elfa · Cleric', 'Clériga de Shar, a deusa da perda.', 185, 400],
    ['Wyll', 'Humano · Warlock', 'Herói do povo; tem pacto com um fiend.', 205, 170],
  ];

  window.DetonadoManuais.manual({
    slug: 'baldurs-gate-3',
    plataforma: 'ps5',
    capa: 'assets/capas/baldurs-gate-3.jpg',
    lombadaImg: 'assets/capas/baldurs-gate-3-lombada.jpg?v=3',   // recortada da foto do estojo enviada pelo leitor, como veio (no PS5 a faixa branca da lombada não precisa alinhar com a da frente)
    curto: 'Baldur’s Gate 3',
    capaManual: 'assets/manuais/baldurs-gate-3.jpg',
    disco: 'assets/manuais/baldurs-gate-3-disco.jpg',   // recorte da foto do disco enviada pelo leitor   // arte da capa do manual, enviada pelo leitor (sem faixa)
    paginas: [
      (H, j) => ({ nome: 'Capa', cls: 'mn-capa', html: `
        ${H.capaManual()}` }),

      H => ({ nome: 'Antes de jogar', html: `
        <h2 class="mn-tit">Antes de jogar</h2>
        <div class="mn-quadro alerta" data-rot="Aviso"><p>Este manual foi feito pela redação do Detonado, de fã para fã. Não é o manual oficial do jogo. Tudo aqui saiu de uma fonte, listada no pé da página.</p></div>
        <h3 class="mn-sub">Índice</h3>
        %INDICE%` }),

      H => ({ nome: 'A história', html: `
        <h2 class="mn-tit">A história</h2>
        <p class="mn-lide">Tudo começa a bordo de uma nave de devoradores de mentes, os mind flayers.</p>
        <p>Você foi infectado com um girino parasita, que escraviza quem o carrega e o transforma em um illithid, um devorador de mentes. A tripulação teleporta a nave até os Nove Infernos.</p>
        <p>Com o girino na cabeça, a aventura atravessa a Sword Coast, que alguém quer dominar manipulando todos os infectados. Boa parte do jogo se passa nas ruas da cidade de Baldur’s Gate.</p>
        <div class="mn-quadro" data-rot="O mundo"><p>O jogo adapta as regras da 5ª edição de Dungeons &amp; Dragons e se passa nos Forgotten Realms.</p></div>
        ${H.fontes([F.wiki])}` }),

      H => ({ nome: 'Companheiros', html: `
        <h2 class="mn-tit">Companheiros</h2>
        <p>Dos dez companheiros, seis podem ser o seu personagem: as <b>origens</b>, aqui com a classe padrão.</p>
        <div class="mn-elenco">${ORIGENS.map(([n, rc, d, x, y]) => `<div class="mn-p">${H.retrato(ARTE, x / 626, y / 900, 3.1, AR, 1 / 1.2)}<b>${n}</b><em>${rc}</em><span>${d}</span></div>`).join('')}</div>
        ${H.fontes([F.wiki, F.comp])}` }),

      H => ({ nome: 'Mais aliados', html: `
        <h2 class="mn-tit">Mais aliados</h2>
        <p>Os outros quatro companheiros você conhece pelo caminho.</p>
        <dl class="mn-recursos mn-povos">
          <div><dt>Halsin</dt><dd>Elfo da floresta, druida. Mestre do bosque no Ato 1.</dd></div>
          <div><dt>Jaheira</dt><dd>Meio-elfa, druida. Líder dos Harpers.</dd></div>
          <div><dt>Minsc</dt><dd>Humano, ranger. Anda com um hamster chamado Boo.</dd></div>
          <div><dt>Minthara</dt><dd>Drow, paladina. Começa como inimiga.</dd></div>
        </dl>
        <div class="mn-quadro alerta" data-rot="A sétima origem"><p>O <b>Dark Urge</b> só pode ser o seu personagem, não um aliado. Raça e classe são livres; o antecedente é sempre Haunted One. “You remember nothing but a path paved with blood.”</p></div>
        ${H.fontes([F.wiki, F.comp, F.ori])}` }),

      H => ({ nome: 'Seu personagem', html: `
        <h2 class="mn-tit">Seu personagem</h2>
        <p>Escolha a raça e a classe do seu personagem. O nível máximo é o 12 (na mesa, o limite é o 20).</p>
        <h3 class="mn-sub">12 classes</h3>
        <ul class="mn-lista-2">${CLASSES.map(c => `<li>${c}</li>`).join('')}</ul>
        <h3 class="mn-sub">11 raças</h3>
        <ul class="mn-lista-2">${RACAS.map(c => `<li>${c}</li>`).join('')}</ul>
        ${H.fontes([F.cls, F.rac, F.wiki])}` }),

      H => ({ nome: 'Atributos', html: `
        <h2 class="mn-tit">Atributos</h2>
        <dl class="mn-recursos">
          ${[['Strength', 'Força física e poder.'], ['Dexterity', 'Agilidade, coordenação e equilíbrio.'], ['Constitution', 'Saúde e resistência.'], ['Intelligence', 'Raciocínio e memória.'], ['Wisdom', 'Percepção e intuição.'], ['Charisma', 'Influência e força de personalidade.']]
            .map(([a, d]) => `<div><dt>${a}</dt><dd>${d}</dd></div>`).join('')}
        </dl>
        <div class="mn-quadro" data-rot="A conta"><p>Na criação, cada atributo vai de 8 a 15, antes dos aumentos. O modificador é o valor menos 10, dividido por 2, arredondado para baixo: 14 dá +2; 8 dá −1.</p></div>
        ${H.fontes([F.abi])}` }),

      H => ({ nome: 'Controles', html: `
        <h2 class="mn-tit">Controles</h2>
        ${H.controle(CONTROLE, BOTOES, 156, 86)}
        <dl class="mn-recursos">
          <div><dt>Apertar o analógico dir.</dt><dd>Destaca personagens e itens e mostra o cone de visão.</dd></div>
          <div><dt>Analógico dir. para baixo (segure)</dt><dd>Câmera tática; para cima, sai dela.</dd></div>
          <div><dt>R2 + L2 + ✕</dt><dd>Marca um ponto (ping).</dd></div>
        </dl>
        <p class="mn-nota">A fonte só lista estes atalhos; o resto se faz pelos menus. Desenho do controle feito pela redação.</p>
        ${H.fontes([F.opt])}` }),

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
        <div class="mn-quadro" data-rot="Sorte e azar"><p><b>Vantagem</b> rola dois d20 e fica com o melhor. <b>Desvantagem</b> rola dois e fica com o pior.</p></div>
        ${H.fontes([F.wiki])}` }),

      H => ({ nome: 'Descanso', html: `
        <h2 class="mn-tit">Descanso</h2>
        <h3 class="mn-sub">Descanso curto</h3>
        <p>Pode ser feito duas vezes entre um descanso longo e outro, sem ir ao acampamento. Recupera até metade da vida máxima e alguns recursos de classe.</p>
        <h3 class="mn-sub">Descanso longo</h3>
        <p>No acampamento. Custa 40 de suprimentos (80 no Tactician e no Honour). Recupera toda a vida, todos os espaços de magia e todos os recursos, e devolve os dois descansos curtos.</p>
        <div class="mn-quadro alerta" data-rot="Atenção"><p>Sem suprimentos suficientes, o descanso longo é parcial: a vida volta só até a metade.</p></div>
        ${H.fontes([F.rest])}` }),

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

      H => ({ nome: 'A jornada', html: `
        <h2 class="mn-tit">A jornada</h2>
        <p>A campanha tem três atos:</p>
        <dl class="mn-recursos mn-povos">
          <div><dt>Ato 1</dt><dd>Os destroços da nave, um bosque de druidas, um acampamento goblin e um mosteiro numa passagem da montanha. Por vários pontos se desce ao Underdark, o mundo subterrâneo.</dd></div>
          <div><dt>Ato 2</dt><dd>As Shadow-Cursed Lands, a caminho de Moonrise Towers, com a Last Light Inn e o Gauntlet of Shar.</dd></div>
          <div><dt>Ato 3</dt><dd>A cidade de Baldur’s Gate, um circo de passagem e o litoral.</dd></div>
        </dl>
        <div class="mn-quadro" data-rot="Em grupo"><p>Dá para jogar sozinho ou no multijogador.</p></div>
        ${H.fontes([F.wiki])}` }),

      (H, j) => ({ nome: 'Dicas da redação', html: `
        <h2 class="mn-tit">Dicas da redação</h2>
        ${(j.macetes || []).filter(m => m[0] !== 'glitch').slice(0, 3).map(([, t, x, [fn, fu]]) => `<div class="mn-dica"><b>${H.esc(t)}</b><p>${H.esc(x)}</p><small>Fonte: <a href="${H.esc(fu)}" target="_blank" rel="noopener">${H.esc(fn)}</a></small></div>`).join('')}` }),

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

      H => ({ nome: 'Ficha técnica', html: `
        <h2 class="mn-tit">Ficha técnica</h2>
        <div class="mn-numeros"><div><b>12</b><span>nível máximo</span></div><div><b>288</b><span>missões</span></div><div><b>13</b><span>romances</span></div></div>
        <dl class="mn-ficha">
          <div><dt>Desenvolvimento</dt><dd>Larian Studios, que também publica</dd></div>
          <div><dt>Direção</dt><dd>Swen Vincke</dd></div>
          <div><dt>Produção</dt><dd>David Walgrave</dd></div>
          <div><dt>Música</dt><dd>Borislav Slavov</dd></div>
          <div><dt>Motor</dt><dd>Divinity Engine</dd></div>
          <div><dt>Lançamento</dt><dd>PS5: 6/9/2023 · PC: 3/8/2023</dd></div>
          <div><dt>Prêmios</dt><dd>O primeiro a ganhar Jogo do Ano nas cinco maiores premiações</dd></div>
        </dl>
        ${H.fontes([F.wiki])}` }),

      (H, j) => ({ nome: 'Contracapa', cls: 'mn-contra', html: `
        <span class="mn-contra-logo"><b>DETONA</b><i>DO</i></span>
        <p>Manual Nº ${H.dois(j.edicao)} · ${H.esc(j.titulo)}</p>
        <p class="mn-nota">Feito por fã, sem afiliação com a Larian Studios. O estojo é o da edição japonesa de PS5, da Spike Chunsoft. Guarde o manual na caixa.</p>` }),
    ],
  });
})();

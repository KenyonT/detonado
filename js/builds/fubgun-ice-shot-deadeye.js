// Build: Ice Shot Deadeye (Path of Exile 2, versão 1.0), de Fubgun.
// Conteúdo adaptado em português a partir dos dois guias de Fubgun na Mobalytics (leveling e endgame), enviado pelo
// leitor em 14/12/2026. A redação não conferiu a árvore nem os itens exatos do planner: para isso, cada variante tem
// o botão para abrir a árvore no Mobalytics. Nada de número inventado: o que não está no guia não está aqui.
(function () {
  const ENDGAME = 'https://mobalytics.gg/poe-2/builds/ice-shot-deadeye';
  const LEVELING = 'https://mobalytics.gg/poe-2/builds/ice-shot-deadeye-leveling-guide';

  // Gema: [habilidade, conjunto de armas, suportes da esquerda para a direita por prioridade]
  const G = (nome, set, sup = []) => ({ nome, set, sup });

  // ---------- configurações de gemas da campanha (cada uma definida uma vez só) ----------
  const CONFIGS = {
    eletrico: [
      G('Lightning Arrow', null, ['Innervate', 'Elemental Armament I']),
      G('Lightning Rod', null, ['Concentrated Area', 'Elemental Armament I']),
      G('Frost Bomb', null),
      G('Herald of Thunder', null, ['Concentrated Area']),
      G('Electrocuting Arrow', null),
    ],
    troca: [
      G('Ice Shot', null, ['Ice Bite I', 'Elemental Armament I']),
      G('Snipe', null, ['Concentrated Area', 'Elemental Armament I', 'Window of Opportunity I']),
      G('Frost Bomb', null),
      G('Herald of Ice', null, ['Magnified Area I', 'Elemental Armament I']),
      G('Barrage', null),
      G('Freezing Salvo', null, ['Concentrated Area', 'Freeze']),
    ],
    marca: [
      G('Ice Shot', null, ['Ice Bite I', 'Elemental Armament I']),
      G('Snipe', null, ['Concentrated Area', 'Window of Opportunity I', 'Elemental Armament II']),
      G('Freezing Mark', null, ['Prolonged Duration I']),
      G('Herald of Ice', null, ['Concentrated Area', 'Elemental Armament I']),
      G('Barrage', null, ['Cooldown Recovery I']),
      G('Freezing Salvo', null, ['Freeze', 'Concentrated Area']),
      G('Frost Bomb', null),
    ],
    sets: [
      G('Ice Shot', '1', ['Rapid Attacks II', 'Elemental Armament II', 'Ice Bite I']),
      G('Snipe', '1', ['Concentrated Area', 'Window of Opportunity I', 'Elemental Armament II']),
      G('Freezing Mark', '2', ['Prolonged Duration I', 'Eternal Mark']),
      G('Herald of Ice', 'Spirit 30', ['Magnified Area I', 'Elemental Armament II', 'Elemental Focus']),
      G('Barrage', '1', ['Cooldown Recovery I']),
      G('Ice-Tipped Arrows', '1', ['Magnified Area I', 'Elemental Armament II']),
      G('Freezing Salvo', '1', ['Freeze', 'Concentrated Area']),
      G('Combat Frenzy', 'Spirit 30', ['Lunar Bombardment']),
    ],
    final: [
      G('Ice Shot', '1', ['Rapid Attacks II', 'Elemental Armament II', 'Ice Bite II', 'Fork']),
      G('Snipe', '1', ['Concentrated Area', 'Window of Opportunity I', 'Elemental Armament II', 'Elemental Focus']),
      G('Freezing Mark', '2', ['Charged Mark', 'Prolonged Duration II', 'Eternal Mark']),
      G('Herald of Ice', 'Spirit 30', ['Magnified Area I', 'Elemental Armament II', 'Elemental Focus']),
      G('Barrage', '1', ['Cooldown Recovery I', 'Rapid Casting II']),
      G('Ice-Tipped Arrows', '1', ['Short Fuse I', 'Elemental Armament II', 'Magnified Area I']),
      G('Combat Frenzy', 'Spirit 30', ['Charge Profusion I', 'Lunar Bombardment']),
      G('Wind Dancer', 'Spirit 30', ['Knockback']),
      G('Tornado Shot', '1', ['Prolonged Duration II', 'Overabundance II', 'Rapid Attacks II']),
    ],
  };

  // ---------- endgame: Early completa; Midgame e Hybrid são derivadas dela por troca ----------
  const EARLY = [
    G('Ice Shot', '1', ['Elemental Armament II', 'Ice Bite II', 'Rapid Attacks II', 'Fork']),
    G('Snipe', '1', ['Elemental Armament II', 'Concentrated Area', 'Elemental Focus', 'Window of Opportunity II', 'Close Combat II']),
    G('Tornado Shot', '1', ['Prolonged Duration II', 'Overabundance II', 'Durability']),
    G('Ice-Tipped Arrows', '1', ['Magnified Area II', 'Elemental Armament II', 'Short Fuse I', 'Longshot II']),
    G('Freezing Mark', '2', ['Mark of Siphoning II', 'Charged Mark', 'Eternal Mark', 'Prolonged Duration II']),
    G('Barrage', '1', ['Cooldown Recovery II', 'Perpetual Charge', 'Rapid Casting II']),
    G('Herald of Ice', 'Spirit 30', ['Magnified Area II', 'Elemental Armament II', 'Longshot II', 'Cold Attunement']),
    G('Combat Frenzy', 'Spirit 30', ['Charge Profusion II', 'Lunar Bombardment']),
    G('Mirage Archer', 'Spirit 60', ['Ice Shot', 'Elemental Armament II', 'Deliberation', 'Rapid Attacks II']),
    G('Mirage Deadeye', 'Ascendência', ['Ice Shot', 'Elemental Armament II', 'Deliberation', 'Rapid Attacks II']),
  ];
  // Mudanças: [tipo, habilidade, valor]. 'add' põe um suporte no último encaixe; 'troca' substitui a lista;
  // 'sai' tira a habilidade; 'entra' põe uma habilidade nova.
  const MUDA = {
    midgame: [
      ['add', 'Ice Shot', 'Cold Attunement'],
      ['add', 'Herald of Ice', 'Elemental Focus'],
      ['troca', 'Mirage Deadeye', ['Ice Shot', 'Elemental Armament II', 'Rapid Attacks II', 'Deliberation', 'Cooldown Recovery II']],
    ],
    hybrid: [
      ['sai', 'Combat Frenzy'],
      // 120 de Spirit no total com Herald of Ice (30) e Mirage Archer (60): sobram 30 para Ghost Dance.
      ['entra', 'Ghost Dance', G('Ghost Dance', 'Spirit 30', ['Cooldown Recovery II'])],
      ['add', 'Mirage Archer', 'Cooldown Recovery II'],
    ],
  };

  const B = {
    slug: 'fubgun-ice-shot-deadeye',
    edicao: 1,
    jogo: 'Path of Exile 2', jogoCurto: 'PoE 2',
    versao: '1.0',
    titulo: 'Ice Shot Deadeye',
    autor: 'Fubgun',
    classe: 'Ranger',
    ascendencia: 'Deadeye',
    chamada: 'Congela, marca e dispara: o Snipe na janela perfeita depois do Barrage. Da praia ao endgame, etapa por etapa.',
    cores: { a: '#0f3b57', b: '#7fd6ff', c: '#0a1620' },
    recente: 'A build é do 1.0, que saiu em 11/12/2026, e o guia original ainda está sendo atualizado. Pode haver erro na adaptação ou no guia. A árvore e os itens exatos ficam no Mobalytics.',
    // mapa interativo da árvore (enviado pelo leitor): variantes 0–5 = etapas e1–e6, 6–8 = early, midgame, hybrid
    arte: 'olho', // capa: olho de Deadeye com retículo de mira e um floco de gelo no centro
    arvore: 'arvores/fubgun-ice-shot-deadeye.html',
    links: { endgame: ENDGAME, leveling: LEVELING },

    buscas: [
      ['Busca de vendedor · Ato 1', '"!Mace|Staff|Spear|Cross|Plate|Cuira|Robe|Raime|Vest|Mantl|Raise|Parry" "s: (am|ri|be|bow)|movem|[edgl] to.att|[3-9]\\d% to.*Bow Skill|[2-4]\\d% to.*res|[5-9]\\d to.*life|to.*(int|str)"'],
      ['Busca de vendedor · Ato 2 em diante', '"!Mace|Staff|Spear|Cross|Plate|Cuira|Greathe|Mitts|Greav|Robe|Raime|Circle|Tiara|Vest|Mantl|Crown|Cuffs|Raise|Parry" "s: (am|ri|be|bow)|movem|to.*(int|str)|[edgl] to.att|[3-9]\\d% to.*Bow Skill|[2-4]\\d% to.*res|[5-9]\\d to.*life"'],
    ],

    // Marcos: [nível, tipo, texto]. tipo: gema, arma, frasco ou fim. Alimentam o "O que fazer agora".
    marcos: [
      [1, 'gema', 'Comece com Lightning Arrow + Lightning Rod. Pegue Frost Bomb na sequência.'],
      [5, 'arma', 'Pegue Shortbow em Red Vale antes de enfrentar Rust King.'],
      [6, 'gema', 'Snipe e Freezing Salvo já podem ser equipadas se você tiver as gemas. A troca principal vem no 14.'],
      [10, 'frasco', 'Atualize os frascos de vida e mana.'],
      [11, 'arma', 'Procure um Warden Bow com DPS alto. Guarde os materiais mais valiosos para o próximo arco.'],
      [14, 'gema', 'Troque para Ice Shot + Snipe + Barrage quando tiver as gemas. Se ainda faltar Ice Shot, continue com o combo elétrico até consegui-la.'],
      [16, 'arma', 'Monte um Recurve Bow com dois encaixes.'],
      [16, 'frasco', 'Atualize os frascos.'],
      [22, 'gema', 'Adicione Freezing Mark. A gema começa no nível 7 e pede 24 Dex e 24 Int.'],
      [23, 'frasco', 'Atualize os frascos de vida e mana.'],
      [26, 'gema', 'Combat Frenzy já pode ser equipada. O momento de ativá-la depende da gema de Spirit e da reserva disponível.'],
      [30, 'frasco', 'Atualize os frascos de vida e mana.'],
      [31, 'gema', 'Adicione Ice-Tipped Arrows e configure os dois conjuntos de armas. Use Combat Frenzy quando houver Spirit disponível.'],
      [33, 'arma', 'Troque para Dualstring Bow ou Cultist Bow, com item level 33 ou superior.'],
      [40, 'frasco', 'Atualize os frascos.'],
      [41, 'gema', 'Tornado Shot fica disponível. Entra na configuração da etapa 42–59.'],
      [46, 'arma', 'Procure Artillery Bow com item level 46 ou superior.'],
      [50, 'frasco', 'Atualize os frascos.'],
      [60, 'frasco', 'Atualize os frascos.'],
      [60, 'fim', 'Termine a campanha e use a aba Early do endgame ao entrar nos mapas.'],
    ],
    notaMarcos: 'A página de leveling traz uma nota antiga que menciona nível 31 para Ice Shot e nível 24 para uma troca intermediária. Aqui vale 14 para Ice Shot, 22 para Freezing Mark e 31 para Ice-Tipped Arrows e conjuntos de armas, conforme as variantes e os requisitos das gemas.',

    // Etapas da campanha. config aponta para CONFIGS; as etapas 42–59 e 60+ reaproveitam a mesma.
    etapas: [
      {
        id: 'e1', de: 1, ate: 14, titulo: 'Níveis 1–14', sub: 'Ato 1', config: 'eletrico',
        passos: [
          'Pegue Lightning Rod e depois Frost Bomb. Há um baú com gema de habilidade nível 1 no pequeno acampamento com waypoint em Clearfell.',
          'Siga Devourer em Mud Burrow → Beira em Clearfell → Areagne numa cabana em Grelwood → Rust King em Red Vale. Devourer é opcional e rende um suporte extra. Faça Areagne antes de Rust King.',
          'Use os primeiros suportes nesta ordem: Innervate após Devourer → Elemental Armament I após Areagne → Concentrated Area → segunda Elemental Armament I.',
          'Ative Herald of Thunder na fase elétrica. Pounce é opcional para mobilidade e exige um talismã equipado no outro conjunto.',
        ],
        limpeza: ['Lightning Arrow'],
        chefe: ['Frost Bomb', 'Lightning Rod ×3–4 perto do chefe', 'Lightning Arrow para encadear nas hastes'],
        notaRotacao: 'Se tiver só uma Elemental Armament I ou faltar Força para usar duas, passe o suporte de Lightning Arrow para Lightning Rod durante a luta.',
      },
      {
        id: 'e2', de: 15, ate: 21, titulo: 'Níveis 15–21', sub: 'Início do Ato 2', config: 'troca',
        passos: [
          'A troca já pode começar no 14. Use Ice Shot para limpar e acumular congelamento.',
          'Barrage repete o disparo com o timing obtido.',
          'No 16, monte o Recurve Bow com dois encaixes.',
        ],
        limpeza: ['Ice Shot'],
        chefe: ['Ice Shot até congelar (Freezing Salvo, se precisar)', 'Barrage', 'Snipe na janela perfeita'],
      },
      {
        id: 'e3', de: 22, ate: 30, titulo: 'Níveis 22–30', sub: 'Freezing Mark', config: 'marca',
        passos: [
          'A marca acelera o congelamento e concede dano de frio extra quando é ativada. Mantenha Snipe no maior nível de gema que conseguir usar.',
          'Frost Bomb ainda é útil enquanto conseguir aplicar Exposure. Segundo o guia, a gema de nível 3 afeta inimigos até o nível 25, a de nível 4 até 29 e a de nível 5 até 32. Tire-a quando ficar para trás ou quando quiser reduzir o número de botões.',
        ],
        limpeza: ['Ice Shot'],
        chefe: ['Freezing Mark', 'Ice Shot até congelar (Freezing Salvo, se precisar)', 'Barrage', 'Snipe na janela perfeita'],
      },
      {
        id: 'e4', de: 31, ate: 41, titulo: 'Níveis 31–41', sub: 'Ice-Tipped Arrows e conjuntos de armas', config: 'sets',
        passos: [
          'Nos detalhes das habilidades, atribua Freezing Mark ao Set 2 e os ataques e habilidades de dano ao Set 1. Na árvore, use o Set 2 para os nós da marca. O guia conta 10 pontos de conjunto após Mighty Silverfist, se as recompensas anteriores estiverem feitas.',
          'Herald of Ice + Combat Frenzy custam 60 Spirit no total. As recompensas de King in the Mists e Ignagduk dão +30 cada. Combat Frenzy gera Frenzy Charge quando você congela um inimigo e ajuda o Barrage.',
          'No 33, troque o arco. No 41, já pode preparar Tornado Shot.',
        ],
        limpeza: ['Ice Shot', 'Ice-Tipped Arrows em grupos grandes ou raros'],
        chefe: ['Ice-Tipped Arrows antes do início', 'Freezing Mark', 'Ice Shot até congelar (Freezing Salvo, se precisar)', 'Barrage', 'Snipe'],
      },
      {
        id: 'e5', de: 42, ate: 59, titulo: 'Níveis 42–59', sub: 'Fim da campanha', config: 'final', destaque: 'No 46: Artillery Bow com item level 46 ou superior. A base física alta favorece % físico.',
        passos: [
          'Use o primeiro suporte de nível 5 em Charged Mark, para Freezing Mark aplicar Shock na rotação de chefes.',
          'Use Tornado Shot na posição do chefe antes de começar e mantenha o tornado ativo até o combo de Barrage + Snipe.',
          'Se errar muito a janela de Snipe, o guia sugere trocar Window of Opportunity I por Hourglass ou Elemental Focus, conforme os suportes que já estiverem equipados.',
          'Wind Dancer só entra quando houver Spirit para ela. Com Herald of Ice e Combat Frenzy, a configuração soma 90 Spirit.',
        ],
        limpeza: ['Ice Shot', 'Ice-Tipped Arrows em grupos mais resistentes'],
        chefe: ['Tornado Shot na posição do chefe', 'Ice-Tipped Arrows', 'Freezing Mark', 'Ice Shot até congelar', 'Barrage', 'Snipe na janela perfeita'],
      },
      {
        id: 'e6', de: 60, ate: 100, titulo: 'Nível 60+', sub: 'Entrada nos mapas', config: 'final', mapas: true,
        passos: [
          'Mesma configuração da etapa 42–59. Termine a campanha e passe para a aba Early do endgame.',
        ],
        limpeza: ['Ice Shot', 'Ice-Tipped Arrows em grupos mais resistentes'],
        chefe: ['Tornado Shot na posição do chefe', 'Ice-Tipped Arrows', 'Freezing Mark', 'Ice Shot até congelar', 'Barrage', 'Snipe na janela perfeita'],
      },
    ],

    // Checklist de entrada nos mapas: aparece na etapa 60+ da Campanha e na aba Early do Endgame, com o mesmo check.
    entradaMapas: [
      ['m-res', 'Resistências a fogo, frio e raio em 75%. O autor mira 30–50% de caos na progressão.'],
      ['m-rec', 'Recompensas da campanha conferidas (pontos de conjunto e Spirit).'],
      ['m-spirit', 'Spirit para Mirage Archer. Se faltar, use Wind Dancer + Blind II + Knockback.'],
      ['m-links', 'Seis links na ordem Snipe → Ice Shot → Herald of Ice → Freezing Mark.'],
      ['m-mana', 'Mana: uma joia com 2% de mana ao matar e frasco com recuperação aumentada.'],
    ],

    moedas: [
      ['Lesser Jeweller’s Orb', ['Snipe', 'Ice Shot', 'Freezing Mark', 'Herald of Ice']],
      ['Greater Jeweller’s Orb', ['Snipe (primeira)', 'Ice Shot (segunda, para encaixar Fork)']],
      ['Qualidade', ['Freezing Mark', 'Herald of Ice', 'Snipe']],
      ['Ascendência', ['Projectile Proximity Specialisation (Point Blank)', 'Endless Munitions', 'Gathering Winds']],
    ],
    notaMoedas: 'Coloque atributos conforme a exigência das gemas e equipamentos. Use Destreza quando não precisar de outro atributo.',

    equipCampanha: [
      ['Arco', 'DPS alto. Priorize % de dano físico, depois dano adicionado, velocidade de ataque e níveis de projéteis. Dano físico adicionado ganha valor junto de % físico alto.'],
      ['Aljava', 'Dano adicionado, dano com arcos, velocidade de ataque ou nível de projéteis. Compare o DPS no painel da habilidade.'],
      ['Botas', 'Velocidade de movimento em primeiro lugar. Procure no vendedor a cada 1–2 níveis, especialmente no começo.'],
      ['Luvas e anéis', 'Dano adicionado aos ataques cedo. Procure velocidade de ataque nas luvas, além de vida e resistências nas peças.'],
      ['Elmo, peitoral e cinto', 'Vida e resistências. Use o cinto para Força quando precisar. Entre os níveis 30–40, considere um peitoral com Evasão alta.'],
      ['Amuleto', 'Atributos, vida e resistências. Spirit ajuda se aparecer.'],
      ['Frascos', 'Vida com parte da recuperação instantânea. Mana com recuperação aumentada ou geração de cargas, útil em chefes longos.'],
    ],
    investirArco: 'Use Transmutation e Augmentation para testar bases. Guarde Artificer’s Orbs, runas, Regal, Exalted e Alchemy para os arcos dos níveis 16, 33 e 46. No Recurve, procure um bom prefixo, monte dois encaixes e complete os afixos conforme os recursos. Nos arcos seguintes, confira o item level antes de gastar moeda. No Artillery, a base física alta favorece % físico. Use Iron Rune ou runa de dano elemental no arco. Na armadura, prefira runas de resistência ou vida.',

    // ---------- endgame ----------
    variantes: [
      { id: 'early', nome: 'Early', quando: 'Primeiros mapas, normalmente nível 60–65.', muda: 'Vida e Evasão, sem crítico. A árvore de referência é de nível 75. Use os pontos de defesa primeiro se estiver morrendo.', base: null, mapas: true },
      { id: 'midgame', nome: 'non-crit Midgame', quando: 'Quando tiver dano e defesa para avançar os mapas e fazer as versões de missão dos chefes pinnacle.', muda: 'Ainda usa Vida e Evasão. Árvore de nível 90, Ice Shot e Herald of Ice com suportes extras. Em torno de 161 Dex, o guia sugere colocar os atributos livres em Força para ganhar vida.', base: 'early',
        notas: ['Contra chefes pinnacle, troque Fork de Ice Shot por Freeze, se precisar congelar com mais facilidade.'] },
      { id: 'hybrid', nome: 'non-crit Hybrid swap', quando: 'Quando tiver elmo com ES alto e peitoral com Evasão alta para sustentar Ghost Dance.', muda: 'Evasão + Energy Shield. Árvore de nível 95. Use Ghost Dance com 20% de qualidade, botas híbridas se possível e Inteligência no elmo se faltar requisito.', base: 'midgame',
        notas: ['Dê 20% de qualidade a Ghost Dance.', 'Com 150 Spirit, pode tirar Ice-Tipped Arrows da barra para abrir espaço para Wind Dancer ou Combat Frenzy. Outra opção é trocar Mirage Archer por uma delas. A configuração exibida, com Herald of Ice, Ghost Dance e Mirage Archer, usa 120 Spirit.'] },
    ],
    notaVariantes: 'As três abas publicadas são sem crítico. O guia também tem uma receita de arco crítico na seção de crafting: use-a como opção de craft e mantenha a progressão principal nas três variantes.',
    prioridades: [
      'Seis links → Snipe → Ice Shot → Herald of Ice. A aba Early também coloca Freezing Mark na sequência. Se faltarem encaixes, retire primeiro o último suporte da lista.',
      'Qualidade → Freezing Mark → Herald of Ice → Snipe → Ice Shot. Na variante híbrida, inclua a exigência de qualidade de Ghost Dance.',
      'Use Elemental Armament II. A indicação do autor é manter esse tier nas três variantes.',
      'Na entrada dos mapas, se faltar Spirit para Mirage Archer, use Wind Dancer + Blind II + Knockback.',
      'O quarto ponto de ascendência vai em Mirage Deadeye. Se a aljava tiver velocidade de projétil, considere Feathered Fletching na árvore.',
    ],
    rotacaoMapas: ['Mantenha o bônus de Freezing Mark ativo', 'Limpe com Ice Shot', 'Ice-Tipped Arrows quando valer a pena, como em grupos mais resistentes'],
    rotacaoChefe: ['Posicione Tornado Shot', 'Ice-Tipped Arrows, se equipada', 'Freezing Mark', 'Ice Shot até congelar', 'Confirme que o tornado ainda está ativo', 'Barrage', 'Snipe na janela perfeita'],
    notaChefe: 'A etapa de congelamento é o que prepara o dano alto de Snipe.',
    equipEndgame: [
      ['Resistências', '75% fogo, frio e raio. O autor mira 30–50% de caos na progressão.'],
      ['Arco', 'Maior DPS físico/elemental compatível com o orçamento. Greater Iron Rune é a indicação do guia.'],
      ['Aljava', 'Procure 3–4 bons afixos entre dano adicionado, dano com arco, velocidade de projétil, velocidade de ataque e níveis de projéteis.'],
      ['Anéis e luvas', 'Dano adicionado aos ataques, de preferência frio ou físico. Use anel para Inteligência se necessário.'],
      ['Amuleto', 'Níveis de habilidades de projéteis, Spirit, atributos e resistências. O guia pede 30+ Spirit no amuleto para completar a configuração de 120. Honed Blade para a unção de dano.'],
      ['Elmo', 'Early/Midgame com Vida, Evasão e resistências. No híbrido, elmo de Energy Shield alto com Subterfuge Mask na árvore.'],
      ['Peitoral', 'Evasão alta para aproveitar Beastial Skin e, no híbrido, Ghost Dance.'],
      ['Botas', 'Velocidade de movimento, Vida e resistências. No híbrido, procure uma boa base Evasão/ES.'],
      ['Cinto', 'Vida, Força e resistências. Headhunter é um upgrade posterior.'],
      ['Joias', 'Uma com 2% de mana ao matar. Nos outros encaixes, procure dano de ataque, elemental, projéteis, velocidade ou bônus da aljava. Heart of the Well e Against the Darkness com dois mods do tipo gain as extra são alvos avançados citados pelo autor.'],
    ],
    mana: 'Comece com 2% de mana ao matar em uma joia e frasco com recuperação aumentada. Conservative Casting é uma alternativa na árvore.',
    manaCondicional: 'O guia também descreve Mana Remnants + Harmonic Remnants II + Remnant Potency III + Khatal’s Rejuvenation, com Dialla’s Desire ou um ponto de reserva de Herald para encaixar Khatal. Confira no jogo a geração dos remanescentes na variante que você escolheu antes de montar.',

    // ---------- recompensas da campanha: [id, etapa, local e encontro, recompensa, pontos, spirit] ----------
    recompensas: [
      ['r1', 'Ato 1', 'Clearfell · Beira of the Rotten Pack', '+10% resistência a frio', 0, 0],
      ['r2', 'Ato 1', 'Hunting Grounds · The Crowbell', '+2 pontos', 2, 0],
      ['r3', 'Ato 1', 'Freythorn · The King in the Mists', '+30 Spirit', 0, 30],
      ['r4', 'Ato 1', 'Ogham Farmlands · Una’s Hut', '+2 pontos', 2, 0],
      ['r5', 'Ato 1', 'Ogham Manor · Candlemass, the Living Rite', '+20 Vida máxima', 0, 0],
      ['r6', 'Ato 2', 'Keth · Kabala, Constrictor Queen', '+2 pontos', 2, 0],
      ['r7', 'Ato 2', 'Valley of the Titans · Medallion', '30% mais ganho de cargas de charm ou +1 slot de charm', 0, 0],
      ['r8', 'Ato 2', 'Deshar · Final Letter', '+2 pontos', 2, 0],
      ['r9', 'Ato 2', 'The Spires of Deshar · Sisters of Garukhan', '+10% resistência a raio', 0, 0],
      ['r10', 'Ato 3', 'Jungle Ruins · Mighty Silverfist', '+2 pontos', 2, 0],
      ['r11', 'Ato 3', 'The Venom Crypts · Venom Draught', 'Opção de 25% increased Stun Threshold listada no guia', 0, 0],
      ['r12', 'Ato 3', 'Jiquani’s Machinarium · Blackjaw, the Remnant', '+10% resistência a fogo', 0, 0],
      ['r13', 'Ato 3', 'The Azak Bog · Ignagduk, the Bog Witch', '+30 Spirit', 0, 30],
      ['r14', 'Ato 3', 'The Molten Vault', 'Reforging Bench', 0, 0],
      ['r15', 'Ato 3', 'Aggorat · Blood Sacrifice', '+2 pontos', 2, 0],
      ['r16', 'Ato 4', 'Journey’s End · Captain Hartlin', '+2 pontos, gema nível 13 e drop de Delirium', 2, 0],
      ['r17', 'Ato 4', 'Whakapanu Island · Great White One', '30% de aumento global de Armadura, Evasão e ES, conforme listado no guia', 0, 0],
      ['r18', 'Ato 4', 'Eye of Hinekora · Navali’s Rest', '5% de aumento de Mana máxima', 0, 0],
      ['r19', 'Ato 4', 'Halls of the Dead · Yama the White', '+2 pontos', 2, 0],
      ['r20', 'Ato 4', 'Halls of the Dead · Tawhoa’s Test', '+5 Destreza', 0, 0],
      ['r21', 'Ato 4', 'Abandoned Prison · Goddess of Justice', '30% de aumento de recuperação de Vida dos frascos', 0, 0],
      ['r22', 'Ato 4', 'Halls of the Dead · Tasalio’s Test', '+5% resistência a frio', 0, 0],
      ['r23', 'Ato 4', 'Halls of the Dead · Ngamahu’s Test', '+5% resistência a fogo', 0, 0],
      ['r24', 'Ato 4', 'Halls of the Dead · Tribal Medicine', '30% de aumento global de Armadura, Evasão e ES, conforme listado no guia', 0, 0],
      ['r25', 'Interlúdio', 'Wolvenhold · Oswin, the Dread Warden', '+2 pontos', 2, 0],
      ['r26', 'Interlúdio', 'The Khari Crossing · Akthi and Anundr', '+2 pontos', 2, 0],
      ['r27', 'Interlúdio', 'The Khari Crossing · Molten Shrine', '5% de aumento de Vida máxima', 0, 0],
      ['r28', 'Interlúdio', 'Qimah · Tabana’s Pillar', '3% de aumento de velocidade de movimento', 0, 0],
      ['r29', 'Interlúdio', 'Kriar Village · Lythara, the Wayward Spear', '+40 Spirit', 0, 40],
      ['r30', 'Interlúdio', 'Howling Caves · The Abominable Yeti', '+2 pontos', 2, 0],
    ],
    // As notas oficiais do 1.0.0 removeram os Interlúdios e levaram o conteúdo deles para outros lugares do jogo.
    notaInterludio: 'Atenção: as notas oficiais do 1.0.0 da GGG removeram os Interlúdios e dizem que o conteúdo deles foi para outros lugares do jogo. As linhas de Interlúdio ficam como o guia lista; confira no jogo onde cada encontro ficou. O Output Lag, por exemplo, diz que o Gemcrust Skull (+40 Spirit) agora vem da missão The Blighted, no Ato 5.',
    fonteInterludio: ['GGG: notas do 1.0.0', 'https://pathofexile2.com/community/post/683'],

    // ---------- crafting: base, item level, afixo inicial, passos e onde entra a sorte ----------
    crafting: [
      { id: 'arco', nome: 'Arco sem crítico', ilvl: '75', base: 'Obliterator Bow ou Warmonger Bow', inicial: '% de dano físico alto',
        passos: ['Complete a base com Augmentation.', 'Greater Essence of Abrasion para dano físico adicionado T3.', 'Revele um prefixo com Sinistral Necromancy + Jawbone, procurando dano elemental adicionado alto, de preferência frio.', 'Complete os dois afixos finais com Greater ou Perfect Exalted e Omen of Greater Exaltation.'],
        rng: ['O prefixo revelado pelo Necromancy.', 'Os dois afixos dos Exalted.'] },
      { id: 'arco-crit', nome: 'Arco crítico', ilvl: '75', base: 'Obliterator Bow ou Warmonger Bow', inicial: '% de dano físico alto',
        passos: ['Greater Essence of Seeking para crítico T3.', 'Com Sinistral Necromancy + Jawbone, procure dano físico adicionado alto ou elemental de bom tier.', 'Finalize com Exalted e o omen conforme o valor do arco.'],
        rng: ['O prefixo revelado pelo Necromancy.', 'Os afixos dos Exalted.'] },
      { id: 'aljava', nome: 'Aljava', ilvl: '75', base: 'Aljava (o guia não fixa a base)', inicial: 'Um bom prefixo de dano e um bom sufixo, como +nível, crítico ou velocidade de ataque',
        passos: ['Use Transmutation/Augmentation de tier alto até juntar um bom prefixo de dano e um bom sufixo.', 'Perfect Regal, buscando um terceiro bom afixo.', 'Um Greater Chaos pode tentar corrigir um afixo ruim.', 'Revele um sufixo com Dextral Necromancy + Jawbone.', 'Use Abyssal Echoes se a base justificar o gasto.', 'Finalize com Perfect Exalted e o omen de exaltação dupla.'],
        rng: ['Transmutation/Augmentation até aparecer a dupla boa.', 'O afixo do Perfect Regal.', 'Greater Chaos: risco de perder os afixos bons.', 'O sufixo revelado e o Abyssal Echoes.', 'Os afixos do Perfect Exalted.'] },
      { id: 'aljava-av', nome: 'Aljava avançada', ilvl: '75', base: 'Aljava com dano adicionado T1 e sufixos fortes', inicial: 'Dano adicionado T1',
        passos: ['Revele um sufixo.', 'Tente fraturar o dano adicionado.', 'Se der certo, preencha um prefixo e use Essence of Hysteria com o omen sinistral correspondente para adicionar dano com arco.', 'Complete o prefixo com Perfect Exalted.', 'Ajuste o último sufixo com Abyssal Echoes/Omen of Light se o restante justificar o custo.'],
        rng: ['A fratura pode não pegar o dano adicionado.', 'O sufixo revelado.', 'O prefixo do Perfect Exalted.', 'O Abyssal Echoes no último sufixo.'] },
      { id: 'amuleto', nome: 'Amuleto', ilvl: '80 ou 82', base: 'Amuleto (ilvl 82 abre resistências T1, conforme a receita)', inicial: '+3 a projéteis fraturado',
        passos: ['Reduza a dois mods e use Chaos até Spirit T1 ou T2.', 'Adicione um sufixo com Dextral Exaltation.', 'Use Dextral Crystallisation + Essence of Enhancement.', 'Aplique catalisador elemental até 20% de qualidade.', 'Tente resistências com Perfect Exalted + Dextral Exaltation + Catalysing Exaltation.', 'Para o prefixo final, use Collarbone e ajuste com Abyssal Echoes/Omen of Light.'],
        rng: ['Chaos até o Spirit T1 ou T2.', 'O sufixo do Dextral Exaltation.', 'As resistências do Perfect Exalted.', 'O prefixo final e o Abyssal Echoes.'] },
      { id: 'elmo', nome: 'Elmo de ES', ilvl: '78', base: 'Elmo de Energy Shield', inicial: 'ES adicionado T1 (método econômico) ou ES adicionado ou % ES T1 com um bom sufixo (método aleatório)',
        passos: ['Método econômico: Greater Essence of Enhancement, depois Sinistral Necromancy + Preserved Rib para buscar % ES híbrido. Termine os sufixos com Exalted.', 'Método mais aleatório: essência de resistência ou raridade, revele o prefixo e tente melhorar o resultado com Abyssal Echoes.', 'Em um elmo forte, adicione o encaixe antes de usar Vaal Infusers.'],
        rng: ['O prefixo revelado (os dois métodos).', 'Os sufixos do Exalted.', 'O Abyssal Echoes, no método aleatório.'] },
      { id: 'joia', nome: 'Emerald Jewel crítica', ilvl: 'avançado', base: 'Emerald Jewel', inicial: 'Bônus de dano crítico de ataques fraturado, idealmente 20%',
        passos: ['Use Chaos até chance de crítico.', 'Com quatro mods, use Potent Liquid Contempt.', 'Revele velocidade de ataque com Preserved Cranium, Abyssal Echoes e Omen of Light.', 'Remova o prefixo temporário com Sinistral Annulment.', 'Complete cinco afixos e procure um bom prefixo de dano.', 'Finalize com Potent Liquid of Ferocity.'],
        rng: ['Chaos até a chance de crítico.', 'A revelação da velocidade de ataque.', 'O prefixo de dano.', 'A última etapa pode substituir o prefixo desejado.'] },
    ],
  };

  // Lista completa de gemas de uma variante de endgame, aplicando as mudanças desde a Early.
  function gemasVariante(id) {
    const v = B.variantes.find(x => x.id === id);
    let lista = v.base ? gemasVariante(v.base) : EARLY.map(g => ({ ...g, sup: [...g.sup] }));
    lista = lista.map(g => ({ ...g, sup: [...g.sup] }));
    for (const [tipo, nome, valor] of MUDA[id] || []) {
      const g = lista.find(x => x.nome === nome);
      if (tipo === 'add' && g) { g.sup.push(valor); g.mudou = true; }
      if (tipo === 'troca' && g) { g.sup = [...valor]; g.mudou = true; }
      if (tipo === 'sai') lista = lista.filter(x => x.nome !== nome);
      if (tipo === 'entra') lista.push({ ...valor, sup: [...valor.sup], mudou: true });
    }
    return lista;
  }
  // O que mudou em relação à variante anterior, em frases (para mostrar acima da lista completa).
  function mudancas(id) {
    return (MUDA[id] || []).map(([tipo, nome, valor]) =>
      tipo === 'add' ? `${nome} ganha ${valor} no último encaixe.`
        : tipo === 'troca' ? `${nome} fica com ${valor.join(' → ')}.`
          : tipo === 'sai' ? `Sai ${nome}.`
            : `Entra ${nome}${valor.sup.length ? ' + ' + valor.sup.join(' → ') : ''}.`);
  }

  B.configs = CONFIGS;
  B.gemasVariante = gemasVariante;
  B.mudancas = mudancas;
  window.DETONADO_BUILDS = window.DETONADO_BUILDS || [];
  window.DETONADO_BUILDS.push(B);
})();

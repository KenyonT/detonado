// Build: Ice Shot Deadeye (Path of Exile 2, versão 1.0), de Fubgun.
// Conteúdo adaptado em português a partir dos dois guias de Fubgun na Mobalytics (leveling e endgame), enviado pelo
// leitor em 14/12/2026 e revisado pelo briefing 1.0 do mesmo dia (recompensas da campanha 1.0, rota do Ato 1, entrada
// nos mapas). Os itens exatos do planner ficam no Mobalytics. Nada de número inventado: o que não está no guia não está aqui.
(function () {
  const ENDGAME = 'https://mobalytics.gg/poe-2/builds/ice-shot-deadeye';
  const LEVELING = 'https://mobalytics.gg/poe-2/builds/ice-shot-deadeye-leveling-guide';
  const CHECKLIST = 'https://mobalytics.gg/poe-2/profile/mordarim/guides/poe-0-5-campaign-checklist-stats-rewards-skillpoints-and-more';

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
    recente: 'A build é do 1.0, que saiu em 11/12/2026, e o guia original ainda está sendo atualizado. Pode haver erro na adaptação ou no guia. Os itens exatos ficam no Mobalytics.',
    // mapa interativo da árvore (enviado pelo leitor): variantes 0–5 = etapas e1–e6, 6–8 = early, midgame, hybrid
    arte: 'olho', // capa: olho de Deadeye com retículo de mira e um floco de gelo no centro
    arvore: 'arvores/fubgun-ice-shot-deadeye.html?v=2',
    arvoreAsc: 'Ranger1',
    links: { endgame: ENDGAME, leveling: LEVELING },
    filtro: ['Abrir filtro de leveling do Fubgun', 'https://www.pathofexile.com/item-filter/orPBmkto'],

    buscas: [
      ['Busca de vendedor · Ato 1', '"!Mace|Staff|Spear|Cross|Plate|Cuira|Robe|Raime|Vest|Mantl|Raise|Parry" "s: (am|ri|be|bow)|movem|[edgl] to.att|[3-9]\\d% to.*Bow Skill|[2-4]\\d% to.*res|[5-9]\\d to.*life|to.*(int|str)"'],
      ['Busca de vendedor · Ato 2 em diante', '"!Mace|Staff|Spear|Cross|Plate|Cuira|Greathe|Mitts|Greav|Robe|Raime|Circle|Tiara|Vest|Mantl|Crown|Cuffs|Raise|Parry" "s: (am|ri|be|bow)|movem|to.*(int|str)|[edgl] to.att|[3-9]\\d% to.*Bow Skill|[2-4]\\d% to.*res|[5-9]\\d to.*life"'],
    ],

    // Marcos: [nível, tipo, texto]. tipo: gema, arma, frasco ou fim. Alimentam o "O que fazer agora".
    marcos: [
      [1, 'gema', 'Comece com Lightning Arrow + Lightning Rod. Adicione Frost Bomb cedo.'],
      [5, 'arma', 'Equipe um Shortbow com bom DPS. Use Transmutation/Augmentation se precisar.'],
      [6, 'gema', 'Snipe e Freezing Salvo já podem ser equipadas se você tiver as gemas. A troca principal vem no 14.'],
      [10, 'frasco', 'Atualize os frascos de vida e mana.'],
      [10, 'gema', 'Herald of Ice já pode ser equipada se tiver a gema e Spirit, mas entra na barra da build de frio.'],
      [11, 'arma', 'Procure um Warden Bow com DPS alto. Guarde os materiais mais valiosos para o próximo arco.'],
      [14, 'gema', 'Troque para Ice Shot + Snipe + Barrage quando tiver as gemas. Se ainda faltar Ice Shot, continue com o combo elétrico até consegui-la.'],
      [16, 'arma', 'Monte um Recurve Bow com dois encaixes.'],
      [16, 'frasco', 'Atualize os frascos.'],
      [22, 'gema', 'Adicione Freezing Mark. A gema começa no nível 7 e pede 24 Dex e 24 Int.'],
      [23, 'frasco', 'Atualize os frascos de vida e mana.'],
      [26, 'gema', 'Combat Frenzy já pode ser equipada. O momento de ativá-la depende da gema de Spirit e da reserva disponível.'],
      [30, 'frasco', 'Atualize os frascos de vida e mana.'],
      [31, 'gema', 'Adicione Ice-Tipped Arrows (a gema começa no nível 9 e pede 57 Dex) e configure os dois conjuntos de armas. Use Combat Frenzy quando houver Spirit disponível.'],
      [33, 'arma', 'Troque para Dualstring Bow ou Cultist Bow, com item level 33 ou superior.'],
      [40, 'frasco', 'Atualize os frascos.'],
      [41, 'gema', 'Adicione Tornado Shot assim que tiver a gema e espaço na barra. A gema começa no nível 11 e pede 74 Dex.'],
      [46, 'arma', 'Procure Artillery Bow com item level 46 ou superior.'],
      [50, 'frasco', 'Atualize os frascos.'],
      [60, 'frasco', 'Atualize os frascos.'],
      [60, 'fim', 'Termine a campanha e confira Vida, resistências, Spirit, livros e links. Ao entrar nos mapas, use a aba Early do endgame.'],
    ],
    notaMarcos: 'O guia de leveling tem uma nota que menciona trocar para Ice Shot no 31. Os requisitos da gema e a aba seguinte do guia sustentam a troca no 14. O 31 é o marco de Ice-Tipped Arrows e dos conjuntos de armas.',

    // Etapas da campanha. config aponta para CONFIGS; as etapas 42–59 e 60+ reaproveitam a mesma.
    etapas: [
      {
        id: 'e1', de: 1, ate: 14, titulo: 'Níveis 1–14', sub: 'Ato 1', config: 'eletrico',
        passos: [
          'Use os primeiros suportes nesta ordem: Innervate após Devourer → Elemental Armament I após Areagne → Concentrated Area → segunda Elemental Armament I.',
          'Ative Herald of Thunder na fase elétrica. Pounce é opcional para mobilidade e exige um talismã equipado no outro conjunto.',
          'O marco do nível 14 cai entre as duas configurações: a troca para Ice Shot começa aqui, com a barra da etapa 15–21.',
        ],
        atalho: ['Ver a barra de gemas do 15–21', 'e2'],
        limpeza: ['Lightning Arrow, que encadeia entre inimigos', 'Lightning Rod em alvos resistentes', 'Herald of Thunder ativa, se houver gema e Spirit'],
        chefe: ['Frost Bomb', 'Lightning Rod ×3–4 perto do chefe', 'Lightning Arrow para encadear nas hastes'],
        notaRotacao: 'Se tiver só uma Elemental Armament I ou faltar Força para usar duas, passe o suporte de Lightning Arrow para Lightning Rod durante a luta. Mantenha Exposure com Frost Bomb enquanto a gema conseguir afetar o chefe.',
      },
      {
        id: 'e2', de: 15, ate: 21, titulo: 'Níveis 15–21', sub: 'Início do Ato 2', config: 'troca',
        passos: [
          'A troca já pode começar no 14. Use Ice Shot para limpar e acumular congelamento.',
          'Barrage repete o disparo com o timing obtido.',
          'No 16, monte o Recurve Bow com dois encaixes.',
        ],
        limpeza: ['Ice Shot em grupos', 'Herald of Ice ajuda assim que houver gema e 30 Spirit'],
        chefe: ['Frost Bomb para preparar, se ainda aplicar Exposure (opcional)', 'Ice Shot até congelar (Freezing Salvo, se precisar)', 'Barrage', 'Snipe na janela perfeita'],
      },
      {
        id: 'e3', de: 22, ate: 30, titulo: 'Níveis 22–30', sub: 'Freezing Mark', config: 'marca',
        passos: [
          'A marca acelera o congelamento e concede dano de frio extra quando é ativada. Mantenha Snipe no maior nível de gema que conseguir usar.',
          'Frost Bomb ainda é útil enquanto conseguir aplicar Exposure. Segundo o guia, a gema de nível 3 afeta inimigos até o nível 25, a de nível 4 até 29 e a de nível 5 até 32. Tire-a quando ficar para trás ou quando quiser reduzir o número de botões.',
        ],
        limpeza: ['Ice Shot', 'Raro resistente: Freezing Mark e congele com Ice Shot ou Freezing Salvo'],
        chefe: ['Freezing Mark', 'Ice Shot até congelar (Freezing Salvo, se precisar)', 'Barrage', 'Snipe na janela perfeita'],
      },
      {
        id: 'e4', de: 31, ate: 41, titulo: 'Níveis 31–41', sub: 'Ice-Tipped Arrows e conjuntos de armas', config: 'sets',
        passos: [
          'Nos detalhes das habilidades, atribua Freezing Mark ao Set 2 e os ataques e habilidades de dano ao Set 1. Na árvore, use o Set 2 para os nós da marca. O guia conta 10 pontos de conjunto após Mighty Silverfist, se as recompensas anteriores estiverem feitas.',
          'Herald of Ice + Combat Frenzy custam 60 Spirit no total. As recompensas de King in the Mists e Ignagduk dão +30 cada. Combat Frenzy gera Frenzy Charge quando você congela um inimigo e ajuda o Barrage.',
          'No 33, troque o arco. No 41, já pode preparar Tornado Shot.',
        ],
        limpeza: ['Ice Shot', 'Ice-Tipped Arrows em grupos grandes ou raros', 'Combat Frenzy ativa quando houver Spirit, para ganhar Frenzy Charge ao congelar'],
        chefe: ['Ice-Tipped Arrows antes do início', 'Freezing Mark', 'Ice Shot até congelar (Freezing Salvo, se precisar)', 'Barrage', 'Snipe'],
        notaRotacao: 'Ao desbloquear Tornado Shot no 41, você pode posicioná-lo antes da rotação.',
      },
      {
        id: 'e5', de: 42, ate: 59, titulo: 'Níveis 42–59', sub: 'Fim da campanha', config: 'final', destaque: 'No 46: Artillery Bow com item level 46 ou superior. A base física alta favorece % físico.',
        passos: [
          'Use o primeiro suporte de nível 5 em Charged Mark, para Freezing Mark aplicar Shock na rotação de chefes.',
          'Use Tornado Shot na posição do chefe antes de começar e mantenha o tornado ativo até o combo de Barrage + Snipe.',
          'Se errar muito a janela de Snipe, o guia sugere trocar Window of Opportunity I por Hourglass ou Elemental Focus, conforme os suportes que já estiverem equipados.',
          'Wind Dancer só entra quando houver Spirit para ela. Com Herald of Ice e Combat Frenzy, a configuração soma 90 Spirit.',
        ],
        limpeza: ['Ice Shot, com Fork quando houver encaixe', 'Ice-Tipped Arrows em grupos grandes e raros', 'Freezing Mark quando precisar de dano extra'],
        chefe: ['Tornado Shot na posição do chefe', 'Ice-Tipped Arrows', 'Freezing Mark', 'Ice Shot até congelar', 'Barrage', 'Snipe na janela perfeita'],
      },
      {
        id: 'e6', de: 60, ate: 100, titulo: 'Nível 60+', sub: 'Entrada nos mapas', config: 'final', mapas: true,
        passos: [
          'Mesma configuração da etapa 42–59. Termine a campanha, faça a entrada nos mapas abaixo e passe para a aba Early do endgame.',
        ],
        limpeza: ['Ice Shot, com Fork quando houver encaixe', 'Ice-Tipped Arrows em grupos grandes e raros', 'Freezing Mark quando precisar de dano extra'],
        chefe: ['Tornado Shot na posição do chefe', 'Ice-Tipped Arrows', 'Freezing Mark', 'Ice Shot até congelar', 'Barrage', 'Snipe na janela perfeita'],
      },
    ],

    // Rota do Ato 1: tarefas por área, não por nível. Aparece na etapa 1–14.
    rota: {
      etapa: 'e1', titulo: 'Ato 1 · siga por área',
      nota: 'Estas tarefas dependem da área ou do encontro, não do nível. Marque na ordem em que fizer.',
      itens: [
        ['a1', 'Abertura', 'Comece com Lightning Arrow, depois pegue Lightning Rod.'],
        ['a2', 'Clearfell · pequeno acampamento com waypoint', 'Abra o baú da gema de habilidade nível 1 para completar a abertura com Frost Bomb.'],
        ['a3', 'Mud Burrow · Devourer', 'Faça Devourer para obter um suporte cedo e preparar Innervate, se seguir a rota recomendada. É opcional para quem prefere correr a campanha.'],
        ['a4', 'Clearfell · Beira', 'Pegue a resistência permanente a frio.'],
        ['a5', 'Grelwood · Areagne', 'Derrote a miniboss na cabana antes de Rust King e use o suporte para Elemental Armament I.'],
        ['a6', 'Red Vale · Rust King', 'Pegue Shortbow e alcance o nível 5 antes da luta. Use Transmutation/Augmentation se precisar de DPS.'],
      ],
    },
    atlas: {
      titulo: 'Entrada nos mapas · após terminar o Ato 6',
      itens: [
        ['x1', 'Termine The Edge of Oblivion e derrote The Beast em Nexus of Nightmare.'],
        ['x2', 'Vá a The Ziggurat Refuge, fale com Doryani e use uma Waystone no Map Device.'],
      ],
      nota: 'Use a variante Early nos primeiros mapas. 60+ é a faixa do personagem na campanha e 75 o nível de referência da árvore Early: preencha a árvore conforme o saldo real de pontos.',
      fonte: ['Como liberar mapas e Waystones na 1.0 (allthings.how)', 'https://allthings.how/path-of-exile-2-atlas-endgame-guide/'],
    },
    ascensao: [
      ['1', 'Nó menor de acesso → Projectile Proximity Specialisation, selecionando Point Blank.'],
      ['2', 'Nó menor de acesso → Endless Munitions.'],
      ['3', 'Nó menor de acesso → Gathering Winds.'],
      ['4', 'Nó menor de acesso → Mirage Deadeye, no endgame.'],
    ],
    notaAscensao: 'Use o mapa de cada variante como objetivo de progressão. A etapa 15–21 tem 30 passivas e fecha no nível 23 com os oito pontos dos Atos 1 e 2. Os pontos de ascendência ficam fora do orçamento de passivas gerais. Pegue Força/Inteligência conforme os requisitos e Destreza quando sobrar. As variantes mais avançadas indicam Força ao chegar a cerca de 161 Dex, se os outros atributos já bastarem.',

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
    ],
    notaMoedas: 'Se errar a janela de Snipe com frequência, o autor indica Hourglass ou Elemental Focus no lugar de Window of Opportunity I, conforme os suportes que já estiverem em uso.',

    equipCampanha: [
      ['Arco', 'DPS alto. Priorize % de dano físico, depois dano adicionado, velocidade de ataque e níveis de projéteis. Dano físico adicionado ganha valor junto de % físico alto.'],
      ['Aljava', 'Dano adicionado, dano com arco, velocidade de ataque e níveis de projéteis. A diferença de DPS no painel ajuda a decidir.'],
      ['Botas', 'Velocidade de movimento em primeiro lugar, depois Vida e resistências. Veja o vendedor ao passar pela cidade.'],
      ['Luvas e anéis', 'Dano adicionado aos ataques cedo. Procure velocidade de ataque nas luvas, além de vida e resistências nas peças.'],
      ['Elmo, peitoral e cinto', 'Vida e resistências. Use o cinto para Força quando precisar. Entre os níveis 30–40, considere um peitoral com Evasão alta.'],
      ['Amuleto', 'Atributos, vida e resistências. Spirit ajuda se aparecer.'],
      ['Frascos', 'Vida com parte da recuperação instantânea. Mana com recuperação aumentada ou geração de cargas, útil em chefes longos.'],
      ['Runas', 'Iron Rune ou runa de dano elemental no arco. Vida ou resistências nas peças defensivas que devem durar.'],
    ],
    investirArco: 'Rota de arcos: Shortbow no 5 → Warden Bow no 11 → Recurve Bow no 16 → Dualstring ou Cultist com item level 33+ → Artillery com item level 46+. Use Transmutation e Augmentation para testar bases. No Recurve, procure um bom prefixo antes de completar os afixos e colocar dois encaixes. Reserve Artificer’s Orbs, runas e moedas mais caras sobretudo para 16, 33 e 46. Mantenha o arco anterior se ele ainda tiver DPS maior. Desmonte armas com qualidade para conseguir Whetstones e venda raros sem uso por ouro.',

    // ---------- endgame ----------
    variantes: [
      { id: 'early', nome: 'Early', quando: 'Ao liberar o Atlas. Árvore de referência no nível 75.', muda: 'Vida e Evasão, sem crítico. Comece com equipamento acessível e faça antes os nós ofensivos ou defensivos, conforme o que estiver travando você.', base: null, mapas: true },
      { id: 'midgame', nome: 'non-crit Midgame', quando: 'Quando estiver avançando nos mapas e preparando as versões de missão dos chefes pinnacle.', muda: 'Ainda usa Vida e Evasão. Árvore de nível 90, Ice Shot e Herald of Ice com suportes extras. Em torno de 161 Dex, o guia sugere colocar os atributos livres em Força para ganhar vida.', base: 'early',
        notas: ['Contra chefes pinnacle, troque Fork de Ice Shot por Freeze, se precisar congelar com mais facilidade.', 'Na árvore, priorize Trained Deflection se estiver levando muito dano; com a defesa confortável, vá antes em Master Fletching e Vile Wounds.'] },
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
    rotacaoMapas: ['Mantenha o bônus de Freezing Mark quando houver alvo apropriado', 'Limpe com Ice Shot', 'Ice-Tipped Arrows em grupos resistentes e raros', 'Guarde Snipe para os chefes'],
    rotacaoChefe: ['Posicione Tornado Shot', 'Ice-Tipped Arrows, se equipada', 'Freezing Mark', 'Ice Shot até congelar', 'Confirme que o tornado ainda está ativo', 'Barrage', 'Snipe na janela perfeita'],
    notaChefe: 'A etapa de congelamento é o que prepara o dano alto de Snipe. Se o chefe sobreviver, recupere as cargas e prepare um novo congelamento. O guia cita uma versão de um botão só como possibilidade com equipamento avançado; as variantes daqui mantêm Snipe.',
    equipEndgame: [
      ['Resistências', '75% fogo, frio e raio. O autor mira 30–50% de caos na progressão.'],
      ['Arco', 'Maior DPS físico/elemental compatível com o orçamento. Greater Iron Rune é a indicação do guia.'],
      ['Aljava', 'Procure 3–4 bons afixos entre dano adicionado, dano com arco, velocidade de projétil, velocidade de ataque e níveis de projéteis. Com velocidade de projétil, considere Feathered Fletching.'],
      ['Anéis e luvas', 'Dano adicionado aos ataques, de preferência frio ou físico. Use anéis para Inteligência e resistências quando precisar.'],
      ['Amuleto', 'Níveis de habilidades de projéteis, Spirit, atributos e resistências. O autor mira 30+ Spirit no amuleto para o setup completo; some a reserva real do seu personagem ao testar as gemas. Honed Blade para a unção de dano.'],
      ['Elmo', 'Early/Midgame com Vida, Evasão e resistências. No híbrido, elmo de Energy Shield alto com Subterfuge Mask na árvore.'],
      ['Peitoral', 'Evasão alta para aproveitar Beastial Skin e, no híbrido, Ghost Dance.'],
      ['Botas', 'Velocidade de movimento, Vida e resistências. No híbrido, procure uma boa base Evasão/ES.'],
      ['Cinto', 'Vida, Força e resistências. Headhunter é um upgrade posterior.'],
      ['Joias', 'Uma com 2% de mana ao matar. Nos outros encaixes, procure dano de ataque, elemental, projéteis, velocidade ou bônus da aljava. Heart of the Well e Against the Darkness com dois mods do tipo gain as extra são alvos avançados citados pelo autor.'],
    ],
    mana: 'Comece com 2% de mana ao matar em uma joia e um frasco de mana com recuperação aumentada. Conservative Casting é uma alternativa na árvore, em três pontos.',
    manaCondicional: 'Outra opção do guia é tirar Wind Dancer e usar Mana Remnants + Harmonic Remnants II + Remnant Potency III + Khatal’s Rejuvenation, com Dialla’s Desire ou um ponto de reserva de Herald para encaixar Khatal. Confira no jogo a geração dos remanescentes na variante que você escolheu antes de montar.',

    // ---------- recompensas da campanha 1.0: [id, etapa, local e encontro, recompensa, pontos, spirit, escolha?] ----------
    // ids com prefixo c: a lista antiga (com Interlúdio) usava r1–r30 e não deve casar com marcas antigas.
    recompensas: [
      ['c1', 'Ato 1', 'Clearfell · Beira', '+10% resistência a frio', 0, 0],
      ['c2', 'Ato 1', 'Hunting Grounds · The Crowbell', '+2 pontos', 2, 0],
      ['c3', 'Ato 1', 'Freythorn · The King in the Mists', '+30 Spirit', 0, 30],
      ['c4', 'Ato 1', 'Ogham Farmlands · Una’s Lute, entregue a Una', '+2 pontos', 2, 0],
      ['c5', 'Ato 1', 'Ogham Manor · Candlemass', '+20 Vida máxima', 0, 0],
      ['c6', 'Ato 2', 'Keth · Kabala', '+2 pontos', 2, 0],
      ['c7', 'Ato 2', 'Deshar · Final Letter', '+2 pontos', 2, 0],
      ['c8', 'Ato 2', 'The Spires of Deshar · Sisters of Garukhan', '+10% resistência a raio', 0, 0],
      ['c9', 'Ato 2', 'Valley of the Titans · Ancient Vows, altar das relíquias', '+1 slot de charm em qualquer opção, mais um bônus à escolha', 0, 0,
        { opcoes: ['30% de aumento nas cargas de charm recebidas', '30% de aumento na duração do efeito dos charms'] }],
      ['c10', 'Ato 3', 'Jungle Ruins · Mighty Silverfist', '+2 pontos', 2, 0],
      ['c11', 'Ato 3', 'Aggorat · Blood Sacrifice', '+2 pontos', 2, 0],
      ['c12', 'Ato 3', 'The Azak Bog · Ignagduk', '+30 Spirit', 0, 30],
      ['c13', 'Ato 3', 'Jiquani’s Machinarium · Blackjaw', '+10% resistência a fogo', 0, 0],
      ['c14', 'Ato 3', 'Venom Crypts · Venom Draught, entregue a Servi', 'Um bônus à escolha', 0, 0,
        { opcoes: ['25% de aumento no limiar de atordoamento', '30% de aumento no limiar de afecções elementais', '25% de aumento na regeneração de mana'], dica: 'A lista de recompensas da Ice Shot Deadeye indica o limiar de atordoamento.' }],
      ['c15', 'Ato 3', 'The Molten Vault', 'Reforging Bench', 0, 0],
      ['c16', 'Ato 4', 'Journey’s End · Omniphobia', '+2 pontos', 2, 0],
      ['c17', 'Ato 4', 'Trial of the Ancestors · Yama the White', '+2 pontos', 2, 0],
      ['c18', 'Ato 4', 'Eye of Hinekora · Navali’s Rest', '5% de Mana máxima aumentada', 0, 0],
      ['c19', 'Ato 4', 'Whakapanu Island · Great White One, Shark Fin entregue a Kaimana', 'Uma lição à escolha', 0, 0,
        { opcoes: ['Kaom’s Lesson: 30% de aumento global de Armadura, Evasão e ES', 'Rakiata’s Lesson: 15% da Armadura também se aplica ao dano elemental recebido, +Deflection Rating igual a 12% da Evasão e início da recarga de ES 12% mais rápido'] }],
      ['c20-tawhoa', 'Ato 4', 'Halls of the Dead · Tawhoa', 'Um bônus à escolha', 0, 0, { opcoes: ['+5 Destreza', '+5% resistência a raio'] }],
      ['c20-tasalio', 'Ato 4', 'Halls of the Dead · Tasalio', 'Um bônus à escolha', 0, 0, { opcoes: ['+5 Inteligência', '+5% resistência a frio'] }],
      ['c20-ngamahu', 'Ato 4', 'Halls of the Dead · Ngamahu', 'Um bônus à escolha', 0, 0, { opcoes: ['+5 Força', '+5% resistência a fogo'] }],
      ['c21', 'Ato 4', 'Abandoned Prison · Goddess of Justice', 'Um bônus à escolha', 0, 0,
        { opcoes: ['30% de aumento na recuperação de Vida por frascos', '30% de aumento na recuperação de Mana por frascos'] }],
      ['c22', 'Ato 5', 'The Grand Arena · Thrax, depois Veronica para The Hideaway', '+2 pontos', 2, 0],
      ['c23', 'Ato 5', 'Den of Pleasure · Armando, the Showman', '+2 pontos', 2, 0],
      ['c24', 'Ato 5', 'Blighted Crypt · Blighted Revulsion e Gemcrust Skull', '+40 Spirit', 0, 40],
      ['c25', 'Ato 5', 'The Cisterns · Waterwheel e Mysterious Vial', '5% de Vida máxima aumentada', 0, 0],
      ['c26', 'Ato 6', 'Oriana', '+2 pontos', 2, 0],
      ['c27', 'Pós-campanha', 'Doryani no Ziggurat', '+2 pontos', 2, 0],
    ],
    notaRecompensas: '“+2 pontos” são dois pontos passivos de conjunto de armas. Nas linhas com escolha, marque a opção que você pegou: começa sem nenhuma, fica salva no navegador e dá para corrigir com “Limpar escolha”. Resistências e defesas não são somadas aqui.',
    avisoRecompensas: ['O guia do Fubgun ainda mostra recompensas do antigo Interlúdio na lista de exemplo. Aqui valem os Atos 5 e 6 da checklist da campanha 1.0.', 'Checklist da campanha 1.0 (Mobalytics)', CHECKLIST],

    // ---------- crafting: base, item level, afixo inicial, passos e onde entra a sorte ----------
    crafting: [
      { id: 'arco', nome: 'Arco sem crítico', ilvl: '75', base: 'Obliterator Bow ou Warmonger Bow', inicial: '% de dano físico alto',
        passos: ['Aplique Augmentation se faltar o segundo mod.', 'Greater Essence of Abrasion para dano físico adicionado T3.', 'Revele um prefixo com Sinistral Necromancy + Jawbone, procurando dano elemental adicionado alto, de preferência frio. Abyssal Echoes é opção se o item justificar.', 'Feche os afixos restantes com Greater ou Perfect Exalted e Omen of Greater Exaltation, conforme o orçamento.'],
        rng: ['O prefixo revelado pelo Necromancy.', 'Os dois afixos dos Exalted.'] },
      { id: 'arco-crit', nome: 'Arco crítico', ilvl: '75', base: 'Obliterator Bow ou Warmonger Bow', inicial: '% de dano físico alto',
        passos: ['Greater Essence of Seeking para crítico T3.', 'Com Sinistral Necromancy + Jawbone, procure dano físico adicionado alto ou elemental de bom tier.', 'Finalize com Exalted e o omen conforme o valor do arco.'],
        rng: ['O prefixo revelado pelo Necromancy.', 'Os afixos dos Exalted.'] },
      { id: 'aljava', nome: 'Aljava', ilvl: '75', base: 'Aljava (o guia não fixa a base)', inicial: 'Um bom prefixo de dano e um bom sufixo, como +nível, crítico ou velocidade de ataque',
        passos: ['Use Transmutation/Augmentation de tier alto até juntar um bom prefixo de dano e um bom sufixo.', 'Perfect Regal, buscando um terceiro bom afixo.', 'Um Greater Chaos pode recuperar uma base que errou o terceiro mod, mas pode substituir um dos afixos úteis.', 'Revele um sufixo com Dextral Necromancy + Jawbone.', 'Use Abyssal Echoes se a base justificar o gasto.', 'Finalize com Perfect Exalted e o omen de exaltação dupla.'],
        rng: ['Transmutation/Augmentation até aparecer a dupla boa.', 'O afixo do Perfect Regal.', 'Greater Chaos: risco de perder os afixos bons.', 'O sufixo revelado e o Abyssal Echoes.', 'Os afixos do Perfect Exalted.'] },
      { id: 'aljava-av', nome: 'Aljava avançada', ilvl: '75', base: 'Aljava com dano adicionado T1 e sufixos fortes', inicial: 'Dano adicionado T1',
        passos: ['Revele um sufixo.', 'Tente fraturar o dano adicionado.', 'Se der certo, preencha um prefixo com Exalted e use Essence of Hysteria + Omen of Sinistral Crystallisation para dano com arco.', 'Complete o prefixo com Perfect Exalted.', 'Ajuste o último sufixo com Abyssal Echoes/Omen of Light se o restante justificar o custo.'],
        rng: ['A fratura pode não pegar o dano adicionado.', 'O sufixo revelado.', 'O prefixo do Perfect Exalted.', 'O Abyssal Echoes no último sufixo.'] },
      { id: 'amuleto', nome: 'Amuleto', ilvl: '80 ou 82', base: 'Amuleto (ilvl 82 abre resistências T1, conforme a receita)', inicial: '+3 a projéteis fraturado',
        passos: ['Reduza a dois mods e use Chaos até Spirit T1 ou T2.', 'Adicione um sufixo com Dextral Exaltation.', 'Use Dextral Crystallisation + Essence of Enhancement.', 'Aplique catalisador elemental até 20% de qualidade.', 'Tente resistências com Perfect Exalted + Dextral Exaltation + Catalysing Exaltation.', 'Se sair um afixo indesejado, avalie Annulment ou Collarbone + Dextral Necromancy + Omen of Light para tentar de novo.', 'Para o prefixo final, use Collarbone, Abyssal Echoes e Omen of Light.'],
        rng: ['Chaos até o Spirit T1 ou T2.', 'O sufixo do Dextral Exaltation.', 'As resistências do Perfect Exalted.', 'O prefixo final e o Abyssal Echoes.'] },
      { id: 'elmo', nome: 'Elmo de ES', ilvl: '78', base: 'Elmo de Energy Shield', inicial: 'ES adicionado T1 (método econômico) ou ES adicionado ou % ES T1 com um bom sufixo (método aleatório)',
        passos: ['Método econômico: Greater Essence of Enhancement, depois Sinistral Necromancy + Preserved Rib para buscar % ES híbrido. Feche os sufixos com Greater Exalted, ou invista em Perfect Exalted se os prefixos forem fortes.', 'Método com mais sorte: comece com ES adicionado ou % ES T1 e um bom sufixo, aplique essência de resistência ou raridade, revele com Sinistral Necromancy + Preserved Rib, feche com Greater Exalted e considere Abyssal Echoes se o prefixo híbrido justificar.', 'Em um elmo forte, adicione o encaixe antes de usar Vaal Infusers.'],
        rng: ['O prefixo revelado (os dois métodos).', 'Os sufixos do Exalted.', 'O Abyssal Echoes, no método aleatório.'] },
      { id: 'joia', nome: 'Emerald Jewel crítica', ilvl: 'avançado', base: 'Emerald Jewel', inicial: 'Bônus de dano crítico de ataques fraturado, idealmente 20%',
        passos: ['Use Chaos até chance de crítico.', 'Com quatro mods, use Potent Liquid Contempt.', 'Revele velocidade de ataque com Preserved Cranium, Abyssal Echoes e Omen of Light.', 'Remova o prefixo temporário com Sinistral Annulment.', 'Complete cinco afixos e procure um bom prefixo de dano.', 'Finalize com Potent Liquid of Ferocity. Se essa etapa substituir o prefixo de dano, recupere-o antes de tentar de novo.'],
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

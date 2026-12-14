// Build: Shadow Infiltrator de Traps (Path of Exile 2, versão 1.0), de Fubgun.
// Conteúdo adaptado em português a partir do briefing enviado pelo leitor em 14/12/2026, que resume os dois guias de
// Fubgun na Mobalytics (leveling e endgame) e a checklist da campanha 1.0. A árvore interativa (arvores/) também veio
// com o briefing: a redação conferiu que todos os nós existem na árvore e se ligam ao Shadow, mas não conferiu as
// alocações no Mobalytics. Nada de número inventado: o que não está no briefing não está aqui.
(function () {
  const ENDGAME = 'https://mobalytics.gg/poe-2/builds/fubgun-shadow-endgame-build-guide';
  const LEVELING = 'https://mobalytics.gg/poe-2/builds/shadow-league-starter-leveling-guide';
  const CHECKLIST = 'https://mobalytics.gg/poe-2/profile/mordarim/guides/poe-0-5-campaign-checklist-stats-rewards-skillpoints-and-more';

  // Gema: [habilidade, conjunto de armas, suportes da esquerda para a direita por prioridade]
  const G = (nome, set, sup = []) => ({ nome, set, sup });

  // ---------- configurações de gemas da campanha ----------
  const CONFIGS = {
    inicio: [
      G('Viper Strike', null, ['Brutality I']),
      G('Freezing Trap', null, ['Ice Bite I']),
      G('Shrapnel Trap', null),
      G('Ethereal Knives', null),
      G('Frost Bomb', 'Opcional'),
      G('Shroud', null),
    ],
    concussive: [
      G('Shrapnel Trap', null, ['Brutality I', 'Rearm I']),
      G('Freezing Trap', null, ['Ice Bite I', 'Elemental Armament I']),
      G('Concussive Trap', null, ['Concentrated Area', 'Elemental Armament I']),
      G('Frost Bomb', null),
      G('Shroud', null),
      G('Thunderstorm', null),
      G('Ethereal Knives', null),
      G('Herald of Ice', 'Spirit 30'),
    ],
    marca: [
      G('Shrapnel Trap', null, ['Brutality I', 'Rearm I']),
      G('Freezing Trap', null, ['Ice Bite I', 'Elemental Armament I', 'Magnified Area II']),
      G('Concussive Trap', null, ['Concentrated Area', 'Elemental Armament II', 'Elemental Focus']),
      G('Frost Bomb', null, ['Potent Exposure']),
      G('Shroud', null, ['Rapid Attacks II']),
      G('Freezing Mark', null, ['Prolonged Duration I']),
      G('Herald of Ice', 'Spirit 30', ['Magnified Area I', 'Elemental Armament I']),
      G('Elemental Weakness', null, ['Prolonged Duration I']),
      G('Fire Trap', null, ['Wildfire', 'Elemental Armament II']),
    ],
    dardos: [
      G('Shrapnel Trap', null, ['Brutality II', 'Rearm I', 'Concentrated Area']),
      G('Freezing Trap', null, ['Ice Bite II', 'Elemental Armament II', 'Deep Freeze']),
      G('Concussive Trap', null, ['Concentrated Area', 'Elemental Armament II', 'Elemental Focus']),
      G('Frost Bomb', null, ['Potent Exposure']),
      G('Elemental Weakness', null, ['Heightened Curse', 'Efficiency I']),
      G('Freezing Mark', null, ['Prolonged Duration I', 'Eternal Mark']),
      G('Fire Trap', null, ['Wildfire', 'Ignite II', 'Elemental Armament II']),
      G('Shroud', null, ['Conceal']),
      G('Herald of Ice', 'Spirit 30', ['Magnified Area I', 'Elemental Armament I']),
      G('Scrap Collector', 'Spirit 30', ['Harmonic Remnants II']),
      G('Dart Traps', 'Ascendência', ['Living Lightning II', 'Chain II', 'Fork']),
    ],
    sets: [
      G('Shrapnel Trap', '1', ['Brutality II', 'Rearm I', 'Concentrated Area']),
      G('Freezing Trap', '1', ['Ice Bite II', 'Elemental Armament II', 'Deep Freeze']),
      G('Concussive Trap', '1', ['Concentrated Area', 'Elemental Armament II', 'Elemental Focus', 'Cold Attunement']),
      G('Frost Bomb', '2', ['Potent Exposure']),
      G('Elemental Weakness', '1', ['Prolonged Duration I', 'Efficiency I']),
      G('Freezing Mark', '1', ['Prolonged Duration I', 'Eternal Mark']),
      G('Null Trap', '1', ['Chaos Attunement', 'Magnified Area II', 'Rearm II']),
      G('Shroud', '2', ['Conceal']),
      G('Herald of Ice', 'Spirit 30', ['Magnified Area I', 'Elemental Armament I']),
      G('Scrap Collector', 'Spirit 30', ['Harmonic Remnants II']),
      G('Dart Traps', 'Ascendência', ['Living Lightning II', 'Chain II', 'Fork']),
    ],
  };

  // ---------- endgame: Cluster Traps ----------
  const CLUSTER = [
    G('Shrapnel Trap', null, ['Brutality II', 'Heft', 'Magnified Area II', 'Rearm II', 'Longshot II']),
    G('Cluster Trap', null, ['Brutality II', 'Rearm II', 'Concentrated Area', 'Heft', 'Close Combat II']),
    G('Null Trap', null, ['Chaos Attunement', 'Magnified Area II', 'Rearm II', 'Brutality II']),
    G('Ghost Dance', 'Spirit 30', ['Cooldown Recovery I']),
    G('Wind Dancer', 'Spirit 30', ['Knockback']),
    G('Dart Traps', 'Ascendência', ['Living Lightning II', 'Ricochet II', 'Excision', 'Chain III', 'Multishot II']),
    G('Scrap Collector', 'Spirit 30', ['Harmonic Remnants II', 'Abundant Remnants II']),
    G('Shroud', null, ['Rapid Attacks II', 'Rage III']),
    G('Despair', '2', ['Efficiency II', 'Prolonged Duration II', 'Heightened Curse']),
    G('Contingency Plan', null, ['Prolonged Duration II', 'Cooldown Recovery II']),
  ];

  const B = {
    slug: 'fubgun-shadow-infiltrator',
    edicao: 2,
    jogo: 'Path of Exile 2', jogoCurto: 'PoE 2',
    versao: '1.0',
    titulo: 'Infiltrator de Traps',
    autor: 'Fubgun',
    classe: 'Shadow',
    ascendencia: 'Infiltrator',
    chamada: 'Congela com Freezing Trap, explode com Concussive e, nos mapas, vira chuva de Cluster Trap. Do nível 1 ao Atlas.',
    cores: { a: '#2b1745', b: '#b8f0e0', c: '#140b22' },
    recente: 'A build é do 1.0, que saiu em 11/12/2026, e os guias originais ainda estão sendo atualizados. Pode haver erro na adaptação ou no guia. A árvore interativa usa as alocações do guia sobre a árvore oficial da GGG; confira no Mobalytics antes de gastar orbes.',
    arte: 'armadilha', // capa: armadilha com um floco de gelo no centro
    // mapa interativo: variantes 0–4 = etapas s1–s5, 5 = Cluster Traps
    arvore: 'arvores/fubgun-shadow-infiltrator.html?v=3',
    arvoreAsc: 'Shadow2', // no mapa, as 27 ascendências ficam no centro; esta é a do Infiltrator
    links: { endgame: ENDGAME, leveling: LEVELING },
    filtro: ['Abrir filtro de leveling do Fubgun', 'https://www.pathofexile.com/item-filter/LNrnWKcB'],

    buscas: [
      ['Busca de vendedor', '"(Glass Shank|Crone Knife|Simple Dagger|ss: (Traps|Amulets|Rings|Belts|Helmets|Gloves|Boots|Body Armours))" "ss: (Amulets|Rings|Belts)|movement|all Trap Skill|adds.*[edgl] damage|(1\\d|[4-9])\\d%.*phy|[2-4]\\d% to.*res"'],
    ],

    // Três tipos de evento (briefing): a rota do Ato 1 tem gatilho de área e vira checklist própria (rota), os marcos
    // seguem o nível do personagem e a entrada nos mapas vem com o fim do Ato 6 (atlas).
    rota: {
      etapa: 's1', titulo: 'Ato 1 · rota de abertura por área',
      nota: 'Estas tarefas dependem da área, do encontro ou da missão, não do nível. Marque na ordem em que fizer.',
      itens: [
        ['a1', 'Praia · The Riverbank', 'Pegue Shroud.'],
        ['a2', 'Ao chegar à cidade · Clearfell Encampment', 'Pegue Viper Strike.'],
        ['a3', 'Clearfell', 'Pegue Ethereal Knives. Use uma gema extra em Frost Bomb se sobrar.'],
        ['a4', 'Mud Burrow · Devourer', 'Na rota recomendada, faça Devourer e use a gema de habilidade de nível 2 em Freezing Trap.'],
        ['a5', 'Clearfell · Beira', 'Derrote Beira of the Rotten Pack e pegue a resistência a frio.'],
        ['a6', 'Grelwood · cabana de Areagne', 'Derrote Areagne antes de ir enfrentar Rust King.'],
        ['a7', 'Red Vale · Rust King', 'Ao atingir o nível 5, equipe Clay Trap. Derrote Rust King para obter uma gema de habilidade de nível 3. Use-a em Concussive Trap e equipe a habilidade do nível 6 em diante.'],
      ],
    },
    atlas: {
      titulo: 'Entrada nos mapas · fim do Ato 6',
      itens: [
        ['x1', 'Conclua The Edge of Oblivion e derrote The Beast em Nexus of Nightmare.'],
        ['x2', 'Vá a The Ziggurat Refuge, fale com Doryani e use uma Waystone no Map Device.'],
      ],
      nota: 'O acesso aos mapas vem da campanha; a troca para Cluster Trap, da checklist do Endgame. 52 é o requisito da gema e 90 a referência da árvore final. Se chegar aos mapas sem Target: Maligaro’s Workshop, continue com a configuração 52+ Concussive Trap até concluir a ascendência.',
      fonte: ['Como liberar mapas e Waystones na 1.0 (allthings.how)', 'https://allthings.how/path-of-exile-2-atlas-endgame-guide/'],
    },

    // Marcos por nível do personagem: [nível, tipo, texto]. tipo: gema, arma, frasco ou fim.
    marcos: [
      [5, 'arma', 'Equipe Clay Trap quando obtiver a base. Use Transmutation/Augmentation na arma se precisar.'],
      [6, 'gema', 'Equipe Concussive Trap: congele com Freezing Trap e gaste o congelamento com Concussive.'],
      [10, 'frasco', 'Atualize os frascos. Herald of Ice pode entrar se já tiver a gema e 30 Spirit.'],
      [11, 'arma', 'Compare Clamping Trap.'],
      [14, 'gema', 'Thunderstorm ajuda a congelar chefes. Fire Trap fica disponível para o setup seguinte.'],
      [16, 'arma', 'Melhore para Urn Trap com dois encaixes.'],
      [16, 'frasco', 'Renove os frascos.'],
      [22, 'gema', 'Freezing Mark e Elemental Weakness assim que tiver as gemas, os atributos e a mana. Freezing Mark assume o papel de acelerar o congelamento que era do Thunderstorm.'],
      [23, 'frasco', 'Atualize os frascos.'],
      [30, 'frasco', 'Atualize os frascos.'],
      [31, 'gema', 'Siga a rotação Shroud → Concussive Trap → Detonate quando as habilidades e as cargas estiverem disponíveis.'],
      [33, 'arma', 'Reavalie a arma de armadilha: compare DPS físico, item level e nível exigido pela base antes de investir.'],
      [40, 'frasco', 'Atualize os frascos.'],
      [41, 'gema', 'Null Trap fica disponível. Ela entra no setup 52+ e no endgame.'],
      [46, 'arma', 'Reavalie a arma de armadilha: compare DPS físico, item level e nível exigido pela base antes de investir.'],
      [50, 'frasco', 'Renove os frascos.'],
      [52, 'gema', 'Cluster Trap atinge o nível mínimo de uso. A troca de build exige Target: Maligaro’s Workshop: use Freezing/Concussive até obter essa ascendência.'],
      [52, 'fim', 'O acesso aos mapas vem pelo fim do Ato 6 (veja Entrada nos mapas, na etapa 52+). A troca para Cluster Trap segue a checklist do Endgame. O nível 90 é a referência da árvore final.'],
      [60, 'frasco', 'Renove os frascos.'],
    ],

    etapas: [
      {
        id: 's1', de: 1, ate: 5, titulo: 'Níveis 1–5', sub: 'Primeiras armadilhas', config: 'inicio',
        passos: [
          'Ordem das gemas: Shroud → Viper Strike → Ethereal Knives → Freezing Trap com a gema do Devourer → Concussive Trap com a gema do Rust King (equipada do nível 6 em diante). Frost Bomb usa uma gema extra.',
          'Prioridade inicial dos suportes: Brutality I → Ice Bite I → Concentrated Area → Elemental Armament I. Fubgun indica Devourer → Beira → Areagne → Rust King como ordem confortável.',
          'Mantenha adagas no conjunto secundário para usar Shroud.',
        ],
        limpeza: ['Shroud para entrar em furtividade', 'Ethereal Knives em furtividade para preparar o alvo', 'Freezing Trap'],
        chefe: ['Shroud para entrar em furtividade', 'Ethereal Knives em furtividade para preparar o alvo', 'Freezing Trap'],
        notaRotacao: 'Limpeza e chefes usam a mesma sequência nesta faixa. Se as cargas acabarem, use Viper Strike quando houver Impale no alvo, ou Shrapnel Trap para aplicar Impale. Shroud recupera uma carga de cooldown de armadilha e tem o cooldown reiniciado ao matar.',
      },
      {
        id: 's2', de: 6, ate: 14, titulo: 'Níveis 6–14', sub: 'Freezing + Concussive', config: 'concussive',
        passos: [
          'No 6, equipe Concussive Trap. A sequência passa a ser congelar com Freezing Trap e gastar o congelamento com Concussive.',
          'Nos níveis 10–11, atualize os frascos. Herald of Ice pode entrar se já tiver a gema e 30 Spirit. Compare Clamping Trap no 11.',
          'No 14, Thunderstorm ajuda a congelar chefes, e Fire Trap fica disponível para o setup seguinte.',
        ],
        limpeza: ['Freezing Trap', 'Concussive Trap, se precisar finalizar'],
        chefe: ['Até 4 Shrapnel Traps no chão', 'Thunderstorm, se já estiver disponível', 'Frost Bomb', 'Até 2 Freezing Traps', 'Quando o chefe congelar: até 3 Concussive Traps, conforme a janela e as cargas', 'Shroud para recuperar cooldown'],
        notaRotacao: 'Em alvos resistentes, prepare com Shroud → Ethereal Knives. Shrapnel Trap aplica Impale. No chefe, se faltar congelamento, acrescente Shrapnel antes da segunda Freezing Trap para preparar mais Impales.',
      },
      {
        id: 's3', de: 15, ate: 30, titulo: 'Níveis 15–30', sub: 'Freezing Mark e Elemental Weakness', config: 'marca',
        destaque: 'No 16: Urn Trap com dois encaixes. No 22: Freezing Mark e Elemental Weakness.',
        passos: [
          'Depois de Expert Planning, você pode retirar Ethereal Knives quando Freezing Trap já limpar bem.',
          'Freezing Trap fica para limpeza e congelamento; Concussive Trap entra durante o congelamento.',
          'Mantenha Frost Bomb num nível de gema que ainda aplique Exposure.',
          'Fire Trap é uma opção complementar nesta faixa, tal como aparece na barra do guia.',
        ],
        limpeza: ['Freezing Trap para limpar e congelar', 'Concussive Trap durante o congelamento'],
        chefe: ['4 Shrapnel Traps antecipadas', 'Frost Bomb', 'Freezing Mark', 'Elemental Weakness', '2 Freezing Traps', 'Confirme o congelamento', 'Até 3 Concussive Traps', 'Shroud e repita conforme as cargas'],
        notaRotacao: 'Até desbloquear a marca e a maldição, use a rotação da etapa anterior. Use Freezing Mark em raros resistentes quando compensar.',
      },
      {
        id: 's4', de: 31, ate: 51, titulo: 'Níveis 31–51', sub: 'Dart Traps e Detonate', config: 'dardos',
        destaque: 'No 33 e no 46: reavalie a arma de armadilha. No 41: Null Trap fica disponível.',
        passos: [
          'Dart Traps entra com Target: The Lord’s Labyrinth, na ascendência.',
          'Mantenha Herald of Ice e adicione Scrap Collector quando a gema e o Spirit permitirem. As duas reservas somam 60 Spirit.',
          'Coloque Deep Freeze em Freezing Trap para estender a janela de execução.',
        ],
        limpeza: ['Freezing Trap nos grupos', 'Shroud entre eles, para avançar e recuperar uma carga de armadilha', 'Raro que sobreviver: Freezing Mark → Freezing Trap → Concussive Trap enquanto durar o congelamento', 'Raro difícil de congelar: prepare Impale com Shrapnel Trap'],
        chefe: ['4 Shrapnel Traps', 'Frost Bomb', 'Freezing Mark', 'Elemental Weakness', 'Até 2 Freezing Traps', 'Espere congelar', 'Shroud', 'Até 4 Concussive Traps', 'Detonate'],
        notaRotacao: 'A limpeza é um roteiro de consulta montado no briefing com os papéis das habilidades descritos no guia. No chefe, o guia usa 30 de Darkness como referência para esse combo. Se ainda faltar Detonate ou cargas, use a janela de congelamento para lançar quantas Concussive Traps estiverem disponíveis e depois recupere cargas com Shroud. Deep Freeze facilita encaixar o combo. Se o chefe ainda resistir ao congelamento, use Shrapnel adicional antes da segunda Freezing Trap.',
      },
      {
        id: 's5', de: 52, ate: 100, titulo: 'Nível 52+', sub: 'Concussive Trap até a troca', config: 'sets', mapas: true,
        destaque: 'Cluster Trap já pode ser equipada, mas continue de Freezing/Concussive até ter Target: Maligaro’s Workshop.',
        passos: [
          'Null Trap assume a vaga de Fire Trap, e Concussive recebe Cold Attunement no quarto encaixe.',
          'O plano escrito desta faixa menciona Cadigan’s Masterwork para o ramo The Grand Heist. Ao migrar para Cluster Traps, use a ascendência do endgame (aba Árvore).',
          'Renove os frascos nos níveis 50 e 60.',
        ],
        limpeza: ['Freezing Trap nos grupos', 'Shroud para avançar e recuperar uma carga', 'Raros resistentes: Freezing Mark → Freezing Trap → Concussive Trap depois de congelar', 'Se faltar congelamento, prepare Impale com Shrapnel Trap'],
        chefe: ['Shrapnel Traps', 'Frost Bomb', 'Freezing Mark', 'Elemental Weakness', 'Freezing Trap até congelar', 'Shroud', 'Concussive Trap', 'Detonate, de acordo com as cargas'],
        notaRotacao: 'Use a janela estendida de Deep Freeze. A limpeza Shrapnel Trap → Null Trap é a sequência do Fubgun para o endgame e está na aba Endgame; aqui fica o roteiro de campanha.',
      },
    ],

    // Checklist da troca para Cluster Trap: aparece na etapa 52+ da Campanha e no Endgame, com o mesmo check.
    tituloEntrada: 'Checklist da troca para Cluster Trap',
    entradaMapas: [
      ['t-asc', 'Trials que rendem 6 pontos de ascendência concluídos e Target: Maligaro’s Workshop ativado.'],
      ['t-cluster', 'Cluster Trap pronta. A habilidade pede nível 52; a árvore de nível 90 é um objetivo de progressão para os mapas.'],
      ['t-raio', 'Dano de raio adicionado aos ataques, para Dart Traps ativar Living Lightning II. Opções do autor: anel, uma runa de raio na arma ou Lightning Attunement nos links de Dart Traps.'],
      ['t-despair', 'Despair no Set 2, como na aba de endgame, e uma adaga no segundo conjunto para Shroud.'],
      ['t-spirit', '90 Spirit para Ghost Dance, Wind Dancer e Scrap Collector (30 cada).'],
      ['t-def', 'Resistências elementais, um elmo de ES alto e um peitoral que aproveite Spectral Ward. Avance os encaixes à medida que conseguir recursos.'],
    ],

    equipCampanha: [
      ['Arma de armadilha', '% de dano físico alto → físico adicionado, sobretudo junto de % físico → níveis de Trap Skills → elemental adicionado. Use o DPS mostrado como referência e compare runas e qualidade de cada arma.'],
      ['Conjunto secundário', 'Uma adaga que permita usar Shroud. No início, Crone Knife é um exemplo do export.'],
      ['Botas', 'Velocidade de movimento em primeiro lugar. Verifique o vendedor quando voltar à cidade.'],
      ['Luvas e anéis', 'Dano adicionado a ataques cedo. Nas luvas, velocidade de ataque se aparecer. Depois Vida e resistências.'],
      ['Elmo e peitoral', 'Vida e resistências no início. Entre 30–40, procure peitoral com Evasão/ES alto.'],
      ['Cinto', 'Vida, resistências e Força para requisitos.'],
      ['Amuleto', 'Níveis de habilidades se aparecerem. Depois atributos, Vida, resistências e Spirit quando útil.'],
      ['Runas', 'Iron Rune nas armadilhas. Runas de Vida ou resistência em armaduras que devem durar.'],
      ['Frasco de Vida', 'Parte da recuperação instantânea.'],
      ['Frasco de Mana', 'Recuperação aumentada ou geração de cargas em lutas longas.'],
    ],
    tituloInvestir: 'Craft de campanha',
    investirArco: 'Use a arma de DPS alto no nível 11 e guarde os materiais mais caros para o upgrade do 16. No Urn Trap, procure um bom prefixo de físico, tente completar os afixos conforme seu estoque e use dois encaixes. Guarde as runas e moedas de craft para os marcos 16, 33 e 46. Recicle armas com qualidade para obter Whetstones. Venda raros sem uso para ouro conforme a necessidade.',

    // ---------- ascendência ----------
    ascensao: [
      ['1', 'Expert Planning, para cargas e recuperação de cooldown.'],
      ['2', 'Target: The Lord’s Labyrinth, que concede Dart Traps.'],
      ['3', 'Ao preparar Cluster Trap, escolha Target: Maligaro’s Workshop. O plano escrito do 52+ Concussive cita Cadigan’s Masterwork numa alternativa para continuar de Concussive; a aba Ascendência do mapa registra o export e explica a diferença.'],
      ['4', 'No setup de Cluster Traps, pegue The Grand Heist e escolha Maligaro’s Perfection. A troca para Cluster Trap já pode acontecer com os seis pontos e Maligaro’s Workshop.'],
    ],
    notaAscensao: 'Cada etapa pressupõe o pequeno nó que liga ao notável. Use a ordem escrita do guia para a transição, mesmo que o exemplo preencha uma ascendência antes do nível em que você chega ao Trial.',

    // ---------- endgame ----------
    variantes: [
      { id: 'cluster', nome: 'Cluster Traps', quando: 'Nos mapas, depois de ativar Target: Maligaro’s Workshop. A árvore é de referência nível 90.', muda: 'Cluster Trap e Shrapnel Trap viram o dano principal, Null Trap entra na limpeza, Dart Traps vem da ascendência e Despair fica no Set 2.', base: null, mapas: true },
    ],
    rotacaoMapas: ['1 Shrapnel Trap', '1 Null Trap', 'Shroud para mobilidade'],
    rotacaoChefe: ['Despair', 'Contingency Plan', 'Cluster Trap e Shrapnel Trap conforme as cargas', 'Gaste os remanescentes de Scrap Collector em Cluster Trap'],
    notaChefe: 'Dart Traps vem da ascendência. Se Living Lightning II não ativar, confira a fonte de dano de raio adicionado: é uma checagem central do equipamento. A ordem dos suportes segue a tela de gemas; faltando encaixe, o último da fila é o primeiro a esperar.',
    prioridades: [
      'Orientação de uso do Detonado (não está no guia): se o gargalo são os chefes, melhore primeiro Cluster Trap; se são os mapas, Shrapnel Trap e Null Trap.',
      'Mantenha uma adaga no segundo conjunto para Shroud e Despair no Set 2.',
      '90 Spirit: Ghost Dance, Wind Dancer e Scrap Collector, 30 cada.',
    ],
    diagnostico: [
      ['Chefe demora na campanha', 'Confira Exposure, a marca, a aplicação de Impale e se Concussive bate durante o congelamento.'],
      ['Cluster Trap fraca depois da troca', 'Confira Maligaro’s Workshop, o nível da gema e o DPS físico.'],
      ['Living Lightning II não ativa', 'Confira o raio adicionado e os links de Dart Traps.'],
      ['Shroud indisponível', 'Confira a adaga no Set 2.'],
    ],
    equipEndgame: [
      ['Arma principal', 'Maior DPS físico possível. Priorize % físico, dano físico adicionado, níveis de Trap Skills e depois crítico. Masterwork Trap é o exemplo do planner e pede nível 78; o exemplo tem dano físico aumentado, físico adicionado, velocidade de ataque e +4 aos níveis de Trap Skills.'],
      ['Armas de troca', 'Exemplo do planner: Mail Breaker + Crone Knife. Busque uma troca que funcione para Shroud e respeite os requisitos. Confirme a fonte de dano de raio no conjunto que ativa Dart Traps.'],
      ['Elmo', 'ES alto, alvo de 400+ de ES segundo o Fubgun, com Inteligência ou resistências conforme a necessidade. Subterfuge Mask aproveita esse elmo. O exemplo usa Sorcerous Tiara.'],
      ['Peitoral', 'Evasão pura alta ou Evasão/ES alto. Spectral Ward é a razão para priorizar a defesa local do peitoral. Exemplo do planner: Falconer’s Jacket.'],
      ['Botas', 'Velocidade de movimento → resistências → Vida ou defesa híbrida. O exemplo tem 25% de movimento.'],
      ['Luvas', 'Dano adicionado aos ataques, velocidade de ataque, Vida e resistências.'],
      ['Anéis', 'Dano adicionado, Vida, atributos e resistências. Um anel pode resolver o raio para Dart Traps.'],
      ['Amuleto', 'Níveis de Trap Skills primeiro, depois atributos, Vida e resistências. O exemplo tem +2 Trap Skills e ES máximo aumentado.'],
      ['Cinto', 'Vida, Força e resistências.'],
      ['Runas e frascos', 'Resistências nas armaduras e Iron Rune na arma. Use uma fonte de raio se o conjunto ainda precisar. O exemplo usa Ultimate Life Flask instantâneo e Ultimate Mana Flask com recuperação.'],
      ['Charms', 'Exemplos do planner: Thawing Charm e Dousing Charm. Escolha o que protege contra a ameaça da área.'],
    ],

    // ---------- recompensas da campanha 1.0: [id, etapa, local e encontro, recompensa, pontos, spirit] ----------
    recompensas: [
      ['r1', 'Ato 1', 'Clearfell · Beira', '+10% resistência a frio', 0, 0],
      ['r2', 'Ato 1', 'Hunting Grounds · The Crowbell', '+2 pontos', 2, 0],
      ['r3', 'Ato 1', 'Freythorn · The King in the Mists', '+30 Spirit', 0, 30],
      ['r4', 'Ato 1', 'Ogham Farmlands · Una’s Lute, entregue a Una', '+2 pontos', 2, 0],
      ['r5', 'Ato 1', 'Ogham Manor · Candlemass', '+20 Vida máxima', 0, 0],
      ['r6', 'Ato 2', 'Keth · Kabala', '+2 pontos', 2, 0],
      ['r7', 'Ato 2', 'Deshar · Final Letter', '+2 pontos', 2, 0],
      ['r8', 'Ato 2', 'The Spires of Deshar · Sisters of Garukhan', '+10% resistência a raio', 0, 0],
      ['r9', 'Ato 2', 'Valley of the Titans · Ancient Vows, altar das relíquias', '+1 slot de charm em qualquer opção, mais um bônus à escolha', 0, 0,
        { opcoes: ['30% de aumento nas cargas de charm recebidas', '30% de aumento na duração do efeito dos charms'] }],
      ['r10', 'Ato 3', 'Jungle Ruins · Mighty Silverfist', '+2 pontos', 2, 0],
      ['r11', 'Ato 3', 'Aggorat · Blood Sacrifice', '+2 pontos', 2, 0],
      ['r12', 'Ato 3', 'The Azak Bog · Ignagduk', '+30 Spirit', 0, 30],
      ['r13', 'Ato 3', 'Jiquani’s Machinarium · Blackjaw', '+10% resistência a fogo', 0, 0],
      ['r14', 'Ato 3', 'Venom Crypts · Venom Draught, entregue a Servi', 'Um bônus à escolha', 0, 0,
        { opcoes: ['25% de aumento no limiar de atordoamento', '30% de aumento no limiar de afecções elementais', '25% de aumento na regeneração de mana'], dica: 'A lista do Fubgun destaca o limiar de atordoamento.' }],
      ['r15', 'Ato 3', 'The Molten Vault', 'Reforging Bench', 0, 0],
      ['r16', 'Ato 4', 'Journey’s End · Omniphobia', '+2 pontos', 2, 0],
      ['r17', 'Ato 4', 'Trial of the Ancestors · Yama the White', '+2 pontos', 2, 0],
      ['r18', 'Ato 4', 'Eye of Hinekora · Navali’s Rest', '5% de Mana máxima aumentada', 0, 0],
      ['r19', 'Ato 4', 'Whakapanu Island · Great White One, Shark Fin entregue a Kaimana', 'Uma lição à escolha', 0, 0,
        { opcoes: ['Kaom’s Lesson: 30% de aumento global de Armadura, Evasão e ES', 'Rakiata’s Lesson: 15% da Armadura também se aplica ao dano elemental recebido, +Deflection Rating igual a 12% da Evasão e início da recarga de ES 12% mais rápido'] }],
      ['r20-tawhoa', 'Ato 4', 'Halls of the Dead · Tawhoa', 'Um bônus à escolha', 0, 0, { opcoes: ['+5 Destreza', '+5% resistência a raio'] }],
      ['r20-tasalio', 'Ato 4', 'Halls of the Dead · Tasalio', 'Um bônus à escolha', 0, 0, { opcoes: ['+5 Inteligência', '+5% resistência a frio'] }],
      ['r20-ngamahu', 'Ato 4', 'Halls of the Dead · Ngamahu', 'Um bônus à escolha', 0, 0, { opcoes: ['+5 Força', '+5% resistência a fogo'] }],
      ['r21', 'Ato 4', 'Abandoned Prison · Goddess of Justice', 'Um bônus à escolha', 0, 0,
        { opcoes: ['30% de aumento na recuperação de Vida por frascos', '30% de aumento na recuperação de Mana por frascos'] }],
      ['r22', 'Ato 5', 'The Grand Arena · Thrax, depois Veronica para The Hideaway', '+2 pontos', 2, 0],
      ['r23', 'Ato 5', 'Den of Pleasure · Armando, the Showman', '+2 pontos', 2, 0],
      ['r24', 'Ato 5', 'Blighted Crypt · Blighted Revulsion e Gemcrust Skull', '+40 Spirit', 0, 40],
      ['r25', 'Ato 5', 'The Cisterns · Waterwheel e Mysterious Vial', '5% de Vida máxima aumentada', 0, 0],
      ['r26', 'Ato 6', 'Oriana', '+2 pontos', 2, 0],
      ['r27', 'Pós-campanha', 'Doryani no Ziggurat', '+2 pontos', 2, 0],
    ],
    notaRecompensas: '“+2 pontos” são dois pontos passivos de conjunto de armas. Nas linhas com escolha, marque a opção que você pegou: começa sem nenhuma, fica salva no navegador e dá para corrigir com “Limpar escolha”. Resistências e defesas não são somadas aqui.',
    avisoRecompensas: ['O guia do Fubgun ainda mostra recompensas do antigo Interlúdio na lista de exemplo. Aqui valem os Atos 5 e 6 da checklist da campanha 1.0.', 'Checklist da campanha 1.0 (Mobalytics)', CHECKLIST],

    crafting: [],
  };

  function gemasVariante() { return CLUSTER.map(g => ({ ...g, sup: [...g.sup] })); }

  B.configs = CONFIGS;
  B.gemasVariante = gemasVariante;
  B.mudancas = () => [];
  window.DETONADO_BUILDS = window.DETONADO_BUILDS || [];
  window.DETONADO_BUILDS.push(B);
})();

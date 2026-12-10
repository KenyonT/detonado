// Fita: os refugiados tieflings que contam para o troféu Leave No One Behind (Baldur's Gate 3).
// Lista e locais conferidos em 10/12/2026 no bg3.wiki (página do troféu).
// As faixas "regras" usam os mesmos ids do checklist "Refugiados tieflings" da edição 01: marcar aqui marca lá.
(function () {
  // Vídeo: BGP, "Leave No One Behind Achievement Guide" (YouTube). Cada tiefling abre no capítulo em que ele aparece.
  const VIDEO = 'https://youtu.be/5n6o20vXssM';
  const T = (id, t, nome, atos, alerta) => ({ id, nome, linhas: atos, alerta, tags: alerta ? ['Atenção'] : [], video: t == null ? null : `${VIDEO}?t=${t}` });
  (window.DETONADO_FITAS = window.DETONADO_FITAS || []).push({
    id: 'bg3-tieflings',
    jogo: 'baldurs-gate-3',
    titulo: 'Tieflings para salvar',
    subtitulo: "Baldur's Gate 3",
    cores: { a: '#7b2d8b', b: '#ffd400' },
    video: 'https://youtu.be/5n6o20vXssM',
    // Etapas: os capítulos do próprio vídeo, traduzidos.
    etapas: [
      [22, 'Ato I · Damays e Nymessa'], [62, 'Ato I · Convencer o Rolan a ficar'], [96, 'Ato I · Impedir o bugbear'],
      [139, 'Ato I · Salvar a Arabella'], [194, 'Ato I · Salvar o Mirkon'], [274, 'Ato I · Acabar com o acampamento goblin'],
      [308, 'Ato II · Salvar a Last Light Inn'], [393, 'Ato II · Falar com os tieflings da Last Light Inn'], [419, 'Ato II · Encontrar a Arabella'],
      [450, 'Ato II · Os pais da Arabella'], [507, 'Ato II · Salvar o Rolan'], [579, 'Ato II · Fuga da prisão de Moonrise'],
      [715, 'Ato II · Falar com os tieflings na Last Light'], [756, 'Ato II · Resgatar o Zevlor'],
      [804, 'Ato III · Tieflings no acampamento de refugiados'], [854, 'Ato III · Encontrar a Mol'], [920, 'Ato III · Ajudar o Rolan'], [994, 'Final'],
    ],
    intro: 'O Leave No One Behind só sai no fim do jogo, e só se estes 15 tieflings chegarem vivos. A fita mostra onde cada um está em cada ato e o que pode matá-lo. Marque quem já está a salvo. Os mortos e desaparecidos que o jogo mata sozinho no Ato II não contam. O vídeo é de 2023 e mostra também Damays, Nymessa e Mirkon: salvar não faz mal, mas o troféu atual não pede.',
    trofeu: ['Leave No One Behind', 'guia.html?jogo=baldurs-gate-3#t-leave-no-one-behind'],
    fontes: [
      ['Vídeo: BGP, Leave No One Behind Achievement Guide (YouTube)', 'https://www.youtube.com/watch?v=5n6o20vXssM'],
      ['bg3.wiki: Leave No One Behind', 'https://bg3.wiki/wiki/Leave_No_One_Behind'],
      ['Edição 01 do Detonado: checklist Refugiados tieflings', 'guia.html?jogo=baldurs-gate-3#checklists'],
    ],
    grupos: [
      { titulo: 'Regras do troféu', itens: [
        { id: 'r1-quest', video: 'https://youtu.be/5n6o20vXssM?t=274', nome: 'Save the Refugees do lado dos tieflings', tags: ['Ato I'], texto: 'Fique do lado dos tieflings do começo ao fim. O Rito dos Espinhos da Kagha não pode acontecer.' },
        { id: 'r2-inn', video: 'https://youtu.be/5n6o20vXssM?t=308', nome: 'A Last Light Inn não pode cair', tags: ['Ato II'], texto: 'Proteja a Isobel e os tieflings no sequestro (Resolve the Abduction).' },
        { id: 'r2-nightsong', nome: 'Salvar a Nightsong', tags: ['Ato II'], texto: 'Em Find the Nightsong, salve a Nightsong em vez de matá-la.' },
      ] },
      { titulo: 'Os 15 tieflings', itens: [
        T('ft-zevlor', 756, 'Zevlor', [
          ['Ato I', 'Secluded Chamber, no Bosque Esmeralda. É o líder dos refugiados.'],
          ['Ato II', 'Preso na Mind Flayer Colony: resgate em Find Zevlor.'],
          ['Ato III', 'Só reaparece no fim.'],
        ], 'Se você o chamar como aliado na batalha final (Gather Your Allies), ele precisa sobreviver. Se a Cerys aparecer já no Ato I, é sinal de que o Zevlor morreu e o troféu foi perdido.'),
        T('ft-arabella', 139, 'Arabella', [
          ['Ato I', 'Inner Sanctum: convença a Kagha a poupá-la.'],
          ['Ato II', 'Perto do cemitério de Reithwin: conclua Find Arabella’s Parents.'],
          ['Ato III', 'Nos esgotos (Sewers).'],
        ]),
        T('ft-mol', 854, 'Mol', [
          ['Ato I', 'Tiefling Hideout, no Bosque Esmeralda.'],
          ['Ato II', 'Last Light Inn. É sempre sequestrada em Resolve the Abduction: isso não conta contra o troféu.'],
          ['Ato III', 'Guildhall: fale com ela para concluir Find Mol.'],
        ], 'Ela não pode morrer na briga da Guild com os Zhentarim, em Aid the Underduke.'),
        T('ft-rolan', 62, 'Rolan', [
          ['Ato I', 'The Hollow, com os irmãos Cal e Lia. Convença-o a ficar com os outros refugiados.'],
          ['Ato II', 'Começa na Last Light Inn e sai atrás dos irmãos: salve-o no Ruined Battlefield.'],
          ['Ato III', 'Sorcerous Sundries.'],
        ], 'Se você brigar com o Lorroakan no Ato III, o Rolan não pode morrer.'),
        T('ft-cal', 579, 'Cal', [
          ['Ato I', 'The Hollow, irmão do Rolan.'],
          ['Ato II', 'Prisão de Moonrise Towers: tire todo mundo vivo e fale com a Alfira na pousada depois.'],
          ['Ato III', 'Sorcerous Sundries.'],
        ]),
        T('ft-lia', 579, 'Lia', [
          ['Ato I', 'The Hollow, irmã do Rolan.'],
          ['Ato II', 'Prisão de Moonrise Towers, com o Cal.'],
          ['Ato III', 'Sorcerous Sundries.'],
        ]),
        T('ft-danis', 579, 'Danis', [
          ['Ato I', 'The Hollow.'],
          ['Ato II', 'Prisão de Moonrise Towers.'],
          ['Ato III', 'Rivington.'],
        ]),
        T('ft-lakrissa', 579, 'Lakrissa', [
          ['Ato I', 'The Hollow.'],
          ['Ato II', 'Prisão de Moonrise Towers.'],
          ['Ato III', 'Lower City.'],
        ]),
        T('ft-alfira', 715, 'Alfira', [
          ['Ato I', 'The Hollow, compondo uma música.'],
          ['Ato II', 'Last Light Inn. Fale com ela depois do resgate de Moonrise para fechar a missão.'],
          ['Ato III', 'Lower City.'],
        ], 'Só para o Dark Urge: na noite do evento dele no acampamento, nocauteie a Alfira sem matar.'),
        T('ft-dammon', null, 'Dammon', [
          ['Ato I', 'The Hollow, o ferreiro.'],
          ['Ato II', 'Do lado de fora da Last Light Inn.'],
          ['Ato III', 'Lower City (Forge of the Nine).'],
        ], 'Se você brigar com o Strange Ox no Ato II, proteja o Dammon.'),
        T('ft-bex', 393, 'Bex', [
          ['Ato I', 'The Hollow.'],
          ['Ato II', 'Last Light Inn (só aparece se o Rolan e os irmãos ficaram no Bosque no Ato I).'],
          ['Ato III', 'Rivington.'],
        ]),
        T('ft-ide', 393, 'Ide', [
          ['Ato I', 'The Hollow.'],
          ['Ato II', 'Last Light Inn (mesma condição do Bex).'],
          ['Ato III', 'Rivington.'],
        ]),
        T('ft-umi', 393, 'Umi', [
          ['Ato I', 'The Hollow.'],
          ['Ato II', 'Last Light Inn (mesma condição do Bex).'],
          ['Ato III', 'Rivington.'],
        ]),
        T('ft-zorru', 804, 'Zorru', [
          ['Ato I', 'The Hollow.'],
          ['Ato II', 'Some por um tempo. É normal.'],
          ['Ato III', 'Rivington.'],
        ]),
        T('ft-cerys', 393, 'Cerys', [
          ['Ato I', 'Não aparece: está fora, de batedora.'],
          ['Ato II', 'Dentro da Last Light Inn. Parece uma Harper, mas é refugiada: proteja-a no sequestro como os outros.'],
          ['Ato III', 'Rivington.'],
        ]),
      ] },
    ],
  });
})();

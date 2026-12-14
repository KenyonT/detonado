// Path of Exile 2 — guia de platina (PS5), versão 1.0 (lançada em 11/12/2026).
// Lista oficial: 25 troféus + platina (Completionist). Nomes e descrições em inglês, tipo de cada troféu e % do PSN
// vêm do PlatPursuit (NPWR44616_00), consultado em 14/12/2026; os nomes foram conferidos com a página pública de
// conquistas da Steam (app 2694490). As dicas vêm do guia de troféus do Output Lag (conferido no 1.0 em 11/12/2026),
// do PoE2Dex e das notas oficiais do 1.0.0 da Grinding Gear Games. As traduções são do Detonado, não da GGG.
// Nada aqui é troféu inventado: se a lista oficial mudar, atualize a partir dessas fontes.
(function () {
  const T = (id, grau, nome, desc, pt, oculto, ato, tags, dica, psn) =>
    ({ id, grau, nome, desc, pt, oculto, ato, tags, dica, psn });

  const trofeus = [
    T('completionist', 'platina', 'Completionist', 'Obtained every trophy.',
      'Conquiste todos os troféus.', false, 'endgame', [],
      'Sai sozinha quando os outros 25 estiverem na conta. Nenhum troféu pede liga, classe, Hardcore ou Solo Self-Found, e as fontes não apontam nenhum perdível: dá para fazer tudo com um personagem só.', 0.1),

    // ---------- Campanha: os seis atos ----------
    T('the-mad-wolf', 'prata', 'The Mad Wolf', 'Complete Act 1',
      'Termine o Ato 1.', false, '1', ['HISTÓRIA', 'CHEFE'],
      'O ato termina no Count Geonor, na Ogham Manor. Impossível perder.', 0.1),
    T('the-faridun-king', 'prata', 'The Faridun King', 'Complete Act 2.',
      'Termine o Ato 2.', false, '2', ['HISTÓRIA', 'CHEFE'],
      'O último chefe é Jamanra, the Abomination, a bordo do Dreadnought.', 13.1),
    T('the-royal-thaumaturge', 'prata', 'The Royal Thaumaturge', 'Complete Act 3.',
      'Termine o Ato 3.', false, '3', ['HISTÓRIA', 'CHEFE'],
      'O último chefe é Doryani, Royal Thaumaturge, nas Black Chambers.', 7.5),
    T('way-of-the-chieftain', 'prata', 'Way of the Chieftain', 'Complete Act 4.',
      'Termine o Ato 4.', false, '4', ['HISTÓRIA', 'CHEFE'],
      'O ato fecha no Heart of the Tribe. Segundo o Output Lag, a última luta deve ser Tavakai, the Chieftain.', 4.6),
    T('the-saviour', 'prata', 'The Saviour', 'Complete Act 5.',
      'Termine o Ato 5.', false, '5', ['HISTÓRIA', 'CHEFE'],
      'Ato novo do 1.0, em Oriath. Termina com Lumerius, the Saviour, na Square of the Saviour.', 2.7),
    T('the-beast', 'prata', 'The Beast', 'Complete Act 6.',
      'Termine o Ato 6.', false, '6', ['HISTÓRIA', 'CHEFE'],
      'Fim da campanha: The Beast, no Nexus of Nightmare. Logo depois começa o endgame.', 2.4),

    // ---------- Ascensão ----------
    T('the-ascendant', 'bronze', 'The Ascendant', 'Choose an Ascendancy by completing an Ascendancy Trial.',
      'Escolha uma Ascensão completando uma Provação de Ascensão.', false, '2', ['ASCENSÃO'],
      'No Ato 2, mate Balbala, the Traitor, na Traitor’s Passage, e leve a Djinn Barya que ela deixa ao Trial of the Sekhemas. Vença o primeiro andar (chefe: Rattlecage) e escolha a Ascensão. Pontos 1 e 2.', 17.3),
    T('transcendance', 'prata', 'Transcendance', 'Earn your 2nd set of Ascendancy Skill Points in an Ascendancy Trial.',
      'Ganhe o 2º conjunto de pontos de Ascensão numa Provação.', false, '3', ['ASCENSÃO'],
      'A grafia é do jogo mesmo. No Ato 3, a missão The Trials of Chaos dá um Chimeral Inscribed Ultimatum (quatro provações) para usar no Temple of Chaos. Outra opção é uma Djinn Barya de dois andares no Sekhemas. Pontos 3 e 4.', 8.5),
    T('unlimited-potential', 'prata', 'Unlimited Potential', 'Earn your 3rd set of Ascendancy Skill Points in an Ascendancy Trial.',
      'Ganhe o 3º conjunto de pontos de Ascensão numa Provação.', false, 'endgame', ['ASCENSÃO'],
      'Fim da campanha ou começo dos mapas: uma Djinn Barya de três andares (nível 60) no Sekhemas, ou um Inscribed Ultimatum de dez provações (nível 75) no Trial of Chaos. Pontos 5 e 6.', 0.8),
    T('controlled-chaos', 'ouro', 'Controlled Chaos', 'Defeat the Trialmaster in the Trials of Chaos.',
      'Derrote o Trialmaster nos Trials of Chaos.', false, 'endgame', ['ASCENSÃO', 'CHEFE'],
      'O Trialmaster só luta com quem tem os três Fates (Victorious, Cowardly e Deadly): são três corridas de dez salas ou uma de trinta, em Ultimatum de nível 75 ou mais. Dá os pontos 7 e 8 na primeira vez.', 0.1),
    T('twist-of-fate', 'ouro', 'Twist of Fate', 'Defeat Zarokh, the Temporal in the Trial of the Sekhemas.',
      'Derrote Zarokh, the Temporal, no Trial of the Sekhemas.', false, 'endgame', ['ASCENSÃO', 'CHEFE'],
      'Zarokh guarda o quarto andar (Test of Time), que pede uma Djinn Barya de nível 75 ou mais com os quatro andares. O PoE2Dex recomenda relíquias somando 75% de resistência de Honra. Se você já pegou os pontos 7 e 8 no Trialmaster, esta luta é só pelo troféu.', 0.3),

    // ---------- Crânios de Espírito ----------
    T('the-nameless-skull', 'bronze', 'The Nameless Skull', "Release the energies held within the Mist King's Gembloom Skull.",
      'Libere as energias do Gembloom Skull, do Mist King.', false, '1', ['CHEFE', 'ESPÍRITO'],
      'Ato 1, em Freythorn (opcional, acima dos Hunting Grounds): mate The King in the Mists. O troféu sai quando você USA o crânio no inventário, não quando ele cai. +30 de Espírito.', 32.7),
    T('the-azak-skull', 'bronze', 'The Azak Skull', "Release the energies held within the Bog Witch's Gemrot Skull.",
      'Libere as energias do Gemrot Skull, da Bog Witch.', false, '3', ['CHEFE', 'ESPÍRITO'],
      'Ato 3, na The Azak Bog: mate Ignagduk, the Bog Witch, e use o Gemrot Skull. +30 de Espírito.', 8.7),
    T('the-templars-skull', 'bronze', "The Templar's Skull", "Release the energies held within the Blighted Templar's Gemcrust Skull.",
      'Libere as energias do Gemcrust Skull, do Blighted Templar.', false, '5', ['CHEFE', 'ESPÍRITO'],
      'Mudou de lugar no 1.0: antes caía num Interlúdio (removidos). Agora vem da missão opcional The Blighted, na Blighted Crypt do Ato 5 (chefe: Heart of the Blight). Use o crânio. +40 de Espírito.', 3.1),

    // ---------- Lugares escondidos ----------
    T('into-the-abyss', 'bronze', 'Into the Abyss', 'Discover the Well of Souls.',
      'Descubra o Well of Souls.', false, '2', ['EXPLORAÇÃO'],
      'Ato 2, nas Mastodon Badlands: ache a entrada da Lightless Passage, siga até o fim e entre no Well of Souls (tem waypoint). Usar o poço também libera a revelação de Desecrated Modifiers nos itens.', 15.3),
    T('archaeologist', 'bronze', 'Archaeologist', 'Discover the Lost Temple.',
      'Descubra o Lost Temple.', false, '3', ['EXPLORAÇÃO'],
      'Segundo o Output Lag: no Ato 3, a missão Ancient Beacons começa no primeiro farol cercado de monstros. Acenda os seis (Jungle Ruins, Venom Crypts, Infested Barrens, Chimeral Wetlands, Jiquani’s Sanctum e Matlan Waterways), entre nas Vaal Ruins e use o Temple Console para abrir o primeiro templo. O PoE2Dex só diz “descubra o Lost Temple”, sem o caminho.', 2.0),
    T('forced-entry', 'bronze', 'Forced Entry', 'Discover the Deserted Kalguuran Post.',
      'Descubra o Deserted Kalguuran Post.', false, '4', ['EXPLORAÇÃO'],
      'O Output Lag diz que deve ser o Deserted Post da missão The Runeseeker, do Farrow, no Ato 4. Junte os quatro Torn Map Pieces (Isle of Kin, Kedge Bay, Whakapanu Island e Shrike Island), leve ao Dannig em Kingsmarch e navegue até Plunder’s Point. Detone os explosivos, sobreviva ao encontro de Expedition e entre no posto.', 3.3),

    // ---------- Endgame: mapas e chefe final ----------
    T('adventurer', 'bronze', 'Adventurer', 'Complete a Tier 5 Map.',
      'Complete um mapa de Tier 5.', false, 'endgame', ['ENDGAME'],
      'Waystone de Tier 5 no Map Device. O mapa conta como completo quando o chefe dele morre.', 1.1),
    T('journeyman', 'prata', 'Journeyman', 'Complete a Tier 10 Map.',
      'Complete um mapa de Tier 10.', false, 'endgame', ['ENDGAME'],
      'Os chefes poderosos dos mapas (Powerful Map Bosses) são a fonte confiável de Waystones de tier maior. Gaste a melhor Waystone no mapa com chefe.', 0.5),
    T('pioneer', 'ouro', 'Pioneer', 'Complete a Tier 15 Map.',
      'Complete um mapa de Tier 15.', false, 'endgame', ['ENDGAME'],
      'É o tier mínimo para os Patriarch Halls e os Matriarch Halls, caminho do chefe final. Costuma sair no caminho do Master of the Atlas.', 0.3),
    T('master-of-the-atlas', 'ouro', 'Master of the Atlas', 'Defeat the final Endgame Boss.',
      'Derrote o chefe final do endgame.', false, 'endgame', ['ENDGAME', 'CHEFE'],
      'As fontes não batem sobre qual é o chefe. O Output Lag diz que deve ser o Arbiter of Divinity, no topo da Origin Tower, fim da Fortress. O PoE2Dex fala do Burning Monolith, onde fica o Arbiter of Ash. Como o Arbiter of Ash vem antes no mesmo caminho, faça os dois: assim o troféu sai de qualquer jeito.', 0.1),
    T('liberator', 'ouro', 'Liberator', 'Defeat 100 different Bosses.',
      'Derrote 100 chefes diferentes.', false, 'qualquer', ['ACUMULATIVO', 'CHEFE'],
      'O que importa é “diferentes”: repetir o mesmo chefe não adianta. Mate todos os chefes da campanha, inclusive os opcionais, e rode mapas variados no Atlas.', 0.1),

    // ---------- Contadores ----------
    T('illustrious-collector', 'bronze', 'Illustrious Collector', 'Identify 10 Unique Items.',
      'Identifique 10 itens únicos.', false, 'qualquer', ['ACUMULATIVO'],
      'Conta identificar, então identifique todo único que pegar, até os que vai vender. Costuma sair ainda na campanha.', 5.8),
    T('millionaire', 'ouro', 'Millionaire', 'Pick up 1,000,000 Gold.',
      'Pegue 1.000.000 de ouro.', false, 'qualquer', ['ACUMULATIVO'],
      'Conta o ouro que você pega, não o que tem guardado: gastar não atrasa. Não esconda ouro no filtro de itens. Nos mapas as pilhas de ouro são bem maiores.', 0.2),
    T('treasure-hunter', 'bronze', 'Treasure Hunter', 'Open 50 Rare Chests.',
      'Abra 50 baús raros.', false, 'qualquer', ['ACUMULATIVO'],
      'Abra todo baú raro que aparecer, na campanha e nos mapas.', 9.8),
  ];

  // Roteiro: um personagem só, da praia ao Atlas. Cada passo: [id, texto, troféus ligados].
  // Os IDs são a chave do progresso salvo: não mude um ID publicado.
  const roteiro = [
    {
      titulo: 'Campanha: Ato 1 ao Ato 6',
      resumo: 'Um personagem, qualquer classe, qualquer liga. Os seis atos dão seis pratas, e no caminho saem os três crânios, os três lugares escondidos e as duas primeiras ascensões. Nada é perdível, mas voltar depois custa tempo: pegue tudo na passada.',
      capitulos: [
        {
          titulo: 'Antes de começar',
          passos: [
            ['c-liga', 'Escolha a liga: Standard ou Conquerors of Wraeclast, Softcore ou Hardcore. Nenhum troféu pede liga, e as fontes indicam que todos saem em qualquer uma. Softcore é o caminho seguro: morrer não custa o personagem.', []],
            ['c-filtro', 'Se usar filtro de itens, deixe as pilhas de ouro visíveis.', ['millionaire']],
          ],
        },
        {
          titulo: 'Pelo caminho, sem pressa',
          continuo: true,
          passos: [
            ['c-baus', 'Abra todo baú raro (Rare Chest). São 50.', ['treasure-hunter']],
            ['c-unicos', 'Identifique todo item único que cair. São 10.', ['illustrious-collector']],
            ['c-chefes', 'Mate todos os chefes que encontrar, inclusive os opcionais. São 100 diferentes no total.', ['liberator']],
            ['c-ouro', 'Pegue todo ouro do chão. A conta chega a 1.000.000 nos mapas.', ['millionaire']],
          ],
        },
        {
          titulo: 'Ato 1: Ogham',
          passos: [
            ['a1-freythorn', 'Freythorn (opcional, acima dos Hunting Grounds): mate The King in the Mists.', []],
            ['a1-cranio', 'Use o Gembloom Skull no inventário assim que ele cair (+30 de Espírito).', ['the-nameless-skull']],
            ['a1-geonor', 'Ogham Manor: derrote o Count Geonor.', ['the-mad-wolf']],
          ],
        },
        {
          titulo: 'Ato 2: deserto de Vastiri',
          passos: [
            ['a2-balbala', 'Traitor’s Passage: mate Balbala, the Traitor, e pegue a Djinn Barya.', []],
            ['a2-sekhemas', 'Trial of the Sekhemas: vença o primeiro andar (Rattlecage) e escolha a Ascensão.', ['the-ascendant']],
            ['a2-poco', 'Mastodon Badlands: siga a Lightless Passage até o fim e entre no Well of Souls.', ['into-the-abyss']],
            ['a2-jamanra', 'Dreadnought: derrote Jamanra, the Abomination.', ['the-faridun-king']],
          ],
        },
        {
          titulo: 'Ato 3: selva Vaal',
          passos: [
            ['a3-caos', 'Missão The Trials of Chaos: leve o Chimeral Inscribed Ultimatum ao Temple of Chaos e vença as quatro provações (pontos 3 e 4).', ['transcendance']],
            ['a3-bruxa', 'The Azak Bog: mate Ignagduk, the Bog Witch, e use o Gemrot Skull (+30 de Espírito).', ['the-azak-skull']],
            ['a3-farois', 'Missão Ancient Beacons: acenda os seis faróis (Jungle Ruins, Venom Crypts, Infested Barrens, Chimeral Wetlands, Jiquani’s Sanctum e Matlan Waterways).', []],
            ['a3-templo', 'Vaal Ruins: use o Temple Console e abra o primeiro templo.', ['archaeologist']],
            ['a3-doryani', 'The Black Chambers: derrote Doryani, Royal Thaumaturge.', ['the-royal-thaumaturge']],
          ],
        },
        {
          titulo: 'Ato 4: as ilhas',
          passos: [
            ['a4-mapas', 'Missão The Runeseeker: junte os quatro Torn Map Pieces (Isle of Kin, Kedge Bay, Whakapanu Island e Shrike Island) e leve ao Dannig, em Kingsmarch.', []],
            ['a4-posto', 'Plunder’s Point: detone os explosivos do Dannig, vença o encontro de Expedition e entre no Deserted Post.', ['forced-entry']],
            ['a4-tavakai', 'Heart of the Tribe: termine o ato (última luta: Tavakai, the Chieftain).', ['way-of-the-chieftain']],
          ],
        },
        {
          titulo: 'Ato 5: Oriath',
          passos: [
            ['a5-cripta', 'Missão opcional The Blighted: na Blighted Crypt, derrote o Heart of the Blight e use o Gemcrust Skull (+40 de Espírito).', ['the-templars-skull']],
            ['a5-lumerius', 'Square of the Saviour: derrote Lumerius, the Saviour.', ['the-saviour']],
          ],
        },
        {
          titulo: 'Ato 6: os sonhos e a Besta',
          passos: [
            ['a6-sonhos', 'Corrupted Expanse: entre nos quatro sonhos (Asala, Doryani, Tavakai e Oriana). Cada um tem o seu chefe.', ['liberator']],
            ['a6-besta', 'Nexus of Nightmare: derrote The Beast. Fim da campanha.', ['the-beast']],
          ],
        },
      ],
    },
    {
      titulo: 'Endgame: o Atlas',
      resumo: 'Depois da Besta, o Doryani abre o Atlas. Aqui ficam os troféus difíceis: mapas de Tier 5, 10 e 15, o chefe final, os dois chefes das provações e o resto dos 100 chefes.',
      capitulos: [
        {
          titulo: 'Primeiros mapas',
          passos: [
            ['e-doryani', 'Viaje até o Ziggurat Refuge, fale com o Doryani (missão Legacy of the Precursors) e use a primeira Waystone no Map Device.', []],
            ['e-res', 'Reforce as resistências: as fontes dizem que os mapas aplicam -60% de resistência, então quem estava no limite no Ato 6 fica abaixo de 75%.', []],
            ['e-t5', 'Complete um mapa de Tier 5.', ['adventurer']],
            ['e-ascensao3', 'Terceira ascensão: Djinn Barya de três andares no Sekhemas ou Inscribed Ultimatum de dez provações no Trial of Chaos (pontos 5 e 6).', ['unlimited-potential']],
            ['e-t10', 'Complete um mapa de Tier 10. Os chefes de mapa trazem Waystones de tier maior.', ['journeyman']],
          ],
        },
        {
          titulo: 'A Fortress e os Arbiters',
          passos: [
            ['e-portoes', 'Ancient Gateway, Western Gateway e Eastern Gateway: puxe as alavancas e ative os faróis. Nas Enigma Chambers (Waystone de Tier 11 ou mais), Count Geonor e Doryani deixam os Crisis Fragments.', []],
            ['e-ash', 'Burning Monolith: ponha os fragmentos nas portas e derrote o Arbiter of Ash.', ['master-of-the-atlas']],
            ['e-t15', 'Complete um mapa de Tier 15.', ['pioneer']],
            ['e-salas', 'Patriarch Halls e Matriarch Halls (Tier 15 ou mais, uma tentativa só): Phyx deixa o Origin Spark e Phya deixa o Origin Cradle.', []],
            ['e-divinity', 'Origin Tower: monte o Origin Core, leve ao topo e derrote o Arbiter of Divinity.', ['master-of-the-atlas']],
          ],
        },
        {
          titulo: 'Os dois chefes das provações',
          passos: [
            ['e-fates', 'Trial of Chaos de nível 75 ou mais: junte os três Fates (Victorious, Cowardly e Deadly).', []],
            ['e-trialmaster', 'Derrote o Trialmaster.', ['controlled-chaos']],
            ['e-zarokh', 'Djinn Barya de nível 75 ou mais, com os quatro andares: vença o Test of Time e derrote Zarokh, the Temporal.', ['twist-of-fate']],
          ],
        },
        {
          titulo: 'Fechando a conta',
          passos: [
            ['e-cem', 'Rode mapas variados pelo Atlas até os 100 chefes diferentes.', ['liberator']],
            ['e-milhao', 'Junte o milhão de ouro pego no chão.', ['millionaire']],
            ['e-platina', 'Confira a lista: com os 25 na conta, sai a platina.', ['completionist']],
          ],
        },
      ],
    },
  ];

  const checklists = [
    {
      id: 'espirito', titulo: 'Três crânios de Espírito', trofeu: 'the-templars-skull',
      fonte: 'https://outputlag.com/guides/path-of-exile-2-trophy-guide-achievements-list-platinum/',
      itens: [
        ['k1', 'Ato 1, Freythorn: The King in the Mists. Usar o Gembloom Skull (+30).'],
        ['k2', 'Ato 3, The Azak Bog: Ignagduk, the Bog Witch. Usar o Gemrot Skull (+30).'],
        ['k3', 'Ato 5, Blighted Crypt: Heart of the Blight. Usar o Gemcrust Skull (+40).'],
      ],
    },
    {
      id: 'ascensao', titulo: 'Os oito pontos de Ascensão', trofeu: 'unlimited-potential',
      fonte: 'https://outputlag.com/guides/path-of-exile-2-trophy-guide-achievements-list-platinum/',
      itens: [
        ['p12', 'Pontos 1 e 2: Sekhemas de um andar, no Ato 2.'],
        ['p34', 'Pontos 3 e 4: Trials of Chaos do Ato 3 (quatro provações) ou Djinn Barya de dois andares.'],
        ['p56', 'Pontos 5 e 6: Djinn Barya de três andares (nível 60) ou Ultimatum de dez provações (nível 75).'],
        ['p78', 'Pontos 7 e 8: Trialmaster ou Zarokh, o que vier primeiro.'],
        ['p-outro', 'O outro chefe final, só pelo troféu.'],
      ],
    },
  ];

  window.DETONADO_JOGOS = window.DETONADO_JOGOS || {};
  window.DETONADO_JOGOS['path-of-exile-2'] = {
    slug: 'path-of-exile-2',
    edicao: 3,
    titulo: 'Path of Exile 2',
    tituloCurto: 'PoE2',
    tipo: 'platina',
    arte: 'gema',
    // Edição recente: ganha o selo "Acesso antecipado · pode conter erros" na capa e no guia.
    recente: 'O 1.0 saiu em 11/12/2026 e esta edição foi fechada três dias depois. As fontes ainda estão se acertando e o jogo recebe correções quase todo dia, então pode haver erro. Achou um? Mande uma carta pela página Seções.',
    plataforma: 'PS5',
    estudio: 'Grinding Gear Games',
    ano: 2026,
    chamada: 'O 1.0 chegou com seis atos. Um personagem, da praia ao chefe final do Atlas: a rota completa até a platina.',
    cores: { a: '#7a1414', b: '#d9a441', c: '#120e0c' },
    capaLinhas: [['25', 'troféus + platina'], ['6', 'atos, um por um'], ['0', 'perdíveis']],
    antes: 'Esta é a rota sugerida pela redação, não uma regra do jogo. As fontes não apontam nenhum troféu perdível e nenhum exige liga, classe ou Hardcore, então um personagem só faz a platina. A campanha dá metade da lista; o resto está no endgame, nos mapas do Atlas e nos chefes finais das duas provações de Ascensão. O jogo ainda está na primeira semana do 1.0: onde as fontes discordam, o guia avisa.',
    ficha: {
      'Versão': '1.0 (11/12/2026)',
      'Troféus': '25 + platina',
      'Perdíveis': 'Nenhum, segundo as fontes',
      'Personagens': '1 basta',
      'Preço': 'Grátis no 1.0',
      'Platina no PSN': '0,1%',
    },
    atos: [['1', 'Ato 1'], ['2', 'Ato 2'], ['3', 'Ato 3'], ['4', 'Ato 4'], ['5', 'Ato 5'], ['6', 'Ato 6'], ['endgame', 'Endgame'], ['qualquer', 'A qualquer momento']],
    // Dicas & Macetes (página Seções). Só o que a fonte diz, com o link. Conferido em 14/12/2026.
    macetes: [
      ['dica', 'Crânio no bolso não vale', 'Os três troféus dos crânios saem quando você usa o crânio, não quando ele cai. Use direto do inventário.', ['Output Lag: troféus', 'https://outputlag.com/guides/path-of-exile-2-trophy-guide-achievements-list-platinum/'], ['the-nameless-skull', 'the-azak-skull', 'the-templars-skull']],
      ['macete', 'Três Waystones viram uma', 'Três Waystones do mesmo tier viram uma do tier seguinte na Forgemaster’s Bench, a antiga Reforging Bench. O Doryani também vende Waystones.', ['Output Lag: endgame', 'https://outputlag.com/guides/path-of-exile-2-1-0-endgame-atlas-guide-waystones/'], ['journeyman', 'pioneer']],
      ['dica', 'Salas de uma tentativa só', 'No 1.0, os Patriarch Halls e os Matriarch Halls viraram mapas de uma tentativa: morreu, aquela cópia acabou. Entre com resistências no limite e frascos cheios.', ['Output Lag: endgame', 'https://outputlag.com/guides/path-of-exile-2-1-0-endgame-atlas-guide-waystones/'], ['master-of-the-atlas']],
      ['dica', 'Espírito perdido no Interlúdio', 'O 1.0 removeu os Interlúdios. O Gemcrust Skull, que caía no Interlúdio do Mount Kriar, agora vem da missão The Blighted, no Ato 5.', ['Output Lag: campanha', 'https://outputlag.com/guides/path-of-exile-2-1-0-campaign-acts-zones-bosses/'], ['the-templars-skull']],
    ],
    trofeus, roteiro, checklists,
    fontes: [
      ['Lista, tipos e raridade no PSN (PlatPursuit)', 'https://platpursuit.com/games/NPWR44616_00/'],
      ['Lista oficial de conquistas (Steam)', 'https://steamcommunity.com/stats/2694490/achievements'],
      ['Output Lag: guia de troféus do 1.0', 'https://outputlag.com/guides/path-of-exile-2-trophy-guide-achievements-list-platinum/'],
      ['Output Lag: campanha do 1.0', 'https://outputlag.com/guides/path-of-exile-2-1-0-campaign-acts-zones-bosses/'],
      ['Output Lag: endgame e Atlas', 'https://outputlag.com/guides/path-of-exile-2-1-0-endgame-atlas-guide-waystones/'],
      ['PoE2Dex: troféus', 'https://poe2dex.com/achievements'],
      ['GGG: notas do 1.0.0', 'https://pathofexile2.com/community/post/683'],
    ],
  };
})();

// Fita: os 36 Heart Pieces de Ocarina of Time (Switch 2, 2026).
// Os ids são os mesmos do checklist de 100% da edição 02: marcar aqui marca lá, e vice-versa.
// Locais conferidos em 10/12/2026 na lista de Heart Pieces da VGC e no checklist da edição.
(function () {
  // Vídeo: JSkeleton's Nintendo World, "ALL HEART PIECES Locations IN ORDER" (remake). Cada cena começa no capítulo dela.
  const VIDEO = 'https://youtu.be/jyh3RR4ROIM';
  const TEMPO = {'hp-7': 28, 'hp-3': 65, 'hp-33': 114, 'hp-2': 131, 'hp-1': 179, 'hp-12': 220, 'hp-8': 246, 'hp-9': 317, 'hp-10': 346, 'hp-11': 390, 'hp-36': 421, 'hp-13': 445, 'hp-4': 577, 'hp-5': 602, 'hp-6': 631, 'hp-14': 721, 'hp-15': 751, 'hp-16': 768, 'hp-17': 824, 'hp-18': 842, 'hp-19': 882, 'hp-20': 906, 'hp-34': 928, 'hp-35': 990, 'hp-23': 1044, 'hp-24': 1067, 'hp-25': 1114, 'hp-26': 1129, 'hp-21': 1145, 'hp-22': 1180, 'hp-29': 1220, 'hp-27': 1273, 'hp-28': 1290, 'hp-30': 1368, 'hp-31': 1470, 'hp-32': 1504};
  const F = (id, nome, idade, texto, precisa) => ({ id, nome, tags: [idade, ...(precisa || [])], texto, video: `${VIDEO}?t=${TEMPO[id]}` });
  (window.DETONADO_FITAS = window.DETONADO_FITAS || []).push({
    id: 'zelda-heart-pieces',
    jogo: 'zelda-ocarina-of-time',
    titulo: 'Heart Pieces',
    subtitulo: 'Zelda: Ocarina of Time',
    cores: { a: '#1f9d55', b: '#e8b923' },
    video: 'https://youtu.be/jyh3RR4ROIM',
    // Etapas: uma por Heart Piece, na ordem do vídeo (sai das próprias cenas), mais este aviso do vídeo.
    etapasExtras: [[797, 'Aviso: Magic Beans (importante!)']],
    intro: 'São 36, e cada quatro viram um coração novo. A fita vai região por região. A etiqueta diz com que idade o Link pega cada um e o que precisa levar. Aperte ▶ em qualquer cena para o vídeo começar no ponto certo. Marcar aqui também marca no checklist de 100% da edição 02.',
    fontes: [
      ['Vídeo: JSkeleton’s Nintendo World, todos os Heart Pieces em ordem (YouTube)', 'https://www.youtube.com/watch?v=jyh3RR4ROIM'],
      ['VGC: todos os Heart Pieces do remake', 'https://www.videogameschronicle.com/guide/zelda-oot-remake-all-piece-of-heart-locations/'],
      ['Edição 02 do Detonado: checklist de 100%', 'guia.html?jogo=zelda-ocarina-of-time#trofeus'],
    ],
    grupos: [
      { titulo: 'Lost Woods', itens: [
        F('hp-8', 'Jogo de ocarina dos Skull Kids', 'Criança', 'Os dois Skull Kids no toco tocam uma melodia que vai crescendo: repita cada uma até o fim.', ['Ocarina']),
        F('hp-9', 'Saria’s Song para o Skull Kid', 'Criança', 'O Skull Kid sozinho num toco das Lost Woods: toque Saria’s Song para ele.', ['Saria’s Song']),
      ] },
      { titulo: 'Hyrule Field e Lon Lon Ranch', itens: [
        F('hp-34', 'Business Scrub da gruta', 'Criança', 'Num buraco à direita da ponte levadiça, um Business Scrub vende por 100 rupias. Ele só vende com a senha, que vem de um Fairy’s Thought lido como adulto. Depois volte criança e compre.', ['Senha do Business Scrub', '100 rupias']),
        F('hp-35', 'Baú do cânion', 'Criança', 'Baú sob uma formação de pedra perto da entrada do Gerudo Valley. Investigue o lugar como adulto e volte criança para pegar.'),
        F('hp-3', 'Torre de Lon Lon Ranch', 'Criança', 'Na torre em ruínas no fundo do rancho, empurre os blocos e entre engatinhando.'),
      ] },
      { titulo: 'Castle Town', itens: [
        F('hp-7', 'O cachorro Richard', 'Criança', 'À noite, ache o Richard, o cachorro perdido do mercado, e leve até a dona.', ['Noite']),
        F('hp-13', 'Bombchu Bowling', 'Criança', 'Prêmio do Bombchu Bowling Alley. O prêmio muda a cada rodada: jogue até sair o coração.', ['Rupias']),
        F('hp-29', 'Treasure Chest Shop', 'Criança', 'Vença o jogo dos baús. Com as Lens of Truth você vê qual baú abrir.', ['Lens of Truth']),
      ] },
      { titulo: 'Lake Hylia', itens: [
        F('hp-6', 'Peixe grande no Fishing Pond', 'Criança', 'Pesque um peixe de mais de 50 cm, sem usar a Sinking Lure.', ['Rupias']),
        F('hp-21', 'Telhado do laboratório', 'Adulto', 'Plante um Magic Bean na margem como criança e suba na planta como adulto. Também dá para chegar com a Scarecrow Song e o Hookshot.', ['Magic Bean ou Scarecrow Song']),
        F('hp-22', 'Mergulho no laboratório', 'Qualquer idade', 'Dentro do Lakeside Laboratory, mergulhe até o fundo do tanque e fale com o cientista.', ['Golden Scale']),
      ] },
      { titulo: 'Kakariko e Graveyard', itens: [
        F('hp-1', 'Homem no telhado', 'Criança', 'Fale com o homem preso no telhado. Chegue planando com um Cucco a partir do moinho.', ['Cucco']),
        F('hp-12', 'Telhado da casa da vaca', 'Qualquer idade', 'No telhado da casa com a vaca nos fundos. Criança: a coruja Kaepora Gaebora te larga lá depois de uma carona do cume da Death Mountain. Adulto: suba com o Hookshot.'),
        F('hp-18', 'Dentro do moinho', 'Adulto', 'Só se chega saindo da tumba do Dampé, como adulto, depois da corrida.', ['Hookshot']),
        F('hp-20', 'Casa das Skulltulas', 'Qualquer idade', 'Recompensa por 50 fichas de Gold Skulltula, na House of Skulltula.', ['50 Gold Skulltulas']),
        F('hp-2', 'Escavação do Dampé', 'Criança', 'À noite, pague o Dampé’s Gravedigging Tour e cave até sair o coração.', ['Noite', 'Rupias']),
        F('hp-33', 'Túmulo dos fundos', 'Qualquer idade', 'Puxe a lápide do fundo, à direita, desça e abra o baú.'),
        F('hp-17', 'Plataforma alta do cemitério', 'Adulto', 'Plante um Magic Bean como criança e suba como adulto até a plataforma.', ['Magic Bean']),
        F('hp-19', 'Segunda corrida do Dampé', 'Adulto', 'Com o Hookshot, corra de novo contra o fantasma do Dampé e chegue em menos de um minuto.', ['Hookshot']),
      ] },
      { titulo: 'Death Mountain', itens: [
        F('hp-23', 'Acima do Dodongo’s Cavern', 'Adulto', 'Planta do Magic Bean ao lado da entrada do Dodongo’s Cavern: suba como adulto.', ['Magic Bean']),
        F('hp-10', 'Pote giratório da Goron City', 'Criança', 'Acenda todas as tochas da Goron City com um Deku Stick para o pote grande girar, e jogue uma bomba dentro.', ['Deku Stick', 'Bombas']),
        F('hp-11', 'Penhasco da Death Mountain Crater', 'Qualquer idade', 'Entrando pelo cume, desça a grade de escalar até o cantinho escondido.'),
        F('hp-36', 'Business Scrub da cratera', 'Criança', 'Um Business Scrub dentro da cratera vende por 100 rupias.', ['100 rupias']),
        F('hp-24', 'Planta da cratera', 'Adulto', 'Plataforma alta de pedra: plante o Magic Bean como criança e suba como adulto. Para chegar na terra fofa, use o Bolero of Fire.', ['Magic Bean', 'Bolero of Fire']),
      ] },
      { titulo: 'Zora', itens: [
        F('hp-14', 'Pedra alta do rio', 'Qualquer idade', 'Numa pedra alta no Zora River. Criança: pegue um Cucco no buraco perto e plane da Gossip Stone. Adulto: suba na planta do Magic Bean.', ['Cucco ou Magic Bean']),
        F('hp-15', 'Saliência perto do Zora’s Domain', 'Criança', 'Numa saliência alta perto da entrada do Zora’s Domain: chegue planando com um Cucco.', ['Cucco']),
        F('hp-27', 'Sapos e Song of Storms', 'Criança', 'Toque a Song of Storms para os sapos do Zora River.', ['Song of Storms']),
        F('hp-28', 'Jogo dos sapos', 'Criança', 'Toque para os sapos Zelda’s Lullaby, Saria’s Song, Epona’s Song, Sun’s Song e Song of Time, e depois vença o jogo de comer insetos.', ['5 músicas']),
        F('hp-16', 'Atrás da cachoeira do Domain', 'Criança', 'Acenda todas as tochas com Deku Sticks para abrir o baú atrás da cachoeira.', ['Deku Stick']),
        F('hp-25', 'Iceberg da Zora’s Fountain', 'Adulto', 'Em cima de um dos icebergs da fonte congelada: vá pulando de bloco em bloco.'),
        F('hp-26', 'Fundo da Zora’s Fountain', 'Adulto', 'No fundo do lago da fonte. Desça com as Iron Boots; a Zora Tunic deixa respirar.', ['Iron Boots', 'Zora Tunic']),
      ] },
      { titulo: 'Gerudo', itens: [
        F('hp-4', 'Baú do outro lado do rio', 'Criança', 'Baú na margem oposta do rio, olhando de quem vem do Hyrule Field: chegue planando com um Cucco.', ['Cucco']),
        F('hp-5', 'Atrás da cachoeira da ponte', 'Qualquer idade', 'Atrás da cachoeira, embaixo da ponte. No remake uma escada nova facilita a descida.'),
        F('hp-30', 'Baú no topo da fortaleza', 'Adulto', 'No alto da Gerudo Fortress: toque a Scarecrow Song para o espantalho aparecer e puxe-se até ele.', ['Hookshot', 'Scarecrow Song']),
        F('hp-31', 'Arco e flecha a cavalo', 'Adulto', 'Faça mais de 700 pontos no Horseback Archery da fortaleza.', ['Epona', 'Arco']),
        F('hp-32', 'Desert Colossus', 'Adulto', 'Em cima da formação de pedra em arco: plante o Magic Bean como criança e suba como adulto. Para chegar, use o Requiem of Spirit.', ['Magic Bean', 'Requiem of Spirit']),
      ] },
    ],
  });
})();

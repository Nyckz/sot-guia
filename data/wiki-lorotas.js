/*
 * Artigos da categoria "Lorotas" (Tall Tales).
 * sub = arco da história; order = posição dentro do arco.
 * Sinopses sem spoilers: só o gancho de cada história.
 */
(function () {
  // Infobox e texto comuns a todas as lorotas
  const comum = (de, inicio, arco) => [
    ["Arco", arco],
    ["Parte", de],
    ["Onde começa", inicio],
    ["Também pelo", "Quest Table do navio"]
  ];
  const tale = a => Object.assign({ cat: "lorotas", related: [], src: [a.title] }, a, {
    related: (a.related || []).concat(["lorotas-como-funciona"])
  });

  window.SOT_DATA.articles = (window.SOT_DATA.articles || []).concat([
    /* ---------- Introdução ---------- */
    tale({
      id: "tt-maiden-voyage", sub: "intro", order: 1,
      title: "Maiden Voyage", pt: "Viagem Inaugural", aka: ["tutorial"],
      img: "tt-maiden-voyage",
      summary: "Tutorial obrigatório para todo pirata novo. Dá para repetir pelo menu principal.",
      info: [["Arco", "Introdução"], ["Onde começa", "Menu principal (botão no canto inferior direito)"], ["Obrigatória", "Sim, antes da primeira viagem"]],
      body: [{ h: "História", p: ["Sua primeira aventura: aprender o básico do navio, de luta e de navegação antes de chegar ao Sea of Thieves."] }],
      tips: ["Vale refazer para mostrar o básico a um amigo novato."]
    }),

    /* ---------- Shores of Gold ---------- */
    tale({
      id: "tt-shroudbreaker", sub: "sog", order: 1,
      title: "The Shroudbreaker", pt: "O Quebra-Névoa",
      img: "tt-shroudbreaker",
      summary: "Um estranho misterioso conhece um caminho para uma terra distante cheia de riquezas.",
      info: comum("1 de 9", "Mysterious Stranger, na taverna de **qualquer** outpost", "Shores of Gold"),
      body: [{ h: "História", p: ["Começo da saga Shores of Gold. O Mysterious Stranger fala de um jeito de atravessar a névoa que cerca o mundo. É a primeira peça para chegar à terra lendária da [[tt-shores-of-gold]]."] },
             { h: "Checkpoints", p: ["Tem 3 checkpoints."] }],
      tips: ["Enquanto esta lorota está ativa, os esqueletos emergentes nascem com só 50 de vida. Isso facilita viagens de [[athenas-fortune]]."],
      related: ["tt-cursed-rogue"]
    }),
    tale({
      id: "tt-cursed-rogue", sub: "sog", order: 2,
      title: "The Cursed Rogue", pt: "A Ladra Amaldiçoada", aka: ["briggsy"],
      img: "tt-cursed-rogue",
      summary: "Os pertences de Briggsy viraram uma bússola estranha. Com ela, dá para rastreá-la.",
      info: comum("2 de 9", "Madame Olivia, na tenda da [[order-of-souls]] em [[plunder-outpost]]", "Shores of Gold"),
      body: [{ h: "História", p: ["Uma bússola forjada com os pertences de Briggsy aponta para ela. A caça à ladra amaldiçoada começa."] },
             { h: "Checkpoints", p: ["Tem 2 checkpoints."] }],
      related: ["tt-shroudbreaker", "tt-legendary-storyteller"]
    }),
    tale({
      id: "tt-legendary-storyteller", sub: "sog", order: 3,
      title: "The Legendary Storyteller", pt: "O Contador Lendário", aka: ["tasha"],
      img: "tt-legendary-storyteller",
      summary: "Uma lembrança de infância de Tasha pode esconder mais do que histórias.",
      info: comum("3 de 9", "Tasha, no balcão da taverna The Unicorn em [[ancient-spire-outpost]]", "Shores of Gold"),
      body: [{ h: "História", p: ["Já adulta, Tasha guarda uma crônica de lorotas contadas por Briggsy. As peças do Shroudbreaker estão espalhadas, e essas histórias podem apontar onde."] }],
      related: ["tt-cursed-rogue", "tt-stars-of-a-thief"]
    }),
    tale({
      id: "tt-stars-of-a-thief", sub: "sog", order: 4,
      title: "Stars of a Thief", pt: "Estrelas de um Ladrão", aka: ["sudds", "estrelas"],
      img: "tt-stars-of-a-thief",
      summary: "As anotações de um velho astrônomo apontam para uma gema do Shroudbreaker.",
      info: comum("4 de 9", "Mesa de Sudds em [[north-star-seapost]]", "Shores of Gold"),
      body: [{ h: "História", p: ["Siga as estrelas usando as descobertas do astrônomo Sudds para chegar a uma gema do Shroudbreaker."] }],
      tips: ["Jogue à noite ou espere escurecer: a lorota depende das estrelas."],
      related: ["tt-legendary-storyteller", "tt-wild-rose"]
    }),
    tale({
      id: "tt-wild-rose", sub: "sog", order: 5,
      title: "Wild Rose", pt: "Rosa Selvagem", aka: ["rose", "george"],
      img: "tt-wild-rose",
      summary: "Madame Olive está preocupada com o destino do casal Rose e George.",
      info: comum("5 de 9", "Armário ao lado da mesa de Madame Olive em [[sanctuary-outpost]]", "Shores of Gold"),
      body: [{ h: "História", p: ["A busca pelos antigos tripulantes de Briggsy continua. O casal Rose e George pode ter a chave da viagem até as Shores of Gold."] }],
      related: ["tt-stars-of-a-thief", "tt-art-of-the-trickster"]
    }),
    tale({
      id: "tt-art-of-the-trickster", sub: "sog", order: 6,
      title: "The Art of the Trickster", pt: "A Arte da Trapaça", aka: ["salty", "armadilhas"],
      img: "tt-art-of-the-trickster",
      summary: "Uma armadilheira famosa foi contratada para proteger uma pedra do Shroudbreaker. Amiga ou inimiga?",
      info: comum("6 de 9", "Salty, no naufrágio da costa leste de [[plunder-valley]]", "Shores of Gold"),
      body: [{ h: "História", p: ["Briggsy contratou uma armadilheira desiludida para guardar uma das pedras do Shroudbreaker. Prepare-se para armadilhas."] }],
      related: ["tt-wild-rose", "tt-fate-of-the-morningstar"]
    }),
    tale({
      id: "tt-fate-of-the-morningstar", sub: "sog", order: 7,
      title: "The Fate of the Morningstar", pt: "O Destino da Morningstar", aka: ["ferryman", "almas"],
      img: "tt-fate-of-the-morningstar",
      summary: "O livro do Ferryman fala de almas perdidas presas no mundo dos vivos.",
      info: comum("7 de 9", "O Ferryman, no [[ferry-of-the-damned]]", "Shores of Gold"),
      body: [{ h: "História", p: ["O destino triste dessas almas está ligado ao Shroudbreaker. Você começa no barco do Ferryman, que é para onde vai quem morre."] }],
      tips: ["Para chegar ao Ferry of the Damned é preciso morrer. O livro fica lá."],
      related: ["tt-art-of-the-trickster", "tt-revenge-of-the-morningstar"]
    }),
    tale({
      id: "tt-revenge-of-the-morningstar", sub: "sog", order: 8,
      title: "Revenge of the Morningstar", pt: "A Vingança da Morningstar", aka: ["graymarrow", "sandra"],
      img: "tt-revenge-of-the-morningstar",
      summary: "Um navio abandonado cuja tripulação foi amaldiçoada por um Skeleton Lord.",
      info: comum("8 de 9", "Sandra, no estaleiro de [[dagger-tooth-outpost]]", "Shores of Gold"),
      body: [{ h: "História", p: ["Rastreie a tripulação da Morningstar pelas regiões The Wilds e Shores of Plenty, antes de ela ser capturada e amaldiçoada por Lord Graymarrow."] }],
      tips: ["Enquanto ativa, a lorota libera as roupas do Morningstar Set. Vale guardar o checkpoint."],
      related: ["tt-fate-of-the-morningstar", "tt-shores-of-gold", "fort-of-the-damned"]
    }),
    tale({
      id: "tt-shores-of-gold", sub: "sog", order: 9,
      title: "Shores of Gold", pt: "Costas de Ouro", aka: ["grace", "devil's shroud"],
      img: "tt-shores-of-gold",
      summary: "Com o Shroudbreaker completo, as lendárias Shores of Gold estão ao alcance.",
      info: comum("9 de 9", "Carroça de Grace em [[morrows-peak-outpost]]", "Shores of Gold"),
      body: [{ h: "História", p: ["O final da saga: atravessar a Devil's Shroud e chegar à terra lendária. Que perigos esperam lá?"] }],
      tips: ["Enquanto ativa, ela deixa o navio atravessar a Devil's Shroud (a névoa da borda do mapa)."],
      related: ["tt-revenge-of-the-morningstar", "tt-shroudbreaker"]
    }),

    /* ---------- Ashen Age ---------- */
    tale({
      id: "tt-seabound-soul", sub: "ashen", order: 1,
      title: "The Seabound Soul", pt: "A Alma Presa ao Mar", aka: ["blackwyche", "pendragon"],
      img: "tt-seabound-soul",
      summary: "O diário de um capitão fala de um navio de guerra misterioso e almas presas para sempre.",
      info: comum("1 de 2", "Mesa do ritual na cabine do capitão do naufrágio Blackwyche, em [[shipwreck-bay]]", "Ashen Age"),
      body: [{ h: "História", p: ["O fantasma de Sir Arthur Pendragon, preso num quadro, pede ajuda. É o começo da história de Captain Flameheart, o vilão do [[burning-blade]] e do [[ashen-winds]]."] }],
      related: ["tt-heart-of-fire", "burning-blade"]
    }),
    tale({
      id: "tt-heart-of-fire", sub: "ashen", order: 2,
      title: "Heart of Fire", pt: "Coração de Fogo", aka: ["tallulah", "flameheart"],
      img: "tt-heart-of-fire",
      summary: "Rumores de um ritual sombrio se espalham. O diário de Grace Morrow pode revelar mais.",
      info: comum("2 de 2", "Tallulah, na taverna The Charred Parrot em [[morrows-peak-outpost]]", "Ashen Age"),
      body: [{ h: "História", p: ["Tallulah manda você falar com Grace Morrow e Sir Arthur Pendragon do lado de fora. Continuação direta de [[tt-seabound-soul]]."] }],
      related: ["tt-seabound-soul", "ashen-winds"]
    }),

    /* ---------- A Pirate's Life ---------- */
    tale({
      id: "tt-a-pirates-life", sub: "apl", order: 1,
      title: "A Pirate's Life", pt: "A Vida de Pirata", aka: ["jack sparrow", "piratas do caribe"],
      img: "tt-a-pirates-life",
      summary: "Um náufrago estranho avisa de um perigo para o Sea of Thieves e para a própria vida de pirata.",
      info: comum("1 de 5", "Castaway's Camp em **qualquer** outpost", "A Pirate's Life (com Jack Sparrow)"),
      body: [{ h: "História", p: ["Começo do crossover com Piratas do Caribe. Jack Sparrow e você juntam forças para salvar o Sea of Thieves."] }],
      related: ["tt-sunken-pearl"]
    }),
    tale({
      id: "tt-sunken-pearl", sub: "apl", order: 2,
      title: "The Sunken Pearl", pt: "A Pérola Submersa", aka: ["pérola negra"],
      img: "tt-sunken-pearl",
      summary: "Tudo parece perdido, mas um brilho de esperança ainda reluz no fundo do oceano.",
      info: comum("2 de 5", "Castaway's Camp em qualquer outpost", "A Pirate's Life"),
      body: [{ h: "História", p: ["Uma aventura no fundo do mar, no local C-19 do [[sunken-kingdom]]. É aqui que o [[kraken]] aparece por inteiro."] }],
      related: ["tt-a-pirates-life", "tt-captains-of-the-damned", "sunken-kingdom", "sirens"]
    }),
    tale({
      id: "tt-captains-of-the-damned", sub: "apl", order: 3,
      title: "Captains of the Damned", pt: "Capitães dos Malditos",
      img: "tt-captains-of-the-damned",
      summary: "Memórias de aventuras passadas podem salvar o futuro de dois mundos.",
      info: comum("3 de 5", "Castaway's Camp em qualquer outpost", "A Pirate's Life"),
      body: [{ h: "História", p: ["Uma viagem pelas memórias de Jack para encontrar o que pode salvar os dois mundos."] }],
      related: ["tt-sunken-pearl", "tt-dark-brethren"]
    }),
    tale({
      id: "tt-dark-brethren", sub: "apl", order: 4,
      title: "Dark Brethren", pt: "Irmandade Sombria",
      img: "tt-dark-brethren",
      summary: "Uma fortaleza distante guarda o maior tesouro pirata, mas o mal espreita lá dentro.",
      info: comum("4 de 5", "Castaway's Camp em qualquer outpost", "A Pirate's Life"),
      body: [{ h: "História", p: ["Invasão a uma fortaleza da Dark Brethren, os mesmos fantasmas que atacam a [[reaper-fortress]]."] }],
      related: ["tt-captains-of-the-damned", "tt-lords-of-the-sea", "reaper-fortress"]
    }),
    tale({
      id: "tt-lords-of-the-sea", sub: "apl", order: 5,
      title: "Lords of the Sea", pt: "Senhores do Mar",
      img: "tt-lords-of-the-sea",
      summary: "A batalha começa: uma aliança maligna quer destruir a vida de pirata de uma vez por todas.",
      info: comum("5 de 5", "Castaway's Camp em qualquer outpost", "A Pirate's Life"),
      body: [{ h: "História", p: ["O final do arco. Aqui aparecem as Siren Statues, versões gigantes das [[mermaid-statues]], que criam uma cúpula que fere quem está dentro."] }],
      related: ["tt-dark-brethren", "mermaid-statues"]
    }),

    /* ---------- The Legend of Monkey Island ---------- */
    tale({
      id: "tt-journey-to-melee-island", sub: "mi", order: 1,
      title: "The Journey to Mêlée Island", pt: "A Jornada à Ilha Mêlée", aka: ["guybrush", "monkey island"],
      img: "tt-journey-to-melee-island",
      summary: "A pedido do Pirate Lord, uma viagem ao Sea of the Damned atrás de Guybrush Threepwood.",
      info: comum("1 de 3", "Capsize Charters em **qualquer** outpost", "The Legend of Monkey Island"),
      body: [{ h: "História", p: ["Começo do crossover com Monkey Island: procurar o desaparecido Guybrush Threepwood. Lançada em 20/07/2023."] }],
      tips: ["As lorotas de Monkey Island têm muitos quebra-cabeças de diálogo e itens, no estilo dos jogos clássicos."],
      related: ["tt-quest-for-guybrush"], conf: "verificar"
    }),
    tale({
      id: "tt-quest-for-guybrush", sub: "mi", order: 2,
      title: "The Quest for Guybrush", pt: "A Busca por Guybrush",
      img: "tt-quest-for-guybrush",
      summary: "Um grimório misterioso chegou do Sea of the Damned. Hora de trazer Guybrush de volta à realidade.",
      info: comum("2 de 3", "Capsize Charters em qualquer outpost", "The Legend of Monkey Island"),
      body: [{ h: "História", p: ["Continuação direta. Lançada em 31/08/2023."] }],
      related: ["tt-journey-to-melee-island", "tt-lair-of-lechuck"], conf: "verificar"
    }),
    tale({
      id: "tt-lair-of-lechuck", sub: "mi", order: 3,
      title: "The Lair of LeChuck", pt: "O Covil de LeChuck",
      img: "tt-lair-of-lechuck",
      summary: "Hora de navegar até Monkey Island e enfrentar LeChuck nos Tunnels of the Damned.",
      info: comum("3 de 3", "Capsize Charters em qualquer outpost", "The Legend of Monkey Island"),
      body: [{ h: "História", p: ["O final do arco: reencontrar Guybrush e enfrentar LeChuck. Lançada em 28/09/2023."] }],
      related: ["tt-quest-for-guybrush"], conf: "verificar"
    })
  ]);
})();

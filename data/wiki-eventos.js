/*
 * Artigos da categoria "Eventos": eventos de céu, encontros no mar,
 * eventos de ilha/mapa, submersos e eventos da temporada.
 *
 * Formato de cada artigo: ver o comentário no topo de data/wiki-mundo.js.
 * Links entre artigos: [[id]] ou [[id|texto]]. Negrito: **texto**.
 */
window.SOT_DATA.articles = (window.SOT_DATA.articles || []).concat([

  /* ======================= EVENTOS DE CÉU ======================= */
  {
    id: "skeleton-fort", cat: "eventos", sub: "ceu",
    title: "Skeleton Fort", pt: "Forte Esqueleto", aka: ["skull fort", "forte caveira", "fort"],
    img: "skeleton-fort", imgCap: "A nuvem de caveira sobre o forte",
    sky: "Nuvem cinza em forma de caveira, com olhos verdes e raios",
    summary: "Ondas de esqueletos defendem um forte. No fim, a chave abre um cofre cheio de tesouro.",
    info: [
      ["Tipo", "Evento mundial"],
      ["Sinal no céu", "Caveira cinza de olhos verdes"],
      ["Onde", "Qualquer ilha-fortaleza (menos o [[fort-of-the-damned]])"],
      ["Duração", "~30 min se ninguém ativar"],
      ["Ondas", "~12 normais + 3 de chefes"],
      ["Sob demanda", "Raid Voyage “A Raid on a Skeleton Fort” (Captain's Table)"]
    ],
    specs: [["Ao mesmo tempo", "1 Skeleton Fort por servidor"], ["Onde pode surgir", "Nas ilhas-fortaleza do mapa (ver [[servidor]])"]],
    body: [
      { h: "Como funciona", p: [
        "Só um evento mundial fica ativo por servidor. Quando a caveira aparece, os canhões do forte passam a ser operados por esqueletos e o cofre fica trancado. Perto do forte toca uma música própria do evento.",
        "Depois de ~12 ondas de esqueletos variados vêm três ondas de chefe:"
      ], list: [
        "**1º chefe:** um Skeleton Captain, que derruba uma [[villainous-skull|Villainous Bounty Skull]].",
        "**2º chefe:** Ashen Key Master + Ashen Guardian, que dão a Ashen Key e um Ashen Chest.",
        "**Chefe final:** um dos três Skeleton Lords (The Mutinous Helmsman, The Two-Faced Scoundrel ou The Duchess). Ele derruba a Stronghold Skull, as Skeleton's Orders (levam a um Rag & Bone Crate) e a **Stronghold Key**."
      ]},
      { h: "O cofre", p: [
        "A Stronghold Key abre o cofre embaixo da torre principal. Dentro tem um item Stronghold de cada tipo, vários outros tesouros, barris de pólvora, Mermaid Gems, presentes e um Ashen Chest. A Molten Sands Fortress, na Devil's Roar, dá ainda um Chest of Rage extra.",
        "O cofre continua trancado enquanto a chave existir no servidor. Se alguém roubar a chave, só ela abre."
      ]},
      { h: "Variações", p: [
        "Às vezes o forte surge como [[fort-of-fortune]] (caveira vermelha rachada) ou [[reaper-fortress]] (caveira de chapéu com olhos vermelhos). As duas são mais difíceis e pagam mais."
      ]},
      { h: "Depois do evento", p: [
        "Quando o forte é concluído ou o tempo acaba, a nuvem some e o [[kraken]] passa a procurar uma presa. Logo depois começa outro evento mundial."
      ]}
    ],
    tips: [
      "Guarde munição, pranchas e comida antes da onda do Skeleton Lord.",
      "Junte o loot num ponto seguro do forte e leve ao navio de uma vez.",
      "Fique de olho no horizonte: forte ativo atrai outros navios. Pegue a chave assim que ela cair.",
      "Ancore fora do alcance dos canhões do forte ou limpe os canhoneiros primeiro."
    ],
    related: ["fort-of-fortune", "reaper-fortress", "fort-of-the-damned", "kraken", "order-of-souls"],
    src: ["Skeleton Fort (World Event)", "Encounters"]
  },
  {
    id: "fort-of-fortune", cat: "eventos", sub: "ceu",
    title: "Fort of Fortune", pt: "Forte da Fortuna", aka: ["forte vermelho"],
    img: "fort-of-fortune", imgCap: "Caveira vermelha rachada",
    sky: "Caveira vermelha e rachada, com um som de trompa pelo mar",
    summary: "Versão mais difícil do Skeleton Fort, com Ashen Lord no final e tesouro de Athena no cofre.",
    info: [
      ["Tipo", "Evento mundial (raid)"],
      ["Sinal no céu", "Caveira vermelha rachada + som de trompa"],
      ["Onde", "A maioria das ilhas-fortaleza"],
      ["Chefe final", "Um dos 4 Ashen Lords"],
      ["Sob demanda", "Não existe"]
    ],
    body: [
      { h: "Como funciona", p: [
        "Funciona como o [[skeleton-fort]], só que mais pesado. Quando aparece, um som grave de trompa ecoa pelo mapa inteiro.",
        "Os Skeleton Captains derrubam ordens que levam a armamentos, e o chefe final é um dos Ashen Lords do evento [[ashen-winds]]."
      ]},
      { h: "Recompensa", p: [
        "O cofre traz tesouro de alto valor, incluindo itens de [[athenas-fortune]]. É um dos eventos que mais atraem PvP."
      ]},
      { h: "🧭 O que tem no cofre", p: ["A chave (Fort of Fortune Key) cai do Ashen Lord da última onda. O cofre embaixo do forte pode ter:"], list: [
        "1 [[chest-of-legends]], 2 Kegs of Ancient Black Powder e 4 Crates of Legendary Voyages",
        "4–7 Gilded Relics of Ancient Fortune, 0–3 Chalices of Ancient Fortune, 1–2 Villainous Skulls of Ancient Fortune e 0–1 Skull of Ancient Fortune",
        "3 Stronghold Chests, 2 Crates of Ancient Bone Dust, 2 Stronghold Gunpowder Barrels e 1 Stronghold Skull",
        "3 [[captains-chest|Captain's Chests]], 3 caixas de mercadoria, 1–5 Mermaid Gems e 1 **Cannon of Rage**"
      ]}
    ],
    tips: [
      "Leve balde e comida extra: os Ashen Lords usam fogo.",
      "Com tripulação pequena, considere se aliar a outro navio (aliança divide o ouro e reduz o risco).",
      "Venda em lotes. Um cofre de Fortune afundado é muito prejuízo."
    ],
    related: ["skeleton-fort", "ashen-winds", "reaper-fortress", "athenas-fortune"],
    src: ["Fort of Fortune", "Encounters"]
  },
  {
    id: "reaper-fortress", cat: "eventos", sub: "ceu",
    title: "Reaper Fortress", pt: "Fortaleza do Ceifador",
    img: "reaper-fortress", imgCap: "Arte promocional do evento",
    sky: "Caveira cinza-escura de chapéu, olhos vermelhos, mesmo som de trompa do Fort of Fortune",
    summary: "Forte sitiado pela Dark Brethren: esqueletos, fantasmas e navios fantasma ao mesmo tempo.",
    info: [
      ["Tipo", "Evento mundial (raid)"],
      ["Sinal no céu", "Caveira de chapéu com olhos vermelhos"],
      ["Onde", "Ilhas-fortaleza"],
      ["Chefe especial", "Master of Arms (derruba a Skull of Arms)"],
      ["Sob demanda", "“A Raid on a Reaper Fortress” (só Athena's Fortune)"]
    ],
    body: [
      { h: "Como funciona", p: [
        "Navios fantasma da Dark Brethren bombardeiam o forte enquanto ondas de phantoms atacam os jogadores **e** os esqueletos defensores (Order of Bone and Blade, Shadow e Obsidian).",
        "Uma das ondas traz o Master of Arms, que derruba a Skull of Arms. Ela abre o Weapon Cache do forte."
      ]},
      { h: "Recompensa", p: [
        "O cofre tem tesouros valorizados pelos [[reapers-bones]] e pela Smugglers' League."
      ]},
      { h: "🧭 O que tem no Weapon Cache", p: ["Aberto com a Skull of Arms do Master of Arms:"], list: [
        "Firebomb Crate, Storage Crate (balas, pranchas e comida) e Storage Crate de munição especial (Bone Callers, Firebombs e Blunderbombs)",
        "Cannonball Crate of the Damned, Horn of Fair Winds, Skull of Siren Sorrow e Obsidian Ashen Winds Skull",
        "No forte que surge sozinho (emergente): também Cannon of Rage e Trident of Dark Tides"
      ]}
    ],
    tips: [
      "Deixe phantoms e esqueletos brigarem entre si e limpe o que sobrar.",
      "Os navios fantasma voltam de tempos em tempos: mantenha alguém de olho no navio."
    ],
    related: ["skeleton-fort", "fort-of-fortune", "reapers-bones"],
    src: ["Reaper Fortress (World Event)", "Encounters"], conf: "verificar"
  },
  {
    id: "skeleton-fleet", cat: "eventos", sub: "ceu",
    title: "Skeleton Fleet", pt: "Frota Esqueleto", aka: ["frota", "nuvem de navio"],
    img: "skeleton-fleet", imgCap: "Nuvem em forma de galeão",
    sky: "Nuvem cinza em forma de galeão",
    summary: "Três ondas de navios esqueleto no mar aberto. O último navio traz o capitão e muito loot.",
    info: [
      ["Tipo", "Evento mundial"],
      ["Sinal no céu", "Galeão cinza de nuvem"],
      ["Onde", "Mar aberto, geralmente no centro do mapa"],
      ["Duração", "~30 min se ninguém ativar"],
      ["Ondas", "3 ondas de 1–2 navios"],
      ["Sob demanda", "“A Battle with a Skeleton Fleet” (Captain's Table)"]
    ],
    specs: [["Ao mesmo tempo", "1 evento mundial por servidor"], ["Nuvem some em", "~30 min se ninguém ativar"], ["Ondas", "3"], ["Navios por onda", "1–2"]],
    body: [
      { h: "Como funciona", p: [
        "O evento começa quando um navio entra na área da nuvem. Surgem três ondas de 1–2 [[skeleton-ship|navios esqueleto]], e a nuvem passa a soltar raios brancos de onde seriam os canhões.",
        "Na última onda, um dos navios tem um Skeleton Captain a bordo."
      ]},
      { h: "Recompensa", p: [
        "Cada navio comum dá o loot normal de navio esqueleto. O navio do capitão costuma deixar:"
      ], list: [
        "8 Skeleton Captain's Chests e 6 Skeleton Captain's Skulls",
        "1 [[ritual-skull]] (abre o [[fort-of-the-damned]])",
        "2 Ashen Chests e 2 Ashen Keys",
        "+ o loot de um navio esqueleto comum"
      ]}
    ],
    tips: [
      "Não pare pra pegar loot entre as ondas: a próxima surge logo em seguida.",
      "Atire na linha d'água. Furos baixos enchem o navio mais rápido.",
      "Depois do evento você está no mar aberto, o lugar preferido do [[kraken]]. Vá para perto de uma ilha.",
      "Variante vermelha: [[fleet-of-fortune]]."
    ],
    related: ["fleet-of-fortune", "skeleton-ship", "ritual-skull", "kraken"],
    src: ["Skeleton Fleet", "Encounters"]
  },
  {
    id: "fleet-of-fortune", cat: "eventos", sub: "ceu",
    title: "Fleet of Fortune", pt: "Frota da Fortuna",
    img: "fleet-of-fortune", imgCap: "Galeão vermelho brilhante",
    sky: "Galeão de nuvem vermelho e brilhante",
    summary: "Skeleton Fleet mais difícil. O navio final derruba o Chest of Fortune.",
    info: [
      ["Tipo", "Evento mundial"],
      ["Sinal no céu", "Galeão vermelho brilhante"],
      ["Onde", "Centro do mapa"],
      ["Recompensa especial", "Chest of Fortune"],
      ["Sob demanda", "Não existe"]
    ],
    body: [
      { h: "Como funciona", p: [
        "Igual à [[skeleton-fleet]], com navios mais resistentes. O último navio derruba o **Chest of Fortune**, um dos baús mais valiosos do jogo."
      ]},
      { h: "🧭 Recompensa", p: ["Os navios comuns dão o loot normal de [[skeleton-ship|navio esqueleto]] (até 12 itens cada). O navio do capitão deixa:"], list: [
        "1 **Chest of Fortune**", "1 [[ritual-skull]]", "2 Ashen Keys e 2 Ashen Chests", "8 Skeleton Captain's Chests e 6 Skeleton Captain's Skulls",
        "+ o loot de um navio esqueleto comum"
      ]}, { p: ["Os navios afundando ainda andam um pouco e podem bater nas rochas: marque onde cada um afundou para não perder loot."] }
    ],
    tips: [
      "Leve balas de corrente para derrubar o mastro dos esqueletos e escolher a distância.",
      "O Chest of Fortune vale muito: venda assim que puder."
    ],
    related: ["skeleton-fleet", "skeleton-ship", "athenas-fortune"],
    src: ["Fleet of Fortune", "Encounters"]
  },
  {
    id: "ghost-fleet", cat: "eventos", sub: "ceu",
    title: "Ghost Fleet", pt: "Frota Fantasma", aka: ["burning blade armada", "tornado verde"],
    img: "ghost-fleet", imgCap: "Tornado verde e fino",
    sky: "Tornado verde e fino girando sobre uma ilha",
    summary: "Flameheart manda uma frota de navios fantasma contra uma ilha grande. No fim vem o Burning Blade.",
    info: [
      ["Tipo", "Evento mundial"],
      ["Sinal no céu", "Tornado verde e **fino**"],
      ["Onde", "Ilhas grandes das 3 regiões principais"],
      ["Ondas", "4 (2 de navios comuns + 2 de capitães)"],
      ["Sob demanda", "“A Battle with the Burning Blade's Armada”"]
    ],
    body: [
      { h: "Como funciona", p: [
        "Captain Flameheart provoca a tripulação durante todo o evento. As ondas são:"
      ], list: [
        "**Ondas de navios comuns:** vários navios fantasma frágeis para afundar.",
        "**Onda de capitães:** dois navios com as Sails of the Ashen Dragon.",
        "**Onda final:** a nau de Flameheart, o Burning Blade."
      ]},
      { h: "Recompensa", p: [
        "Tesouros fantasmagóricos, uma Captain Skull of the Damned garantida e um Cannonball Crate of the Damned com Ghostly Cannonballs, as balas que atravessam o casco e acertam quem está dentro."
      ]},
      { h: "Não confunda", p: [
        "O tornado da [[legend-of-the-veil]] é **mais grosso**. O da Ghost Fleet é bem fino. Já o tornado vermelho é o [[ashen-winds]]."
      ]},
      { h: "🧭 Ondas e números", list: [
        "**1ª e 3ª onda:** 7 navios fantasma comuns cada. Cada um cai com **3 tiros** de qualquer bala. Alguns largam Storage Crates of the Damned (balas, pranchas e frutas).",
        "**2ª onda:** dois navios-capitão com as velas do Ashen Dragon, **10 tiros** cada. Cada um deixa 7–9 tesouros fantasmagóricos.",
        "**Onda final:** o [[burning-blade]] fantasma com dois Ashen Dragons. Só o Burning Blade precisa cair (**24 tiros**). Ele deixa 15 tesouros fantasmagóricos, 1 Captain Skull of the Damned e 1 Cannonball Crate of the Damned.",
        "Navio fantasma que atravessa o seu causa muito dano no casco, mas não fere a tripulação. Atrás deles ficam minas fantasmas."
      ]}
    ],
    tips: [
      "Navios fantasma afundam por dano total, não por furos: mantenha distância e acerte o casco sem parar.",
      "Não precisa reparar furo de navio fantasma, só os seus. Foque em atirar."
    ],
    related: ["burning-blade", "ashen-winds", "legend-of-the-veil", "sea-forts"],
    src: ["Ghost Fleet", "Encounters"], conf: "verificar"
  },
  {
    id: "ashen-winds", cat: "eventos", sub: "ceu",
    title: "Ashen Winds", pt: "Ventos de Cinzas", aka: ["ashen lords", "tornado vermelho", "lordes das cinzas"],
    img: "ashen-winds", imgCap: "Os quatro Ashen Lords", cloud: "ashen-winds-cloud",
    sky: "Tornado vermelho e flamejante no horizonte",
    summary: "Esqueletos invocam um Ashen Lord numa ilha. Luta em 3 fases contra um chefe que usa fogo.",
    info: [
      ["Tipo", "Evento mundial"],
      ["Sinal no céu", "Tornado vermelho de fogo"],
      ["Onde", "Ilhas grandes das 3 regiões principais"],
      ["Chefes", "Red Ruth, Old Horatio, Warden Chi ou Captain Grimm"],
      ["Sob demanda", "“A Duel with an Ashen Lord”"]
    ],
    body: [
      { h: "Como funciona", p: [
        "O tornado marca um ritual de Ashen Skeletons liderado por Flameheart. Quando o ritual termina, um dos quatro Ashen Lords aparece. A luta tem três fases, e o chefe ganha ataques de fogo mais fortes a cada fase."
      ]},
      { h: "Recompensa", list: [
        "**Ashen Winds Skull**: pode ser vendida para a [[order-of-souls]] (ou [[reapers-bones]]) ou usada como lança-chamas.",
        "15 tesouros na versão Devil's Roar (Ashen)."
      ]},
      { h: "🧭 O que cai do Ashen Lord", list: [
        "Garantidos: **Ashen Winds Skull**, **Chest of Rage** e [[ritual-skull]].",
        "Mais ~15 tesouros Ashen e da Devil's Roar, que sobem do chão por gêiseres: baús Ashen, artefatos, caveiras, caixas de mercadoria, um Collector's Chest e um Ashen Chest destrancado.",
        "Sob demanda: a Raid Voyage “A Duel with an Ashen Lord” coloca o chefe só para a sua tripulação (sem a nuvem)."
      ]}
    ],
    tips: [
      "Use pedras e paredes como cobertura contra as bolas de fogo.",
      "Tenha um balde à mão se o navio estiver perto: o fogo se espalha.",
      "A caveira lança-chamas funciona contra jogadores. Cuidado ao carregá-la pelo navio."
    ],
    related: ["fort-of-fortune", "ghost-fleet", "burning-blade", "order-of-souls"],
    src: ["Ashen Winds (World Event)", "Encounters"]
  },
  {
    id: "burning-blade", cat: "eventos", sub: "ceu",
    title: "Burning Blade", pt: "Lâmina Ardente", aka: ["flameheart", "navio do flameheart", "lamina das almas", "blade of souls", "espada", "ritual", "rituais"],
    img: "burning-blade", imgCap: "O navio de Flameheart", cloud: "burning-blade-cloud",
    sky: "Feixe giratório vermelho-alaranjado saindo do mastro central",
    summary: "O navio de Flameheart. Afunde e pegue a Blade of Souls, ou tome o navio e faça rituais nos Skeleton Camps: cada ritual vale 26.000 de ouro.",
    info: [
      ["Tipo", "Evento mundial / navio"],
      ["Sinal no céu", "Feixe de fogo giratório"],
      ["Canhões", "10 (5 por lado) + Ashen Roar"],
      ["Tripulação", "Obsidian Skeletons (100 HP, renascem)"],
      ["Ritual", "**+26.000** de ouro cada"],
      ["Onde fazer rituais", "6 [[skeleton-camps]]"],
      ["Devolver em", "Reaper's Hideout"]
    ],
    specs: [
      ["Afunda", "Enche de água na **metade** da velocidade de um [[galleon|Galleon]]"],
      ["Fogo", "Imune (mas explosivos e balas amaldiçoadas funcionam)"],
      ["Mastros", "Só caem com jogadores no comando: 2 chainshots (ou 1 chainshot + 1 bala)"],
      ["Derrotado (IA)", "Fica boiando até **10 min** antes de afundar"],
      ["Ashen Roar", "Duas bolas de fogo para a frente, recarga de **2 min**, uso infinito"],
      ["Estoque a bordo", "~88 comida, ~284 balas, ~160 pranchas (estimativa da wiki)"],
      ["Botes", "Leva 2 na popa"]
    ],
    body: [
      { h: "Como funciona", p: [
        "O navio navega sozinho de [[skeleton-camps|Skeleton Camp]] em Skeleton Camp, tripulado por Obsidian Skeletons. Ele só ataca se você **chegar muito perto** ou **atirar nele**. Os esqueletos tampam furos rápido, mas não tiram água. Eles usam Bone Callers, Firebombs e o **Ashen Roar**.",
        "Com bastante água no porão, o navio solta um pulso laranja: está derrotado. A partir daí você tem 10 minutos para escolher entre os dois caminhos abaixo."
      ]},
      { h: "Caminho 1: afundar (a espada)", p: [
        "Continue atirando até ele afundar. Sai o loot de baixo do convés e a **Blade of Souls** (a espada) é garantida. Se jogadores estavam no comando, ainda cai uma Broken Emissary Flag da [[reapers-bones]]."
      ]},
      { h: "Caminho 2: jurar lealdade (o navio)", list: [
        "Com o navio derrotado, a **maioria** da tripulação segura Interagir na Quest Table da cabine do capitão e jura lealdade a Flameheart.",
        "O seu navio antigo **afunda** (scuttle). O Burning Blade volta inteiro, sem água, e vira automaticamente um emissário da [[reapers-bones]] grau 1. Alianças são desfeitas.",
        "Enquanto estiver nele, não dá para começar viagens nem [[lorotas-como-funciona|lorotas]]. Outras tripulações não podem jurar lealdade a ele, só afundá-lo.",
        "Os Obsidian Skeletons continuam a bordo: atiram e consertam sozinhos, com munição e pranchas infinitas. Mas **não** tiram água, não erguem mastro, não mexem nas velas nem no leme. Isso é com vocês. Eles renascem um número limitado de vezes."
      ]},
      { h: "Rituais nos Skeleton Camps", p: [
        "Com o navio, a tripulação faz rituais nos seis [[skeleton-camps]]. Cada ritual completo **soma 26.000 de ouro** ao navio e **repõe** os Obsidian Skeletons. Não há limite de rituais. O total aparece em qualquer mesa de mapa e na Captain's Table do navio."
      ], table: { head: ["Skeleton Camp", "Coordenada", "Região"], rows: [
        ["Picaroon Palms", "I-4", "Shores of Plenty"], ["Lagoon of Whispers", "D-12", "Shores of Plenty"],
        ["Blind Man's Lagoon", "N-6", "The Wilds"], ["Shiver Retreat", "Q-11", "The Wilds"],
        ["Lookout Point", "I-20", "Ancient Isles"], ["Barnacle Cay", "O-15", "Ancient Isles"]
      ]}},
      { h: "Como fazer o ritual", list: [
        "Acenda as **duas lanternas** dos lados da porta da torre e desça até o Ancient Temple (escada ou alçapão da alavanca).",
        "Acenda o **Stargazer** com a sua lanterna. Use o Stargazer junto com o **Skyturner** (gira o céu) para ligar as estrelas e formar as **três constelações** mostradas sobre a cripta.",
        "Como tripulação do Burning Blade **não vêm ondas**: a cripta abre direto. Acenda as **quatro tochas** nos cantos da mesa do ritual e segure Interagir.",
        "As constelações sobre os quatro **Ancient Stone Coffers** abrem cofres menores, com 3 pilhas de ouro cada (até ~15.000). Valem para qualquer tripulação."
      ]},
      { h: "Quanto vale", p: [
        "Valores base da wiki, sem bônus de emissário. A espada vale **metade** do navio porque herda os rituais que o navio tinha quando afundou."
      ], table: { head: ["Rituais", "Devolver o navio", "Vender a Blade of Souls"], rows: [
        ["0", "14.000", "10.000"], ["1", "26.000", "13.000"], ["2", "52.000", "26.000"], ["3", "78.000", "39.000"],
        ["4", "104.000", "52.000"], ["5", "130.000", "65.000"], ["10", "260.000", "130.000"]
      ]}},
      { h: "A espada: Blade of Souls", list: [
        "Sai **sempre** que o Burning Blade afunda, seja com esqueletos ou com jogadores no comando. Ela carrega os rituais do navio: afundar um Burning Blade de jogadores com muitos rituais dá uma espada muito valiosa.",
        "A espada **não faz rituais** sozinha. Para ela valer mais, os rituais precisam ter sido feitos com o navio antes de ele afundar.",
        "Funciona como um cutlass: dá para correr com ela, golpe de 45, combo de 3 × 45 e investida (segurar o ataque) de 90, que não dá para bloquear. Cada acerto **põe fogo** no alvo.",
        "Não dá para guardar no inventário, só carregar e largar. Fica marcada em **todas** as mesas de mapa e solta um feixe laranja: todo mundo sabe onde ela está.",
        "Venda para qualquer companhia com o emissário dela hasteado, ou para a [[reapers-bones]] sem emissário. Se você estava no comando do Burning Blade, só a [[reapers-bones]] compra, no Reaper's Hideout."
      ]},
      { h: "Devolver o navio", list: [
        "Leve o Burning Blade até Captain Flameheart no **Reaper's Hideout**. A maioria da tripulação precisa votar.",
        "Não dá para devolver em combate nem com navio rival por perto. Se o navio se afastar da ilha, o voto é zerado.",
        "Você recebe ouro e reputação da [[reapers-bones]] pelos rituais. O navio é afundado e uma sereia leva todos ao navio antigo, que reaparece em outra ilha.",
        "Devolver o navio **não vende** o tesouro a bordo. Venda tudo antes, aproveitando o emissário da Reaper's Bones."
      ]},
      { h: "Tesouro a bordo", p: ["Fica no convés de baixo e pode ser pego sem afundar o navio:"], list: [
        "1 Ashen Chest of Legends ou Chest of Ancient Tributes", "1–2 Humble Gifts e 1–2 Generous Gifts", "1 Obsidian Ashen Winds Skull",
        "1 Ashen Captain's Chest e 1 Ashen Marauder's Chest", "3 Magma's Grails", "2 Storage Crates"
      ]}
    ],
    tips: [
      "Antes de jurar lealdade, venda ou leve o loot do seu navio: ele **afunda** na hora.",
      "Faça os rituais em sequência: 4 seguidos contam para a condecoração [[k:feeding-the-fire|Feeding the Fire]].",
      "Navegar o Burning Blade chama atenção: o valor dele aparece no mapa. Devolva quando achar que já arriscou o bastante.",
      "Vai caçar um Burning Blade de jogadores? Use explosivos e balas amaldiçoadas (fogo não funciona) e derrube os mastros com chainshot.",
      "Os Obsidian Skeletons renascem: limpe rápido e tome o leme antes de jurar lealdade."
    ],
    related: ["skeleton-camps", "orb-of-secrets", "ghost-fleet", "ashen-winds", "reapers-bones"],
    src: ["Burning Blade (World Event)", "Blade of Souls", "Skeleton Camps", "Encounters"]
  },
  {
    id: "fort-of-the-damned", cat: "eventos", sub: "ceu",
    title: "Fort of the Damned", pt: "Forte dos Malditos", aka: ["fotd", "chamas do destino", "flames of fate"],
    img: "fort-of-the-damned", imgCap: "A caveira do raid sobre o forte", cloud: "fort-of-the-damned-cloud",
    sky: "Enorme caveira de olhos vermelhos sobre o forte",
    summary: "Raid que você mesmo ativa com as 6 Chamas do Destino e uma Ritual Skull. Paga para todas as facções.",
    info: [
      ["Tipo", "Raid (ativada pelos jogadores)"],
      ["Sinal no céu", "Caveira gigante de olhos vermelhos"],
      ["Onde", "The Ancient Isles, **L-14**"],
      ["Ondas", "12 de Shadow of Fate + chefe"],
      ["Chefe", "Ghost of Graymarrow"],
      ["Pode coexistir", "Sim, com outros eventos mundiais"]
    ],
    body: [
      { h: "Como ativar", p: [
        "Acenda as lanternas das 6 estátuas do Ferryman dentro do forte, cada uma com a cor certa de **Flame of Fate**. As chamas são pegas no [[ferry-of-the-damned]] depois de morrer do jeito certo:"
      ], table: {
        head: ["Chama", "Como morrer para conseguir"],
        rows: [
          ["⚪ Branca (Treacherous Weather)", "Raio ou choque da enguia Ocean Crawler"],
          ["🩷 Rosa (Embattled Souls)", "Morto por jogador de outra tripulação"],
          ["🔵 Azul (Lost Seafarers)", "Tubarão, [[megalodon]] ou [[sirens|sereia]]"],
          ["🟢 Verde (Cursed Bones)", "Esqueleto, [[ocean-crawlers|Ocean Crawler]] ou phantom"],
          ["🔴 Vermelha (Burning Hearts)", "Fogo, pedra de vulcão ou lava ([[volcanoes]])"],
          ["🟣 Roxa (the Viper)", "Veneno: cobra, Venomball, tinta do [[kraken]]"]
        ]
      }},
      { h: "", p: [
        "Depois de acender todas, a jaula abre. Coloque uma [[ritual-skull]] (ou a Skull of Destiny) no esqueleto sem cabeça para começar."
      ]},
      { h: "Recompensa", list: [
        "2 itens do Reaper's Chest",
        "4 Stronghold Skulls",
        "1 [[chest-of-legends]]",
        "1 baú de gemas e 4 gemas",
        "4 Stronghold Gunpowder Barrels",
        "2 Crates of Ancient Bone Dust"
      ]}
    ],
    tips: [
      "Depois que uma estátua está acesa, dá para copiar a chama dela com a lanterna. Basta uma pessoa por cor.",
      "O forte não tem canhões, mas tem muito barril de pólvora: ótimo para explodir navio inimigo que encostar.",
      "Junte as Ritual Skulls de [[skeleton-fleet|Skeleton Fleets]] para ter sempre uma de reserva."
    ],
    related: ["ritual-skull", "ferry-of-the-damned", "skeleton-fort", "skeleton-fleet"],
    src: ["Fort of the Damned (Raid)", "Encounters"]
  },
  {
    id: "legend-of-the-veil", cat: "eventos", sub: "ceu",
    title: "Legend of the Veil", pt: "Lenda do Véu",
    img: "legend-of-the-veil", imgCap: "Capítulo final da viagem",
    sky: "Tornado **grosso** (o da Ghost Fleet é fino)",
    summary: "Viagem de Athena só para Pirate Legends: três capítulos atrás das Veil Stones.",
    info: [
      ["Tipo", "Raid / viagem de [[athenas-fortune]]"],
      ["Sinal no céu", "Tornado grosso"],
      ["Requisito", "Ser Pirate Legend"],
      ["Capítulos", "3"]
    ],
    body: [
      { h: "Como funciona", p: [
        "Nesta viagem de Athena's Fortune você encontra o Pirate Lord e ajuda a recuperar as Veil Stones do Veil of the Ancients. Tem trechos de navegação e de mergulho."
      ]},
      { h: "Não confunda", p: [
        "O tornado dessa viagem costuma ser confundido com o da [[ghost-fleet]]. O da Veil é bem mais grosso."
      ]},
      { h: "🧭 Recompensa", p: ["Cada capítulo dá tesouro de alto valor e de [[athenas-fortune]]. A maior parte fica na entrada da Ghost Garrison central, no fim do último capítulo:"], list: [
        "1 [[chest-of-legends]]", "1 Ancient Chest com 1 Veil Stone e 2 tesouros da Athena's Fortune", "3 tesouros da Athena's Fortune",
        "20–30 Chests, Skulls e Ashes of the Damned (mistura aleatória)"
      ]}
    ],
    tips: ["Tornado fino = Ghost Fleet. Tornado grosso = Legend of the Veil. Tornado vermelho = [[ashen-winds]]."],
    related: ["athenas-fortune", "ghost-fleet"],
    src: ["Legend of the Veil", "Encounters"]
  },

  /* ======================= ENCONTROS NO MAR ======================= */
  {
    id: "skeleton-ship", cat: "eventos", sub: "mar",
    title: "Skeleton Ship", pt: "Navio Esqueleto", aka: ["skeleton sloop", "skeleton galleon", "galeão esqueleto"],
    img: "skeleton-ship", imgCap: "Navios esqueleto",
    summary: "Sloops e galeões tripulados por esqueletos. Aparecem do nada ou rondando ilhas.",
    info: [
      ["Tipo", "Encontro emergente"],
      ["Como reconhecer", "Velas rasgadas, lanternas verdes e azuis, carranca Bone Crusher"],
      ["Munição", "Cursed Cannonballs (verdes ou roxas)"],
      ["Loot", "3–12 tesouros ao afundar"]
    ],
    body: [
      { h: "Como funciona", p: [
        "Podem aparecer rondando de ilha em ilha ou surgir de repente ao lado do seu navio. Alguns atacam na hora. Outros só atacam se você chegar perto ou atirar.",
        "Pela luneta, um navio esqueleto tem um som próprio, diferente de navio de jogador.",
        "Os esqueletos tampam furos com pranchas e apagam fogo, mas **não tiram água**. Furos baixos acabam com eles."
      ]},
      { h: "Tipos", table: {
        head: ["Navio", "Canhões", "Observação"],
        rows: [
          ["Skeleton Sloop", "2 por lado", "O mais comum contra sloops"],
          ["Skeleton Galleon", "4 por lado", "Não fique de lado pra ele"]
        ]
      }},
      { h: "Recompensa", p: [
        "Ao afundar, 3–12 tesouros sobem à superfície, com chance alta de loot de esqueleto. Às vezes vem uma [[ritual-skull]]."
      ]}
    ],
    tips: [
      "Atire na linha d'água: furos baixos enchem mais rápido.",
      "Contra galeão, chegue pela proa ou popa, longe dos canhões laterais.",
      "Abordar e matar os esqueletos para o reparo deles.",
      "Fazem parte da [[skeleton-fleet]] e da [[fleet-of-fortune]]."
    ],
    related: ["skeleton-fleet", "fleet-of-fortune", "megalodon", "kraken"],
    src: ["Skeleton Ship", "Encounters"], conf: "verificar"
  },
  {
    id: "megalodon", cat: "eventos", sub: "mar",
    title: "Megalodon", pt: "Megalodon", aka: ["meg", "tubarão gigante", "shrouded ghost"],
    img: "megalodon", imgCap: "Megalodon atacando um navio",
    summary: "Tubarão do tamanho de um sloop que caça navios no mar aberto. Sete espécies, uma delas raríssima.",
    info: [
      ["Tipo", "Criatura / encontro emergente"],
      ["Onde", "Mar aberto"],
      ["Aviso", "Música tensa de violinos"],
      ["Tiros para matar", "Sloop 10–13 · Brig 15–18 · Galeão 30–32"],
      ["Loot", "4–6 carnes + 5–12 tesouros"]
    ],
    specs: [["Balas para matar", "Sloop 10–13 · Brig 15–18 · Galeão 30–32"], ["Ancient Megalodon", "Vida escala com a tripulação"], ["Feared Redmaw", "~70 balas (sloop solo) · ~100 (dupla)"], ["Furos por mordida", "1 a 5, conforme o navio"]],
    body: [
      { h: "Como funciona", p: [
        "Começa com a música do Megalodon. Ele sobe do fundo atrás do navio e fica rondando. De vez em quando dá uma investida e morde o casco, abrindo de 1 a 5 furos dependendo do navio.",
        "Se o navio chegar perto de uma ilha, outpost, seapost ou [[shipwrecks|naufrágio]], o Megalodon desiste e fica esperando onde apareceu."
      ]},
      { h: "Espécies", gallery: [
        { img: "meg-hungering-one", cap: "**Hungering One**: azul, olhos verdes" },
        { img: "meg-crested-queen", cap: "**Crested Queen**: roxo-escuro" },
        { img: "meg-shadowmaw", cap: "**Shadowmaw**: cinza-escuro, barbatanas vermelhas" },
        { img: "meg-ancient-terror", cap: "**Ancient Terror**: amarelo-musgo" },
        { img: "meg-shrouded-ghost", cap: "**Shrouded Ghost**: branco-pérola, barbatana pêssego. **Raríssimo**, tem música própria" },
        { img: "meg-feared-redmaw", cap: "**Feared Redmaw** (Ancient): em chamas" },
        { img: "meg-barnacled-dread", cap: "**Barnacled Dread** (Ancient): armadura de rocha e coral" }
      ]},
      { h: "Ancient Megalodons", p: [
        "Os dois Ancients aparecem marcados no Map Table para quem chega ao Grau V de emissário do [[hunters-call]]. Eles são bem mais resistentes e têm habilidades próprias."
      ]},
      { h: "🧭 Recompensa", p: ["Qualquer Megalodon comum deixa, onde morreu:"], list: [
        "4–6 pedaços de carne de Megalodon",
        "5–12 tesouros aleatórios: caixas e pacotes do Hunter's Call, baús comuns, Ashen e amaldiçoados, Skeleton Captain's Chests e Skulls, itens Stronghold, artefatos, Mermaid Gems e Collector's Chests",
        "Só no encontro que surge sozinho: 0–2 Pristine Boar Tusks e 0–2 Pristine Megalodon Scales",
        "Navegando como emissário de uma companhia (menos Reaper's Bones), matar o Megalodon também sobe o grau do emissário."
      ]}
    ],
    tips: [
      "Mire nos olhos e na boca com o canhão.",
      "Repare rápido: as mordidas abrem furos grandes.",
      "Carne de Megalodon cozida vale 450 de ouro no [[hunters-call]]. Veja os tempos na [[cozinha]].",
      "À noite o Shrouded Ghost parece escuro. Olhe a barbatana cor de pêssego."
    ],
    related: ["kraken", "hunters-call", "skeleton-ship", "shipwrecks"],
    src: ["Megalodon", "Shrouded Ghost", "Encounters"]
  },
  {
    id: "kraken", cat: "eventos", sub: "mar",
    title: "Kraken", pt: "Kraken", aka: ["lula gigante", "tentáculos"],
    img: "kraken", imgCap: "Tentáculos do Kraken",
    summary: "Monstro de tentáculos que ataca navios no mar aberto logo depois que um evento mundial termina.",
    info: [
      ["Tipo", "Encontro (conta como evento mundial)"],
      ["Aviso", "Som sinistro + água preta de tinta"],
      ["Tentáculos", "Sloop 2–3 · Brig 5–6 · Galeão 7–8"],
      ["Loot", "1 carne + 1–2 tesouros por tentáculo"]
    ],
    specs: [["Quantos por servidor", "1"], ["Quando pode aparecer", "Sem outro evento mundial ativo"], ["Onde", "Mar aberto, longe de ilhas"], ["Chance (servidor cheio)", "1 em 5 de ser o seu navio"], ["Tentáculos para ir embora", "Sloop 2–3 · Brig 5–6 · Galeão 7–8"], ["Carne cozida", "Cura 100% + regeneração"], ["Tempo de cozimento", "2 min (ver [[cozinha]])"]],
    body: [
      { h: "Quando aparece", p: [
        "Só aparece quando nenhum outro evento mundial está ativo, logo depois que um termina. Não tem nuvem. Tudo indica que ele prefere navios com muito tesouro, como quem acabou de fazer um [[skeleton-fort]] ou uma [[skeleton-fleet]]."
      ]},
      { h: "Como funciona", p: [
        "A água em volta do navio fica preta de tinta e os tentáculos aparecem. Eles batem no casco e agarram o navio ou a tripulação. Para ele ir embora, mate o número de tentáculos que corresponde ao tamanho do navio. Outra saída é sair da área de tinta."
      ]},
      { h: "Como evitar", p: [
        "O Kraken **não ataca** navio que esteja perto de ilha, seapost ou [[shipwrecks|naufrágio]]. Depois de um evento, fique perto de terra até o próximo começar."
      ]},
      { h: "🧭 Recompensa", p: ["Onde cada tentáculo morre, pássaros marcam o loot, que pode ser pego antes do fim da luta. Cada tentáculo deixa:"], list: [
        "1 pedaço de carne de Kraken (cozinhe: ver [[cozinha]])",
        "1–2 tesouros de quase qualquer tipo (baús, artefatos, caveiras, Mermaid Gems, caixas de mercadoria, garrafas). Nunca Chest of Legends."
      ]}
    ],
    tips: [
      "Atire nos tentáculos que estão segurando o navio.",
      "Se for puxado, ataque o tentáculo com a espada.",
      "Morrer na tinta dá a chama roxa do [[fort-of-the-damned]]."
    ],
    related: ["megalodon", "skeleton-fleet", "skeleton-fort", "shipwrecks"],
    src: ["Kraken", "Encounters"]
  },
  {
    id: "storms", cat: "eventos", sub: "mar",
    title: "Tempestade", pt: "Storm", aka: ["storm", "tempestade", "raio"],
    img: "storms", imgCap: "Nuvem de tempestade no horizonte",
    summary: "Sempre existe uma tempestade rondando o mapa: chuva, ondas, vento forte e raios.",
    info: [
      ["Tipo", "Clima / perigo"],
      ["Como ver", "Nuvem escura enorme, visível de longe"],
      ["Exclusivo", "Stormfish (só no centro da tempestade)"]
    ],
    specs: [["Quantas", "1, no mesmo lugar em todos os servidores"], ["Regiões", "Wilds, Ancient Isles, Shores of Plenty"], ["Nunca vai", "Devil's Roar"], ["Volta completa", "~250 dias do jogo (4 dias e 4 h reais)"]],
    body: [
      { h: "Como funciona", p: [
        "A borda é tempestade leve e o centro é tempestade pesada. Tem chuva, ondas altas, vento forte e raios que causam dano e incendeiam o navio.",
        "A chuva também enche o navio de água aos poucos."
      ]}
    ],
    tips: [
      "Leve balde: a chuva enche o porão.",
      "Morrer por raio dá a chama branca do [[fort-of-the-damned]].",
      "Fugir pela tempestade pode despistar quem está te perseguindo, mas o risco é alto."
    ],
    related: ["volcanoes", "kraken"],
    src: ["Storms", "Hazards"]
  },

  /* ======================= EVENTOS DE ILHA E MAPA ======================= */
  {
    id: "sea-forts", cat: "eventos", sub: "ilha",
    title: "Sea Forts", pt: "Fortes Marinhos", aka: ["sea fort", "forte de pedra", "phantoms"],
    img: "sea-forts", imgCap: "Um Sea Fort",
    summary: "Fortes de pedra no meio do mar, guardados por phantoms. Sempre ativos, bons para grupos pequenos.",
    info: [
      ["Tipo", "Local / raid permanente"],
      ["Quantidade", "6 (2 em cada região, menos Devil's Roar)"],
      ["Como saber se está ativo", "Bandeira hasteada, luzes fantasmagóricas e música"],
      ["Ondas", "8 de phantoms + Captain of the Fortress"]
    ],
    body: [
      { h: "Como funciona", p: [
        "Sempre ativos, a menos que alguém tenha acabado de limpá-los. Ao chegar, canhões operados por phantoms atiram no seu navio. Lá dentro são 8 ondas curtas de phantoms (55 HP cada), e o sino toca a cada nova onda.",
        "A última onda traz o **Captain of the Fortress**, que derruba a Fortress Treasury Key. Ela abre o cofre no andar de baixo."
      ]},
      { h: "Extras", list: [
        "Armários, caixas e baús pelo forte podem ter pequenos tesouros.",
        "Uma **Store Room Key** fica escondida no forte e abre a sala de cima.",
        "Fogão que cozinha 4 itens de uma vez.",
        "Barris com 50 balas de canhão e ~15 pranchas cada."
      ]},
      { h: "🧭 Recompensa", p: ["Três lugares com tesouro: a **Treasury** (aberta com a Fortress Treasury Key do capitão), o **Store Room** (Store Room Key escondida) e os **esconderijos secretos** espalhados. Tudo junto vale entre **15.000 e 25.000** de ouro sem emissário."], list: [
        "Também tem 3–6 barris de pólvora e um baú vazio para carregar loot."
      ]}
    ],
    tips: [
      "Ótimo para sloop: tem pouco risco e reabastece o navio.",
      "Procure a Store Room Key antes de ir embora.",
      "O forte só volta a ficar ativo quando todos os navios saírem da área (~2 quadrados do mapa)."
    ],
    related: ["skeleton-camps", "ghost-fleet", "vaults"],
    src: ["Sea Forts"]
  },
  {
    id: "skeleton-camps", cat: "eventos", sub: "ilha",
    title: "Skeleton Camps", pt: "Acampamentos Esqueleto", aka: ["camp", "templo antigo", "constelação"],
    img: "skeleton-camps", imgCap: "Um Skeleton Camp",
    summary: "Ilhas pequenas fortificadas com um templo embaixo. Resolva a constelação, vença as ondas e decida o ritual.",
    info: [
      ["Tipo", "Local / raid permanente"],
      ["Quantidade", "6 (2 por região, nenhum na Devil's Roar)"],
      ["Como saber se está ativo", "Fumaça subindo da torre"],
      ["Chefe", "Raider of Secrets"],
      ["Ligado a", "[[burning-blade]]"]
    ],
    body: [
      { h: "Como funciona", list: [
        "Acenda as duas lanternas da porta da torre e desça até o Ancient Temple.",
        "Acenda o **Stargazer** com a lanterna. Use o Stargazer e o **Skyturner** para ligar as constelações no teto.",
        "As constelações sobre os Stone Coffers abrem baús menores.",
        "Alinhando as três constelações da cripta, começam ondas de Obsidian Skeletons. A última traz o Raider of Secrets.",
        "Na cripta fica a [[orb-of-secrets]]: com ela você **para** o ritual ou, se estiver navegando o [[burning-blade]], **completa** o ritual e ganha Ancient Knowledge."
      ]},
      { h: "Onde ficam", table: { head: ["Skeleton Camp", "Coordenada", "Região"], rows: [
        ["Picaroon Palms", "I-4", "Shores of Plenty"], ["Lagoon of Whispers", "D-12", "Shores of Plenty"],
        ["Blind Man's Lagoon", "N-6", "The Wilds"], ["Shiver Retreat", "Q-11", "The Wilds"],
        ["Lookout Point", "I-20", "Ancient Isles"], ["Barnacle Cay", "O-15", "Ancient Isles"]
      ]}},
      { h: "🧭 O que dá pra fazer", list: [
        "**Parar o ritual (qualquer tripulação):** alinhe as três constelações da cripta e vença as ondas de Obsidian Skeletons e Obsidian Gunpowder Skeletons. A última traz o Raider of Secrets (os esqueletos que sobram não fogem). A cripta abre: segure Interagir na mesa. Prêmio: 1 [[orb-of-secrets]] e 4 pilhas de ouro.",
        "**Completar o ritual (só tripulação do [[burning-blade]]):** sem ondas. Acenda as quatro tochas da mesa e segure Interagir: +26.000 de ouro no valor do navio e os Obsidian Skeletons do navio são repostos.",
        "**Cofres de pedra (todos):** cada um dos quatro Ancient Stone Coffers abre por um tempo quando você completa a constelação desenhada sobre ele. Cada um tem 3 pilhas de ouro (até ~15.000).",
        "**Raid sob demanda:** a viagem “A Raid on a Skeleton Camp” troca a Orb of Secrets por tesouro da companhia."
      ]}
    ],
    tips: [
      "Os esqueletos que sobram depois do Raider não fogem: limpe tudo.",
      "Tem uma Merfolk Statue no templo para voltar rápido ao navio."
    ],
    related: ["burning-blade", "sea-forts", "orb-of-secrets"],
    src: ["Skeleton Camps"]
  },
  {
    id: "vaults", cat: "eventos", sub: "ilha",
    title: "Cofres (Vaults)", pt: "Vaults", aka: ["vault", "cofre", "gold hoarder vault"],
    img: "vaults", imgCap: "Gold Hoarder Treasure Vault",
    summary: "Salas de tesouro escondidas em ilhas grandes e fortes. Cada tipo de cofre tem seu evento.",
    info: [["Tipo", "Local"], ["Onde", "Ilhas grandes, fortes e fundo do mar"]],
    body: [
      { h: "Tipos de cofre", list: [
        "**Fortress Vault:** cofre de forte, trancado durante o [[skeleton-fort]].",
        "**Fort of the Damned Vault:** abre no fim do [[fort-of-the-damned]].",
        "**Gold Hoarder Treasure Vaults:** construídos pelos Ancients, cheios de tesouro dos [[gold-hoarders]].",
        "**Siren Treasury Vault:** no fundo do mar, nas [[siren-treasuries]]."
      ]}
    ],
    tips: ["Cofres dos Gold Hoarders são um jeito rápido de pegar muitos baús de uma vez."],
    related: ["gold-hoarders", "skeleton-fort", "siren-treasuries"],
    src: ["Vaults"]
  },
  {
    id: "volcanoes", cat: "eventos", sub: "ilha",
    title: "Vulcões", pt: "Volcanoes", aka: ["vulcão", "erupção", "devil's roar", "terremoto", "gêiser"],
    img: "volcanoes", imgCap: "Ícone de vulcão", imgFit: "contain",
    summary: "Na Devil's Roar, vulcões entram em erupção e jogam pedras de fogo no navio.",
    info: [["Tipo", "Perigo ambiental"], ["Onde", "Só na Devil's Roar"]],
    specs: [["Erupção", "5 a 10 min"], ["Pausa entre erupções", "5 a 20 min"], ["Aviso", "Terremoto + fumaça preta"], ["Onde", "Só na Devil's Roar"]],
    body: [
      { h: "Perigos", list: [
        "Pedras vulcânicas que abrem furos e quebram leme, cabrestante e mastros.",
        "Fluxos de lava que bloqueiam partes da ilha.",
        "Água fervendo em volta da ilha, que queima quem nada.",
        "Fogo a bordo."
      ]},
      { h: "Prepare-se", p: [
        "Para viagens na Devil's Roar, leve muitas pranchas, comida e, se der, um rowboat para chegar à praia sem se queimar."
      ]}
    ],
    tips: [
      "Fique atento ao céu: fumaça escura e tremor anunciam a erupção.",
      "Morrer por fogo ou lava dá a chama vermelha do [[fort-of-the-damned]]."
    ],
    related: ["storms", "fetchers-rest", "morrows-peak-outpost"],
    src: ["Volcanoes"]
  },
  {
    id: "mermaid-statues", cat: "eventos", sub: "ilha",
    title: "Cursed Mermaid Statues", pt: "Estátuas Amaldiçoadas", aka: ["estátua de sereia", "mermaid gem", "gema"],
    img: "mermaid-statues", imgCap: "Estátua de sereia amaldiçoada", imgFit: "contain",
    summary: "Estátuas na água perto das ilhas. Destrua para soltar Mermaid Gems, mas a maldição drena sua vida.",
    info: [
      ["Tipo", "Perigo / fonte de tesouro"],
      ["Onde", "Água rasa ou funda perto de ilhas (nunca em outposts, fortes ou seaposts)"],
      ["Aviso", "Zumbido que aumenta conforme você chega perto"],
      ["Recompensa", "1–3 Mermaid Gems da mesma cor"]
    ],
    body: [
      { h: "Como funciona", p: [
        "Existem três tipos: Safira (azul), Esmeralda (verde) e Rubi (vermelha). A gema no peito brilha na cor da estátua.",
        "Chegar perto drena sua vida até a morte, então leve comida. A estátua se regenera se você parar de bater."
      ]},
      { h: "Como destruir", p: [
        "Qualquer arma funciona. Um tiro de Flintlock equivale a um combo de 3 golpes de Cutlass, e o Eye of Reach e o Blunderbuss à queima-roupa batem mais forte. Barril de pólvora só funciona bem com a estátua encalhada."
      ]},
      { h: "🧭 Recompensa", p: ["Cada estátua destruída solta **1 a 3 Mermaid Gems** da cor dela (safira, esmeralda ou rubi). Elas vendem para qualquer companhia."] }
    ],
    tips: [
      "Esvazie o Blunderbuss ou o Eye of Reach e termine na espada, sem parar.",
      "Mais gente batendo **não** aumenta o dano.",
      "Mermaid Gems vendem em qualquer facção, inclusive a [[merchant-alliance]]."
    ],
    related: ["merchant-alliance", "siren-shrines"],
    src: ["Cursed Mermaid Statues"]
  },
  {
    id: "message-in-a-bottle", cat: "eventos", sub: "ilha",
    title: "Message in a Bottle", pt: "Mensagem na Garrafa", aka: ["garrafa", "coral message"],
    img: "message-in-a-bottle", imgCap: "Garrafa boiando", imgFit: "contain",
    summary: "Garrafas com uma missão aleatória: mapa, enigma, recompensa ou entrega.",
    info: [["Tipo", "Fonte de missão"], ["Onde", "Praias, naufrágios, mar"], ["Como ver", "Brilho branco à distância"]],
    body: [
      { h: "Como funciona", p: [
        "Dá uma missão aleatória: mapa de X, enigma, Bounty, contrato mercante ou Cargo Run. Essas missões não contam para outras viagens.",
        "A **Coral Message in a Bottle** leva aos [[siren-shrines]] e às [[siren-treasuries]] e dá Breath of the Sea."
      ]}
    ],
    tips: ["[[shipwrecks|Naufrágios]] costumam ter garrafas boiando no convés de baixo."],
    related: ["shipwrecks", "siren-shrines", "siren-treasuries"],
    src: ["Message in a Bottle"]
  },

  /* ======================= SUBMERSOS ======================= */
  {
    id: "sunken-kingdom", cat: "eventos", sub: "submersos",
    title: "Sunken Kingdom", pt: "Reino Submerso", aka: ["reino das sereias", "coral"],
    img: "sunken-kingdom", imgCap: "O Sunken Kingdom",
    summary: "O conjunto de estruturas das sereias no fundo do mar: 6 Shrines, 3 Treasuries e o local da Sunken Pearl.",
    info: [
      ["Tipo", "Região submersa"],
      ["Shrines", "6 ([[siren-shrines]])"],
      ["Treasuries", "3 ([[siren-treasuries]])"],
      ["Local especial", "C-19 (lorota [[tt-sunken-pearl]])"]
    ],
    body: [
      { h: "O que tem lá", p: [
        "As estruturas das sereias ficam espalhadas pelas três regiões principais. São os únicos lugares com **Coral Treasure** e **Breath of the Sea**, que vendem bem mais que os tesouros comuns."
      ]},
      { h: "Como achar", p: [
        "No Map Table, os Shrines e Treasuries aparecem só com o nome e um desenho de coral. Perto deles, um brilho roxo em espiral na água marca onde mergulhar."
      ]}
    ],
    tips: [
      "Perto das estruturas você se afoga bem mais devagar, e colunas de coral soltam bolhas de ar.",
      "Use as Sunken Merfolk Statues para guardar tesouro e voltar à superfície. Uma sereia entrega o loot lá em cima."
    ],
    related: ["siren-shrines", "siren-treasuries", "sirens", "ocean-crawlers"],
    src: ["Sunken Kingdom", "Siren Shrines"]
  },
  {
    id: "siren-shrines", cat: "eventos", sub: "submersos",
    title: "Siren Shrines", pt: "Santuários das Sereias", aka: ["shrine", "santuário"],
    img: "siren-shrines", imgCap: "Interior de um Shrine",
    summary: "Santuários no fundo do mar com quebra-cabeças e plataformas. Ótimos para quem está começando.",
    info: [
      ["Tipo", "Local submerso"],
      ["Quantidade", "6 (2 em Shores, 2 em Ancient Isles, 2 em Wilds)"],
      ["Sinal", "Brilho roxo em espiral na água"],
      ["Tesouro", "Coral Treasure, Siren Gems, Trident of Dark Tides"]
    ],
    body: [
      { h: "Os seis Shrines", list: [
        "Shrine of Hungering", "Shrine of the Coral Tomb", "Shrine of Ocean's Fortune",
        "Shrine of Flooded Embrace", "Shrine of Ancient Tears", "Shrine of Tribute"
      ]},
      { h: "Como funciona", p: [
        "Cada Shrine tem um quebra-cabeça ou desafio próprio, com plataformas e um pouco de combate contra [[ocean-crawlers|Ocean Crawlers]] ou Coral Skeletons. Alguns usam mecânicas das lorotas de [[tt-a-pirates-life|A Pirate's Life]].",
        "Ancient Tears, Ocean's Fortune e Tribute podem ter um **Chest of Ancient Tributes** no final."
      ]},
      { h: "Breath of the Sea", p: [
        "Entrando com uma missão de Coral [[message-in-a-bottle]] para aquele Shrine, você ganha um Breath of the Sea por missão. Dá para acumular várias missões do mesmo Shrine."
      ]}
    ],
    tips: [
      "O brilho roxo some quando o Shrine é limpo e volta quando ele reseta.",
      "Coral Treasure vale bem mais que o tesouro comum."
    ],
    related: ["siren-treasuries", "sunken-kingdom", "message-in-a-bottle"],
    src: ["Siren Shrines"]
  },
  {
    id: "siren-treasuries", cat: "eventos", sub: "submersos",
    title: "Siren Treasuries", pt: "Tesourarias das Sereias", aka: ["treasury", "tesouraria"],
    img: "siren-treasuries", imgCap: "Arena de uma Treasury",
    summary: "Mini-raid no fundo do mar: 12–15 ondas de sereias e Ocean Crawlers, com a arena alagando e secando.",
    info: [
      ["Tipo", "Raid submersa"],
      ["Quantidade", "3 (1 por região principal)"],
      ["Ondas", "12–15"],
      ["Chefe", "Vaultmaster (sereia ou crawler, nome laranja)"]
    ],
    body: [
      { h: "Como funciona", p: [
        "Uma trompa marca o começo. A arena alterna entre seca e alagada a cada 2–3 ondas:"
      ], list: [
        "**Alagada:** 2–4 [[sirens|sereias]], às vezes Siren Leaders. Nade até o topo para respirar.",
        "**Seca:** 2–4 [[ocean-crawlers]] ou Coral Gunpowder Skeletons."
      ]},
      { h: "Recompensa", list: [
        "1 Chest of Ancient Tributes",
        "Coral Treasure e Siren Gems",
        "Breath of the Sea (1 por missão de Coral Message in a Bottle)"
      ]}
    ],
    tips: [
      "Na arena tem Trident of Dark Tides e barris de pólvora: use contra as ondas.",
      "Ótimo dinheiro para quem está começando."
    ],
    related: ["siren-shrines", "sunken-kingdom", "sirens", "ocean-crawlers", "vaults"],
    src: ["Siren Treasuries"]
  },
  {
    id: "shipwrecks", cat: "eventos", sub: "submersos",
    title: "Naufrágios", pt: "Shipwrecks", aka: ["shipwreck", "gaivotas", "wreckers"],
    img: "shipwrecks", imgCap: "Naufrágio no fundo do mar",
    summary: "Navios afundados com recursos e tesouro. Um bando grande de gaivotas marca o lugar.",
    info: [
      ["Tipo", "Local submerso"],
      ["Sinal", "Bando **grande** de gaivotas (bando pequeno = barris boiando)"],
      ["Tesouro", "1–5 itens"],
      ["Peixe exclusivo", "Wreckers"]
    ],
    body: [
      { h: "O que tem", list: [
        "1–5 tesouros: baús Shipwrecked, caveiras, caixas de carga, pólvora, Mermaid Gems.",
        "Barris de recursos com comida, pranchas e frutas boiando.",
        "[[message-in-a-bottle|Mensagens em garrafas]].",
        "Trident of Dark Tides e Horn of Fair Winds.",
        "Desde a Temporada 17: itens da Smugglers' League."
      ]},
      { h: "Proteção", p: [
        "O [[kraken]] e o [[megalodon]] não atacam navio perto de um naufrágio. Bater o navio em um naufrágio não causa dano."
      ]}
    ],
    tips: [
      "Sereias costumam aparecer em naufrágios com jogadores. O canto delas avisa.",
      "Pesque Wreckers aqui com minhoca (Earthworm).",
      "Fora ou dentro da Devil's Roar, pode vir loot Ashen."
    ],
    related: ["kraken", "megalodon", "message-in-a-bottle", "sirens"],
    src: ["Shipwrecks"]
  },
  {
    id: "sirens", cat: "eventos", sub: "submersos",
    title: "Sereias (Sirens)", pt: "Sirens", aka: ["sereia", "siren"],
    img: "sirens", imgCap: "Uma sereia", imgFit: "contain",
    summary: "Inimigas debaixo d'água. Aparecem em naufrágios, Treasuries e nas lorotas de A Pirate's Life.",
    info: [["Tipo", "Inimigo"], ["Onde", "Debaixo d'água"], ["Aviso", "Canto sinistro"]],
    body: [
      { h: "Onde aparecem", p: [
        "Nos [[shipwrecks|naufrágios]] com jogadores, nas ondas alagadas das [[siren-treasuries]] e nas lorotas de [[tt-a-pirates-life|A Pirate's Life]]."
      ]}
    ],
    tips: [
      "O Trident of Dark Tides é ótimo contra sereias.",
      "Morrer para sereia dá a chama azul do [[fort-of-the-damned]]."
    ],
    related: ["siren-treasuries", "shipwrecks", "ocean-crawlers"],
    src: ["Sirens"]
  },
  {
    id: "ocean-crawlers", cat: "eventos", sub: "submersos",
    title: "Ocean Crawlers", pt: "Rastejantes do Oceano", aka: ["crawler", "caranguejo", "enguia", "eel"],
    img: "ocean-crawlers", imgCap: "Tipos de Ocean Crawler",
    summary: "Criaturas do mar em vários tipos que atacam em ilhas, Shrines e Treasuries.",
    info: [["Tipo", "Inimigo"], ["Onde", "Ilhas, [[siren-shrines]], [[siren-treasuries]]"]],
    specs: [["Eel-ectric", "150 de vida"], ["Hermit", "~175 de vida"], ["Crab", "~235 de vida"]],
    body: [
      { h: "Tipos", list: [
        "**Eel-ectric** (enguia): dá choque. Morrer para ela dá a chama branca do [[fort-of-the-damned]].",
        "**Hermit**: solta nuvem de veneno (chama roxa).",
        "**Crab**: corpo a corpo."
      ]}
    ],
    tips: ["Mantenha distância da enguia: o choque te deixa atordoado."],
    related: ["sirens", "siren-treasuries", "siren-shrines"],
    src: ["Ocean Crawlers", "Fort of the Damned (Raid)"], conf: "verificar"
  },

  /* ======================= EVENTOS DA TEMPORADA ======================= */
  {
    id: "spotlight-sailors-scrap", cat: "eventos", sub: "temporada",
    title: "Spotlight: Sailor's Scrap", pt: "Modo Spotlight", aka: ["spotlight", "sailors scrap", "grapple gun"],
    img: "spotlight", imgCap: "Spotlight, novidade da Temporada 22",
    summary: "Primeiro modo Spotlight: 3 tripulações de 4 numa ilha, começando só com o Grapple Gun.",
    start: "2026-12-10T10:00:00Z", end: "2026-12-17T10:00:00Z",
    info: [
      ["Tipo", "Modo Spotlight (menu principal)"],
      ["Período", "10/12 – 17/12/2026"],
      ["Formato", "3 tripulações × 4 jogadores"],
      ["Vitória", "5.000 de prata ou mais prata em 8 min"]
    ],
    body: [
      { h: "Como funciona", p: [
        "O **Spotlight** chegou na [[temporada|Temporada 22]]: são experiências curtas, entradas direto pelo menu, que dão Renome e Doubloons. Dá para montar grupo com código ou entrar sozinho e ser colocado numa tripulação.",
        "No Sailor's Scrap todos começam só com o **Grapple Gun** e procuram armas melhores pela ilha. Cada abate vale 200 de prata."
      ], list: [
        "Ilhas em rodízio: Old Sailor Isle, [[golden-sands-outpost]] e Mermaid's Hideaway, sempre de dia.",
        "Navio só serve para os canhões (atalho de deslocamento). Ao morrer você volta ao navio, com imunidade curta.",
        "Sair no meio da partida com frequência gera suspensão curta do Spotlight."
      ]}
    ],
    tips: ["A imunidade ao renascer acaba se você sacar uma arma ou se atirar pelo canhão."],
    related: ["pvp-land", "temporada"],
    src: ["Season 22", "Spotlight"]
  },
  {
    id: "festival-of-giving-2026", cat: "eventos", sub: "temporada",
    title: "Festival of Giving 2026", pt: "Festival da Generosidade",
    img: "festival-of-giving-2026", imgCap: "Arte do Festival of Giving (edição 2025)",
    summary: "Evento de fim de ano com Voyages of Luck e Gilded Voyages diárias. De 17 a 29 de dezembro.",
    start: "2026-12-17T10:00:00Z", end: "2026-12-29T10:00:00Z",
    info: [
      ["Tipo", "Evento por tempo limitado"],
      ["Período", "17/12 – 29/12/2026"],
      ["Depois vem", "[[grogmanay-2026]]"]
    ],
    body: [
      { h: "O que tem", list: [
        "**Voyages of Luck** e [[gilded-voyages|Gilded Voyages]] diárias.",
        "Presentes de Pirate Legends, parceiros e afiliados.",
        "Ao mesmo tempo roda o [[emporium-extravaganza-2026]] e, de 22 a 29/12, o [[last-ship-standing]]."
      ]}
    ],
    tips: ["Entre todo dia para pegar a viagem diária, porque ela não acumula."],
    related: ["grogmanay-2026", "gilded-voyages", "last-ship-standing", "emporium-extravaganza-2026"],
    src: ["Season 22", "Festival of Giving (2026)"]
  },
  {
    id: "emporium-extravaganza-2026", cat: "eventos", sub: "temporada",
    title: "Emporium Extravaganza 2026", pt: "Bônus da loja",
    img: "season-22", imgCap: "Temporada 22",
    summary: "Bônus por gastar Ancient Coins no Pirate Emporium: bandeira e facas de arremesso.",
    start: "2026-12-17T10:00:00Z", end: "2027-01-06T10:00:00Z",
    info: [["Tipo", "Promoção da loja"], ["Período", "17/12/2026 – 06/01/2027"]],
    body: [{ h: "Recompensas", list: [
      "Gaste **450** Ancient Coins: Ancient Coin Flag.",
      "Gaste **2.000** Ancient Coins: também as Ancient Coin Throwing Knives."
    ]}],
    related: ["festival-of-giving-2026"],
    src: ["Season 22"]
  },
  {
    id: "last-ship-standing", cat: "eventos", sub: "temporada",
    title: "Last Ship Standing: Brigantines", pt: "Último Navio de Pé", aka: ["lss", "battle royale"],
    img: "last-ship-standing", imgCap: "Last Ship Standing: Brigantines",
    summary: "Batalha naval entre bergantins no Sea of the Damned. De 22 a 29 de dezembro.",
    start: "2026-12-22T10:00:00Z", end: "2026-12-29T10:00:00Z",
    info: [["Tipo", "Modo por tempo limitado"], ["Período", "22/12 – 29/12/2026"], ["Navio", "Brigantine"], ["Prêmios", "Allegiance e cosméticos comemorativos"]],
    body: [{ h: "Como funciona", p: ["Tripulações de bergantim se enfrentam no Sea of the Damned até sobrar um navio. Vale Allegiance e cosméticos."] }],
    tips: ["Veja as dicas de [[pvp-naval]]: balas de corrente e mira na linha d'água decidem a partida."],
    related: ["pvp-naval", "festival-of-giving-2026"],
    src: ["Season 22", "Last Ship Standing"]
  },
  {
    id: "grogmanay-2026", cat: "eventos", sub: "temporada",
    title: "Grogmanay 2026", pt: "Grogmanay (Ano Novo)",
    img: "grogmanay-2026", imgCap: "Arte do Grogmanay 2026",
    summary: "Evento de Ano Novo: navegue para ganhar a caneca anual. De 29/12/2026 a 04/01/2027.",
    start: "2026-12-29T10:00:00Z", end: "2027-01-04T10:00:00Z",
    info: [
      ["Tipo", "Evento por tempo limitado"],
      ["Período", "29/12/2026 – 04/01/2027"],
      ["Antes", "[[festival-of-giving-2026]]"],
      ["Depois", "[[great-ancient-coin-caper]]"]
    ],
    body: [{ h: "O que tem", p: [
      "Navegue durante a virada do ano para ganhar de graça a **Grogmanay Annual Tankard**. Ela vem marcada com quantas você já resgatou ao longo dos anos, e agora o número pode chegar a cinco."
    ]}],
    related: ["festival-of-giving-2026", "great-ancient-coin-caper"],
    src: ["Season 22", "Grogmanay (2026)"]
  },
  {
    id: "great-ancient-coin-caper", cat: "eventos", sub: "temporada",
    title: "Great Ancient Coin Caper", pt: "Caça às Ancient Coins",
    img: "season-22", imgCap: "Temporada 22",
    summary: "Todo mundo recebe uma viagem que leva a um baú de Ancient Coins de verdade. De 8 a 11 de janeiro.",
    start: "2027-01-08T10:00:00Z", end: "2027-01-11T10:00:00Z",
    info: [["Tipo", "Evento por tempo limitado"], ["Período", "08/01 – 11/01/2027"], ["Prêmio", "Ancient Coins (moeda paga)"]],
    body: [{ h: "Como funciona", p: [
      "Cada jogador recebe uma **Voyage of Ancient Fortune** que leva a um **Chest of Ancient Coins**. Entregue o baú num outpost para receber as moedas.",
      "Outras tripulações podem roubar o baú, e só quem entrega recebe. Alianças **não** dividem esse prêmio. O evento pode acabar antes se o estoque de moedas esgotar."
    ]}],
    tips: ["Faça logo no começo: o estoque de moedas é limitado.", "Entregue o baú assim que pegar. Não fique passeando com ele."],
    related: ["grogmanay-2026", "bilge-rats-weekender"],
    src: ["Season 22", "Great Ancient Coin Caper"]
  },
  {
    id: "bilge-rats-weekender", cat: "eventos", sub: "temporada",
    title: "Bilge Rats Weekender", pt: "Fim de semana dos Bilge Rats", aka: ["dark fortress", "raid on a dark fortress"],
    img: "bilge-rats-weekender", imgCap: "Bilge Rats Weekender",
    summary: "Desafios engraçados valendo Doubloons e a volta da Raid on a Dark Fortress. De 15 a 18 de janeiro.",
    start: "2027-01-15T10:00:00Z", end: "2027-01-18T10:00:00Z",
    info: [["Tipo", "Evento de fim de semana"], ["Período", "15/01 – 18/01/2027"], ["Prêmio", "Doubloons"]],
    body: [{ h: "O que tem", list: [
      "Desafios como dormir numa cama de um forte Ancient Gold, dançar a bordo de um [[skeleton-ship|navio esqueleto]] e brindar em 5 piratas durante uma queima de fogos.",
      "Volta a **Raid on a Dark Fortress**: inicie na Quest Table e enfrente navios fantasma e phantoms que defendem [[sea-forts|Sea Forts]] cheios de tesouro."
    ]}],
    related: ["sea-forts", "great-ancient-coin-caper"],
    src: ["Season 22", "Bilge Rats Weekender"]
  },
  {
    id: "gilded-voyages", cat: "eventos", sub: "temporada",
    title: "Gilded Voyages", pt: "Viagens Douradas",
    img: "festival-of-giving-2026", imgCap: "Aparecem principalmente nos eventos de fim de ano",
    summary: "Viagens de uso único e muito lucrativas, liberadas de graça em promoções especiais.",
    info: [["Tipo", "Viagem por tempo limitado"], ["Uso", "Único"]],
    body: [
      { h: "O que são", p: [
        "Viagens de uso único que pagam bem. Costumam ser liberadas de graça em promoções, principalmente no [[festival-of-giving-2026]]."
      ]}
    ],
    tips: ["Resgate assim que forem liberadas: elas têm prazo."],
    related: ["festival-of-giving-2026"],
    src: ["Gilded Voyages"]
  }
]);

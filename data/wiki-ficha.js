/*
 * Ficha técnica: os números do jogo (servidor, navios, armas, munição, criaturas, progresso).
 * Mesmo formato de artigo de wiki-mundo.js. Números tirados da seaofthieves.wiki.gg (dezembro de 2026).
 * Os outros artigos podem ter um campo "specs" ([["Rótulo","Valor"], ...]), que aparece como "📐 Ficha técnica".
 */
window.SOT_DATA.articles = (window.SOT_DATA.articles || []).concat([

  /* ======================= SERVIDOR E MUNDO ======================= */
  {
    id: "servidor", cat: "ficha", sub: "servidor",
    title: "Servidor e mundo", pt: "Limites, eventos simultâneos e mapa", aka: ["server", "servidor", "limite", "quantos navios", "quantos jogadores", "lotação"],
    img: "ft-world-map", imgCap: "Mapa do Sea of Thieves (versão antiga, antes da Devil's Roar)",
    summary: "Quantos navios e jogadores cabem num servidor, quantos eventos rodam ao mesmo tempo e o tamanho do mapa.",
    info: [["Navios por servidor", "**5**"], ["Jogadores", "até **16**"], ["Tripulação", "1 a 4"], ["Eventos mundiais", "1 por vez"], ["Regiões", "4"]],
    body: [
      { h: "Lotação", table: { head: ["Item", "Limite", "Observação"], rows: [
        ["Navios por servidor", "**5**", "No lançamento eram 6. A Rare reduziu para 5 em 2022 para melhorar a estabilidade."],
        ["Jogadores por servidor", "até **16**", "Teto informado pela Rare em 2022. A wiki traz números diferentes (14 e 20), então vale conferir."],
        ["Tripulação", "1 a 4", "Depende do navio: Sloop 2, Brigantine 3, Galleon 4 (ver [[navios-ficha]]). Não há mínimo: dá para sair sozinho de galeão."],
        ["Aliança", "todos os navios", "Todos os navios do servidor podem estar na mesma aliança (ver [[emissario-ficha]])."],
        ["Aviso de desligamento", "mínimo 30 min", "Quando o servidor vai fechar, o jogo avisa com pelo menos 30 minutos."]
      ]}},
      { h: "Eventos ao mesmo tempo", table: { head: ["Evento", "Quantos", "Como funciona"], rows: [
        ["Eventos mundiais grandes", "**1 por vez**", "[[skeleton-fort]], [[skeleton-fleet]], [[ashen-winds]] e outros com nuvem. Quando um acaba (ou o tempo acaba), a nuvem some, o [[kraken]] passa a poder aparecer e depois o jogo sorteia outro evento."],
        ["[[kraken]]", "1 por servidor", "Só ataca navio em mar aberto, longe de ilhas. Com o servidor cheio e todos no mar aberto, a chance de ser você é de 1 em 5."],
        ["Nuvem da [[skeleton-fleet]]", "some em ~30 min", "Se ninguém ativar a frota, a nuvem desaparece."],
        ["[[storms|Tempestade]]", "1 (igual em todos os servidores)", "Passa pelas Wilds, Ancient Isles e Shores of Plenty, nunca pela Devil's Roar. Uma volta completa leva ~250 dias do jogo (4 dias e 4 horas reais)."],
        ["[[volcanoes|Vulcões]]", "erupção de 5–10 min", "Pausa de 5 a 20 minutos entre erupções. Antes de cada uma tem terremoto e fumaça preta."],
        ["[[fort-of-the-damned]]", "sob demanda", "Raid que os próprios jogadores ativam; pode rodar junto com outros eventos."]
      ]}},
      { h: "Mapa", table: { head: ["Item", "Quantidade", "Observação"], rows: [
        ["Regiões", "4", "Shores of Plenty (noroeste), The Wilds (nordeste), Ancient Isles (sul e sudoeste) e Devil's Roar, cercadas pelo Devil's Shroud (a névoa vermelha da borda)."],
        ["Outposts", "7", "Taverna, lojas, facções e mesa de emissário. Toda sessão começa num outpost."],
        ["Seaposts", "8", "Rochas com loja e [[hunters-call]]; 5% de desconto em 3 itens que mudam à meia-noite."],
        ["Fortalezas de esqueleto", "10", "Ilhas fortificadas onde aparecem os [[skeleton-fort|Skeleton Forts]] (inclui o [[fort-of-the-damned]])."],
        ["[[sea-forts|Sea Forts]]", "6", "Fortes de pedra no mar, guardados por phantoms."],
        ["Locais do [[sunken-kingdom]]", "18", "[[siren-shrines]] e [[siren-treasuries]] submersos."],
        ["Grade do mapa", "letras A–Z e números", "As coordenadas das ilhas (ex.: F-7) usam essa grade. Ver [[c-ilhas|Ilhas]]."]
      ]}},
      { h: "Tempos úteis", table: { head: ["Situação", "Tempo"], rows: [
        ["Espera mínima no [[ferry-of-the-damned]] (tripulação derrotada)", "Solo 15 s · dupla 19 s · trio 23 s · quarteto 25 s"],
        ["Regeneração por comida começa", "5 s depois do último dano"],
        ["Vida de qualquer pirata", "100 pontos"]
      ]}}
    ],
    tips: [
      "Viu um evento mundial terminar? Fique perto de uma ilha por uns minutos para não virar alvo do [[kraken]].",
      "Se o servidor está \"vazio\", pode ser só que os outros navios estão longe: são no máximo 5."
    ],
    related: ["navios-ficha", "kraken", "storms", "volcanoes", "emissario-ficha"],
    src: ["Ships", "Player", "World Events", "Kraken", "Storm", "Volcano", "Map", "Ferry of the Damned", "Alliances"],
    conf: "verificar"
  },

  /* ======================= NAVIOS ======================= */
  {
    id: "navios-ficha", cat: "ficha", sub: "navios", order: -1,
    title: "Navios: comparativo", pt: "Sloop × Brigantine × Galleon", aka: ["navio", "barco", "ship", "comparar navios"],
    img: "ft-ship-anatomy", imgCap: "Anatomia de um navio",
    summary: "Tripulação, canhões, velas, estoque inicial e resistência dos três navios lado a lado.",
    info: [["Navios", "[[sloop]], [[brigantine]], [[galleon]]"], ["Custo", "Grátis (cosméticos à parte)"]],
    body: [
      { h: "Tabela comparativa", table: { head: ["", "Sloop", "Brigantine", "Galleon"], rows: [
        ["Tripulação máxima", "2", "3", "4"],
        ["Mastros / velas", "1", "2", "3"],
        ["Canhões", "2 (1 por lado)", "4 (2 por lado)", "8 (4 por lado)"],
        ["Arpões na proa", "2", "2", "2"],
        ["Balas de canhão (início)", "80 (2 barris)", "90 (3 barris)", "90 (3 barris)"],
        ["Tábuas de madeira (início)", "35", "35", "40"],
        ["Comida (início)", "32 (2 barris)", "32 (2 barris)", "32 (2 barris)"],
        ["Giro do leme", "1 volta", "1,5 volta", "2 voltas"],
        ["Pinos do cabrestante", "2", "3", "4"],
        ["Pontos de respawn", "4", "6", "8"],
        ["Cela (brig)", "não (tem colchão)", "sim", "sim"],
        ["Conveses", "2 níveis na popa", "1 convés + porão", "4 níveis"]
      ]}},
      { h: "Dano nas partes do navio", list: [
        "**Mastro, leme e cabrestante** aguentam 3 balas cada. Cada bala recebida precisa de 1 tábua para consertar.",
        "**Chainshot** quebra mastro, leme ou cabrestante de uma vez no Brigantine e no Galleon. No Sloop ele conta como 2 acertos.",
        "Chainshot no **casco** ou em **jogador** faz só metade do dano de uma bala normal.",
        "**Balas amaldiçoadas** não causam dano: só aplicam efeitos (ver [[municao-inventario]]).",
        "O casco também sofre com batidas, ondas da [[storms|tempestade]], barris de pólvora, fogo e [[volcanoes|vulcões]]."
      ]},
      { h: "Quem afunda mais rápido", list: [
        "**[[brigantine]]**: o mais rápido de afundar, porque só tem um nível abaixo do convés.",
        "**[[sloop]]**: furos na traseira ficam acima da linha d'água e quase não enchem, então ele demora mais para afundar.",
        "**[[galleon]]**: o mais difícil de afundar até a água chegar ao segundo convés; depois enche muito rápido."
      ]}
    ],
    tips: [
      "Sloop contra o vento é imbatível: só tem uma vela para ajustar.",
      "No galeão, o cabrestante demora muito para subir a âncora: vigie quem sobe a bordo."
    ],
    related: ["sloop", "brigantine", "galleon", "armas", "pvp-naval"],
    src: ["Ships", "Sloop", "Brigantine", "Galleon", "Cannon"]
  },
  {
    id: "sloop", cat: "ficha", sub: "navios",
    title: "Sloop", pt: "Chalupa (navio pequeno)", aka: ["sloop", "barco pequeno", "solo", "dupla"],
    img: "ft-sloop", imgCap: "Sloop de lado",
    summary: "O menor navio: 1 vela, 2 canhões, para 1 ou 2 piratas. Ágil e difícil de afundar pela traseira.",
    info: [["Tripulação", "até 2"], ["Velas", "1"], ["Canhões", "2"]],
    specs: [["Balas de canhão", "80 (2 barris)"], ["Tábuas", "35 (1 barril)"], ["Comida", "32 (2 barris)"], ["Leme", "1 volta completa"], ["Cabrestante", "2 pinos"], ["Lanternas", "7"], ["Respawn", "4 pontos"], ["Escadas", "3"]],
    body: [
      { h: "Como é", p: [
        "Um mastro e conveses divididos na popa: em cima ficam o leme e as cordas das velas; embaixo, a mesa do mapa, a de viagens e o armário de armas. Na proa ficam os canhões; no porão, madeira, comida e o fogão.",
        "Os furos na frente ficam abaixo da linha d'água. Os de trás ficam logo acima e só enchem se o porão já estiver alagado ou se acertarem uma Ballastball."
      ]}
    ],
    tips: ["Sozinho, ancore virando o leme todo para dar meia-volta rápida."],
    related: ["navios-ficha", "brigantine", "galleon"],
    src: ["Sloop"]
  },
  {
    id: "brigantine", cat: "ficha", sub: "navios",
    title: "Brigantine", pt: "Bergantim (navio médio)", aka: ["brig", "bergantim", "trio"],
    img: "ft-brigantine", imgCap: "Brigantine de lado",
    summary: "Navio médio para 3 piratas: 2 velas, 4 canhões. O mais rápido com vento de lado, mas afunda rápido.",
    info: [["Tripulação", "até 3"], ["Velas", "2"], ["Canhões", "4"]],
    specs: [["Balas de canhão", "90 (3 barris)"], ["Tábuas", "35 (1 barril)"], ["Comida", "32 (2 barris)"], ["Leme", "1,5 volta"], ["Cabrestante", "3 pinos"], ["Lanternas", "3 no convés + 5 embaixo"], ["Respawn", "6 pontos"], ["Sinos", "2"]],
    body: [
      { h: "Como é", p: [
        "Dois mastros, um convés principal com leme e canhões, e um porão com a mesa do mapa, a de viagens, o fogão, o armário de armas e todos os barris.",
        "Com a tripulação completa ele é fácil de manter: o porão fica perto do convés, então dá para tirar água da escada enquanto os outros consertam."
      ]}
    ],
    tips: ["Com vento de lado e velas anguladas, é o navio mais rápido do jogo."],
    related: ["navios-ficha", "sloop", "galleon", "last-ship-standing"],
    src: ["Brigantine"]
  },
  {
    id: "galleon", cat: "ficha", sub: "navios",
    title: "Galleon", pt: "Galeão (navio grande)", aka: ["galeão", "galeao", "quarteto"],
    img: "ft-galleon", imgCap: "Galleon de lado",
    summary: "O maior navio: 3 velas, 8 canhões, para até 4 piratas. Muito poder de fogo, mas pesado de manobrar.",
    info: [["Tripulação", "até 4"], ["Velas", "3"], ["Canhões", "8"]],
    specs: [["Balas de canhão", "90 (3 barris)"], ["Tábuas", "40 (1 barril)"], ["Comida", "32 (2 barris)"], ["Leme", "2 voltas"], ["Cabrestante", "4 pinos"], ["Lanternas", "4 + 5 + 4"], ["Respawn", "8 pontos"], ["Gaiolas de pet", "2"]],
    body: [
      { h: "Como é", p: [
        "Tem o convés da popa (com o leme, em cima da cabine do capitão), o convés principal e dois conveses embaixo. A mesa de viagens fica na cabine do capitão; mapa, barris, fogão e armas ficam no convés do meio; a cela fica no porão.",
        "É o navio mais rápido, a não ser contra o vento ou com vento de lado. Com 4 piratas nos canhões, afunda quase qualquer navio bem posicionado."
      ]}
    ],
    tips: ["Dano no leme, velas ou cabrestante deixa o galeão quase parado: conserte isso primeiro."],
    related: ["navios-ficha", "sloop", "brigantine"],
    src: ["Galleon"]
  },

  /* ======================= COMBATE ======================= */
  {
    id: "armas", cat: "ficha", sub: "combate",
    title: "Armas", pt: "Dano, recarga e munição", aka: ["arma", "dano", "espada", "pistola", "eye of reach", "sniper", "blunderbuss", "cutlass", "facas", "blowpipe"],
    img: "ft-eye-of-reach", imgFit: "contain", imgCap: "Eye of Reach",
    summary: "Dano, tempo de recarga e munição de cada arma. Todo pirata tem 100 de vida.",
    info: [["Vida do pirata", "100"], ["Armas no inventário", "2 de cada vez"]],
    body: [
      { h: "Tabela de armas", table: { head: ["Arma", "Dano", "Recarga", "Munição", "Observação"], rows: [
        ["Cutlass (espada)", "25 por golpe · investida carregada 60", "—", "—", "Combo de 3 golpes. Bloqueia facas arremessadas."],
        ["Flintlock (pistola)", "55", "2,33 s", "5", "Média distância. A bala cai com a distância."],
        ["Blunderbuss (escopeta)", "9 por chumbo × 10 = até 90", "2,72 s", "—", "Curta distância. Empurra o alvo (bom para tirar do navio)."],
        ["Eye of Reach (rifle)", "70", "3,12 s", "5", "Longa distância. **2 tiros matam.** A luneta reflete luz e entrega sua posição."],
        ["Double Barrel Pistol", "45 por cano · 90 os dois juntos", "—", "6", "Curta distância, atira mais rápido que a Flintlock."],
        ["Throwing Knives (facas)", "golpe 15 · golpe forte 70 · arremesso 65", "—", "5", "Facas arremessadas podem ser recolhidas."],
        ["Blowpipe (zarabatana)", "depende do dardo", "—", "4 de cada dardo", "Dardos com efeitos especiais."],
        ["Grapple Gun", "—", "—", "5 pontas", "Ferramenta de escalada. Alcance igual ao arpão do navio; errar não gasta munição."]
      ]}},
      { h: "Regras gerais", list: [
        "O dano das balas **não diminui com a distância**.",
        "Esqueletos comuns morrem com 1 tiro de Eye of Reach; os de Bounty e de forte, com 1 a 3; os de viagens da Athena, com 3 a 4.",
        "Tiro de canhão em aliado empurra, mas não causa dano.",
        "Recarregue no Ammo Chest do navio ou num Armoury."
      ]},
      { h: "Visual de cada arma", gallery: [
        { img: "ft-cutlass", cap: "Cutlass" }, { img: "ft-flintlock", cap: "Flintlock" }, { img: "ft-blunderbuss", cap: "Blunderbuss" },
        { img: "ft-eye-of-reach", cap: "Eye of Reach" }, { img: "ft-double-barrel", cap: "Double Barrel Pistol" },
        { img: "ft-throwing-knives", cap: "Throwing Knives" }, { img: "ft-blowpipe", cap: "Blowpipe" }
      ]}
    ],
    tips: [
      "Combo clássico: Eye of Reach (70) + Flintlock (55) = 125, mata de qualquer distância.",
      "Blunderbuss na escada do navio inimigo derruba quem estiver subindo."
    ],
    related: ["municao-inventario", "pvp-land", "pvp-naval", "criaturas-ficha"],
    src: ["Cutlass", "Flintlock", "Blunderbuss", "Eye of Reach", "Double Barrel Pistol", "Throwing Knives", "Blowpipe", "Grapple Gun"]
  },
  {
    id: "municao-inventario", cat: "ficha", sub: "combate",
    title: "Munição e inventário", pt: "Quanto cabe e quanto dano faz", aka: ["inventário", "inventario", "bala de canhão", "chainshot", "blunderbomb", "firebomb", "tábua", "quanto carrega"],
    img: "ft-resources", imgFit: "contain",
    summary: "Quanto de cada recurso um pirata carrega e o dano de balas de canhão e arremessáveis.",
    info: [["Bala de canhão", "100+ (acerto direto)"], ["Blunderbomb", "50 direto"], ["Firebomb", "até 33"]],
    body: [
      { h: "Limite do inventário (por pirata)", table: { head: ["Recurso", "Máximo", "Para que serve"], rows: [
        ["Balas de canhão", "10", "Munição normal dos canhões."],
        ["Balas amaldiçoadas", "5", "Roxas afetam o navio, verdes afetam a tripulação. Não causam dano."],
        ["Chainshot", "5", "Quebra mastro, leme ou cabrestante. Pouco dano no casco."],
        ["Scattershot", "5", "Dispara 4 balas de uma vez. Pouco dano no casco."],
        ["Arremessáveis", "5", "Blunderbomb, Firebomb e Bone Caller (chama esqueletos aliados)."],
        ["Armadilhas", "2", "Enterre para pegar desavisados."],
        ["Comida", "5", "Fruta, carne e peixe. Ver [[cozinha]]."],
        ["Comida encantada", "3", "Merfruit encantada."],
        ["Tábuas de madeira", "5", "Consertam casco, mastro, leme e cabrestante."],
        ["Isca", "10", "Para pescar peixes específicos."],
        ["Fogos de artifício", "10", "Inclui Signal Flares, que enfraquecem Shadow Skeletons."]
      ]}},
      { h: "Dano de projéteis", table: { head: ["Projétil", "Dano", "Observação"], rows: [
        ["Bala de canhão", "100+ em acerto direto", "Abre furo no casco."],
        ["Chainshot", "metade de uma bala no casco/jogador", "Quebra peças do navio (ver [[navios-ficha]])."],
        ["Blunderbomb", "50 direto · 15 de respingo", "Mata a maioria dos esqueletos com 1 acerto e empurra."],
        ["Firebomb", "até 33", "Põe fogo em jogadores, criaturas e navios."]
      ]}}
    ],
    tips: ["Antes de abordar, encha os 10 de bala: você pode precisar atirar de um canhão inimigo."],
    related: ["armas", "navios-ficha", "criaturas-ficha"],
    src: ["Supplies", "Cannonball", "Blunderbomb", "Firebomb"]
  },

  /* ======================= CRIATURAS ======================= */
  {
    id: "criaturas-ficha", cat: "ficha", sub: "criaturas",
    title: "Criaturas e perigos", pt: "Vida, dano e resistência", aka: ["vida", "hp", "tubarão", "kraken", "megalodon", "crawler", "quantos tiros"],
    img: "kraken", imgCap: "Kraken",
    summary: "Quanta vida cada ameaça tem e quantos tiros ou tentáculos são precisos.",
    info: [["Pirata", "100 de vida"], ["Tubarão", "50 de dano"]],
    body: [
      { h: "Tabela", table: { head: ["Ameaça", "Resistência", "Dano / detalhe"], rows: [
        ["Pirata (jogador)", "100 de vida", "Comida cozida dá regeneração depois de 5 s sem dano."],
        ["Tubarão", "3 tiros ou 5 espadadas", "50 de dano. A Hunting Spear mata com 1 golpe."],
        ["[[kraken]]", "Tentáculos: Sloop 2–3 · Brig 5–6 · Galeão 7–8", "Carne cozida cura 100% e dá meia regeneração por mordida."],
        ["[[megalodon]]", "Sloop 10–13 · Brig 15–18 · Galeão 30–32 balas", "Ancient Megalodons escalam com a tripulação: o Feared Redmaw pede ~70 balas num sloop solo e ~100 numa dupla."],
        ["[[ocean-crawlers|Ocean Crawler]] Eel-ectric", "150 de vida", "Dá choque e atordoa."],
        ["[[ocean-crawlers|Ocean Crawler]] Hermit", "~175 de vida", "Nuvem de veneno."],
        ["[[ocean-crawlers|Ocean Crawler]] Crab", "~235 de vida", "Corpo a corpo."],
        ["Esqueleto comum", "1 tiro de Eye of Reach", "De Bounty e forte: 1–3 tiros. Da Athena: 3–4."],
        ["Estátua Sapphire ([[mermaid-statues]])", "4 tiros de Eye of Reach", ""],
        ["Barril do Rowboat com pólvora", "2–5 acertos", "Explode."]
      ]}}
    ],
    tips: ["Cozinhe carne de Kraken ou Megalodon antes de PvP: cura muito mais que peixe."],
    related: ["armas", "kraken", "megalodon", "ocean-crawlers", "servidor"],
    src: ["Player", "Shark", "Kraken", "Megalodon", "Ocean Crawler", "Eye of Reach", "Rowboat"],
    conf: "verificar"
  },

  /* ======================= PROGRESSO ======================= */
  {
    id: "emissario-ficha", cat: "ficha", sub: "progresso",
    title: "Emissários e alianças", pt: "Multiplicadores e divisão de ouro", aka: ["emissário", "emissario", "grau", "grade", "aliança", "alianca", "ledger"],
    img: "ft-emissary", imgCap: "Bandeiras de emissário",
    summary: "Quanto cada grau de emissário multiplica a venda e como uma aliança divide o ouro.",
    info: [["Graus", "1 a 5"], ["Grau 5", "+150% na venda"], ["Aliança", "50% para os aliados"]],
    body: [
      { h: "Grau do emissário", table: { head: ["Grau", "Bônus sobre a recompensa base"], rows: [
        ["1", "nenhum"], ["2", "+33%"], ["3", "+67%"], ["4", "+100% (dobro)"], ["5", "+150%"]
      ]}},
      { h: "Ranking mensal (Ledger)", list: [
        "Tier 4: os 25% melhores emissários da companhia.",
        "Tier 3: entre 25% e 50%.",
        "Tier 2: entre 50% e 75%.",
        "Tier 1: os 25% de baixo.",
        "O ranking zera todo mês. Quem termina no Tier 3 ou 4 ganha velas exclusivas e brilhantes da companhia."
      ]},
      { h: "Alianças", table: { head: ["Regra", "Valor"], rows: [
        ["Quem vende", "100% do ouro"],
        ["Cada navio aliado", "50% do valor em ouro"],
        ["Limite", "todos os navios do servidor podem participar"],
        ["Não divide", "Broken Emissary Flags e Reaper's Chests vendidos à [[reapers-bones]]"],
        ["Reputação e progresso", "não são divididos (só Commendations de aliança)"]
      ]}}
    ],
    tips: [
      "Suba o grau **antes** de vender o grosso do loot: a diferença entre grau 1 e 5 é 2,5×.",
      "Aliado ainda pode te afundar e roubar: aliança não desliga o PvP."
    ],
    related: ["upar-faccoes", "reapers-bones", "emissary-flag", "servidor"],
    src: ["Emissary", "Alliances"]
  },

  /* ---------- balas amaldiçoadas ---------- */
  {
    id: "balas-amaldicoadas", cat: "ficha", sub: "combate",
    title: "Cursed Cannonballs", pt: "Balas de canhão amaldiçoadas", aka: ["bala amaldiçoada", "grogball", "jigball", "wearyball", "venomball", "anchorball", "helmball", "ballastball", "riggingball", "peaceball", "barrelball", "limpball", "wraith", "phantom", "maldita"],
    img: "cursed-cannonballs", imgFit: "contain",
    summary: "As 14 balas amaldiçoadas: o que cada uma faz, onde achar e quando usar.",
    info: [["Tipos", "5 verdes · 6 roxas · 3 fantasmas"], ["Limite", "5 por pirata (além das 10 normais)"], ["Dano direto", "0 (menos as fantasmas)"]],
    specs: [["Carregar no inventário", "até 5 amaldiçoadas, além das 10 balas comuns"], ["Barril do navio", "até 99 de cada tipo por espaço"], ["Baú do bote", "até 20 de cada tipo por espaço"],
      ["Caixa de balas comum", "não aceita amaldiçoadas"], ["Cannonball Crate of the Damned", "até 50"]],
    body: [
      { h: "Verdes: contra piratas e esqueletos", p: ["Pegam uma área grande: um tiro no convés afeta a tripulação inteira, e às vezes o navio do lado também."], table: { head: ["Bala", "Efeito", "Símbolo dentro"], rows: [
        ["**Grogball**", "Deixa bêbado: visão embaçada, cambaleia e vomita.", "caneca"],
        ["**Limpball**", "Faz mancar: anda bem devagar por alguns segundos.", "osso quebrado"],
        ["**Wearyball**", "Faz **dormir**: ninguém consegue fazer nada. Ótima para impedir o reparo.", "onda e céu noturno"],
        ["**Jigball**", "Faz **dançar**: mesmo efeito da Wearyball.", "duas notas musicais"],
        ["**Venomball**", "Envenena como a cobra: tela roxa e perde 5% de vida por segundo.", "cobra"]
      ] } },
      { h: "Roxas: contra o navio", p: ["Não furam o casco e não servem contra criaturas. A parte afetada fica coberta de fumaça roxa."], table: { head: ["Bala", "Efeito"], rows: [
        ["**Anchorball**", "Inverte a âncora: se estava erguida, cai na hora (e vice-versa)."],
        ["**Peaceball**", "Trava os canhões apontando para cima por alguns segundos."],
        ["**Helmball**", "Trava o leme: só gira ~1/6 de volta para cada lado."],
        ["**Ballastball**", "Afunda o casco um pouco: buracos do 2º nível passam a entrar água."],
        ["**Riggingball**", "Recolhe todas as velas e trava por um tempo."],
        ["**Barrelball**", "Tranca os barris de suprimento do navio."]
      ] } },
      { h: "Fantasmas", table: { head: ["Bala", "Efeito"], rows: [
        ["**Phantom Cannonball**", "Bala comum com visual de fantasma verde."],
        ["**Flame Phantom Cannonball**", "Funciona como uma firebomb: incendeia onde acerta."],
        ["**Wraith Cannonball**", "A mais forte: explode como um pequeno barril de pólvora, faz vários buracos e balança o navio."]
      ] } },
      { h: "Onde achar", list: [
        "**Verdes**: barris, caixas de suprimento que boiam e o baú do bote.",
        "**Roxas**: as mesmas fontes, mas raras.",
        "**Fantasmas**: nas Cannonball Crates of the Damned, que caem da [[ghost-fleet|Frota Fantasma]], da [[v-ghost-armada|batalha contra a armada fantasma]] e do [[burning-blade]]. Cada caixa traz só 1 Wraith.",
        "Todo [[skeleton-ship|navio esqueleto]] atira um tipo fixo de bala amaldiçoada."
      ] }
    ],
    tips: [
      "Combo clássico de PvP: Wearyball ou Jigball no convés e logo depois bala comum nos buracos.",
      "Anchorball + Helmball derrubam qualquer fuga.",
      "O canhão carregado solta fumaça da cor da bala: atire logo depois de carregar para não entregar o plano.",
      "As verdes acertam aliados também: cuidado quando sua tripulação já subiu no navio inimigo.",
      "Não funcionam contra [[kraken]] e [[megalodon]]."
    ],
    related: ["armas", "municao-inventario", "pvp-naval", "skeleton-ship"],
    src: ["Cursed Cannonballs"]
  },

  /* ---------- Skeleton Lords e Ashen Lords ---------- */
  {
    id: "skeleton-lords", cat: "ficha", sub: "criaturas",
    title: "Skeleton Lords", pt: "Lordes Esqueleto e Lordes Ashen", aka: ["lorde", "lord", "ashen lord", "chefe", "boss", "graymarrow", "briggsy", "duchess", "horatio", "red ruth", "warden chi", "captain grimm"],
    img: "skeleton-lords",
    summary: "Os chefes esqueleto: onde aparecem, como lutam e o que deixam. Inclui os 4 Lordes Ashen.",
    info: [["Onde", "Fortes, Ashen Winds, Forte da Fortuna, lorotas, bounties"], ["Lorde Ashen", "~8.000 de vida em 3 fases"]],
    specs: [["Lorde Ashen: vida total", "~8.000 (fase 1: 2.000 · fase 2: 3.000 · fase 3: 3.000)"], ["Lorde Ashen: troca de fase", "ajoelha fraco; ~400–600 de dano para passar"],
      ["Lorde Esqueleto", "vida depende do tamanho da tripulação"], ["Armas", "alternam espada e pistola"]],
    body: [
      { h: "Onde você enfrenta um Lorde", table: { head: ["Lugar", "Lordes", "O que deixa"], rows: [
        ["[[skeleton-fort|Forte de Esqueleto]]", "The Mutinous Helmsman (leme nas costas), The Two-Faced Scoundrel (duas cabeças), The Duchess (vestido e joias)", "Stronghold Skull, ordens do esqueleto (Rag and Bone Crate) e a chave do cofre do forte"],
        ["[[ashen-winds]] e [[fort-of-fortune]]", "Old Horatio, Warden Chi, Captain Grimm, Red Ruth (os 4 Lordes Ashen)", "Ashen Winds Skull, Chest of Rage, Ritual Skull e ~15 tesouros da Devil's Roar saindo de gêiseres"],
        ["[[fort-of-the-damned]]", "Fantasma de Graymarrow", "Chave do cofre do Forte dos Malditos"],
        ["[[v-bounty|Bounty for a Skeleton Lord]]", "Lorde da viagem", "Corrupted Bounty Skull e 3 Dark Relics"],
        ["Lorotas", "Briggsy ([[tt-cursed-rogue]]), Graymarrow ([[tt-revenge-of-the-morningstar]]), o Gold Hoarder ([[tt-shores-of-gold]])", "Itens da história"]
      ] } },
      { h: "Ataques dos Lordes Ashen", list: [
        "**Golpe e investida**: acertam quem está perto e empurram.",
        "**Bafo de fogo**: lança-chamas pela boca. O lorde também pega fogo e queima quem está em volta.",
        "**Pedra**: arremessa rochas; as grandes vão longe, incendeiam e furam navios.",
        "**Chama esqueletos**: dois grupos de esqueletos Ashen fracos.",
        "**Nuvem de cinzas**: tapa a visão em volta.",
        "**Onda de choque** (a partir da fase 2): pancada no chão que joga longe e incendeia.",
        "**Fim do mundo** (fase 3): chuva de rochas vulcânicas do céu, igual a um vulcão."
      ] }
    ],
    tips: [
      "Contra Lorde Ashen, lute de longe: Eye of Reach e os canhões do navio são o mais seguro.",
      "Sempre tem água e um baú de munição perto do lugar da luta: use para apagar fogo e recarregar.",
      "Se ninguém estiver por perto, o Lorde Ashen joga pedras no seu navio. Deixe alguém prendendo a atenção dele.",
      "Barril de pólvora machuca, mas ele costuma explodir o barril antes. Balas verdes amaldiçoadas funcionam nele.",
      "Lordes de forte: pistola e espada; mantenha distância média e cure entre os combos."
    ],
    related: ["ashen-winds", "skeleton-fort", "fort-of-fortune", "v-bounty", "balas-amaldicoadas"],
    src: ["Skeleton Lord", "Ashen Lords"]
  },

  /* ---------- capitania ---------- */
  {
    id: "capitania", cat: "ficha", sub: "progresso",
    title: "Captaincy", pt: "Capitania: navio próprio", aka: ["capitão", "capitao", "captain", "navio próprio", "comprar navio", "milestone", "legendary ship"],
    img: "ft-ships",
    summary: "Quanto custa ter seu próprio navio, o que ele guarda entre partidas e quanto custa restaurar.",
    info: [["Sloop", "250.000 🪙"], ["Bergantim", "375.000 🪙"], ["Galeão", "500.000 🪙"]],
    specs: [["Comprar Sloop / Bergantim / Galeão", "250.000 / 375.000 / 500.000 de ouro (no menu principal)"], ["2º navio do mesmo tipo", "precisa do Título de Navio Lendário (Classe 50 em algum alinhamento)"],
      ["Nome do navio", "1 a 20 letras, sem números"], ["Restaurar um buraco", "100 de ouro, subindo 50 por vez até 450 por local"], ["Salvar cosméticos no navio", "grátis"]],
    body: [
      { h: "O que muda sendo capitão", list: [
        "O navio fica **seu**: nome no brasão, cosméticos salvos, e as marcas de batalha ficam (só visual).",
        "Você ganha **progresso do navio**: marcos (milestones) e alinhamentos que dão títulos e recompensas.",
        "Decoração de cabine: mesa, cortinas, cama, tapetes, estandartes e o **Captain's Logbook**, que registra a história do navio.",
        "No Shipwright dá para comprar **estoques prontos** que enchem os barris do navio."
      ] }
    ],
    tips: ["Comece pelo Sloop se joga sozinho ou em dupla: é o mais barato e o que mais você vai usar."],
    related: ["navios-ficha", "sloop", "brigantine", "galleon"],
    src: ["Captaincy"]
  },

  /* ---------- mascotes ---------- */
  {
    id: "mascotes", cat: "ficha", sub: "progresso",
    title: "Pets", pt: "Mascotes", aka: ["pet", "mascote", "macaco", "papagaio", "gato", "cachorro"],
    img: "pets",
    summary: "Macacos, papagaios, gatos e cachorros: como equipar, onde colocar e o que eles fazem.",
    info: [["Onde comprar", "Pirate Emporium (Ancient Coins)"], ["Tipos", "macaco, papagaio, gato, cachorro"]],
    body: [
      { h: "Como funciona", list: [
        "Equipe e dê nome no **baú de mascotes** (no navio ou na loja da Emporium em cada outpost).",
        "Pegue no colo para fazer carinho ou passar para outro pirata. Solte com o botão de guardar.",
        "Dá para colocar em vários lugares: corrimões, atrás do leme, gurupés, cesto da gávea, sinos, mesa de mapa, mesa de viagem, fogão e balcões de taverna. Gatos e cachorros cabem em menos lugares.",
        "Pode dar comida na mão, mas não tem efeito nenhum (e isca deixa o bicho enjoado).",
        "Lançado pelo canhão, ele volta para você sujo de fuligem: lave com água."
      ] },
      { h: "Reações", list: ["Dança com as músicas dos instrumentos, reage aos seus emotes e ao sino.", "Fica com medo de esqueletos, tiros, batidas e raios. Foge do fogo."] }
    ],
    tips: ["Mascote é só visual: não dá vantagem em combate nem em loot."],
    related: ["capitania"],
    src: ["Pets"]
  }
]);

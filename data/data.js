/*
 * Dados base do Guia Sea of Thieves.
 * Este arquivo é o "fallback" local: o site sempre funciona com ele,
 * mesmo offline ou abrindo direto pelo arquivo (file://).
 * O sistema de atualização (js/updater.js) pode sobrescrever qualquer
 * chave daqui com dados vindos da internet (ver remote/).
 *
 * Os artigos da wiki ficam em data/wiki-*.js (SOT_DATA.articles).
 * conf: "ok" = conferido em fonte (wiki/site oficial) | "verificar" = conferir antes de confiar
 */
window.SOT_DATA = {
  meta: {
    version: "2026.12.14-passe",
    updated: "2026-12-14",
    // AAAAMMDDnn. Dados online com dataVersion menor que este são ignorados (o site já tem algo mais novo).
    dataVersion: 2026121402,
    note: "Dados base. Itens marcados como 'verificar' precisam de conferência na wiki."
  },

  /* ---------------- CATEGORIAS DA WIKI ---------------- */
  categories: [
    {
      id: "eventos", name: "Eventos", icon: "🌩️", img: "skeleton-fleet",
      desc: "Tudo que acontece no mar: eventos mundiais, encontros, ilhas, o fundo do mar e os eventos da temporada.",
      subs: [
        { id: "ceu", name: "Eventos de céu", icon: "☁️", desc: "Eventos mundiais marcados por uma nuvem ou tornado no céu." },
        { id: "mar", name: "Encontros no mar", icon: "🌊", desc: "Aparecem do nada em mar aberto: navios esqueleto, monstros e clima." },
        { id: "ilha", name: "Ilhas e mapa", icon: "🏝️", desc: "Atividades fixas em ilhas e fortes, e perigos do mapa." },
        { id: "submersos", name: "Submersos", icon: "🐚", desc: "O que fica debaixo d'água: o reino das sereias e os naufrágios." },
        { id: "temporada", name: "Da temporada", icon: "📅", desc: "Eventos com data marcada da temporada atual." }
      ]
    },
    {
      id: "lorotas", name: "Lorotas", icon: "📖", img: "tt-shroudbreaker", alt: "Tall Tales",
      desc: "As Tall Tales: aventuras com história, por arco e em ordem. Todas podem ser jogadas em qualquer ordem.",
      subs: [
        { id: "intro", name: "Introdução", icon: "⚓" },
        { id: "sog", name: "Shores of Gold", icon: "🌅", desc: "9 lorotas atrás do Shroudbreaker." },
        { id: "ashen", name: "Ashen Age", icon: "🔥", desc: "A ascensão de Captain Flameheart." },
        { id: "apl", name: "A Pirate's Life", icon: "🏴‍☠️", desc: "Crossover com Piratas do Caribe." },
        { id: "mi", name: "Legend of Monkey Island", icon: "🐒", desc: "Crossover com Monkey Island." }
      ]
    },
    {
      id: "faccoes", name: "Facções", icon: "⚖️", img: "gold-hoarders",
      desc: "As Trading Companies: o que cada uma compra e como upar mais rápido."
    },
    {
      id: "jornadas", name: "Jornadas", icon: "⛵", img: "vaults", alt: "Voyages",
      desc: "As jornadas de cada companhia e emissário: como funcionam, onde, recompensas, dicas e qual upa mais rápido.",
      subs: [
        { id: "gh", name: "Acumuladores de Ouro", icon: "💰", desc: "Mapas, enigmas e cofres." },
        { id: "oos", name: "Ordem das Almas", icon: "💀", desc: "Bounties de esqueletos e batalhas contra fantasmas." },
        { id: "ma", name: "Aliança Mercante", icon: "📦", desc: "Animais, carga e carregamentos perdidos." },
        { id: "hc", name: "Chamado do Caçador", icon: "🎣", desc: "Pesca e caçadas." },
        { id: "rb", name: "Ossos do Ceifador", icon: "🔥", desc: "Rituais e buscas do Ceifador." },
        { id: "af", name: "Fortuna de Atena", icon: "🏛️", desc: "Jornadas de Pirate Legend." },
        { id: "raid", name: "Ataques", icon: "⚔️", desc: "Ataques sob demanda: o loot muda com a companhia escolhida." },
        { id: "outras", name: "Outras", icon: "📜", desc: "Contrabando e missões de emissário." }
      ]
    },
    {
      id: "ilhas", name: "Ilhas", icon: "🗺️", img: "sanctuary-outpost",
      desc: "Outposts, ilhas grandes e locais especiais, com região e coordenada do mapa.",
      subs: [
        { id: "shores", name: "Shores of Plenty", desc: "Região inicial, ilhas verdes e praias claras." },
        { id: "wilds", name: "The Wilds", desc: "Pântanos e rochas escuras, clima mais pesado." },
        { id: "ancient", name: "Ancient Isles", desc: "Selva densa e ruínas." },
        { id: "roar", name: "Devil's Roar", desc: "Vulcões, terremotos e gêiseres. Perigosa." },
        { id: "outros", name: "Locais especiais" }
      ]
    },
    {
      id: "tesouros", name: "Tesouros", icon: "💰", img: "chest-of-legends",
      desc: "Raridade, valores e para quem vender cada item."
    },
    {
      id: "ficha", name: "Ficha técnica", icon: "📐", img: "ft-ship-anatomy",
      desc: "Os números do jogo: limites do servidor, navios, armas, munição, inventário, criaturas e emissários.",
      subs: [
        { id: "servidor", name: "Servidor e mundo", icon: "🌐", desc: "Quantos navios e jogadores cabem, eventos simultâneos, mapa e tempos." },
        { id: "navios", name: "Navios", icon: "⛵", desc: "Tripulação, canhões, velas e estoque de cada navio." },
        { id: "combate", name: "Combate", icon: "⚔️", desc: "Dano, recarga e munição das armas; balas de canhão e arremessáveis." },
        { id: "criaturas", name: "Criaturas e perigos", icon: "🦑", desc: "Vida, dano e quantos tiros cada ameaça aguenta." },
        { id: "progresso", name: "Progresso", icon: "📈", desc: "Emissários, alianças e o passe da temporada em números." }
      ]
    },
    {
      id: "condecoracoes", name: "Condecorações", icon: "🎖️", img: "condecoracoes", alt: "Commendations", comms: true,
      desc: "Todas as condecorações do jogo, por companhia, evento e lorota: metas de cada grau, o que liberam e onde fazer."
    },
    {
      id: "guias", name: "Guias", icon: "🧭", img: "pvp-naval",
      desc: "Guias rápidos: ler o céu, lorotas, PvE, PvP e facções."
    }
  ],

  /* ---------------- TEMPORADA / PASSE ---------------- */
  season: {
    number: 22,
    name: "Temporada 22",
    patch: "3.10.0",
    img: "season-22",
    start: "2026-12-10T10:00:00Z",
    endEstimate: "2027-03-11T10:00:00Z",
    endIsEstimate: true,
    passLevels: 50,
    premiumName: "Season Pass: Premium Tier",
    premiumPrice: "999 Ancient Coins",
    highlights: [
      "Novo modo **Spotlight**: partidas curtas direto do menu, valendo Renome e Doubloons ([[spotlight-sailors-scrap]])",
      "Mais opções nas Custom Seas",
      "Passe de 50 níveis, progressão por Renome. Os níveis free somam 425 Doubloons",
      "Premium Tier: 999 Ancient Coins, com Renome mais rápido. Até 10 níveis podem ser comprados por 150 cada"
    ],
    events: [
      { id: "spotlight-sailors-scrap", name: "Spotlight: Sailor's Scrap", start: "2026-12-10T10:00:00Z", end: "2026-12-17T10:00:00Z" },
      { id: "festival-of-giving-2026", name: "Festival of Giving", start: "2026-12-17T10:00:00Z", end: "2026-12-29T10:00:00Z" },
      { id: "emporium-extravaganza-2026", name: "Emporium Extravaganza", start: "2026-12-17T10:00:00Z", end: "2027-01-06T10:00:00Z" },
      { id: "last-ship-standing", name: "Last Ship Standing: Brigantines", start: "2026-12-22T10:00:00Z", end: "2026-12-29T10:00:00Z" },
      { id: "grogmanay-2026", name: "Grogmanay", start: "2026-12-29T10:00:00Z", end: "2027-01-04T10:00:00Z" },
      { id: "great-ancient-coin-caper", name: "Great Ancient Coin Caper", start: "2027-01-08T10:00:00Z", end: "2027-01-11T10:00:00Z" },
      { id: "bilge-rats-weekender", name: "Bilge Rats Weekender", start: "2027-01-15T10:00:00Z", end: "2027-01-18T10:00:00Z" }
    ],
    /*
     * Passe da temporada: 10 conjuntos de 5 níveis.
     * Cada nível: lv, t ("free" | "premium"), ids (1 id = recompensa fixa; 3 ids = escolha 1 de 3), n (quantidade de moedas).
     * Os ids apontam para passItems, que tem a descrição de cada recompensa.
     */
    pass: {
      summary: [
        "**Grátis para todos:** doubloons, uma viagem à escolha a cada 5 níveis, um cosmético à escolha a cada 5 níveis e o prêmio do nível 50.",
        "**Premium (999 Ancient Coins):** conjunto de navio **Forked Tongue** (10 peças) + **1000 Ancient Coins** de volta + Renome mais rápido.",
        "Dá para comprar até **10 níveis** por **150 Ancient Coins** cada.",
        "Nos níveis de escolha, quem já tem os 3 cosméticos recebe **100 Ancient Coins** no fim da temporada.",
        "Comprou o premium no meio da temporada? Você recebe na hora tudo dos níveis que já passou."
      ],
      totals: { doubloons: 425, ancientCoins: 1000 },
      levels: [
        { lv: 1, t: "free", ids: ["doubloons"], n: 10 },
        { lv: 2, t: "premium", ids: ["ancient-coins"], n: 50 },
        { lv: 3, t: "free", ids: ["bombardier-stash", "sailor-stash", "cannoneer-stash"] },
        { lv: 4, t: "premium", ids: ["ft-flag"] },
        { lv: 5, t: "free", ids: ["shiver-me-emote", "sand-angel-emote", "jump-for-joy-emote"] },
        { lv: 6, t: "free", ids: ["doubloons"], n: 10 },
        { lv: 7, t: "premium", ids: ["ancient-coins"], n: 50 },
        { lv: 8, t: "free", ids: ["bombardier-stash", "sailor-stash", "cannoneer-stash"] },
        { lv: 9, t: "premium", ids: ["ft-capstan"] },
        { lv: 10, t: "free", ids: ["sing-emote", "ransacking-emote", "romantic-candle-emote"] },
        { lv: 11, t: "free", ids: ["doubloons"], n: 10 },
        { lv: 12, t: "premium", ids: ["ancient-coins"], n: 50 },
        { lv: 13, t: "free", ids: ["bombardier-stash", "sailor-stash", "cannoneer-stash"] },
        { lv: 14, t: "premium", ids: ["ft-wheel"] },
        { lv: 15, t: "free", ids: ["so-banjo", "dd-lantern", "hurdy-gurdy-plenty"] },
        { lv: 16, t: "free", ids: ["doubloons"], n: 30 },
        { lv: 17, t: "premium", ids: ["ancient-coins"], n: 75 },
        { lv: 18, t: "free", ids: ["flameheart-bounty", "skull-of-destiny", "merrick-recipe"] },
        { lv: 19, t: "premium", ids: ["ft-hull"] },
        { lv: 20, t: "free", ids: ["so-pistol", "dd-knives", "fog-eye-of-reach"] },
        { lv: 21, t: "free", ids: ["doubloons"], n: 30 },
        { lv: 22, t: "premium", ids: ["ancient-coins"], n: 75 },
        { lv: 23, t: "free", ids: ["flameheart-bounty", "skull-of-destiny", "merrick-recipe"] },
        { lv: 24, t: "premium", ids: ["ft-cannons"] },
        { lv: 25, t: "free", ids: ["so-cutlass", "dd-grapple", "black-phoenix-flag"] },
        { lv: 26, t: "free", ids: ["doubloons"], n: 30 },
        { lv: 27, t: "premium", ids: ["ancient-coins"], n: 75 },
        { lv: 28, t: "free", ids: ["flameheart-bounty", "skull-of-destiny", "merrick-recipe"] },
        { lv: 29, t: "premium", ids: ["ft-figurehead"] },
        { lv: 30, t: "free", ids: ["so-wheel", "dd-hull", "kings-ransom-cannons"] },
        { lv: 31, t: "free", ids: ["doubloons"], n: 60 },
        { lv: 32, t: "premium", ids: ["ancient-coins"], n: 125 },
        { lv: 33, t: "free", ids: ["gilded-gh", "gilded-oos", "gilded-ma"] },
        { lv: 34, t: "premium", ids: ["ft-sails"] },
        { lv: 35, t: "free", ids: ["so-capstan", "dd-cannons", "rococo-hull"] },
        { lv: 36, t: "free", ids: ["doubloons"], n: 60 },
        { lv: 37, t: "premium", ids: ["ancient-coins"], n: 125 },
        { lv: 38, t: "free", ids: ["gilded-gh", "gilded-oos", "gilded-ma"] },
        { lv: 39, t: "premium", ids: ["ft-cannon-flare"] },
        { lv: 40, t: "free", ids: ["so-sails", "dd-figurehead", "shining-pegasus-figurehead"] },
        { lv: 41, t: "free", ids: ["doubloons"], n: 60 },
        { lv: 42, t: "premium", ids: ["ancient-coins"], n: 125 },
        { lv: 43, t: "free", ids: ["gilded-gh", "gilded-oos", "gilded-ma"] },
        { lv: 44, t: "premium", ids: ["ft-collectors-figurehead"] },
        { lv: 45, t: "free", ids: ["so-collectors-figurehead", "dd-collectors-sails", "frozen-horizon-collectors-sails"] },
        { lv: 46, t: "free", ids: ["doubloons"], n: 125 },
        { lv: 47, t: "premium", ids: ["ancient-coins"], n: 250 },
        { lv: 48, t: "free", ids: ["gilded-athena", "dark-fortress-raid"], note: "Opções para Pirate Legends" },
        { lv: 49, t: "premium", ids: ["ft-collectors-sails"] },
        { lv: 50, t: "free", ids: ["crab-jab-knives"], star: true }
      ]
    },
    sources: [
      "https://www.seaofthieves.com/season-22",
      "https://www.seaofthieves.com/news/season20-launch",
      "https://seaofthieves.wiki.gg/wiki/Season_22"
    ]
  },

  /*
   * Recompensas do passe: name (como aparece no jogo), pt, kind (moeda | viagem | navio | arma | emote | instrumento | equipamento),
   * type (tipo no jogo), img, quote (descrição do jogo traduzida), desc (explicação), info (linhas extras), value (preço na Emporium, em AC).
   * Fica fora de "season" para facilitar a leitura. Online, vem de remote/pass-items.json (chave "passItems" do manifest).
   */
  passItems: {
    /* ---- moedas ---- */
    "doubloons": { name: "Doubloons", pt: "Dobrões", kind: "moeda", type: "Moeda", img: "r-doubloons",
      desc: "Moeda dos Bilge Rats. Serve para comprar, com a Larinna no **Black Market** (do lado da taverna de todo outpost), cosméticos de temporadas antigas, Letters of Recommendation e alguns emotes. Também compra itens do **Smugglers' Market** do Duke.",
      info: [["Total no passe", "425 (10+10+10, 30+30+30, 60+60+60, 125)"], ["Outras fontes", "Commendations dos Bilge Rats, Reaper's Chest, [[bilge-rats-weekender]]"]] },
    "ancient-coins": { name: "Ancient Coins", pt: "Moedas Ancestrais", kind: "moeda", type: "Moeda premium", img: "r-ancient-coins",
      desc: "A moeda da **Pirate Emporium**: compra pets, roupas, emotes e cosméticos de navio. É a moeda que normalmente se compra com dinheiro de verdade.",
      info: [["Total no passe", "1000 (50×3, 75×3, 125×3, 250)"], ["Detalhe", "O premium custa 999 e devolve 1000: na prática ele se paga se você chegar ao nível 47"]] },

    /* ---- viagens (escolha 1 de 3) ---- */
    "bombardier-stash": { name: "A Bombardier's Stash", pt: "Esconderijo do Bombardeiro", kind: "viagem", type: "Viagem limitada (Bilge Rats)", img: "r-a-bombardier-s-stash",
      quote: "Vários tipos de explosivos e poder de fogo!",
      desc: "Um mapa de X com **8 tesouros** enterrados numa ilha pequena perto de você. Quase tudo é explosivo: ótimo para quem gosta de PvP ou de explodir navio.",
      info: [["Recompensa", "1 Cannon of Rage, 1 Chest of Rage, 4 Gunpowder Barrels e 2 barris de pólvora especiais"], ["Versão sortuda", "2 Cannons of Rage, 2 Chests of Rage, 4 Gunpowder e 6 barris especiais"], ["Usos", "1 (só no High Seas)"]] },
    "sailor-stash": { name: "A Sailor's Stash", pt: "Esconderijo do Marinheiro", kind: "viagem", type: "Viagem limitada (Bilge Rats)", img: "r-a-sailor-s-stash",
      desc: "Um mapa de X com **4 tesouros** numa ilha pequena. Vem tudo que um navio precisa para uma sessão longa: madeira, comida já cozida e isca.",
      info: [["Recompensa", "Caixa com 4 pilhas de madeira; caixa com 5 carnes cozidas de cada tipo (Kraken, Megalodon, galinha, porco, cobra e tubarão) + 20 abacaxis; caixa de isca cheia; 1 Horn of Fair Winds"], ["Usos", "1 (só no High Seas)"]] },
    "cannoneer-stash": { name: "A Cannoneer's Stash", pt: "Esconderijo do Artilheiro", kind: "viagem", type: "Viagem limitada (Bilge Rats)", img: "r-a-cannoneer-s-stash", imgFit: "contain",
      desc: "Um mapa de X com **9 tesouros**. É munição para uma sessão inteira de combate naval: a escolha mais forte para PvP.",
      info: [["Recompensa", "Caixa com 6 pilhas de balas, 20 Scattershot, 20 Chainshot, 20 armadilhas, 30 Blunderbombs, 30 Firebombs e 4 Bone Callers; caixa com 2 de cada uma das 11 balas amaldiçoadas; 1 Ashen Winds Skull, 4 Obsidian Ashen Winds Skulls e 2 Tridents of Dark Tides"], ["Usos", "1 (só no High Seas)"]] },
    "flameheart-bounty": { name: "A Bounty for Flameheart's Devout Captains", pt: "Recompensa pelos Capitães de Flameheart", kind: "viagem", type: "Viagem limitada ([[order-of-souls]])", img: "r-a-bounty-for-flameheart-s-devout-captains",
      quote: "Cace e derrote perigosos Capitães Esqueleto em troca de recompensas valiosas.",
      desc: "Um pergaminho de Bounty que leva a um [[skeleton-camps|Skeleton Camp]] com **4 Skeleton Captains**. Boa para upar a [[order-of-souls]].",
      info: [["Recompensa", "1 Veiled Eye of Souls, 2 Wrathful King's Bounty Skulls e um Skeleton's Orders com 2 pontos de escavação (pode sair Captain's Chest, baú amaldiçoado, Stronghold Gunpowder, Reaper's Chest, [[ritual-skull]] ou Humble Gift)"]] },
    "skull-of-destiny": { name: "A Legendary Search for the Skull of Destiny", pt: "Busca Lendária pela Caveira do Destino", kind: "viagem", type: "Busca lendária ([[athenas-fortune]])", img: "r-a-legendary-search-for-the-skull-of-destiny",
      quote: "Use o Wayfinder of Legends para encontrar a Skull of Destiny, uma caveira imbuída das Flames of Fate.",
      desc: "Normalmente só **Pirate Legends** podem fazer. Você ganha uma bússola dourada e roxa no menu de missões que aponta sempre para a caveira enterrada: quanto mais perto, mais rápido a agulha mexe. Em cima do lugar, ela gira em círculo e é só cavar.",
      info: [["Dica", "Venda para a [[athenas-fortune]]. Vale bastante ouro e reputação"]] },
    "merrick-recipe": { name: "Merrick's Recipe Request", pt: "Pedido de Receitas do Merrick", kind: "viagem", type: "Viagem limitada ([[hunters-call]])", img: "r-merrick-s-recipe-request",
      quote: "Junte ingredientes para pratos especiais da Hunter's Call. Entregue tudo para ganhar um bônus delicioso!",
      desc: "Você recebe o **Merrick's Menu** com uma entrada, um prato principal e o prato do dia. Cada um pede peixes e carnes específicos, quase sempre cozidos (o prato do dia pode pedir cru ou queimado). Entregue na [[hunters-call]] de um seapost: cada ingrediente paga ouro com preço especial.",
      info: [["Usos", "Até 4"], ["Dica", "Use os timers da [[cozinha]] para acertar o ponto"]] },
    "gilded-gh": { name: "A Gilded Voyage for the Gold Hoarders", pt: "Viagem Dourada dos Gold Hoarders", kind: "viagem", type: "Viagem dourada ([[gold-hoarders]])", img: "r-a-gilded-voyage-for-the-gold-hoarders",
      desc: "Seis mapas de X, cada um levando a uma **ilha grande** diferente da mesma região, com 3 pontos de escavação por mapa. Vale bem mais que uma viagem comum. Veja [[gilded-voyages]].",
      info: [["Recompensa", "2 King's Chests e 1 Collector's Chest com Glittering Hoarder's Reliquaries e Crowns of Hope"]] },
    "gilded-oos": { name: "A Gilded Voyage for the Order of Souls", pt: "Viagem Dourada da Order of Souls", kind: "viagem", type: "Viagem dourada ([[order-of-souls]])", img: "r-a-gilded-voyage-for-the-order-of-souls",
      desc: "Seis Bounties em ilhas grandes de uma região: 4 com 2 a 3 Skeleton Captains e 2 com um **Skeleton Lord**. Veja [[gilded-voyages]].",
      info: [["Recompensa", "1 Wrathful King's Bounty Skull por capitão; cada Skeleton Lord dá 1 Wrathful King's Bounty Skull + 3 All-Seeing Eyes of Souls"]] },
    "gilded-ma": { name: "A Gilded Voyage for the Merchant Alliance", pt: "Viagem Dourada da Merchant Alliance", kind: "viagem", type: "Viagem dourada ([[merchant-alliance]])", img: "r-a-gilded-voyage-for-the-merchant-alliance",
      desc: "Cinco missões numa região: 2 a 3 entregas de carga (Cargo Run) e 2 a 3 mapas de X em ilhas grandes. Veja [[gilded-voyages]].",
      info: [["Recompensa", "Cada Cargo Run: 2 caixas Special Delivery de **10.000 de ouro** cada. Cada mapa: 3 Collector's Chests com Scrolls of Undiscovered Waters"]] },
    "gilded-athena": { name: "A Gilded Voyage for Athena's Fortune", pt: "Viagem Dourada da Athena's Fortune", kind: "viagem", type: "Viagem dourada ([[athenas-fortune]])", img: "r-a-gilded-voyage-for-athena-s-fortune",
      quote: "Ganhe recompensas lucrativas com esta Viagem Dourada das Ancient Isles.",
      desc: "Para **Pirate Legends**. São dois capítulos e cinco missões nas Ancient Isles: mapas de X, um Bounty de Skeleton Lord e uma entrega de carga.",
      info: [["Recompensa", "2 Talismans of Magnificent Fortunes, 1 Villainous Skull of Ancient Fortune, cargas Fortune e baús como o [[chest-of-legends]]"]] },
    "dark-fortress-raid": { name: "A Raid on a Dark Fortress", pt: "Ataque a uma Fortaleza Sombria", kind: "viagem", type: "Viagem limitada (raid)", img: "r-a-raid-on-a-dark-fortress",
      quote: "Phantoms e Ghost Fleets esperam por você num Sea Fort, guardando tesouro valioso em dois cofres!",
      desc: "Para **Pirate Legends**. Um [[sea-forts|Sea Fort]] cercado de [[ghost-fleet|navios fantasma]]: afunde 3 e o resto recua. No forte vêm ondas de phantoms e o Captain of the Fortress, que solta a chave do cofre. Depois vem outra onda de navios e mais phantoms com o Phantom Jailor, que solta a chave da cela do tesouro sombrio.",
      info: [["Dica", "Precisa de tripulação pronta para PvE naval e em terra. Leve bastante munição"]] },

    /* ---- conjunto Forked Tongue (premium) ---- */
    "ft-flag": { name: "Forked Tongue Flag", pt: "Bandeira Língua Bifurcada", kind: "navio", type: "Bandeira", img: "r-forked-tongue-flag", set: "Forked Tongue",
      quote: "Piratas capazes de tudo pela próxima moeda de ouro não são de confiança, caso alguém precise ser lembrado." },
    "ft-capstan": { name: "Forked Tongue Capstan", pt: "Cabrestante Língua Bifurcada", kind: "navio", type: "Cabrestante", img: "r-forked-tongue-capstan", set: "Forked Tongue",
      quote: "Quem não fizer força para levantar a âncora pode sentir a picada das presas..." },
    "ft-wheel": { name: "Forked Tongue Wheel", pt: "Leme Língua Bifurcada", kind: "navio", type: "Leme", img: "r-forked-tongue-wheel", set: "Forked Tongue",
      quote: "Cuidado: se você levar a tripulação para o caminho errado, ela pode atacar você no lugar dos inimigos..." },
    "ft-hull": { name: "Forked Tongue Hull", pt: "Casco Língua Bifurcada", kind: "navio", type: "Casco", img: "r-forked-tongue-hull", set: "Forked Tongue",
      quote: "Você vai precisar de um casco forte para fugir dos piratas que não gostam dos seus métodos." },
    "ft-cannons": { name: "Forked Tongue Cannons", pt: "Canhões Língua Bifurcada", kind: "navio", type: "Canhões", img: "r-forked-tongue-cannons", set: "Forked Tongue",
      quote: "Quem ousar cruzar seu caminho vai sentir a picada destes canhões!" },
    "ft-figurehead": { name: "Forked Tongue Figurehead", pt: "Carranca Língua Bifurcada", kind: "navio", type: "Carranca (figura de proa)", img: "r-forked-tongue-figurehead", set: "Forked Tongue",
      quote: "Parece que, para alguns piratas, o amor pelo ouro vai até os ossos." },
    "ft-sails": { name: "Forked Tongue Sails", pt: "Velas Língua Bifurcada", kind: "navio", type: "Velas", img: "r-forked-tongue-sails", set: "Forked Tongue",
      quote: "Este emblema já foi a marca de um grande lorde, que se perdeu na busca por riqueza sem fim." },
    "ft-cannon-flare": { name: "Forked Tongue Cannon Flare", pt: "Efeito de Canhão Língua Bifurcada", kind: "navio", type: "Efeito do disparo de canhão", img: "r-forked-tongue-cannon-flare", set: "Forked Tongue",
      quote: "Faça as tripulações inimigas entrarem em desespero ao liberar o poder dos seus canhões!",
      desc: "Muda só o visual da explosão na boca do canhão quando ele dispara." },
    "ft-collectors-figurehead": { name: "Forked Tongue Collector's Figurehead", pt: "Carranca de Colecionador Língua Bifurcada", kind: "navio", type: "Carranca de colecionador (animada)", img: "r-forked-tongue-collector-s-figurehead", set: "Forked Tongue",
      quote: "Os traidores do lorde que desenhou este navio costumavam acabar iguais a esta carranca.",
      desc: "Versão **de colecionador**: tem detalhes e efeitos extras em relação à carranca comum." },
    "ft-collectors-sails": { name: "Forked Tongue Collector's Sails", pt: "Velas de Colecionador Língua Bifurcada", kind: "navio", type: "Velas de colecionador (animadas)", img: "r-forked-tongue-collector-s-sails", set: "Forked Tongue",
      quote: "Esta insígnia brilhante tem uma história antiga, mas o futuro dela é você quem decide.",
      desc: "Versão **de colecionador**: o emblema brilha e tem efeitos que as velas comuns não têm." },

    /* ---- cosméticos à escolha (grátis) ---- */
    "shiver-me-emote": { name: "Shiver Me... Emote", pt: "Emote Tremendo de Frio", kind: "emote", type: "Emote", img: "r-shiver-me-emote", imgFit: "contain", set: "Festival of Giving", value: 149,
      quote: "Até um paraíso tropical como o Sea of Thieves pode ficar meio frio às vezes." },
    "sand-angel-emote": { name: "Sand Angel Emote", pt: "Emote Anjo na Areia", kind: "emote", type: "Emote", img: "r-sand-angel-emote", imgFit: "contain", value: 149,
      quote: "Uma brincadeira que traz boas lembranças da infância, ao custo de areia nas calças." },
    "jump-for-joy-emote": { name: "Jump for Joy Emote", pt: "Emote Pular de Alegria", kind: "emote", type: "Emote", img: "r-jump-for-joy-emote", imgFit: "contain", value: 149,
      quote: "É TÃO bom ser pirata!" },
    "sing-emote": { name: "Sing Like Nobody's Listening Emote", pt: "Emote Cantar Como se Ninguém Ouvisse", kind: "emote", type: "Emote", img: "r-sing-like-nobody-s-listening-emote", imgFit: "contain", value: 149,
      quote: "Speaking trumpet? Está mais para estrela da cantoria! Solte uns versos de 'Becalmed' para a taverna." },
    "ransacking-emote": { name: "Ransacking Emote", pt: "Emote Revirando Tudo", kind: "emote", type: "Emote", img: "r-ransacking-emote", imgFit: "contain", value: 149,
      quote: "Outro pirata roubou os melhores presentes antes de você chegar? Isso não tem nada a ver com o espírito da festa." },
    "romantic-candle-emote": { name: "Romantic Candle Emote", pt: "Emote Vela Romântica", kind: "emote", type: "Emote", img: "r-romantic-candle-emote", imgFit: "contain", value: 149,
      quote: "Se você carrega uma chama por alguém, coloque-a no chão e mostre!" },
    "so-banjo": { name: "Soaring Oracle Banjo", pt: "Banjo do Oráculo Alado", kind: "instrumento", type: "Banjo", img: "r-soaring-oracle-banjo", set: "Soaring Oracle", value: 249,
      quote: "Montado com ninhos da praia e restos do mar, este banjo sempre tem um leve cheiro de maresia." },
    "dd-lantern": { name: "Dreamers' Dust Lantern", pt: "Lanterna do Pó dos Sonhos", kind: "equipamento", type: "Lanterna", img: "r-dreamers-dust-lantern", set: "Dreamers' Dust", value: 249,
      quote: "Para espantar pesadelos, basta uma boa fonte de luz e uma mão firme." },
    "hurdy-gurdy-plenty": { name: "Hurdy-Gurdy of Plenty", pt: "Sanfona de Roda da Fartura", kind: "instrumento", type: "Hurdy-Gurdy (sanfona de roda)", img: "r-hurdy-gurdy-of-plenty", set: "Festival of Plenty", value: 249,
      quote: "Será que você consegue chegar ao fim de uma música sem outro pirata tentar dar uma mordida nesta sanfona?" },
    "so-pistol": { name: "Soaring Oracle Pistol", pt: "Pistola do Oráculo Alado", kind: "arma", type: "Pistola ([[armas|Flintlock]])", img: "r-soaring-oracle-pistol", set: "Soaring Oracle", value: 249,
      quote: "Às vezes é preciso improvisar: sem cano de pistola, uma flauta reaproveitada quebra o galho." },
    "dd-knives": { name: "Dreamers' Dust Throwing Knives", pt: "Facas de Arremesso do Pó dos Sonhos", kind: "arma", type: "Facas de arremesso", img: "r-dreamers-dust-throwing-knives", set: "Dreamers' Dust", value: 249,
      quote: "Ninguém consegue dormir com barulho de tiro. Tente algo mais silencioso." },
    "fog-eye-of-reach": { name: "Festival of Giving Eye of Reach", pt: "Eye of Reach do Festival of Giving", kind: "arma", type: "Eye of Reach (rifle)", img: "r-festival-of-giving-eye-of-reach", set: "Festival of Giving", value: 249,
      quote: "Neste Festival of Giving, que tal ser mais generoso com a munição?" },
    "so-cutlass": { name: "Soaring Oracle Cutlass", pt: "Cutelo do Oráculo Alado", kind: "arma", type: "Espada (Cutlass)", img: "r-soaring-oracle-cutlass", set: "Soaring Oracle", value: 249,
      quote: "Inspirada nas garras dos caçadores alados, esta lâmina dá conta rapidinho de quem ficar no seu caminho." },
    "dd-grapple": { name: "Dreamers' Dust Grapple Gun", pt: "Arpão de Escalada do Pó dos Sonhos", kind: "arma", type: "Grapple Gun", img: "r-dreamers-dust-grapple-gun", set: "Dreamers' Dust", value: 249,
      quote: "Alcançar alturas impossíveis não precisa ficar só nos seus sonhos." },
    "black-phoenix-flag": { name: "Black Phoenix Flag", pt: "Bandeira da Fênix Negra", kind: "navio", type: "Bandeira", img: "r-black-phoenix-flag", set: "Black Phoenix", value: 349,
      quote: "A fênix desta bandeira brilha à noite, e vai confundir qualquer observador de pássaros que passar." },
    "so-wheel": { name: "Soaring Oracle Wheel", pt: "Leme do Oráculo Alado", kind: "navio", type: "Leme", img: "r-soaring-oracle-wheel", set: "Soaring Oracle", value: 349,
      quote: "Feito de madeira desbotada pelo mar, este leme sempre traz paz nas suas mãos." },
    "dd-hull": { name: "Dreamers' Dust Hull", pt: "Casco do Pó dos Sonhos", kind: "navio", type: "Casco", img: "r-dreamers-dust-hull", set: "Dreamers' Dust", value: 349,
      quote: "Já chamaram este de navio dos sonhos. E é mesmo." },
    "kings-ransom-cannons": { name: "King's Ransom Cannons", pt: "Canhões do Resgate do Rei", kind: "navio", type: "Canhões", img: "r-king-s-ransom-cannons", set: "King's Ransom", value: 349,
      quote: "Qualquer arranhão nesta artilharia de luxo vai custar uma pequena fortuna para consertar." },
    "so-capstan": { name: "Soaring Oracle Capstan", pt: "Cabrestante do Oráculo Alado", kind: "navio", type: "Cabrestante", img: "r-soaring-oracle-capstan", set: "Soaring Oracle", value: 349,
      quote: "Ninguém vai fugir do trabalho na âncora sob o olhar atento desta escultura." },
    "dd-cannons": { name: "Dreamers' Dust Cannons", pt: "Canhões do Pó dos Sonhos", kind: "navio", type: "Canhões", img: "r-dreamers-dust-cannons", set: "Dreamers' Dust", value: 349,
      quote: "Para um pirata calejado, o rugido dos canhões é uma espécie de canção de ninar." },
    "rococo-hull": { name: "Rococo Hull", pt: "Casco Rococó", kind: "navio", type: "Casco", img: "r-rococo-hull", set: "Rococo", value: 349,
      quote: "Você não acreditaria nas festas extravagantes que já aconteceram dentro deste casco." },
    "so-sails": { name: "Soaring Oracle Sails", pt: "Velas do Oráculo Alado", kind: "navio", type: "Velas", img: "r-soaring-oracle-sails", set: "Soaring Oracle", value: 599,
      quote: "As cores apagadas destas velas parecem inofensivas de longe, mas os inimigos não devem chegar perto demais." },
    "dd-figurehead": { name: "Dreamers' Dust Figurehead", pt: "Carranca do Pó dos Sonhos", kind: "navio", type: "Carranca", img: "r-dreamers-dust-figurehead", set: "Dreamers' Dust", value: 599,
      quote: "Dizem que esta figura mítica guia qualquer navio em segurança pela névoa do sono." },
    "shining-pegasus-figurehead": { name: "Shining Pegasus Figurehead", pt: "Carranca do Pégaso Brilhante", kind: "navio", type: "Carranca", img: "r-shining-pegasus-figurehead", set: "Shining Pegasus", value: 399,
      quote: "Cavalgue como o vento com esta carranca de mármore reluzente." },
    "so-collectors-figurehead": { name: "Soaring Oracle Collector's Figurehead", pt: "Carranca de Colecionador do Oráculo Alado", kind: "navio", type: "Carranca de colecionador", img: "r-soaring-oracle-collector-s-figurehead", set: "Soaring Oracle", value: 799,
      quote: "Quem vê os sinos de vento e as asas abertas como boas-vindas deveria reparar também nas garras." },
    "dd-collectors-sails": { name: "Dreamers' Dust Collector's Sails", pt: "Velas de Colecionador do Pó dos Sonhos", kind: "navio", type: "Velas de colecionador", img: "r-dreamers-dust-collector-s-sails", set: "Dreamers' Dust", value: 799,
      quote: "Estas velas foram tecidas com os sonhos de bichos-da-seda. Pelo menos foi o que o carpinteiro disse." },
    "frozen-horizon-collectors-sails": { name: "Collector's Frozen Horizon Sails", pt: "Velas de Colecionador do Horizonte Congelado", kind: "navio", type: "Velas de colecionador", img: "r-collector-s-frozen-horizon-sails", set: "Frozen Horizon", value: 799,
      quote: "Todo mundo vai saber que o inverno chegou quando avistar estas velas no horizonte." },

    /* ---- prêmio final ---- */
    "crab-jab-knives": { name: "Crab Jab Throwing Knives", pt: "Facas de Arremesso Cutucada de Caranguejo", kind: "arma", type: "Facas de arremesso", img: "r-crab-jab-throwing-knives",
      quote: "Ajuda pode vir dos lugares mais inesperados no Sea of Thieves, para quem estiver disposto a procurar.",
      desc: "O **prêmio principal** da temporada, no nível 50, grátis para todos. É exclusivo da Temporada 22: depois que ela acabar, só volta (se voltar) no Black Market." }
  },

  /* ---------------- COZINHA ---------------- */
  cooking: {
    items: [
      { id: "fish",    name: "Peixe",            img: "food-fish",     under: 30,  cooked: 40,  burnt: 80,  icon: "🐟" },
      { id: "trophy",  name: "Peixe troféu",     img: "food-fish",     under: 80,  cooked: 90,  burnt: 180, icon: "🐠" },
      { id: "meat",    name: "Carne animal",     img: "food-meat",     under: 50,  cooked: 60,  burnt: 120, icon: "🍖", note: "Galinha, porco, cobra, tubarão" },
      { id: "monster", name: "Carne de monstro", img: "food-monster",  under: 100, cooked: 120, burnt: 240, icon: "🦑", note: "Kraken e Megalodon" },
      { id: "merfruit",name: "Merfruit",         img: "food-merfruit", under: null,cooked: 20,  burnt: 60,  icon: "🍈", note: "Vira Enchanted Merfruit" },
      { id: "fruit",   name: "Fruta / isca",     img: "food-fruit",    under: null,cooked: null,burnt: 10,  icon: "🍌", note: "Só queima, não cozinha" }
    ],
    facts: [
      "Malpassado ou cru faz vomitar (visão borrada).",
      "Queimado quase não cura e vale quase nada.",
      "Comida queimando por ~5 min incendeia o fogão, e o fogo se espalha pelo navio.",
      "Cada carne ou peixe dá 2 mordidas.",
      "Carne animal cozida vale 45 de ouro. Carne de monstro cozida vale 450 ([[hunters-call]])."
    ],
    tips: [
      "Comece o timer no MESMO instante em que colocar na panela.",
      "Cada fogão tem só uma panela: faça fila pelo tempo (peixe primeiro, monstro por último).",
      "Antes de PvP, cozinhe carne de monstro: cura muito mais e enche a barra de regeneração.",
      "Se for sair do navio, tire a comida do fogo. Fogão em chamas afunda navio parado.",
      "Os [[sea-forts]] têm um fogão que cozinha 4 itens de uma vez."
    ],
    conf: "ok",
    source: "https://seaofthieves.wiki.gg/wiki/Cooking"
  },

  /* ---------------- TESOUROS ---------------- */
  treasureTiers: [
    { tier: 1, name: "Castaway / Foul", note: "Comum, baixo valor" },
    { tier: 2, name: "Seafarer's / Disgraced", note: "Comum" },
    { tier: 3, name: "Marauder's / Hateful", note: "Médio" },
    { tier: 4, name: "Captain's / Villainous", note: "Alto" },
    { tier: 5, name: "Legends / Ancient Fortune", note: "Muito alto" }
  ],
  treasures: [
    { id: "ritual-skull", name: "Ritual Skull", faction: "—", use: "Abre o Fort of the Damned", conf: "ok" },
    { name: "Carne animal cozida", faction: "hunters-call", gold: 45, conf: "ok" },
    { name: "Carne de monstro cozida", faction: "hunters-call", gold: 450, conf: "ok" },
    { id: "orb-of-secrets", name: "Orb of Secrets", faction: "Qualquer companhia", gold: 20000, conf: "verificar" },
    { id: "captains-chest", name: "Captain's Chest", faction: "gold-hoarders", gold: null, conf: "verificar" },
    { id: "chest-of-legends", name: "Chest of Legends", faction: "gold-hoarders", gold: null, conf: "verificar" },
    { id: "villainous-skull", name: "Villainous Skull", faction: "order-of-souls", gold: null, conf: "verificar" },
    { id: "emissary-flag", name: "Bandeira de emissário (roubada)", faction: "reapers-bones", gold: null, conf: "verificar" }
  ],
  treasureTips: [
    "Espalhe o loot por pontos diferentes do navio: quem invadir leva menos.",
    "Venda primeiro o mais valioso: se for atacado, o prejuízo é menor.",
    "Itens com efeito (Chest of Sorrow, Chest of Rage) dão trabalho: venda logo.",
    "Os valores exatos variam com o grau do emissário (ver [[upar-faccoes]])."
  ],

  /* ---------------- PvP (usado pelos guias) ---------------- */
  pvpNaval: [
    { title: "Mira de canhão", text: "Ajuste a altura pela distância e mire à frente do alvo, na direção do movimento. Furo na linha d'água vale mais." },
    { title: "Balas de corrente", text: "Derrubam o mastro: o inimigo perde velocidade e você escolhe a distância." },
    { title: "Pular no navio (cannon boarding)", text: "Atire-se pelo canhão quando estiver perto. Leve blunderbomb ou firebomb." },
    { title: "Curva com âncora", text: "Âncora + leme travado = virada de 180°. Use para fugir ou pegar o inimigo de lado." },
    { title: "Fogo", text: "Firebomb e balas de fogo atrapalham o reparo. Tenha o balde pronto." },
    { title: "Defesa da escada", text: "Fique perto da escada com o blunderbuss quando o inimigo tentar subir." }
  ],
  pvpLand: [
    { title: "Loadouts comuns", text: "Cutlass + Blunderbuss (curto alcance) ou Eye of Reach + Blunderbuss (versátil)." },
    { title: "Double gun", text: "Troque de arma logo depois de atirar para pular o tempo de recarga visível." },
    { title: "Cura", text: "Coma entre as trocas. Se der para recuar 2 passos, não coma no meio do combate." },
    { title: "Altura", text: "Lugar mais alto dá vantagem de mira. Use o relevo das ilhas." },
    { title: "Arremessáveis", text: "Blunderbomb empurra, firebomb incendeia, faca de arremesso finaliza." }
  ]
};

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
    version: "2026.12.14-wiki",
    updated: "2026-12-14",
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
    rewards: [
      { level: 1, track: "free", name: "10 Doubloons", type: "moeda", conf: "ok" },
      { level: 2, track: "premium", name: "50 Ancient Coins", type: "moeda", conf: "ok" },
      { level: 4, track: "free", name: "Forked Tongue Flag", type: "cosmético", conf: "ok" }
    ],
    sources: [
      "https://www.seaofthieves.com/season-22",
      "https://seaofthieves.wiki.gg/wiki/Season_22"
    ]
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

/*
 * Artigos de facções, ilhas, tesouros e guias.
 *
 * Formato de um artigo (todos os campos de texto aceitam [[id|link]] e **negrito**):
 *   id       identificador único (vira a URL #/w/id)
 *   cat/sub  categoria e subcategoria (ver SOT_DATA.categories em data/data.js)
 *   title    nome oficial (em inglês, como aparece no jogo)
 *   pt       nome/tradução em português (aparece como subtítulo)
 *   aka      apelidos extras para a busca
 *   img      nome da imagem em assets/img/ (sem .webp); imgFit:"contain" para ícones
 *   cloud    imagem extra do sinal no céu (infobox)
 *   sky      descrição do sinal no céu (entra no guia "Como ler o céu")
 *   summary  uma frase para os cards e a busca
 *   info     linhas da infobox: [["Rótulo","Valor"], ...]
 *   body     seções: { h, p:[...], list:[...], table:{head,rows}, gallery:[{img,cap}], widget }
 *   tips     dicas (caixa dourada)
 *   related  ids para "Veja também"
 *   src      títulos de páginas em seaofthieves.wiki.gg usadas como fonte
 *   conf     "verificar" quando algo ainda não foi conferido
 */
window.SOT_DATA.articles = (window.SOT_DATA.articles || []).concat([

  /* ======================= FACÇÕES ======================= */
  {
    id: "gold-hoarders", cat: "faccoes", color: "#e0b04a",
    title: "Gold Hoarders", pt: "Acumuladores de Ouro", aka: ["gh", "baú", "mapa do tesouro"],
    img: "gold-hoarders",
    summary: "Baús, mapas do tesouro, enigmas e cofres.",
    info: [["Tipo", "Trading Company"], ["Compra", "Baús e tesouros de ouro"], ["Emissário", "Nível 15"]],
    body: [
      { h: "O que faz", p: ["Viagens de mapa de X, enigmas e [[vaults|cofres]] dos Ancients. Compra baús, do Castaway ao [[chest-of-legends]], além de joias e tesouros de ouro."] }
    ],
    tips: [
      "Faça os [[vaults|cofres]]: muitos baús de uma vez só.",
      "Junte várias viagens antes de vender, assim você vai menos vezes ao outpost.",
      "Baús de [[skeleton-fort|fortes]] e [[skeleton-fleet|frotas]] também vendem aqui."
    ],
    related: ["captains-chest", "chest-of-legends", "vaults", "upar-faccoes"],
    src: ["Gold Hoarders"]
  },
  {
    id: "order-of-souls", cat: "faccoes", color: "#9b7fe0",
    title: "Order of Souls", pt: "Ordem das Almas", aka: ["oos", "caveira", "bounty"],
    img: "order-of-souls",
    summary: "Caçar capitães esqueleto e vender caveiras.",
    info: [["Tipo", "Trading Company"], ["Compra", "Caveiras (Foul → Villainous)"], ["Emissário", "Nível 15"]],
    body: [
      { h: "O que faz", p: ["Missões de Bounty contra capitães esqueleto. Compra caveiras, da Foul até a [[villainous-skull]], e também a Ashen Winds Skull do [[ashen-winds]]."] }
    ],
    tips: [
      "Bounties de nível alto dão caveiras mais valiosas.",
      "[[skeleton-fort|Fortes]] e [[skeleton-fleet|frotas]] dão muita caveira, ótimo para subir rápido.",
      "Emissário da Order of Souls ganha reputação matando Skeleton Captains."
    ],
    related: ["villainous-skull", "skeleton-fort", "ashen-winds", "upar-faccoes"],
    src: ["Order of Souls"]
  },
  {
    id: "merchant-alliance", cat: "faccoes", color: "#4fb3a9",
    title: "Merchant Alliance", pt: "Aliança Mercante", aka: ["ma", "carga", "entrega"],
    img: "merchant-alliance",
    summary: "Entregas de carga, animais e suprimentos.",
    info: [["Tipo", "Trading Company"], ["Compra", "Carga, animais, Mermaid Gems"], ["Emissário", "Nível 15"]],
    body: [
      { h: "O que faz", p: ["Contratos de entrega: caixas de carga, animais engaiolados e materiais. Também compra as Mermaid Gems das [[mermaid-statues]]."] }
    ],
    tips: [
      "Carga molhada ou quebrada vale menos: guarde no porão.",
      "Mermaid Gems no fundo do mar vendem aqui e são rápidas de pegar.",
      "Junte entregas que vão para o mesmo destino."
    ],
    related: ["mermaid-statues", "shipwrecks", "upar-faccoes"],
    src: ["Merchant Alliance"]
  },
  {
    id: "athenas-fortune", cat: "faccoes", color: "#5ec2e8",
    title: "Athena's Fortune", pt: "Fortuna de Atena", aka: ["af", "pirate legend", "lenda pirata"],
    img: "athenas-fortune",
    summary: "Facção de Pirate Legend, com viagens lendárias.",
    info: [["Tipo", "Facção lendária"], ["Requisito", "Pirate Legend"], ["Compra", "Tesouros de Athena"]],
    body: [
      { h: "O que faz", p: ["Só para Pirate Legends: nível 50 em 3 Trading Companies e a promoção comprada em cada uma. Tem viagens próprias, como a [[legend-of-the-veil]]. O tesouro dela também aparece no [[fort-of-fortune]]."] }
    ],
    tips: [
      "Loot de Athena atrai PvP. Se estiver sendo caçado, venda em lotes pequenos.",
      "Ative [[tt-shroudbreaker]] antes de uma viagem de Athena: os esqueletos nascem mais fracos."
    ],
    related: ["legend-of-the-veil", "fort-of-fortune", "upar-faccoes"],
    src: ["Athena's Fortune"]
  },
  {
    id: "reapers-bones", cat: "faccoes", color: "#d9534f",
    title: "Reaper's Bones", pt: "Ossos do Ceifador", aka: ["rb", "reaper", "pvp"],
    img: "reapers-bones",
    summary: "Facção PvP: compra loot de qualquer facção e bandeiras de emissário roubadas.",
    info: [["Tipo", "Trading Company (PvP)"], ["Compra", "Tudo, com menos reputação"], ["Emissário", "Sem nível mínimo"]],
    body: [
      { h: "O que faz", p: ["Compra o loot de todas as outras companhias (com menos reputação), o Reaper's Chest e as [[emissary-flag|bandeiras de emissário]] roubadas. Tem eventos próprios, como a [[reaper-fortress]]."] }
    ],
    tips: [
      "Não tem nível mínimo para ser emissário.",
      "Roubar e vender bandeiras de emissário dá muita reputação e commendations.",
      "Seu navio aparece no mapa da Reaper's Hideout: espere visitas."
    ],
    related: ["emissary-flag", "reaper-fortress", "pvp-naval", "upar-faccoes"],
    src: ["Reaper's Bones"]
  },
  {
    id: "hunters-call", cat: "faccoes", color: "#7fbf5a",
    title: "The Hunter's Call", pt: "Chamado do Caçador", aka: ["hc", "pesca", "caça", "peixe"],
    img: "hunters-call",
    summary: "Pesca, caça e cozinha.",
    info: [["Tipo", "Trading Company"], ["Compra", "Peixes, carnes cozidas, troféus"], ["Grau V", "Revela Ancient Megalodons"]],
    body: [
      { h: "O que faz", p: ["Compra peixes, carnes cozidas e troféus. Carne de [[megalodon]] ou [[kraken]] cozida vale 450 de ouro. No Grau V de emissário, os Ancient Megalodons aparecem marcados no mapa."] }
    ],
    tips: [
      "Use a isca certa para cada peixe.",
      "Peixe troféu cozido vale bem mais.",
      "Use os timers da [[cozinha]] para não queimar nada."
    ],
    related: ["megalodon", "kraken", "cozinha", "upar-faccoes"],
    src: ["Hunter's Call"]
  },

  /* ======================= ILHAS ======================= */
  { id: "sanctuary-outpost", cat: "ilhas", sub: "shores", title: "Sanctuary Outpost", type: "Outpost", grid: "F-7",
    img: "sanctuary-outpost", summary: "Outpost na Shores of Plenty. Aqui começa a lorota [[tt-wild-rose]].",
    info: [["Tipo", "Outpost"], ["Região", "Shores of Plenty"], ["Coordenada", "F-7"]],
    body: [{ h: "Lorotas", p: ["Madame Olive inicia [[tt-wild-rose]]."] }], src: ["Sanctuary Outpost"] },
  { id: "golden-sands-outpost", cat: "ilhas", sub: "shores", title: "Port Merrick", pt: "antigo Golden Sands Outpost", aka: ["golden sands", "areias douradas", "merrick"],
    type: "Outpost", grid: "D-10",
    img: "golden-sands-outpost", summary: "Outpost na Shores of Plenty, antes chamado Golden Sands. Reconstruído como cidade portuária e renomeado em homenagem a Merrick.",
    info: [["Tipo", "Outpost"], ["Região", "Shores of Plenty"], ["Coordenada", "D-10"], ["Nome antigo", "Golden Sands Outpost"]],
    body: [{ h: "História", p: ["Na aventura Lost Sands (2022) a comunidade escolheu salvar o outpost. Ele foi reconstruído (New Golden Sands), fortificado com pedra e, na versão 2.8.1, virou a cidade portuária **Port Merrick**."] }],
    src: ["Port Merrick"] },
  { id: "plunder-outpost", cat: "ilhas", sub: "ancient", title: "Plunder Outpost", type: "Outpost", grid: "J-18",
    img: "plunder-outpost", summary: "Outpost nas Ancient Isles. Madame Olivia inicia [[tt-cursed-rogue]].",
    info: [["Tipo", "Outpost"], ["Região", "The Ancient Isles"], ["Coordenada", "J-18"]],
    body: [{ h: "Lorotas", p: ["Na tenda da [[order-of-souls]], Madame Olivia inicia [[tt-cursed-rogue]]."] }], src: ["Plunder Outpost"] },
  { id: "dagger-tooth-outpost", cat: "ilhas", sub: "wilds", title: "Dagger Tooth Outpost", type: "Outpost", grid: "M-8",
    img: "dagger-tooth-outpost", summary: "Outpost na The Wilds. Sandra inicia [[tt-revenge-of-the-morningstar]].",
    info: [["Tipo", "Outpost"], ["Região", "The Wilds"], ["Coordenada", "M-8"]],
    body: [{ h: "Lorotas", p: ["No estaleiro, Sandra inicia [[tt-revenge-of-the-morningstar]]."] }], src: ["Dagger Tooth Outpost"] },
  { id: "galleons-grave-outpost", cat: "ilhas", sub: "wilds", title: "Galleon's Grave Outpost", type: "Outpost", grid: "R-8",
    img: "galleons-grave-outpost", summary: "Outpost na The Wilds.",
    info: [["Tipo", "Outpost"], ["Região", "The Wilds"], ["Coordenada", "R-8"]], src: ["Galleon's Grave Outpost"] },
  { id: "ancient-spire-outpost", cat: "ilhas", sub: "ancient", title: "Ancient Spire Outpost", type: "Outpost", grid: "Q-17",
    img: "ancient-spire-outpost", summary: "Outpost nas Ancient Isles. Tasha inicia [[tt-legendary-storyteller]].",
    info: [["Tipo", "Outpost"], ["Região", "The Ancient Isles"], ["Coordenada", "Q-17"]],
    body: [{ h: "Lorotas", p: ["Na taverna The Unicorn, Tasha inicia [[tt-legendary-storyteller]]."] }], src: ["Ancient Spire Outpost"] },
  { id: "morrows-peak-outpost", cat: "ilhas", sub: "roar", title: "Morrow's Peak Outpost", type: "Outpost", grid: "V-17",
    img: "morrows-peak-outpost", summary: "Outpost na Devil's Roar. Ponto de partida de [[tt-shores-of-gold]] e [[tt-heart-of-fire]].",
    info: [["Tipo", "Outpost"], ["Região", "The Devil's Roar"], ["Coordenada", "V-17"]],
    body: [{ h: "Lorotas", list: ["Grace, na carroça: [[tt-shores-of-gold]].", "Tallulah, na taverna The Charred Parrot: [[tt-heart-of-fire]]."] }],
    tips: ["Fica na Devil's Roar: cuidado com os [[volcanoes|vulcões]]."], src: ["Morrow's Peak Outpost"] },
  { id: "crooks-hollow", cat: "ilhas", sub: "ancient", title: "Crook's Hollow", type: "Ilha grande", grid: "M-16",
    img: "crooks-hollow", summary: "Ilha grande nas Ancient Isles.",
    info: [["Tipo", "Ilha grande"], ["Região", "The Ancient Isles"], ["Coordenada", "M-16"]], src: ["Crook's Hollow"] },
  { id: "plunder-valley", cat: "ilhas", sub: "ancient", title: "Plunder Valley", type: "Ilha grande", grid: "G-16",
    img: "plunder-valley", summary: "Ilha grande nas Ancient Isles. Salty inicia [[tt-art-of-the-trickster]].",
    info: [["Tipo", "Ilha grande"], ["Região", "The Ancient Isles"], ["Coordenada", "G-16"]],
    body: [{ h: "Lorotas", p: ["No naufrágio da costa leste, Salty inicia [[tt-art-of-the-trickster]]."] }], src: ["Plunder Valley"] },
  { id: "thieves-haven", cat: "ilhas", sub: "ancient", title: "Thieves' Haven", type: "Ilha grande", grid: "L-20",
    img: "thieves-haven", summary: "Ilha grande nas Ancient Isles.",
    info: [["Tipo", "Ilha grande"], ["Região", "The Ancient Isles"], ["Coordenada", "L-20"]], src: ["Thieves' Haven"] },
  { id: "fetchers-rest", cat: "ilhas", sub: "roar", title: "Fetcher's Rest", type: "Ilha grande", grid: "V-12",
    img: "fetchers-rest", summary: "Ilha grande na Devil's Roar.",
    info: [["Tipo", "Ilha grande"], ["Região", "The Devil's Roar"], ["Coordenada", "V-12"]],
    tips: ["Ilha vulcânica: veja [[volcanoes]]."], src: ["Fetcher's Rest"] },
  { id: "flintlock-peninsula", cat: "ilhas", sub: "roar", title: "Flintlock Peninsula", type: "Ilha grande", grid: "W-14",
    img: "flintlock-peninsula", summary: "Ilha grande na Devil's Roar.",
    info: [["Tipo", "Ilha grande"], ["Região", "The Devil's Roar"], ["Coordenada", "W-14"]], src: ["Flintlock Peninsula"] },
  { id: "shipwreck-bay", cat: "ilhas", sub: "wilds", title: "Shipwreck Bay", type: "Ilha grande", grid: "M-10",
    img: "shipwreck-bay", summary: "Ilha grande na The Wilds, com o naufrágio Blackwyche. Lá começa [[tt-seabound-soul]].",
    info: [["Tipo", "Ilha grande"], ["Região", "The Wilds"], ["Coordenada", "M-10"]],
    body: [{ h: "Lorotas", p: ["Na cabine do capitão do Blackwyche começa [[tt-seabound-soul]]."] }], src: ["Shipwreck Bay"] },
  { id: "north-star-seapost", cat: "ilhas", sub: "shores", title: "The North Star Seapost", type: "Seapost", grid: "H-10",
    img: "north-star-seapost", summary: "Seapost na Shores of Plenty. Sudds inicia [[tt-stars-of-a-thief]].",
    info: [["Tipo", "Seapost"], ["Região", "Shores of Plenty"], ["Coordenada", "H-10"]],
    body: [{ h: "Lorotas", p: ["Na mesa de Sudds começa [[tt-stars-of-a-thief]]."] }], src: ["The North Star Seapost"] },
  { id: "ferry-of-the-damned", cat: "ilhas", sub: "outros", title: "Ferry of the Damned", pt: "Balsa dos Malditos", type: "Local especial",
    img: "ferry-of-the-damned", summary: "O barco do Ferryman, para onde todo pirata vai quando morre.",
    info: [["Tipo", "Local especial"], ["Como chegar", "Morrendo"]],
    specs: [["Espera mínima (tripulação derrotada)", "Solo 15 s · dupla 19 s · trio 23 s · quarteto 25 s"], ["Armoury", "Sim: troque de arma antes de voltar"]],
    body: [{ h: "Para que serve", list: [
      "Pegar as Flames of Fate do [[fort-of-the-damned]]. A cor depende de como você morreu.",
      "Começar a lorota [[tt-fate-of-the-morningstar]]."
    ] }],
    tips: ["O tempo de espera aumenta se você morrer várias vezes seguidas."],
    related: ["fort-of-the-damned", "tt-fate-of-the-morningstar"], src: ["Ferry of the Damned"] },

  /* ======================= TESOUROS ======================= */
  { id: "ritual-skull", cat: "tesouros", title: "Ritual Skull", pt: "Caveira Ritual",
    img: "ritual-skull", imgFit: "contain",
    summary: "Caveira usada para ativar o Fort of the Damned.",
    info: [["Tipo", "Tesouro / item de ritual"], ["Uso", "Ativar o [[fort-of-the-damned]]"]],
    body: [{ h: "Onde conseguir", list: [
      "O navio do capitão da [[skeleton-fleet]] tem pelo menos uma garantida (costuma ter 3).",
      "Qualquer [[skeleton-ship|navio esqueleto]] tem chance de trazer uma."
    ] }],
    related: ["fort-of-the-damned", "skeleton-fleet"], src: ["Ritual Skull", "Fort of the Damned (Raid)"] },
  { id: "captains-chest", cat: "tesouros", title: "Captain's Chest", pt: "Baú do Capitão",
    img: "captains-chest", imgFit: "contain",
    summary: "Baú de raridade alta dos Gold Hoarders.",
    info: [["Vende para", "[[gold-hoarders]]"], ["Raridade", "Alta (grau 4)"]],
    related: ["gold-hoarders", "chest-of-legends"], src: ["Captain's Chest"], conf: "verificar" },
  { id: "chest-of-legends", cat: "tesouros", title: "Chest of Legends", pt: "Baú das Lendas",
    img: "chest-of-legends", imgFit: "contain",
    summary: "O baú mais valioso dos Gold Hoarders.",
    info: [["Vende para", "[[gold-hoarders]]"], ["Raridade", "Máxima (grau 5)"], ["Onde", "Cofres, [[fort-of-the-damned]]"]],
    related: ["gold-hoarders", "captains-chest", "fort-of-the-damned"], src: ["Chest of Legends"], conf: "verificar" },
  { id: "villainous-skull", cat: "tesouros", title: "Villainous Bounty Skull", pt: "Caveira Vilanesca",
    img: "villainous-skull", imgFit: "contain",
    summary: "A caveira comum mais valiosa da Order of Souls.",
    info: [["Vende para", "[[order-of-souls]]"], ["Raridade", "Alta (grau 4)"], ["Onde", "Skeleton Captain do [[skeleton-fort]]"]],
    related: ["order-of-souls", "skeleton-fort"], src: ["Villainous Bounty Skull"], conf: "verificar" },
  { id: "orb-of-secrets", cat: "tesouros", title: "Orb of Secrets", pt: "Orbe dos Segredos",
    img: "orb-of-secrets", imgFit: "contain",
    summary: "Orbe da cripta dos Skeleton Camps, usada para parar ou completar o ritual.",
    info: [["Onde", "Cripta dos [[skeleton-camps]]"], ["Uso", "Parar ou completar o ritual"]],
    related: ["skeleton-camps", "burning-blade"], src: ["Orb of Secrets", "Skeleton Camps"], conf: "verificar" },
  { id: "emissary-flag", cat: "tesouros", title: "Bandeiras de Emissário", pt: "Emissary Flags",
    img: "emissary-flag", imgFit: "contain",
    summary: "Bandeiras roubadas de navios emissários, vendidas aos Reaper's Bones.",
    info: [["Vende para", "[[reapers-bones]]"], ["Valor", "Cresce com o grau do emissário roubado"]],
    body: [{ h: "Como conseguir", p: ["Afunde um navio que esteja sendo emissário e pegue a bandeira que boia. O valor depende do grau do emissário."] }],
    related: ["reapers-bones", "pvp-naval"], src: ["Emissary Flag"], conf: "verificar" },

  /* ======================= GUIAS ======================= */
  {
    id: "nomes-pt", cat: "guias",
    title: "Nomes em português", pt: "Os nomes oficiais do jogo em PT-BR", aka: ["glossario", "glossário", "traducao", "tradução", "nome em ingles", "portugues"],
    img: "condecoracoes", imgFit: "contain",
    summary: "Como cada coisa se chama no jogo em português, com o nome em inglês do lado. O site usa estes nomes em todas as páginas.",
    info: [["Fonte", "seaofthieves.com/pt-br"], ["Oficial", "visto escrito pela Rare"], ["Provável", "segue o padrão, falta confirmar"]],
    body: [
      { p: [
        "O site mostra os nomes oficiais do jogo em português. A wiki da comunidade e muitos guias usam os nomes em inglês, então cada artigo mostra o nome em inglês logo abaixo do título e a busca aceita os dois.",
        "Os nomes marcados como **oficial** foram vistos no site oficial em português (Academia Pirata, páginas das companhias e das temporadas). Os marcados como **provável** seguem o mesmo padrão, mas ainda não foram vistos escritos pela Rare. Lugares (ilhas, regiões, The Devil's Roar), o Burning Blade e os nomes das condecorações ficam em inglês, como no próprio site oficial."
      ]},
      { h: "Glossário", widget: "glossario" }
    ],
    tips: ["Achou no jogo um nome diferente do que está aqui? Ele vale mais que o site: dá para corrigir em data/glossario.js."],
    related: ["lorotas-como-funciona", "upar-faccoes"],
    src: []
  },
  {
    id: "como-ler-o-ceu", cat: "guias", title: "Como ler o céu", pt: "Guia rápido de sinais",
    img: "skeleton-fleet", icon: "🌩️", aka: ["nuvem", "sinal", "céu", "tornado", "caveira"],
    summary: "Viu uma nuvem estranha? Compare aqui e descubra qual evento está ativo.",
    body: [
      { h: "", p: ["Só **um** evento mundial fica ativo por servidor (as raids, como o [[fort-of-the-damned]], podem coexistir). Quando ele termina, a nuvem some e o [[kraken]] pode atacar."] },
      { h: "Sinais no céu", widget: "sky" },
      { h: "Sinais no mar", list: [
        "**Bando grande de gaivotas:** [[shipwrecks|naufrágio]] embaixo. Bando pequeno: barris boiando.",
        "**Brilho roxo em espiral na água:** [[siren-shrines|Siren Shrine]] ou [[siren-treasuries|Treasury]] ativa.",
        "**Fumaça subindo de uma torre numa ilha pequena:** [[skeleton-camps|Skeleton Camp]] ativo.",
        "**Bandeira hasteada e luzes fantasma num forte de pedra:** [[sea-forts|Sea Fort]] ativo.",
        "**Água ficando preta:** [[kraken]]!",
        "**Violinos tensos:** [[megalodon]]."
      ]}
    ],
    related: ["skeleton-fort", "skeleton-fleet", "ghost-fleet", "ashen-winds"],
    src: ["Encounters"]
  },
  {
    id: "lorotas-como-funciona", cat: "guias", title: "Lorotas: como funcionam", pt: "Tall Tales",
    img: "tales-icon", imgFit: "contain", aka: ["tall tales", "tale book", "checkpoint"],
    summary: "Como começar, salvar checkpoint e farmar as lorotas.",
    info: [["Recompensa", "8.000 de ouro por lorota"], ["Ordem", "Livre (desde o patch 2.10.1)"]],
    body: [
      { h: "Começar", p: ["Vote no **Tale Book** ao lado do NPC (o local aparece no Map Table) ou direto na **Quest Table** do navio. O Tale Book fica no menu de missões e dá as pistas do próximo passo."] },
      { h: "Checkpoints", p: ["Cada capítulo concluído salva um checkpoint. Você guarda um por lorota, e o mais novo substitui o anterior. Para retomar, vote no checkpoint na Voyage Table. Ao terminar a lorota, os checkpoints somem."] },
      { h: "Journals e itens", p: ["Cada lorota tem **Journals** escondidos que só aparecem com ela ativa, e cada Journal dá uma pista do próximo. Se você perder um item de missão, a lorota falha e é preciso recomeçar do checkpoint."] },
      { h: "Todas as lorotas", widget: "tales" }
    ],
    tips: [
      "**Chefe mais fácil:** a vida do chefe acompanha o tamanho da tripulação. Deixe só 1–2 pessoas no servidor ao começar a luta e o resto volta depois.",
      "**Trocar o enigma:** cancele e vote de novo no checkpoint para sortear outros locais.",
      "**Farmar commendations:** um tripulante vota no último checkpoint e sai antes do final. Ele mantém o checkpoint e o resto refaz o final.",
      "Algumas lorotas dão vantagens enquanto ativas, como as de [[tt-shroudbreaker]] e [[tt-shores-of-gold]]."
    ],
    related: ["tt-shroudbreaker", "tt-a-pirates-life", "tt-seabound-soul"],
    src: ["Tall Tales"]
  },
  {
    id: "upar-faccoes", cat: "guias", title: "Como upar facções", pt: "Dicas gerais",
    img: "emissary-flag", imgFit: "contain", aka: ["emissário", "pirate legend", "reputação", "rep"],
    summary: "Emissários, Pirate Legend e como subir de nível mais rápido.",
    body: [{ h: "Dicas", list: [
      "Pirate Legend = nível 50 em 3 Trading Companies, comprando a promoção de cada uma.",
      "Para ser emissário, em geral precisa de nível 15 na companhia. A [[reapers-bones]] não exige nível.",
      "Emissário Grau V multiplica ouro e reputação na venda. Suba o grau antes de vender o grosso.",
      "Abaixar a bandeira no grau 2 ou mais dá reputação extra (menos no [[hunters-call]]).",
      "[[skeleton-fort|Fortes]] e [[skeleton-fleet|frotas]] dão loot misto e sobem várias companhias ao mesmo tempo.",
      "Alterne as facções: cansa menos e você aproveita as commendations de cada uma."
    ] }],
    related: ["gold-hoarders", "order-of-souls", "merchant-alliance", "reapers-bones"]
  },
  {
    id: "pve-basico", cat: "guias", title: "PvE: o básico", pt: "Contra a IA",
    img: "skeleton-ship", aka: ["pve", "esqueleto"],
    summary: "O que levar e como sobreviver a esqueletos, monstros e eventos.",
    body: [{ h: "Dicas", list: [
      "Leve sempre pranchas, balas de canhão, comida (banana ou carne cozida) e balas de corrente.",
      "Esqueleto comum morre com ~3 golpes de cutlass ou 1 tiro.",
      "Em eventos grandes, alie-se a outro navio: o loot é dividido e o risco cai.",
      "Depois de um evento, fique perto de uma ilha para fugir do [[kraken]]."
    ] }],
    related: ["skeleton-fort", "skeleton-ship", "megalodon", "como-ler-o-ceu"]
  },
  {
    id: "pvp-naval", cat: "guias", title: "PvP naval", pt: "Combate entre navios",
    img: "pvp-naval", imgFit: "contain", aka: ["canhão", "pvp"],
    summary: "Mira de canhão, balas de corrente, abordagem e manobras.",
    body: [{ widget: "pvpNaval" }],
    tips: [
      "Tranque o loot no porão antes de entrar na briga.",
      "Fique de olho na bandeira do outro navio: emissário vale reputação para os [[reapers-bones]].",
      "Se estiver perdendo, fuja com vento a favor e derrube o mastro deles."
    ],
    related: ["pvp-land", "reapers-bones", "emissary-flag"]
  },
  {
    id: "pvp-land", cat: "guias", title: "PvP terrestre", pt: "Combate a pé",
    img: "pvp-land", imgFit: "contain", aka: ["blunderbuss", "double gun", "pvp"],
    summary: "Loadouts, double gun, cura e arremessáveis.",
    body: [{ widget: "pvpLand" }],
    related: ["pvp-naval"]
  }
]);

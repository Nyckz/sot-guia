/*
 * Jornadas (Voyages) de cada companhia: como funcionam, onde, recompensas e dicas.
 *
 * Além dos campos normais de artigo (ver wiki-mundo.js), cada jornada tem:
 *   co    companhia (id do artigo da facção)
 *   voy   versões da jornada: [{ n, lv, len, dest, loot:[[tesouro, qtd]], co, note }]
 *         n = nome no jogo · lv = nível mínimo na companhia · len = duração de 1 a 5 (as barrinhas do jogo)
 *         loot usa os nomes de SOT_DATA.treasureDB (data/tesouros.js) para calcular o ouro estimado.
 *         co numa versão troca a companhia (os ataques mudam de loot conforme a companhia escolhida).
 * O guia "Qual jornada upa mais rápido" (id melhor-viagem) monta o ranking sozinho a partir de voy.
 */
window.SOT_DATA.articles = (window.SOT_DATA.articles || []).concat([

  /* ======================= GOLD HOARDERS ======================= */
  {
    id: "v-mapa-tesouro", cat: "jornadas", sub: "gh", co: "gold-hoarders",
    title: "Buried Treasure Voyages", pt: "Mapas do tesouro (X marca o local)", aka: ["mapa", "x", "baú enterrado", "jornada", "treasure map"],
    img: "v-mapa", imgFit: "contain",
    summary: "Um mapa com X: ache a ilha, conte os passos e cave os baús. A jornada mais simples dos Gold Hoarders.",
    info: [["Companhia", "[[gold-hoarders]]"], ["Nível", "0 a 10"], ["Destino", "Ilha pequena ou grande"], ["Vende para", "Gold Hoarders"]],
    voy: [
      { n: "A Pirate's Treasure Map", lv: 0, len: 1, dest: "Ilha pequena", loot: [["Sailor's Chest", 2]] },
      { n: "A Captain's Treasure Map", lv: 5, len: 2, dest: "Ilha grande", loot: [["Sea Master's Chest", 3]] },
      { n: "An Ashen Pirate's Treasure Map", lv: 10, len: 1, dest: "Devil's Roar", loot: [["Ashen Sailor's Chest", 2]] },
      { n: "An Ashen Captain's Treasure Map", lv: 10, len: 2, dest: "Devil's Roar", loot: [["Ashen Sea Master's Chest", 3]] }
    ],
    body: [
      { h: "Como funciona", list: [
        "Vote a jornada na **Mesa do Capitão** (no navio). Escolha *Navegar até o local* ou *Mergulhar até o local* (o navio afunda e reaparece perto da ilha).",
        "Você recebe um **X Marks the Spot Map**: o desenho da ilha com um ou mais X.",
        "Compare o formato da ilha com a mesa de mapa do navio para achar qual é.",
        "Em terra, ande até o X usando pedras, árvores e praias do desenho como referência. Quando estiver em cima, o mapa ganha um contorno e a pá cava fundo.",
        "A jornada termina quando o último baú sai do chão."
      ] },
      { h: "Onde", p: ["Pirate's e Captain's: nas três regiões principais (Shores of Plenty, The Wilds, Ancient Isles). Ashen: só na [[volcanoes|Devil's Roar]], com vulcões e terremotos."] }
    ],
    tips: [
      "Mergulhar até o local economiza muito tempo: o navio reaparece já colado na ilha.",
      "Os baús Ashen valem quase o dobro, mas a Devil's Roar machuca: leve bananas e cuidado com a lava.",
      "Pegue várias jornadas de mapa seguidas e venda tudo de uma vez quando estiver de emissário Grau V."
    ],
    related: ["gold-hoarders", "v-enigma", "v-cofre", "melhor-viagem"],
    src: ["Voyages", "A Pirate's Treasure Map", "A Captain's Treasure Map", "An Ashen Captain's Treasure Map"]
  },
  {
    id: "v-enigma", cat: "jornadas", sub: "gh", co: "gold-hoarders",
    title: "Riddle Voyages", pt: "Mapas de enigma", aka: ["enigma", "charada", "riddle", "jornada"],
    img: "v-enigma", imgFit: "contain",
    summary: "Um papel com versos: cada linha resolvida revela a próxima. No fim, conte os passos com a bússola e cave.",
    info: [["Companhia", "[[gold-hoarders]]"], ["Nível", "5 a 20"], ["Destino", "Ilha grande"]],
    voy: [
      { n: "A Pirate's Riddle Quest", lv: 5, len: 1, dest: "Ilha grande", loot: [["Vestige of Power", 2]], note: "+ ~500 de ouro no Baú de Colecionador" },
      { n: "A Captain's Riddle Quest", lv: 15, len: 2, dest: "Ilha grande", loot: [["Cradle of Virtue", 2]], note: "+ ouro no Baú de Colecionador" },
      { n: "An Ashen Pirate's Riddle Quest", lv: 10, len: 1, dest: "Devil's Roar", loot: [["Ashes of Ruin", 2]], note: "+ ouro" },
      { n: "An Ashen Captain's Riddle Quest", lv: 20, len: 2, dest: "Devil's Roar", loot: [["Vessel of Fire", 2]], note: "+ ouro" }
    ],
    body: [
      { h: "Como funciona", list: [
        "A primeira linha sempre diz o **nome da ilha**. A próxima linha só aparece quando você pisa nela.",
        "As linhas do meio apontam um lugar da ilha (uma estátua, uma rocha com formato, uma árvore). Pare em cima e faça o que o verso pede: **tocar um instrumento**, **ler o mapa** ou **erguer a lanterna**. Se estiver certo, o lugar brilha ou treme e o mapa revela a próxima linha.",
        "A última linha manda ficar num ponto e andar **X passos numa direção** da bússola. Segure a bússola perto do rosto (botão principal) para contar os passos.",
        "Cave onde os passos terminam. O baú é um **Baú de Colecionador** (Collector's Chest) com ouro e artefatos dentro."
      ] },
      { h: "Onde", p: ["Sempre numa ilha grande. As versões Ashen ficam na Devil's Roar."] }
    ],
    tips: [
      "Se a linha não revela, tente as três ações (música, ler, lanterna) no mesmo ponto antes de procurar outro lugar.",
      "Os passos contam do ponto exato: encoste no objeto citado antes de começar a andar.",
      "O Baú de Colecionador abre no outpost: os artefatos dentro são vendidos separados."
    ],
    related: ["gold-hoarders", "v-mapa-tesouro", "v-cofre"],
    src: ["A Pirate's Riddle Quest", "A Captain's Riddle Quest", "An Ashen Captain's Riddle Quest"]
  },
  {
    id: "v-cofre", cat: "jornadas", sub: "gh", co: "gold-hoarders",
    title: "Treasure Vault Voyages", pt: "Jornadas de cofre", aka: ["cofre", "vault", "wayfinder", "chave", "jornada"],
    img: "vaults",
    summary: "Uma bússola dourada leva aos pedaços de um mapa rasgado. O mapa mostra a chave, e a chave abre um cofre cheio de ouro.",
    info: [["Companhia", "[[gold-hoarders]]"], ["Nível", "15 a 30"], ["Destino", "Ilha grande com cofre"], ["Tempo no cofre", "3 min 10 s"]],
    voy: [
      { n: "A Pirate's Treasure Vault", lv: 15, len: 4, dest: "Ilha grande", loot: [["Stone Treasure Vault Keys", 1]], note: "a chave abre o cofre: o conteúdo vale mais que ela" },
      { n: "A Captain's Treasure Vault", lv: 25, len: 5, dest: "Ilha grande", loot: [["Gold Treasure Vault Keys", 1]], note: "a chave abre o cofre: o conteúdo vale mais que ela" },
      { n: "An Ashen Pirate's Treasure Vault", lv: 20, len: 4, dest: "Devil's Roar", loot: [["Stone Treasure Vault Keys", 1]], note: "cofre com versões Ashen" },
      { n: "An Ashen Captain's Treasure Vault", lv: 30, len: 5, dest: "Devil's Roar", loot: [["Gold Treasure Vault Keys", 1]], note: "cofre com versões Ashen" }
    ],
    body: [
      { h: "Como funciona", list: [
        "Você recebe a **Golden Wayfinder**, uma bússola que aponta para o próximo pedaço de mapa. A agulha fica precisa quando você chega perto e gira sem parar em cima do ponto.",
        "Junte os pedaços (**3** na versão Pirate, **6** na Captain). Cada pedaço costuma ter esqueletos ou um enigma curto por perto.",
        "Com o mapa completo, cave a **chave do cofre** (Treasure Vault Key) na ilha marcada.",
        "Coloque a chave no pedestal de pedra ao lado do desenho do totem. A porta abre e o relógio começa: **3 minutos e 10 segundos**.",
        "Lá dentro: montes de ouro, baús e artefatos. Leve tudo para fora antes da porta fechar.",
        "**Bônus:** ache os 3 medalhões escondidos (nos andaimes e nas laterais das colunas), coloque na mesa de pedra e acerte as figuras das 4 colunas. Abre uma porta pequena com um baú extra."
      ] },
      { h: "Onde ficam os cofres", list: [
        "Lua: [[c-ilhas|Crescent Isle]] · Cobra: Mermaid's Hideaway · Escaravelho: [[crooks-hollow]] · também em Devil's Ridge e Kraken's Fall.",
        "Os Ashen levam a um cofre na Devil's Roar."
      ] }
    ],
    tips: [
      "Combine antes quem carrega o quê: um pirata joga o ouro pela porta, outro corre com os baús.",
      "Se o tempo acabar com gente dentro, ela fica presa e a chave é perdida. Saia com 20 s de folga.",
      "A chave também pode ser vendida, mas o cofre sempre paga mais do que ela.",
      "Itens pegos dentro do cofre **não** sobem o grau de emissário."
    ],
    related: ["gold-hoarders", "vaults", "v-enigma"],
    src: ["Gold Hoarder Treasure Vaults", "A Captain's Treasure Vault", "A Pirate's Treasure Vault"], conf: "verificar"
  },
  {
    id: "v-medley-gh", cat: "jornadas", sub: "gh", co: "gold-hoarders",
    title: "A Medley of Gold Hoarders Voyages", pt: "Mistura de jornadas dos Gold Hoarders", aka: ["medley", "mistura", "jornada longa"],
    img: "gold-hoarders",
    summary: "Uma jornada longa que junta mapa, enigma e Wayfinder num pacote só. Boa para sessões compridas.",
    info: [["Companhia", "[[gold-hoarders]]"], ["Nível", "35"], ["Duração", "Longa (5 de 5)"]],
    voy: [
      { n: "A Medley of Gold Hoarders Voyages", lv: 35, len: 5, dest: "Várias ilhas", loot: [["Sea Master's Chest", 3], ["Cradle of Virtue", 2]], note: "estimativa: mapa + enigma; o conteúdo varia" }
    ],
    body: [
      { h: "Como funciona", list: [
        "Junta as partes principais das outras jornadas da companhia: **mapa do tesouro**, **enigma** e **Wayfinder**, em capítulos.",
        "Cada capítulo só aparece quando o anterior termina. O último é anunciado como *Capítulo Final*.",
        "Existe a versão Ashen, na Devil's Roar."
      ] }
    ],
    tips: ["Vale a pena quando você vai jogar por várias horas e não quer ficar votando jornada nova a cada 20 minutos."],
    related: ["v-mapa-tesouro", "v-enigma", "v-cofre"],
    src: ["A Medley of Gold Hoarders Voyages"], conf: "verificar"
  },

  /* ======================= ORDER OF SOULS ======================= */
  {
    id: "v-bounty", cat: "jornadas", sub: "oos", co: "order-of-souls",
    title: "Bounty Voyages", pt: "Recompensas por capitães esqueleto", aka: ["bounty", "caveira", "skeleton lord", "capitão", "jornada"],
    img: "v-bounty",
    summary: "Um cartaz de procurado com nomes de esqueletos. Ache o acampamento na ilha, vença as ondas e pegue as caveiras.",
    info: [["Companhia", "[[order-of-souls]]"], ["Nível", "0 a 30"], ["Destino", "Ilha pequena ou grande"], ["Vende para", "Order of Souls"]],
    voy: [
      { n: "A Bounty for a Skeleton Crew", lv: 0, len: 1, dest: "Ilha pequena", loot: [["Corrupted Bounty Skull", 1]] },
      { n: "A Bounty for Skeleton Captains", lv: 5, len: 2, dest: "Ilha grande", loot: [["Corrupted Bounty Skull", 1], ["Dark Bounty Skull", 2]] },
      { n: "A Bounty for a Skeleton Lord", lv: 25, len: 3, dest: "Ilha grande", loot: [["Corrupted Bounty Skull", 1], ["Hexing Skull", 3]], note: "3 Dark Relics (Hexing Skull, Mutinous Effigy ou Bewitching Doll)" },
      { n: "An Ashen Bounty for a Skeleton Crew", lv: 10, len: 1, dest: "Devil's Roar", loot: [["Ashen Corrupted Bounty Skull", 1]] },
      { n: "An Ashen Bounty for Skeleton Captains", lv: 10, len: 2, dest: "Devil's Roar", loot: [["Ashen Corrupted Bounty Skull", 1], ["Ashen Dark Bounty Skull", 2]] },
      { n: "An Ashen Bounty for a Skeleton Lord", lv: 30, len: 3, dest: "Devil's Roar", loot: [["Ashen Corrupted Bounty Skull", 1], ["Evil Eye", 3]], note: "3 Dark Relics (Evil Eye ou Enchantment Vessel)" }
    ],
    body: [
      { h: "Como funciona", list: [
        "Você recebe um **cartaz de Bounty** com o(s) nome(s) do(s) alvo(s), a ilha e uma dica de onde eles estão.",
        "Chegando no lugar certo toca uma **música sombria** e aparecem esqueletos com bandanas da mesma cor.",
        "Vença as **ondas de esqueletos** (os tipos mudam a cada onda: comuns, de planta, de sombra, de ouro, de pólvora).",
        "Na última onda surge o capitão (ou o **Skeleton Lord**, na versão mais difícil). Derrote-o e a caveira cai no chão.",
        "A jornada termina quando todos os alvos do cartaz morrem."
      ] },
      { h: "Tipos de esqueleto e como matar", list: [
        "**Ouro**: a arma enferruja neles. Jogue água (balde) ou deixe na chuva para amolecer.",
        "**Planta**: se curam na água. Puxe para a areia seca.",
        "**Sombra**: só tomam dano na luz. Erga a lanterna perto deles.",
        "**Pólvora**: explodem quando chegam perto. Atire de longe."
      ] }
    ],
    tips: [
      "Leve muita comida e munição: as ondas da versão Skeleton Lord são longas.",
      "Emissário da Order of Souls ganha grau a cada capitão derrotado, mesmo fora da jornada.",
      "As Dark Relics do Skeleton Lord são amaldiçoadas: guarde longe do resto do loot e venda logo."
    ],
    related: ["order-of-souls", "skeleton-lords", "villainous-skull", "v-ghost-armada"],
    src: ["A Bounty for a Skeleton Crew", "A Bounty for Skeleton Captains", "A Bounty for a Skeleton Lord", "An Ashen Bounty for a Skeleton Lord"]
  },
  {
    id: "v-ghost-armada", cat: "jornadas", sub: "oos", co: "order-of-souls",
    title: "Ghost Ship Battle Voyages", pt: "Batalha contra a frota fantasma", aka: ["ghost", "fantasma", "armada", "navio fantasma", "jornada"],
    img: "ghost-fleet",
    summary: "Uma frota de navios fantasmas circula uma ilha. Afunde os pequenos, depois o capitão, e recolha as caveiras que boiam.",
    info: [["Companhia", "[[order-of-souls]]"], ["Nível", "15 (Ashen: 20)"], ["Destino", "Ao redor de uma ilha grande"]],
    voy: [
      { n: "A Battle with a Ghost Armada", lv: 15, len: 4, dest: "Ilha grande", loot: [["Skull of the Damned", 6], ["Captain Skull of the Damned", 1], ["Storage Crate of the Damned", 2]], note: "inclui as 2 capitânias de apoio (opcionais)" },
      { n: "An Ashen Battle with a Ghost Armada", lv: 20, len: 4, dest: "Devil's Roar", loot: [["Skull of the Damned", 6], ["Captain Skull of the Damned", 2], ["Storage Crate of the Damned", 2]], note: "inclui as 2 capitânias de apoio" }
    ],
    body: [
      { h: "Como funciona", list: [
        "O pergaminho diz o nome da frota e a ilha. Os navios fantasmas **giram em volta da ilha** num caminho fixo.",
        "**1ª onda**: navios fantasmas comuns, que afundam com **3 tiros de canhão** cada. Explodem e empurram quem estiver perto.",
        "**Onda do chefe**: aparece o **navio do capitão** (velas cheias) e até **2 capitânias de apoio** (~10 tiros cada).",
        "Afundar o navio do capitão encerra a jornada. As capitânias de apoio somem sem deixar loot se ainda estiverem vivas: afunde-as antes.",
        "O loot fica boiando, cercado por espectros."
      ] },
      { h: "Perigos", list: [
        "Os fantasmas atiram **balas fantasmas** e soltam **minas** que explodem como um barril de pólvora.",
        "Se um navio fantasma atravessar o seu, os piratas não sentem nada, mas o navio toma vários buracos."
      ] }
    ],
    tips: [
      "Fique longe do caminho circular deles e atire de lado.",
      "Um pirata só no reparo e outro só no canhão: a onda do chefe dá muito buraco.",
      "Afunde as duas capitânias de apoio antes do capitão para não perder 4 caveiras."
    ],
    related: ["order-of-souls", "ghost-fleet", "v-bounty"],
    src: ["A Battle with a Ghost Armada", "An Ashen Battle with a Ghost Armada"]
  },
  {
    id: "v-medley-oos", cat: "jornadas", sub: "oos", co: "order-of-souls",
    title: "A Medley of Order of Souls Voyages", pt: "Mistura de jornadas da Ordem das Almas", aka: ["medley", "mistura"],
    img: "order-of-souls",
    summary: "Dois cartazes de Bounty (capitães e Skeleton Lord) e uma batalha contra navios fantasmas, em sequência.",
    info: [["Companhia", "[[order-of-souls]]"], ["Nível", "35"], ["Duração", "Longa (5 de 5)"]],
    voy: [
      { n: "A Medley of Order of Souls Voyages", lv: 35, len: 5, dest: "Várias ilhas", loot: [["Corrupted Bounty Skull", 2], ["Dark Bounty Skull", 2], ["Hexing Skull", 3], ["Skull of the Damned", 2], ["Captain Skull of the Damned", 1]] }
    ],
    body: [{ h: "Como funciona", list: [
      "Começa com **dois cartazes de Bounty** (3 capitães esqueleto e 1 Skeleton Lord) e um **pergaminho de navio fantasma**.",
      "Cada parte funciona igual às jornadas separadas: [[v-bounty]] e [[v-ghost-armada]]."
    ] }],
    related: ["v-bounty", "v-ghost-armada"],
    src: ["A Medley of Order of Souls Voyages"]
  },

  /* ======================= MERCHANT ALLIANCE ======================= */
  {
    id: "v-contrato", cat: "jornadas", sub: "ma", co: "merchant-alliance",
    title: "Merchant Contract Voyages", pt: "Contratos de animais", aka: ["animal", "galinha", "porco", "cobra", "contrato", "jornada"],
    img: "v-contrato", imgFit: "contain",
    summary: "Pegue galinhas, porcos ou cobras numa ilha e entregue vivos e bem tratados no outpost antes do prazo.",
    info: [["Companhia", "[[merchant-alliance]]"], ["Nível", "0 a 10"], ["Entrega", "Outpost, com data e hora"]],
    voy: [
      { n: "A Founder's Merchant Contract", lv: 0, len: 1, dest: "Ilha pequena → outpost", loot: [["Black Plumed Chicken", 2]], note: "o pagamento depende da espécie e do estado dos animais" },
      { n: "An Executive's Merchant Contract", lv: 10, len: 2, dest: "Ilha grande → outpost", loot: [["Golden Chicken", 4]], note: "o pagamento depende da espécie e do estado dos animais" }
    ],
    body: [
      { h: "Como funciona", list: [
        "O contrato lista os **animais**, a **ilha** onde estão as gaiolas (Animal Crates) e o **outpost** de entrega, com data e hora do jogo.",
        "Ache as gaiolas na ilha, pegue o animal (ele foge: corra atrás) e prenda.",
        "Leve tudo ao **Senior Trader** do outpost antes do prazo."
      ] },
      { h: "Mantenha os animais felizes", list: [
        "**Galinhas** ficam bem na gaiola; **porcos** precisam ser alimentados (jogue carne crua ou banana dentro da gaiola); **cobras** se acalmam com música.",
        "Animal com fome, triste ou molhado vale menos. Guarde no porão, longe da chuva."
      ] }
    ],
    tips: [
      "Paga pouco em ouro, mas é rápido e conta para várias condecorações da Aliança Mercante.",
      "Animais dourados ou raros valem bem mais que os comuns."
    ],
    related: ["merchant-alliance", "v-carga", "v-carga-perdida"],
    src: ["A Founder's Merchant Contract", "An Executive's Merchant Contract"], conf: "verificar"
  },
  {
    id: "v-carga", cat: "jornadas", sub: "ma", co: "merchant-alliance",
    title: "Cargo Run Voyages", pt: "Entregas de carga", aka: ["carga", "cargo", "entrega", "jornada"],
    img: "v-carga", imgFit: "contain",
    summary: "Pegue caixas de carga com um NPC numa ilha e entregue em outra, inteiras e secas, antes do prazo.",
    info: [["Companhia", "[[merchant-alliance]]"], ["Nível", "5 a 25"], ["Destino", "NPC de ilha → outro NPC"]],
    voy: [
      { n: "A Founder's Cargo Run", lv: 5, len: 2, dest: "Varia", loot: [["Crate of Elegant Cloth", 2]], note: "estimado pelo valor da carga" },
      { n: "An Executive's Cargo Run", lv: 15, len: 3, dest: "Varia", loot: [["Crate of Elegant Cloth", 4]], note: "estimado pelo valor da carga" },
      { n: "An Ashen Founder's Cargo Run", lv: 10, len: 2, dest: "Devil's Roar", loot: [["Crate of Fire-woven Cloth", 2]], note: "estimado" },
      { n: "An Ashen Executive's Cargo Run", lv: 25, len: 3, dest: "Devil's Roar", loot: [["Crate of Fire-woven Cloth", 4]], note: "estimado" }
    ],
    body: [
      { h: "Como funciona", list: [
        "O contrato diz o **NPC** e a **ilha** onde buscar as caixas. Fale com ele para receber a carga.",
        "O endereço de entrega fica escrito na própria caixa: outro NPC de ilha, com **data e hora** limite.",
        "Entregue no prazo e em bom estado. O pagamento cai na hora, com reputação."
      ] },
      { h: "Cuidados com cada carga", list: [
        "**Tecido e seda**: não pode molhar. Nada de nadar com a caixa.",
        "**Rum e garrafas**: quebram com pancada. Não jogue a caixa; cuidado com canhão e com o mar batendo.",
        "**Plantas**: precisam de água. Regue com o balde de vez em quando.",
        "**Pólvora**: explode com fogo e tiro. Longe do fogão e da briga."
      ] }
    ],
    tips: [
      "É das melhores jornadas para upar a Aliança Mercante: paga na entrega e não precisa voltar ao outpost.",
      "Guarde as caixas no porão, de pé e paradas.",
      "Se o NPC de entrega estiver numa ilha com outra jornada, junte as duas."
    ],
    related: ["merchant-alliance", "v-contrato", "v-carga-perdida"],
    src: ["A Founder's Cargo Run", "An Executive's Cargo Run", "Cargo Run"], conf: "verificar"
  },
  {
    id: "v-carga-perdida", cat: "jornadas", sub: "ma", co: "merchant-alliance",
    title: "Lost Shipment Voyages", pt: "Carregamento perdido", aka: ["naufrágio", "manifesto", "lost shipment", "jornada"],
    img: "shipwrecks",
    summary: "Siga a rota de um navio mercante que sumiu, de pista em pista, até o naufrágio com o manifesto.",
    info: [["Companhia", "[[merchant-alliance]]"], ["Nível", "15 (Ashen: 20)"], ["Rotas", "9 possíveis"]],
    voy: [
      { n: "An Executive's Lost Shipment", lv: 15, len: 4, dest: "Rota entre outposts", loot: [["Revered Merchant Manifest", 1], ["Crate of Exquisite Spices", 2]], note: "o manifesto varia; com a Captain's Key a cabine tem mais caixas" },
      { n: "An Ashen Executive's Lost Shipment", lv: 20, len: 4, dest: "Devil's Roar", loot: [["Revered Merchant Manifest", 1], ["Crate of Volcanic Stone", 2]], note: "estimado" }
    ],
    body: [
      { h: "Como funciona", list: [
        "Você recebe um **mapa de rota comercial** com o caminho que o navio perdido fez.",
        "Ao longo da rota há pistas, sempre com **gaivotas voando em cima**: barris com o diário do navio, garrafas boiando entre destroços, destroços numa praia, ou um NPC que conta algo.",
        "Cada pista aponta a próxima (uma coordenada, uma ilha ou um ponto). Numa das caixas pelo caminho está a **Captain's Key**.",
        "No fim, o **naufrágio**: um esqueleto segura o **Merchant Manifest**. Pegar o manifesto encerra a jornada.",
        "Com a Captain's Key, abra a cabine do capitão no naufrágio: tem mais caixas de mercadoria e pólvora."
      ] },
      { h: "As 9 rotas", list: [
        "Port Merrick ↔ Dagger Tooth Outpost · Port Merrick ↔ Smugglers Bay · Port Merrick ↔ The Finest Trading Post",
        "Sanctuary Outpost ↔ Galleon's Grave Outpost · Sanctuary Outpost ↔ The Wild Treasure Store",
        "Dagger Tooth Outpost ↔ Marauder's Arch · Galleon's Grave Outpost ↔ Ancient Spire Outpost",
        "Ancient Spire Outpost ↔ The Finest Trading Post · The Finest Trading Post ↔ Devil's Ridge"
      ] }
    ],
    tips: [
      "Pegue a Captain's Key **antes** do manifesto: quando a jornada termina, as pistas e a chave somem.",
      "Procure gaivotas no céu: toda pista tem."
    ],
    related: ["merchant-alliance", "shipwrecks", "v-carga"],
    src: ["An Executive's Lost Shipment"], conf: "verificar"
  },
  {
    id: "v-medley-ma", cat: "jornadas", sub: "ma", co: "merchant-alliance",
    title: "A Medley of Merchant Alliance Voyages", pt: "Mistura de jornadas da Aliança Mercante", aka: ["medley", "mistura"],
    img: "merchant-alliance",
    summary: "Entrega de carga, contrato de animais e carregamento perdido numa jornada longa.",
    info: [["Companhia", "[[merchant-alliance]]"], ["Nível", "30"], ["Duração", "Longa (5 de 5)"]],
    voy: [
      { n: "A Medley of Merchant Alliance Voyages", lv: 30, len: 5, dest: "Várias ilhas", loot: [["Crate of Elegant Cloth", 4], ["Revered Merchant Manifest", 1]], note: "estimado" }
    ],
    body: [{ h: "Como funciona", list: [
      "Junta [[v-carga]], [[v-contrato]] e [[v-carga-perdida]] em capítulos.",
      "O ouro e a reputação da carga e dos animais caem na entrega; o naufrágio dá o manifesto."
    ] }],
    related: ["v-carga", "v-contrato", "v-carga-perdida"],
    src: ["A Medley of Merchant Alliance Voyages"], conf: "verificar"
  },

  /* ======================= HUNTER'S CALL ======================= */
  {
    id: "v-pesca", cat: "jornadas", sub: "hc", co: "hunters-call",
    title: "Fishing Voyages", pt: "Mapas de pesca", aka: ["pesca", "peixe", "cardume", "fishing", "jornada"],
    img: "v-pesca",
    summary: "Um mapa leva a um cardume de peixes valiosos perto de uma ilha. Pesque e venda no Chamado do Caçador.",
    info: [["Companhia", "[[hunters-call]]"], ["Nível", "0 a 10"], ["Destino", "Perto de uma ilha"]],
    voy: [
      { n: "A Pirate's Fishing Map", lv: 0, len: 1, dest: "Ilha pequena", loot: [["Treasured Emerald Wrecker", 1], ["Treasured Briny Islehopper", 1], ["Treasured Leopard Devilfish", 1]] },
      { n: "A Hunter's Fishing Map", lv: 10, len: 2, dest: "Ilha grande", loot: [["Treasured Obsidian Splashtail", 2], ["Treasured Zest Battlegill", 2], ["Treasured Crimson Plentifin", 2]] }
    ],
    body: [
      { h: "Como funciona", list: [
        "O mapa mostra o trecho de mar perto de uma ilha onde está o **cardume de peixes valiosos** (Treasured Fish shoal).",
        "Chegando lá, procure a mancha de peixes brilhando na água e jogue a vara ali.",
        "Cada cardume dá um peixe de cada tipo da lista. Os peixes **Treasured** são vendidos crus, com preço fixo."
      ] }
    ],
    tips: [
      "Leve a isca certa para não perder tempo (veja a [[cozinha]] para cozinhar o resto da pesca).",
      "Peixes Treasured valem muito mais que os comuns: não cozinhe, venda como estão.",
      "Dá para pescar do navio parado: ancore em cima do cardume."
    ],
    related: ["hunters-call", "cozinha", "v-javali", "v-megalodon"],
    src: ["A Pirate's Fishing Map", "A Hunter's Fishing Map"]
  },
  {
    id: "v-javali", cat: "jornadas", sub: "hc", co: "hunters-call",
    title: "A Pirate's Boar Hunt", pt: "Caçada ao javali", aka: ["javali", "porco", "boar", "caça", "jornada"],
    img: "v-javali",
    summary: "Ache e mate o Grand Boar numa ilha grande. Bônus: cave o esconderijo dele, cheio de loot.",
    info: [["Companhia", "[[hunters-call]]"], ["Nível", "15"], ["Destino", "Ilha grande"]],
    voy: [
      { n: "A Pirate's Boar Hunt", lv: 15, len: 3, dest: "Ilha grande", loot: [["Grisly Boar Tusk", 2], ["Crate of Shark's Teeth", 1], ["Crate of Curious Fish Scales", 1], ["Irresistible Bait Pack", 1], ["Elegant Fishing Float Pack", 1], ["Finest Fish Hook Pack", 1]] }
    ],
    body: [
      { h: "Como funciona", list: [
        "Um bilhete de caça diz em qual ilha está o **Grand Boar** (javali gigante).",
        "Ele anda pela ilha e de vez em quando volta para o **chiqueiro** (wallow), onde guarda o loot.",
        "Mate o Grand Boar: ele solta **2 presas (Grisly Boar Tusk)** e a jornada termina.",
        "**Opcional:** ache o chiqueiro e cave os **5 itens** escondidos (1 vez cada)."
      ] }
    ],
    tips: [
      "Ache o chiqueiro antes de matar o javali: o loot de lá vale quase tanto quanto as presas.",
      "Ele investe e derruba: lute com espada e esquive para o lado."
    ],
    related: ["hunters-call", "v-pesca", "v-megalodon"],
    src: ["A Pirate's Boar Hunt"]
  },
  {
    id: "v-megalodon", cat: "jornadas", sub: "hc", co: "hunters-call",
    title: "A Tracker's Megalodon Hunt", pt: "Caçada ao Megalodon", aka: ["megalodon", "tubarão", "shrouded glass", "luneta", "jornada"],
    img: "megalodon",
    summary: "Uma luneta especial mostra rastros no céu. Siga, ache o Megalodon, faça ele fugir duas vezes e mate na terceira.",
    info: [["Companhia", "[[hunters-call]]"], ["Nível", "20"], ["Item", "Shrouded Glass (luneta)"]],
    voy: [
      { n: "A Tracker's Megalodon Hunt", lv: 20, len: 4, dest: "Mar aberto", loot: [["Grisly Megalodon Scale", 3], ["Grisly Megalodon Tooth", 1], ["Crate of Precious Pearls", 1], ["Crate of Curious Fish Scales", 1], ["Crate of Shark's Teeth", 1], ["Irresistible Bait Pack", 5], ["Finest Fish Hook Pack", 2], ["Elegant Fishing Float Pack", 2]] }
    ],
    body: [
      { h: "Como funciona", list: [
        "Você ganha a **Shrouded Glass**, uma luneta com duas lentes.",
        "**Lente 1**: mostra um **rastro rosa** no céu (parecido com o vento). Siga até um naufrágio pequeno com gaivotas. O Megalodon aparece.",
        "Lute até ele **fugir** (toca uma musiquinha). Troque para a **lente 2**: ela mostra um **farol rosa** no céu, o ponto de fuga.",
        "No farol, volte à lente 1 e siga o novo rastro. Repita.",
        "No fim, um **naufrágio maior** com mais gaivotas: o Megalodon volta com música de chefe. Mate-o para terminar."
      ] }
    ],
    tips: [
      "Carne de Megalodon cozida vale bem: leve espaço no fogão (veja [[cozinha]]).",
      "Um pirata no canhão, um no leme e um no reparo. Dá para fazer de sloop com calma.",
      "Mais números do Megalodon em [[megalodon]]."
    ],
    related: ["hunters-call", "megalodon", "v-pesca"],
    src: ["A Tracker's Megalodon Hunt"]
  },

  /* ======================= REAPER'S BONES ======================= */
  {
    id: "v-reaper-ritual", cat: "jornadas", sub: "rb", co: "reapers-bones",
    title: "Reaper Rituals: Followers of the Flame", pt: "Rituais do Ceifador: Seguidores da Chama", aka: ["ritual", "urna", "chest of bones", "ceifador", "jornada"],
    img: "v-ritual", imgFit: "contain",
    summary: "Uma lanterna guia até 3 esqueletos enterrados de Flameheart. Ressuscite-os, pegue as urnas e sele o Chest of Bones.",
    info: [["Companhia", "[[reapers-bones]]"], ["Nível", "não exige"], ["Atenção", "Seu navio aparece no mapa de todos"]],
    voy: [
      { n: "Followers of the Flame", lv: 0, len: 3, dest: "Várias ilhas", loot: [["Reaper Follower's Urn", 1], ["Reaper Disciple's Urn", 1], ["Reaper Servant's Urn", 1], ["Chest of Bones", 1]] },
      { n: "Ashen Followers of the Flame", lv: 0, len: 3, dest: "Devil's Roar", loot: [["Ashen Reaper Follower's Urn", 1], ["Ashen Reaper Disciple's Urn", 1], ["Ashen Reaper Servant's Urn", 1], ["Ashen Chest of Bones", 1]] }
    ],
    body: [
      { h: "Como funciona", list: [
        "Ao começar, o navio ergue sozinho a **Flag of the Reaper's Mark**: todo mundo vê você na mesa de mapa.",
        "O bilhete leva a um **papagaio do Ceifador** (Reaper Contact). Ele marca onde está a **lanterna**.",
        "Com a lanterna erguida, a chama fica **maior e amarela** perto do esqueleto enterrado. Bem em cima você ouve batidas de coração e vê anéis vermelhos.",
        "Cave e ressuscite o esqueleto da **Order of Bone and Blade**. Ele cava uma **urna**. São **3 esqueletos**, cada urna vale mais que a anterior.",
        "Os 3 esqueletos levam você ao **Chest of Bones**. Guerreiros Ancients aparecem no caminho.",
        "Cave o baú: os 3 esqueletos se selam dentro dele. A bandeira baixa e a jornada acaba."
      ] }
    ],
    tips: [
      "Você vira alvo de todo o servidor. Venda as urnas aos poucos se estiver sendo caçado.",
      "O Chest of Bones é o item mais valioso: guarde no porão, não no convés.",
      "Tudo vende na [[reapers-bones|Reaper's Hideout]]."
    ],
    related: ["reapers-bones", "v-reaper-busca", "emissary-flag"],
    src: ["Followers of the Flame", "Ashen Followers of the Flame"]
  },
  {
    id: "v-reaper-busca", cat: "jornadas", sub: "rb", co: "reapers-bones",
    title: "Reaper Searches: Search for Ancient Secrets", pt: "Buscas do Ceifador: Segredos Ancestrais", aka: ["pilar", "sarcófago", "skull of the banished", "ceifador", "jornada"],
    img: "v-busca", imgFit: "contain",
    summary: "Levante 3 pilares antigos defendidos por fantasmas e abra o sarcófago com a Skull of the Banished.",
    info: [["Companhia", "[[reapers-bones]]"], ["Nível", "não exige"], ["Atenção", "Feixe verde visível para o servidor todo"]],
    voy: [
      { n: "Search for Ancient Secrets", lv: 0, len: 4, dest: "Ilha grande", loot: [["Casket of Gilded Bones", 1], ["Casket of Shadowed Bones", 1], ["Casket of Verdant Bones", 1], ["Casket of Mottled Bones", 2], ["Reaper Master's Urn", 1], ["Skull of the Banished", 1]] },
      { n: "An Ashen Search for Ancient Secrets", lv: 0, len: 4, dest: "Devil's Roar", loot: [["Ashen Casket of Gilded Bones", 1], ["Ashen Casket of Shadowed Bones", 1], ["Ashen Casket of Verdant Bones", 1], ["Ashen Casket of Mottled Bones", 2], ["Ashen Reaper Master's Urn", 1], ["Ashen Skull of the Banished", 1]] }
    ],
    body: [
      { h: "Como funciona", list: [
        "Começa com a bandeira do Ceifador erguida (todos veem você no mapa).",
        "O papagaio do Ceifador marca um **Chest of Bones** enterrado. Abra: vem um mapa novo e uma tripulação de esqueletos aliados.",
        "O mapa mostra **3 pilares antigos** enterrados. Desenterrar o primeiro cobre a ilha de **névoa** (os navios por perto percebem).",
        "Cada pilar é defendido por ondas de **guerreiros fantasmas Ancients**. Vença e empurre as barras do pilar para ativá-lo.",
        "Com os 3 pilares ativos, um **feixe verde** marca o sarcófago para o servidor inteiro. Cave, derrote os Ancients e abra.",
        "Tire a **Skull of the Banished** do esqueleto: fim da jornada."
      ] }
    ],
    tips: [
      "É a jornada que mais paga em ouro hoje (veja o [[melhor-viagem|ranking]]), mas também a mais caçada.",
      "Quando o feixe verde subir, os outros navios vão vir. Pegue a caveira e saia rápido.",
      "Vá de emissário da Reaper's Bones para multiplicar tudo."
    ],
    related: ["reapers-bones", "v-reaper-ritual"],
    src: ["Search for Ancient Secrets", "An Ashen Search for Ancient Secrets"]
  },

  /* ======================= ATHENA'S FORTUNE ======================= */
  {
    id: "v-athena-lendas", cat: "jornadas", sub: "af", co: "athenas-fortune",
    title: "A Voyage of Legends", pt: "Jornada das Lendas", aka: ["athena", "chest of legends", "pirate legend", "lenda", "jornada"],
    img: "chest-of-legends", imgFit: "contain",
    summary: "Mapa, enigma e bounty com tesouros de Athena, e no fim um único X com o Chest of Legends.",
    info: [["Companhia", "[[athenas-fortune]]"], ["Requisito", "Pirate Legend"], ["Capítulos", "2"]],
    voy: [
      { n: "A Voyage of Legends", lv: 0, len: 5, dest: "3 regiões principais", loot: [["Chalice of Ancient Fortune", 5], ["Crate of Legendary Voyages", 2], ["Gilded Relic of Ancient Fortune", 1], ["Jar of Athena's Incense", 1], ["Skull of Ancient Fortune", 3], ["Chest of Legends", 1]], note: "estimado" },
      { n: "An Ashen Voyage of Legends", lv: 0, len: 5, dest: "Devil's Roar", loot: [["Skull of Ancient Fortune", 3], ["Chalice of Ancient Fortune", 3], ["Crate of Legendary Voyages", 2], ["Gilded Relic of Ancient Fortune", 1], ["Jar of Athena's Incense", 1], ["Ashen Chest of Legends", 1]] }
    ],
    body: [
      { h: "Como funciona", list: [
        "**Capítulo 1**: três missões em três ilhas grandes próximas, sempre um **mapa do tesouro** (3 X), um **enigma** (3 linhas) e um **bounty** (3 capitães esqueleto).",
        "Os X dão Chalices e Crates of Legendary Voyages; o enigma dá um Baú de Colecionador com tesouros de Athena; os capitães soltam Skulls of Ancient Fortune.",
        "**Capítulo 2**: um mapa com **um único X**, onde está o [[chest-of-legends]].",
        "Tudo de Athena é vendido ao **Estranho Misterioso** na taverna de qualquer outpost."
      ] }
    ],
    tips: [
      "O Chest of Legends vale muito: venda assim que der, antes de chamar atenção.",
      "Ative o [[tt-shroudbreaker]] antes, para os esqueletos nascerem mais fracos.",
      "Funciona muito bem com emissário de Athena Grau V."
    ],
    related: ["athenas-fortune", "chest-of-legends", "v-athena-buscas", "legend-of-the-veil"],
    src: ["A Voyage of Legends", "An Ashen Voyage of Legends"], conf: "verificar"
  },
  {
    id: "v-athena-buscas", cat: "jornadas", sub: "af", co: "athenas-fortune",
    title: "Legendary Searches", pt: "Buscas Lendárias", aka: ["wayfinder of legends", "skull of destiny", "cursed", "athena", "jornada"],
    img: "athenas-fortune",
    summary: "Jornadas curtas de Athena: baús amaldiçoados com a Wayfinder of Legends, a Skull of Destiny e versões lendárias de mapa, enigma e bounty.",
    info: [["Companhia", "[[athenas-fortune]]"], ["Requisito", "Pirate Legend"]],
    voy: [
      { n: "A Legendary Search for Cursed Treasure", lv: 0, len: 3, dest: "Uma região", loot: [["Chest of Sorrow", 1], ["Chest of Rage", 1], ["Chest of a Thousand Grogs", 1]], note: "3 baús amaldiçoados; chance de Chest of Legends no último" },
      { n: "A Legendary Treasure Map", lv: 0, len: 2, dest: "Ilha grande", loot: [["Chalice of Ancient Fortune", 2], ["Gilded Relic of Ancient Fortune", 1]] },
      { n: "A Legendary Riddle Quest", lv: 0, len: 2, dest: "Ilha grande", loot: [["Chalice of Ancient Fortune", 2], ["Jar of Athena's Incense", 1]] },
      { n: "A Legendary Bounty for Skeleton Captains", lv: 0, len: 2, dest: "Ilha grande", loot: [["Skull of Ancient Fortune", 2], ["Villainous Skull of Ancient Fortune", 1]] },
      { n: "A Legendary Search for the Skull of Destiny", lv: 0, len: 1, dest: "Varia", loot: [["Skull of Destiny", 1]], note: "o valor está em abrir o Fort of the Damned direto" }
    ],
    body: [
      { h: "Baús amaldiçoados (Cursed Treasure)", list: [
        "Cada pirata recebe a **Wayfinder of Legends**: a agulha aponta vago de longe e fica precisa de perto. Quando **gira sem parar**, cave.",
        "São **3 baús** em ilhas diferentes da mesma região. Podem vir Chest of Sorrow (chora e inunda o navio), Chest of Rage (pega fogo), Chest of a Thousand Grogs (deixa bêbado) ou Chest of Boundless Sorrow.",
        "No último buraco há uma chance rara de sair um [[chest-of-legends]]."
      ] },
      { h: "Skull of Destiny", p: ["A Wayfinder leva à **Skull of Destiny**: uma [[ritual-skull]] já com as Flames of Fate. Com ela você ativa o [[fort-of-the-damned]] sem juntar as chamas no Ferry."] },
      { h: "Versões lendárias", p: ["Mapa, enigma e bounty funcionam igual às dos [[v-mapa-tesouro|Gold Hoarders]], [[v-enigma|enigmas]] e [[v-bounty|Order of Souls]], mas com tesouros de Athena."] }
    ],
    tips: [
      "Chest of Sorrow enche o navio de água: deixe num balde... ou melhor, venda primeiro.",
      "A Skull of Destiny é o jeito mais rápido de fazer o Fort of the Damned."
    ],
    related: ["athenas-fortune", "v-athena-lendas", "fort-of-the-damned"],
    src: ["A Legendary Search for Cursed Treasure", "A Legendary Search for the Skull of Destiny", "A Legendary Treasure Map", "A Legendary Riddle Quest"]
  },

  /* ======================= ATAQUES (RAIDS) ======================= */
  {
    id: "v-raids", cat: "jornadas", sub: "raid", co: "gold-hoarders",
    title: "Raid Voyages", pt: "Jornadas de ataque", aka: ["raid", "ataque", "sea fort", "forte marítimo", "acampamento", "santuário", "tesouraria", "garrison", "jornada"],
    img: "sea-forts",
    summary: "Ataques sob demanda a Fortes Marítimos, Acampamentos, Santuários e Tesourarias das Sereias. O loot muda conforme a companhia que você escolhe.",
    info: [["Companhias", "Gold Hoarders, Order of Souls, Merchant Alliance, Hunter's Call, Athena"], ["Nível", "15 a 25 (Athena: 10 a 20)"], ["Truque", "Escolha a companhia que você quer upar"]],
    voy: [
      { n: "A Raid on a Sea Fort", co: "gold-hoarders", lv: 15, len: 3, dest: "Forte Marítimo", loot: [["Vestige of Power", 2], ["Captain's Chest", 3], ["Sailor's Chest", 2], ["Cradle of Virtue", 2]], note: "+ 2 baús de ouro e montes de ouro" },
      { n: "A Raid on a Sea Fort", co: "order-of-souls", lv: 15, len: 3, dest: "Forte Marítimo", loot: [["Villainous Bounty Skull", 2], ["Hateful Bounty Skull", 3], ["Corrupted Bounty Skull", 2], ["Dark Bounty Skull", 2]], note: "+ ouro" },
      { n: "A Raid on a Sea Fort", co: "merchant-alliance", lv: 15, len: 3, dest: "Forte Marítimo", loot: [["Crate of Exquisite Spices", 2], ["Crate of Fine Sugar", 3], ["Crate of Rare Tea", 2], ["Crate of Immaculate Diamonds", 2]], note: "+ ouro" },
      { n: "A Raid on a Sea Fort", co: "hunters-call", lv: 15, len: 3, dest: "Forte Marítimo", loot: [["Crate of Shark's Teeth", 2], ["Crate of Precious Pearls", 2], ["Irresistible Bait Pack", 3]], note: "+ ouro" },
      { n: "A Raid on a Sea Fort", co: "athenas-fortune", lv: 10, len: 3, dest: "Forte Marítimo", loot: [["Chalice of Ancient Fortune", 5], ["Crate of Legendary Voyages", 3], ["Skull of Ancient Fortune", 1]], note: "+ ouro" },
      { n: "A Raid on a Skeleton Camp", co: "gold-hoarders", lv: 20, len: 3, dest: "Acampamento", loot: [["Peculiar Coral Relic", 1], ["Prosperous Hoarder's Reliquary", 1], ["Vestige of Power", 1]], note: "+ Ancient Chest e ouro" },
      { n: "A Raid on a Skeleton Camp", co: "order-of-souls", lv: 20, len: 3, dest: "Acampamento", loot: [["Veiled Eye of Souls", 1], ["Villainous Coral Skull", 1], ["Vile Bounty Skull", 1]], note: "+ ouro" },
      { n: "A Raid on a Skeleton Camp", co: "merchant-alliance", lv: 20, len: 3, dest: "Acampamento", loot: [["Coffer of Forgotten Jewels", 2], ["Scrolls of Shrouded Waters", 1]], note: "+ ouro" },
      { n: "A Raid on a Skeleton Camp", co: "hunters-call", lv: 20, len: 3, dest: "Acampamento", loot: [["Hunting Spear Tip Pack", 2], ["Wretched Kraken Eye", 1]], note: "+ ouro" },
      { n: "A Raid on a Skeleton Camp", co: "athenas-fortune", lv: 10, len: 3, dest: "Acampamento", loot: [["Jar of Athena's Incense", 1], ["Villainous Skull of Ancient Fortune", 1], ["Gilded Relic of Ancient Fortune", 1], ["Legendary Fortune Keeper", 1], ["Talisman of Fortunes", 1]], note: "+ 2 Ancient Chests" },
      { n: "An Adventure to a Sunken Shrine", co: "gold-hoarders", lv: 20, len: 4, dest: "Santuário das Sereias", loot: [["Sea Master's Chest", 3], ["Cradle of Virtue", 2], ["Silvered Coral Cup", 1]], note: "pode vir 1 baú e 1 artefato a mais" },
      { n: "An Adventure to a Sunken Shrine", co: "order-of-souls", lv: 20, len: 4, dest: "Santuário das Sereias", loot: [["Villainous Bounty Skull", 6], ["Dark Bounty Skull", 3], ["Corrupted Bounty Skull", 2]] },
      { n: "An Adventure to a Sunken Shrine", co: "merchant-alliance", lv: 20, len: 4, dest: "Santuário das Sereias", loot: [["Crate of Exotic Silks", 5], ["Crate of Immaculate Diamonds", 2]] },
      { n: "An Adventure to a Sunken Shrine", co: "hunters-call", lv: 20, len: 4, dest: "Santuário das Sereias", loot: [["Crate of Curious Fish Scales", 6], ["Crate of Precious Pearls", 3], ["Elegant Fishing Float Pack", 4]] },
      { n: "An Adventure to a Sunken Shrine", co: "athenas-fortune", lv: 10, len: 4, dest: "Santuário das Sereias", loot: [["Skull of Ancient Fortune", 4], ["Crate of Legendary Voyages", 3], ["Jar of Athena's Incense", 1], ["Chalice of Ancient Fortune", 1]], note: "+ 3 Artifacts of Legendary Hunger" },
      { n: "A Raid on a Sunken Treasury", co: "gold-hoarders", lv: 25, len: 4, dest: "Tesouraria das Sereias", loot: [["Sea Master's Chest", 3], ["Coral Captain's Chest", 3], ["Cradle of Virtue", 3], ["Peculiar Coral Relic", 2]] },
      { n: "A Raid on a Sunken Treasury", co: "order-of-souls", lv: 25, len: 4, dest: "Tesouraria das Sereias", loot: [["Corrupted Bounty Skull", 3], ["Villainous Coral Skull", 3], ["Dark Bounty Skull", 3], ["Hateful Coral Skull", 2]] },
      { n: "A Raid on a Sunken Treasury", co: "merchant-alliance", lv: 25, len: 4, dest: "Tesouraria das Sereias", loot: [["Crate of Immaculate Diamonds", 3], ["Crate of Exotic Silks", 3], ["Crate of Exquisite Spices", 3]] },
      { n: "A Raid on a Sunken Treasury", co: "hunters-call", lv: 25, len: 4, dest: "Tesouraria das Sereias", loot: [["Crate of Precious Pearls", 2], ["Crate of Kraken Tentacles", 3], ["Finest Fish Hook Pack", 3], ["Hunting Spear Tip Pack", 4]] },
      { n: "A Raid on a Sunken Treasury", co: "athenas-fortune", lv: 20, len: 4, dest: "Tesouraria das Sereias", loot: [["Crate of Legendary Voyages", 3], ["Gilded Relic of Ancient Fortune", 3], ["Legendary Fortune Keeper", 3]], note: "3 caixas + 6 tesouros de Athena variados" },
      { n: "A Raid on an Ashen Garrison", co: "gold-hoarders", lv: 25, len: 3, dest: "Devil's Roar", loot: [["Cradle of Virtue", 3], ["Vestige of Power", 3], ["Ashen Sailor's Chest", 3], ["Ashen Captain's Chest", 5], ["Ashen Sea Master's Chest", 1]], note: "+ Baús de Ashen com ouro" },
      { n: "A Raid on an Ashen Garrison", co: "order-of-souls", lv: 25, len: 3, dest: "Devil's Roar", loot: [["Dark Bounty Skull", 4], ["Corrupted Bounty Skull", 3], ["Hateful Bounty Skull", 4], ["Villainous Bounty Skull", 3]], note: "+ Baús de Ashen com ouro" },
      { n: "A Raid on an Ashen Garrison", co: "athenas-fortune", lv: 20, len: 3, dest: "Devil's Roar", loot: [["Crate of Legendary Voyages", 4], ["Chalice of Ancient Fortune", 5], ["Skull of Ancient Fortune", 5], ["Gilded Relic of Ancient Fortune", 4], ["Legendary Fortune Keeper", 1]], note: "+ Artifact of Legendary Hunger" }
    ],
    body: [
      { h: "Os 5 ataques", list: [
        "**[[sea-forts|Forte Marítimo]]** (A Raid on a Sea Fort): ondas de fantasmas e o capitão do forte, que solta a chave da tesouraria.",
        "**[[skeleton-camps|Acampamento de Esqueletos]]** (A Raid on a Skeleton Camp): alinhe as constelações e vença os esqueletos de obsidiana para abrir a cripta.",
        "**[[siren-shrines|Santuário das Sereias]]** (An Adventure to a Sunken Shrine): explore o santuário submerso até o tesouro no fim. Sem luta obrigatória.",
        "**[[siren-treasuries|Tesouraria das Sereias]]** (A Raid on a Sunken Treasury): entre na tesouraria e vença ondas de inimigos para abrir o cofre.",
        "**Guarnição Ashen** (A Raid on an Ashen Garrison): cerco a uma fortaleza na Devil's Roar, com cofre, depósito e escritório."
      ] },
      { h: "O segredo: a companhia muda o loot", p: [
        "Ao votar a jornada você escolhe **qual companhia** está pedindo o ataque. O lugar é o mesmo, mas o tesouro do cofre vira tesouro **daquela companhia**. Use isso para upar a companhia que você quiser, inclusive Chamado do Caçador e Athena."
      ] }
    ],
    tips: [
      "A **Tesouraria das Sereias** é o ataque que mais paga para quase todas as companhias.",
      "O **Santuário** é o mais tranquilo: dá para fazer sozinho, sem luta pesada.",
      "Com emissário da mesma companhia, o grau sobe a cada etapa e o loot sai multiplicado."
    ],
    related: ["sea-forts", "skeleton-camps", "siren-shrines", "siren-treasuries", "melhor-viagem"],
    src: ["Voyages", "A Raid on a Sea Fort", "A Raid on a Skeleton Camp", "An Adventure to a Sunken Shrine", "A Raid on a Sunken Treasury", "A Raid on an Ashen Garrison"]
  },

  /* ======================= OUTRAS ======================= */
  {
    id: "v-contrabando", cat: "jornadas", sub: "outras", co: "smugglers",
    title: "A Smugglers' Route Run", pt: "Corrida pela rota dos contrabandistas", aka: ["contrabando", "smugglers", "liga dos contrabandistas", "pintura", "jornada"],
    img: "v-contrabando",
    summary: "Leve uma pintura, rum e um barril de pólvora negra por uma rota marcada para todo o servidor ver.",
    info: [["Companhia", "Liga dos Contrabandistas"], ["Destino", "Rota entre 2 ilhas grandes"], ["Atenção", "A rota aparece para todos"]],
    voy: [
      { n: "A Smugglers' Route Run", lv: 0, len: 4, dest: "Rota marcada", loot: [["Refined Paintings", 1], ["Crate of Dark Demise Rum", 1], ["Black Powder Barrel", 1]], note: "valores de entrega; verificar" }
    ],
    body: [
      { h: "Como funciona", list: [
        "O mapa traz o nome de um NPC numa das 2 ilhas grandes da rota atual. Ele entrega **1 pintura (Refined Painting)**, **1 caixa de rum Dark Demise** e **1 barril de pólvora negra**.",
        "O endereço de entrega está nos itens: outro NPC, em outra ilha.",
        "Cuide da carga: o rum não pode quebrar e o barril não pode explodir."
      ] }
    ],
    tips: ["A rota é visível: espere piratas no caminho. Leve o barril de pólvora longe do fogão e dos canhões."],
    related: ["v-carga"],
    src: ["A Smugglers' Route Run", "Smugglers' League"], conf: "verificar"
  },
  {
    id: "v-emissario", cat: "jornadas", sub: "outras", co: "",
    title: "Emissary Quests", pt: "Missões de emissário Grau V", aka: ["emissário", "grau 5", "grau v", "jornada"],
    img: "emissary-flag", imgFit: "contain",
    summary: "Chegou ao Grau V de emissário? O representante da companhia dá uma missão extra cheia de tesouro.",
    info: [["Requisito", "Emissário Grau V"], ["Onde pegar", "Representante da companhia no outpost"]],
    voy: [
      { n: "Gold Hoarders Emissary Quest", co: "gold-hoarders", lv: 15, len: 3, dest: "Várias ilhas", loot: [["Admiral's Chest", 4], ["Baron's Chest", 6]] },
      { n: "Order of Souls Emissary Quest", co: "order-of-souls", lv: 15, len: 3, dest: "Várias ilhas", loot: [["Vile Bounty Skull", 2], ["Vicious Bounty Skull", 6]] },
      { n: "Merchant Alliance Emissary Quest", co: "merchant-alliance", lv: 15, len: 3, dest: "Várias ilhas", loot: [["Crate of Elegant Cloth", 6]], note: "6 caixas de carga; estimado" },
      { n: "Athena's Fortune Emissary Quest", co: "athenas-fortune", lv: 0, len: 4, dest: "Várias ilhas", loot: [["Villainous Skull of Ancient Fortune", 3], ["Legendary Fortune Keeper", 3], ["Offering of Legendary Goods", 1], ["Keg of Ancient Black Powder", 1], ["Ashen Chest of Legends", 1]], note: "+ 2 Artifacts of Legendary Hunger" }
    ],
    body: [
      { h: "Como funciona", list: [
        "Suba o emissário até o **Grau V** fazendo coisas da companhia (jornadas, eventos, pegar tesouro dela pela primeira vez).",
        "Volte ao outpost e fale com o **representante** da companhia: a missão de emissário aparece para reivindicar.",
        "Só dá para pegar uma vez por vez que você chega ao Grau V."
      ] },
      { h: "Bônus das outras companhias", list: [
        "**Reaper's Bones** Grau V: vê os emissários de todas as companhias na mesa de mapa.",
        "**Chamado do Caçador** Grau V: vê os Megalodons Ancestrais na mesa de mapa."
      ] }
    ],
    tips: ["Essas missões estão entre as que mais pagam no jogo. Se chegou ao Grau V, não deixe de pegar."],
    related: ["emissary-flag", "emissario-ficha", "melhor-viagem"],
    src: ["Trading Company Emissaries"]
  },

  {
    id: "niveis-reputacao", cat: "guias", title: "Níveis de reputação", pt: "O que cada nível libera e quanto cada tesouro rende",
    img: "gold-hoarders", aka: ["reputação", "reputacao", "rep", "nível", "nivel", "xp", "experiência", "promoção", "distinção", "emissário", "grau"],
    summary: "Níveis de cada companhia, promoções, o que libera em cada nível e quanto cada tesouro paga em cada grau de emissário.",
    info: [["Companhias", "Até o nível 100, depois Distinções"], ["Promoção", "A cada 5 níveis (Athena: 10)"], ["Grau V", "+150% de ouro e reputação"]],
    body: [
      { h: "O XP exato não é público", p: [
        "A Rare nunca divulgou **quanto XP cada nível pede** nem **quanto XP cada tesouro dá**. Esses números ficam no servidor do jogo (não estão nos arquivos) e a própria comunidade oficial confirma que ninguém de fora tem a tabela. Por isso este guia mostra só o que é conhecido com certeza.",
        "O que se sabe: cada nível pede **mais XP que o anterior** (o nível 42 fica mais ou menos na metade do caminho até o 50); cada tipo de tesouro dá uma **quantidade fixa de XP**, que **não** depende do ouro (dois itens de mesmo preço podem dar XP diferente, e o mesmo item pode dar XP diferente em companhias diferentes); e, em geral, **tesouro mais raro dá mais XP**."
      ] },
      { h: "Quantos níveis cada companhia tem", table: { head: ["Companhia", "Níveis", "Promoções"], rows: [
        ["[[gold-hoarders]], [[order-of-souls]], [[merchant-alliance]], [[reapers-bones]]", "100. No 100 o nível volta a 1 e você ganha uma **Distinção** (até a V = 500 níveis)", "a cada 5 níveis, até o 75"],
        ["[[hunters-call]]", "100 com Distinções na wiki.gg (era 50)", "a cada 5 níveis, até o 50"],
        ["[[athenas-fortune]]", "só para Pirate Legend", "níveis 10, 20 e 30"]
      ] } },
      { h: "Como ganhar reputação", list: [
        "**Vender tesouro** da companhia (a principal fonte).",
        "Desbloquear ou subir o grau de uma [[c-condecoracoes|condecoração]] da companhia.",
        "**Baixar a bandeira de emissário** no Grau 2 ou mais (Grau II 750, III 1.750, IV 3.000, V 5.000 de ouro, mais reputação). Não vale para o Chamado do Caçador.",
        "Comprar a **carta de recomendação** da companhia com a Larinna (doubloons): +1 nível, uma por companhia a cada atualização mensal.",
        "Eventos **Gold Rush** (+50%) e **Gold & Glory** (+100%) multiplicam ouro e reputação."
      ] },
      { h: "Multiplicador por grau de emissário", table: { head: ["Grau", "Ouro, reputação e valor de emissário"], rows: [
        ["I", "base (×1)"], ["II", "+33% (×1,33)"], ["III", "+67% (×1,67)"], ["IV", "+100% (×2)"], ["V", "+150% (×2,5)"]
      ] }, p: ["O bônus só vale para o tesouro **da companhia da bandeira**. O XP de reputação segue o mesmo multiplicador do ouro."] },
      { h: "O que cada nível libera", p: ["Promoção = título comprado no representante da companhia; ela libera os itens da lista e as jornadas mais difíceis. Toque numa companhia para abrir."], widget: "repLevels" },
      { h: "Quanto cada tesouro paga em cada grau", p: ["Ouro de venda de cada tesouro, do Grau I (sem bônus) ao Grau V. O **valor de emissário** é a pontuação do ranking mensal (Ledger), não é o XP de reputação."], widget: "treasureGrid" }
    ],
    tips: [
      "Para upar rápido: suba o emissário ao Grau V **antes** de vender e veja o [[melhor-viagem|ranking de jornadas]].",
      "A carta de recomendação da Larinna é o nível mais barato do jogo: compre todo mês.",
      "As jornadas ficam mais difíceis (e pagam mais) com as **promoções compradas**, não com o nível: um nível 50 sem promoções continua recebendo jornadas de ilha pequena."
    ],
    related: ["melhor-viagem", "upar-faccoes", "emissario-ficha", "calculadora"],
    src: ["Reputation", "Promotions", "Distinction", "Trading Company Emissaries"], conf: "verificar"
  },

  /* ======================= GUIA: QUAL VIAGEM UPA MAIS RÁPIDO ======================= */
  {
    id: "melhor-viagem", cat: "guias", title: "Qual jornada upa mais rápido", pt: "Ranking de jornadas por companhia",
    img: "emissary-flag", imgFit: "contain", aka: ["upar", "reputação", "rep", "melhor jornada", "jornada", "farm", "nível"],
    summary: "Para cada companhia, as jornadas que mais rendem ouro (e reputação), com as recomendações da comunidade.",
    body: [
      { h: "Como a reputação sobe", list: [
        "Vendendo tesouro da companhia: **quanto mais vale o tesouro, mais reputação**. Por isso o ranking abaixo usa o ouro estimado.",
        "Completando ou subindo grau de [[c-condecoracoes|condecorações]] da companhia.",
        "Baixando a bandeira de emissário no Grau 2 ou mais (menos no Chamado do Caçador).",
        "Comprando cartas de recomendação com a Larinna (doubloons).",
        "Emissário multiplica ouro **e** reputação: Grau II +33%, III +67%, IV +100%, **V +150%**."
      ] },
      { h: "Recomendações por companhia", table: { head: ["Companhia", "Melhor para upar", "Por quê"], rows: [
        ["[[gold-hoarders]]", "[[v-raids|Tesouraria das Sereias]] e [[v-cofre|cofres]]; nível baixo: [[v-mapa-tesouro|Captain's Map]] Ashen", "Muitos baús e artefatos caros de uma vez. Cofres têm montes de ouro além dos baús."],
        ["[[order-of-souls]]", "[[v-bounty|Skeleton Lord]] e [[v-raids|Tesouraria]]; eventos: [[skeleton-fort]]", "Caveiras Corrupted e relíquias valem muito; o emissário sobe a cada capitão."],
        ["[[merchant-alliance]]", "[[v-carga|Cargo Run Executive]] e [[v-raids|Santuário/Tesouraria]]", "A carga paga na entrega, sem voltar ao outpost. Diamantes e sedas dos ataques valem bem."],
        ["[[hunters-call]]", "[[v-raids|Ataques pelo Chamado]] e [[v-megalodon|caçada ao Megalodon]]; pesca: [[v-pesca|Hunter's Fishing Map]]", "Caixas de pérolas, tentáculos e olhos de Kraken valem muito. Peixes Treasured pagam preço fixo alto."],
        ["[[reapers-bones]]", "[[v-reaper-busca|Busca por Segredos Ancestrais]] + vender loot de outros navios", "A busca é a jornada que mais paga do jogo. E o Ceifador compra o loot de todo mundo, inclusive bandeiras roubadas."],
        ["[[athenas-fortune]]", "[[v-athena-lendas|Jornada das Lendas]] e [[fort-of-fortune]]", "O Chest of Legends sozinho vale ~10 mil."]
      ] } },
      { h: "Ranking calculado (ouro estimado por jornada)", widget: "voyRank" }
    ],
    tips: [
      "Suba o emissário para o Grau V **antes** de vender o grosso: rende 2,5× mais.",
      "Junte várias jornadas e venda tudo de uma vez: menos idas ao outpost.",
      "Eventos do servidor (Forte, Frota, Kraken, Megalodon) também sobem o grau de emissário."
    ],
    related: ["niveis-reputacao", "upar-faccoes", "emissario-ficha", "v-raids"],
    src: ["Voyages", "Reputation", "Trading Company Emissaries"]
  }
]);

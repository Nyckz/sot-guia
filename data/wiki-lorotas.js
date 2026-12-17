/*
 * Artigos da categoria "Lorotas" (Tall Tales).
 * sub = arco da história; order = posição dentro do arco.
 * Sinopses sem spoilers: só o gancho de cada história.
 * sol = passo a passo da solução e jr = onde estão os diários (condecoração). Os dois ficam escondidos
 * atrás do botão "Mostrar a solução" no artigo.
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
      id: "tt-maiden-voyage", sol: ["Siga as instruções na tela: pegue o equipamento, aprenda a comer, a lutar com a espada e a usar as armas.", "Pegue o barco, aprenda a içar a âncora, abrir as velas e usar o leme.", "Leve o navio até o destino indicado e termine o tutorial."], sub: "intro", order: 1,
      title: "Maiden Voyage", pt: "Viagem Inaugural", aka: ["tutorial"],
      img: "tt-maiden-voyage",
      summary: "Tutorial obrigatório para todo pirata novo. Dá para repetir pelo menu principal.",
      info: [["Arco", "Introdução"], ["Onde começa", "Menu principal (botão no canto inferior direito)"], ["Obrigatória", "Sim, antes da primeira viagem"]],
      body: [{ h: "História", p: ["Sua primeira aventura: aprender o básico do navio, de luta e de navegação antes de chegar ao Sea of Thieves."] }],
      tips: ["Vale refazer para mostrar o básico a um amigo novato."]
    }),

    /* ---------- Shores of Gold ---------- */
    tale({
      id: "tt-shroudbreaker", sol: ["Vá até a ilhota sem nome em **N-13** (entre The Crooked Masts e [[crooks-hollow]]). Mergulhe no lado oeste: o naufrágio do **Magpie's Wing** está no fundo. O **diário de bordo** fica na cabine do capitão (na cadeira ou na estante quebrada). *Checkpoint 1.*", "O diário descreve a rota do navio pelas Ancient Isles. O que importa é a frase que diz **onde o baú foi jogado ao mar**. Use a mesa de mapa para seguir as direções (bombordo = esquerda, estibordo = direita).", "Ilhas possíveis do **Ancient Chest**: Fools Lagoon, Chicken Isle, Snake Island, Paradise Spring, Cutlass Cay, Lookout Point ou Devil's Ridge. Mergulhe perto da ilha e pegue o baú no fundo. *Checkpoint 2.*", "Abra o baú: vem uma **Totem Key** e páginas novas com o enigma do cofre. Vá à ilha do cofre, ache as pinturas do totem na caverna e o **pedestal quadrado** onde a chave encaixa.", "Dentro do cofre: acenda os **4 braseiros** da mesa com a lanterna. A sala começa a encher de água.", "Gire as 4 colunas para formar a sequência de figuras da **última página do livro** (siga as 3 linhas de instruções). Acertou: a porta abre e o **Shroudbreaker** aparece. *Checkpoint 3.*", "Saia lutando contra os **esqueletos de coral** (nascem sem parar) e entregue o Shroudbreaker ao Mysterious Stranger em qualquer taverna."], jr: ["#1: ilhota sem nome em N-13", "#2: em [[ancient-spire-outpost]]", "#3: Devil's Ridge", "#4 e #5: seguem as pistas de cada diário"], sub: "sog", order: 1,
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
      id: "tt-cursed-rogue", sol: ["Madame Olivia pede os pertences de Briggsy. O livro aponta os lugares onde a antiga tripulação dela foi parar: siga as pistas, ache os esqueletos e pegue os itens.", "Volte a Madame Olivia em [[plunder-outpost]]: ela faz o ritual e te dá a **bússola encantada**, que sempre aponta para Briggsy.", "Siga a bússola. Briggsy pode estar em Cannon Cove, Discovery Ridge, Kraken's Fall, Lone Cove, Mermaid's Hideaway, [[shipwreck-bay]], The Crooked Masts ou Wanderer's Refuge.", "Luta: Briggsy é um **esqueleto de ouro** (molhe com o balde ou use água para a arma não enferrujar), chama reforços, some e reaparece, e carrega uma onda de choque. Mate os ajudantes primeiro.", "Pegue a **caveira de Briggsy** e entregue a Madame Olivia."], sub: "sog", order: 2,
      title: "The Cursed Rogue", pt: "A Ladra Amaldiçoada", aka: ["briggsy"],
      img: "tt-cursed-rogue",
      summary: "Os pertences de Briggsy viraram uma bússola estranha. Com ela, dá para rastreá-la.",
      info: comum("2 de 9", "Madame Olivia, na tenda da [[order-of-souls]] em [[plunder-outpost]]", "Shores of Gold"),
      body: [{ h: "História", p: ["Uma bússola forjada com os pertences de Briggsy aponta para ela. A caça à ladra amaldiçoada começa."] },
             { h: "Checkpoints", p: ["Tem 2 checkpoints."] }],
      related: ["tt-shroudbreaker", "tt-legendary-storyteller"]
    }),
    tale({
      id: "tt-legendary-storyteller", sol: ["O livro resume 3 aventuras de Briggsy. Cada título aponta uma ilha: lá estão o **baú de Briggsy**, a **Crown Key** e a **Chalice Key**.", "Com os 3 itens, abra o baú: dentro há uma **tábua entalhada** (Carved Plank). No verso estão as coordenadas da ilha.", "Na ilha, erga a tábua e procure o ângulo em que o recorte encaixa na paisagem. O ponto onde você está mostra onde cavar.", "Cave a **Ancient Crown**: ela é a chave de um cofre. Abra o cofre e resolva as colunas com o livro.", "Pegue a peça do Shroudbreaker e entregue a Tasha em [[ancient-spire-outpost]]."], sub: "sog", order: 3,
      title: "The Legendary Storyteller", pt: "O Contador Lendário", aka: ["tasha"],
      img: "tt-legendary-storyteller",
      summary: "Uma lembrança de infância de Tasha pode esconder mais do que histórias.",
      info: comum("3 de 9", "Tasha, no balcão da taverna The Unicorn em [[ancient-spire-outpost]]", "Shores of Gold"),
      body: [{ h: "História", p: ["Já adulta, Tasha guarda uma crônica de lorotas contadas por Briggsy. As peças do Shroudbreaker estão espalhadas, e essas histórias podem apontar onde."] }],
      related: ["tt-cursed-rogue", "tt-stars-of-a-thief"]
    }),
    tale({
      id: "tt-stars-of-a-thief", sol: ["Vá à ilha onde Briggsy e Sudds se separaram: um **Ancient Chest** guarda a **luneta antiga** de Sudds.", "À **noite**, olhe as estrelas com a luneta: as constelações do livro aparecem e apontam onde estão as **2 Star Jewels**.", "Junte as 2 joias e vá à ilhota sem nome em **N-13**. Mergulhe com as joias: elas abrem o caminho para a **Totem Key**.", "Use a Totem Key no cofre indicado e resolva as colunas.", "Entregue a pedra do Shroudbreaker a Sudds no [[north-star-seapost]]."], jr: ["#1: ilhota leste de Rum Runner Isle", "#2: pico mais alto de [[plunder-valley]]", "#3: acampamento no alto do lado norte de Snake Island", "#4: rocha nordeste no topo de Devil's Ridge", "#5: rochas a sudoeste de Crescent Isle"], sub: "sog", order: 4,
      title: "Stars of a Thief", pt: "Estrelas de um Ladrão", aka: ["sudds", "estrelas"],
      img: "tt-stars-of-a-thief",
      summary: "As anotações de um velho astrônomo apontam para uma gema do Shroudbreaker.",
      info: comum("4 de 9", "Mesa de Sudds em [[north-star-seapost]]", "Shores of Gold"),
      body: [{ h: "História", p: ["Siga as estrelas usando as descobertas do astrônomo Sudds para chegar a uma gema do Shroudbreaker."] }],
      tips: ["Jogue à noite ou espere escurecer: a lorota depende das estrelas."],
      related: ["tt-legendary-storyteller", "tt-wild-rose"]
    }),
    tale({
      id: "tt-wild-rose", sol: ["A página 15 do livro diz em qual ilha está o **Chest of Memories**. Cave no ponto indicado (na versão mais comum, no norte da ilha, à esquerda do grupo de rochas).", "O baú dá a **Lover's Compass** (bússola dos amantes) e as memórias do casal.", "Siga a bússola até **Rose**: pegue o pingente dela. Depois siga até **George** e pegue o dele.", "Atenção à **capitã Rooke**, a esqueleto que matou o casal: ela aparece para lutar.", "Entregue os 2 pingentes a Madame Olive em [[sanctuary-outpost]]."], jr: ["#1: Rapier Cay", "#2: fogueira da baía de Cannon Cove", "#3: rocha central de Lone Cove", "#4: num barril na lagoa leste de Lagoon of Whispers", "#5: ilhota nordeste de Sailor's Bounty"], sub: "sog", order: 5,
      title: "Wild Rose", pt: "Rosa Selvagem", aka: ["rose", "george"],
      img: "tt-wild-rose",
      summary: "Madame Olive está preocupada com o destino do casal Rose e George.",
      info: comum("5 de 9", "Armário ao lado da mesa de Madame Olive em [[sanctuary-outpost]]", "Shores of Gold"),
      body: [{ h: "História", p: ["A busca pelos antigos tripulantes de Briggsy continua. O casal Rose e George pode ter a chave da viagem até as Shores of Gold."] }],
      related: ["tt-stars-of-a-thief", "tt-art-of-the-trickster"]
    }),
    tale({
      id: "tt-art-of-the-trickster", sol: ["Fale com Salty no naufrágio de [[plunder-valley]]. O livro traz um mapa com marcas no chão da ilha.", "Fique em cima da marca certa e olhe na direção que ela aponta com a **Trapmaker's Spyglass**: os olhos do desenho precisam alinhar com dois objetos (pedras ou pinturas). O X mostra onde cavar.", "Repita até cavar todos os itens. O último é a **chave do cofre** do Trapmaker.", "Leve a chave à ilha indicada, ache o encaixe na caverna e entre. Acenda a mesa: a porta fecha e vem uma onda de esqueletos.", "O chefe solta os **medalhões**. Coloque na mesa, acerte a solução das colunas e pegue a pedra.", "Entregue a Salty."], jr: ["#1: caverna dos pássaros, [[plunder-valley]]", "#2: em cima da crista, Discovery Ridge", "#3: debaixo do balcão do covil do Trapmaker, Sailor's Bounty", "#4: na bigorna do covil, Sailor's Bounty", "#5: aos pés da cama do covil, Sailor's Bounty"], sub: "sog", order: 6,
      title: "The Art of the Trickster", pt: "A Arte da Trapaça", aka: ["salty", "armadilhas"],
      img: "tt-art-of-the-trickster",
      summary: "Uma armadilheira famosa foi contratada para proteger uma pedra do Shroudbreaker. Amiga ou inimiga?",
      info: comum("6 de 9", "Salty, no naufrágio da costa leste de [[plunder-valley]]", "Shores of Gold"),
      body: [{ h: "História", p: ["Briggsy contratou uma armadilheira desiludida para guardar uma das pedras do Shroudbreaker. Prepare-se para armadilhas."] }],
      related: ["tt-wild-rose", "tt-fate-of-the-morningstar"]
    }),
    tale({
      id: "tt-fate-of-the-morningstar", sol: ["Morra e fale com o Ferryman no [[ferry-of-the-damned]] para começar. Você vai para Old Faithful Isle.", "Erga a **lanterna**: ela mostra cenas do passado e **pegadas** da tripulação do Morningstar fugindo de Graymarrow. Siga cada trilha (às vezes ela some e volta mais adiante na mesma direção).", "No fim de cada trilha, cave o **baú** onde a alma do tripulante está presa e ache a chave dele.", "Liberte todas as almas e volte ao Ferryman."], jr: ["#1: o mastro branco no sul de Old Faithful Isle", "#2: pico mais alto", "#3: ossada do Kraken, crista oeste", "#4: pilha de caveiras a sudoeste", "#5: plataforma em cima do túnel, leste"], sub: "sog", order: 7,
      title: "The Fate of the Morningstar", pt: "O Destino da Morningstar", aka: ["ferryman", "almas"],
      img: "tt-fate-of-the-morningstar",
      summary: "O livro do Ferryman fala de almas perdidas presas no mundo dos vivos.",
      info: comum("7 de 9", "O Ferryman, no [[ferry-of-the-damned]]", "Shores of Gold"),
      body: [{ h: "História", p: ["O destino triste dessas almas está ligado ao Shroudbreaker. Você começa no barco do Ferryman, que é para onde vai quem morre."] }],
      tips: ["Para chegar ao Ferry of the Damned é preciso morrer. O livro fica lá."],
      related: ["tt-art-of-the-trickster", "tt-revenge-of-the-morningstar"]
    }),
    tale({
      id: "tt-revenge-of-the-morningstar", sol: ["Fale com Sandra em [[dagger-tooth-outpost]]. Pegue o **uniforme** dos esqueletos de Graymarrow no baú de roupas (chapéu, luvas e uma peça de corpo).", "Vestido, visite as ilhas do livro: os grupos de busca deixam **instruções codificadas** de Graymarrow. Use a chave de código de Eli Slate (no livro) para decifrar onde cavar as relíquias.", "Com as relíquias, vá até Graymarrow para a luta final.", "Graymarrow chama reforços, some e solta uma onda de choque. Em tripulação, um mata os esqueletos de longe e outro afasta os comuns. Atrair ele para a frente dos canhões do navio ajuda muito.", "Entregue a pedra do Shroudbreaker a Sandra."], jr: ["#1: caixote oeste de Boulder Cay", "#2: na taverna de [[sanctuary-outpost]], entre as caixas e a parede do canto sudeste", "#3: penhasco mais alto ao sul de Cannon Cove", "#4: ilhota nordeste de Sunken Grove", "#5: canhão alto a oeste de Marauder's Arch"], sub: "sog", order: 8,
      title: "Revenge of the Morningstar", pt: "A Vingança da Morningstar", aka: ["graymarrow", "sandra"],
      img: "tt-revenge-of-the-morningstar",
      summary: "Um navio abandonado cuja tripulação foi amaldiçoada por um Skeleton Lord.",
      info: comum("8 de 9", "Sandra, no estaleiro de [[dagger-tooth-outpost]]", "Shores of Gold"),
      body: [{ h: "História", p: ["Rastreie a tripulação da Morningstar pelas regiões The Wilds e Shores of Plenty, antes de ela ser capturada e amaldiçoada por Lord Graymarrow."] }],
      tips: ["Enquanto ativa, a lorota libera as roupas do Morningstar Set. Vale guardar o checkpoint."],
      related: ["tt-fate-of-the-morningstar", "tt-shores-of-gold", "fort-of-the-damned"]
    }),
    tale({
      id: "tt-shores-of-gold", sol: ["Precisa ter feito as lorotas anteriores do arco (as 4 pedras do Shroudbreaker). Fale com Grace em [[morrows-peak-outpost]].", "Use o Shroudbreaker para atravessar a névoa até **Tribute Peak**. Siga o caminho com o navio, evitando as rochas e o fogo.", "Na ilha, explore os 4 cofres das direções (Sul, Oeste, Leste, Norte) e resolva as colunas de cada um com as dicas do livro: cada um dá um **medalhão** (Tubarão, Barco, Guerreiro, Kraken).", "Coloque os 4 medalhões no **Compass Vault** para abrir o caminho até o salão do ouro.", "Enfrente **o Gold Hoarder** (Senhor Esqueleto). Pegue a **moeda do Gold Hoarder** e volte a Grace."], jr: ["#1: cabine do naufrágio ao sul de Tribute Peak", "#2: entre caixotes vazios antes da ponte", "#3: sala da bússola", "#4: atrás da coluna quebrada no círculo de totens", "#5: na mão de uma estátua", "#6: logo na entrada do Belly of Gold", "#7: perto da ponte quebrada subterrânea"], sub: "sog", order: 9,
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
      id: "tt-seabound-soul", sol: ["Fale com o capitão do Blackwyche em [[shipwreck-bay]]. A página 10 do livro conta que a alma de **Martha Jane** foi presa pela tripulação do **Ashen Dragon**, que partiu para o leste.", "Siga para leste e afunde/derrote o navio esqueleto para libertar Martha Jane. Ela devolve memórias ao livro.", "A última página mostra a **silhueta de uma ilha** (Kraken's Fall ou [[fetchers-rest]]). Vá até lá, ache o ponto descrito e liberte **Randal Stone**.", "Depois a página mostra um trecho do mapa da **Devil's Roar** com uma ilha circulada. Lá está o Ashen Dragon de novo: vença para libertar **Pendragon**.", "Pendragon abre a porta da caverna. Erga a lanterna encantada, veja os esqueletos levarem o **sarcófago** e abra-o para terminar."], sub: "ashen", order: 1,
      title: "The Seabound Soul", pt: "A Alma Presa ao Mar", aka: ["blackwyche", "pendragon"],
      img: "tt-seabound-soul",
      summary: "O diário de um capitão fala de um navio de guerra misterioso e almas presas para sempre.",
      info: comum("1 de 2", "Mesa do ritual na cabine do capitão do naufrágio Blackwyche, em [[shipwreck-bay]]", "Ashen Age"),
      body: [{ h: "História", p: ["O fantasma de Sir Arthur Pendragon, preso num quadro, pede ajuda. É o começo da história de Captain Flameheart, o vilão do [[burning-blade]] e do [[ashen-winds]]."] }],
      related: ["tt-heart-of-fire", "burning-blade"]
    }),
    tale({
      id: "tt-heart-of-fire", sol: ["Pegue o livro no balcão da taverna The Charred Parrot em [[morrows-peak-outpost]] e fale com Grace Morrow e Sir Arthur Pendragon lá fora.", "Siga as pistas até o covil de **Stitcher Jim** em Liar's Backbone. No altar, gire os **3 blocos** com glifos de esqueleto até formar a combinação que aparece nas paredes da caverna e puxe a alavanca.", "Pegue a **chave misteriosa** e leve a The Devil's Thirst. Coloque no pedestal e entre no covil de **Flameheart**.", "Atravesse as passagens submersas e o lago de lava pulando nas pedras. Flameheart vai provocando o caminho todo.", "Na câmara central, Stitcher Jim foge com um Chest of Rage. Pegue o **Stitcher's Chest of Rage** e resolva a porta com o glifo de BAÚ.", "Termine a lorota: ganha **8.000 de ouro** (dividido com aliados) e o casco do Ashen Dragon na primeira vez."], sub: "ashen", order: 2,
      title: "Heart of Fire", pt: "Coração de Fogo", aka: ["tallulah", "flameheart"],
      img: "tt-heart-of-fire",
      summary: "Rumores de um ritual sombrio se espalham. O diário de Grace Morrow pode revelar mais.",
      info: comum("2 de 2", "Tallulah, na taverna The Charred Parrot em [[morrows-peak-outpost]]", "Ashen Age"),
      body: [{ h: "História", p: ["Tallulah manda você falar com Grace Morrow e Sir Arthur Pendragon do lado de fora. Continuação direta de [[tt-seabound-soul]]."] }],
      related: ["tt-seabound-soul", "ashen-winds"]
    }),

    /* ---------- A Pirate's Life ---------- */
    tale({
      id: "tt-a-pirates-life", sol: ["Venda seu tesouro antes: **não dá para levar loot** para o Sea of the Damned.", "Fale com a Castaway e passe pelo portal com o navio. No Sea of the Damned, siga Jack Sparrow e a história do filme.", "Os desafios misturam navegação no escuro, enigmas com a bússola de Jack (aponta para o que você mais quer) e combate contra os **Phantoms**.", "Liberte Jack e ajude a Castaway a abrir caminho para a próxima lorota."], sub: "apl", order: 1,
      title: "A Pirate's Life", pt: "A Vida de Pirata", aka: ["jack sparrow", "piratas do caribe"],
      img: "tt-a-pirates-life",
      summary: "Um náufrago estranho avisa de um perigo para o Sea of Thieves e para a própria vida de pirata.",
      info: comum("1 de 5", "Castaway's Camp em **qualquer** outpost", "A Pirate's Life (com Jack Sparrow)"),
      body: [{ h: "História", p: ["Começo do crossover com Piratas do Caribe. Jack Sparrow e você juntam forças para salvar o Sea of Thieves."] }],
      related: ["tt-sunken-pearl"]
    }),
    tale({
      id: "tt-sunken-pearl", sol: ["Siga o **farol azul** no céu até **C-19**. Destroços de coral boiam: mergulhe seguindo a trilha até a maior estrutura do Reino Submerso.", "Lá dentro, use os mecanismos das sereias para abrir caminho (há trechos com e sem água).", "O **Chest of Everlasting Sorrow** abre uma porta grande de coral (atrás dela ficam as 5 gravuras da Rainha Sereia, para a condecoração).", "Enfrente os inimigos submersos e recupere a pérola para a Castaway."], sub: "apl", order: 2,
      title: "The Sunken Pearl", pt: "A Pérola Submersa", aka: ["pérola negra"],
      img: "tt-sunken-pearl",
      summary: "Tudo parece perdido, mas um brilho de esperança ainda reluz no fundo do oceano.",
      info: comum("2 de 5", "Castaway's Camp em qualquer outpost", "A Pirate's Life"),
      body: [{ h: "História", p: ["Uma aventura no fundo do mar, no local C-19 do [[sunken-kingdom]]. É aqui que o [[kraken]] aparece por inteiro."] }],
      related: ["tt-a-pirates-life", "tt-captains-of-the-damned", "sunken-kingdom", "sirens"]
    }),
    tale({
      id: "tt-captains-of-the-damned", sol: ["Venda seu loot antes de passar pelo portal: no Sea of the Damned não entra tesouro.", "Atravesse o Tunnel of the Damned e chegue ao Ferry com Jack Sparrow. Siga a história para enfrentar os capitães condenados.", "As etapas alternam combate naval contra navios fantasmas e ondas de **Phantoms** em terra.", "Termine a lorota para liberar a próxima parte do arco."], sub: "apl", order: 3,
      title: "Captains of the Damned", pt: "Capitães dos Malditos",
      img: "tt-captains-of-the-damned",
      summary: "Memórias de aventuras passadas podem salvar o futuro de dois mundos.",
      info: comum("3 de 5", "Castaway's Camp em qualquer outpost", "A Pirate's Life"),
      body: [{ h: "História", p: ["Uma viagem pelas memórias de Jack para encontrar o que pode salvar os dois mundos."] }],
      related: ["tt-sunken-pearl", "tt-dark-brethren"]
    }),
    tale({
      id: "tt-dark-brethren", sol: ["Entre disfarçado na reunião da **Irmandade Sombria**. Fique longe o bastante para ouvir Wanda, Davy Jones, Duke e o Gold Hoarder até o fim do diálogo.", "Depois da reunião, siga as pistas e as instruções da Castaway até o fim do capítulo."], sub: "apl", order: 4,
      title: "Dark Brethren", pt: "Irmandade Sombria",
      img: "tt-dark-brethren",
      summary: "Uma fortaleza distante guarda o maior tesouro pirata, mas o mal espreita lá dentro.",
      info: comum("4 de 5", "Castaway's Camp em qualquer outpost", "A Pirate's Life"),
      body: [{ h: "História", p: ["Invasão a uma fortaleza da Dark Brethren, os mesmos fantasmas que atacam a [[reaper-fortress]]."] }],
      related: ["tt-captains-of-the-damned", "tt-lords-of-the-sea", "reaper-fortress"]
    }),
    tale({
      id: "tt-lords-of-the-sea", sol: ["Depois da abertura, junte o máximo de **suprimentos**: comida, pranchas e balas de canhão. A batalha final é longa.", "Procure no horizonte a **nuvem com o rosto de Davy Jones**: é onde a batalha acontece.", "Lute contra Davy Jones e a Irmandade Sombria no mar. Um pirata só no reparo é obrigatório.", "Vença para terminar o arco A Pirate's Life."], sub: "apl", order: 5,
      title: "Lords of the Sea", pt: "Senhores do Mar",
      img: "tt-lords-of-the-sea",
      summary: "A batalha começa: uma aliança maligna quer destruir a vida de pirata de uma vez por todas.",
      info: comum("5 de 5", "Castaway's Camp em qualquer outpost", "A Pirate's Life"),
      body: [{ h: "História", p: ["O final do arco. Aqui aparecem as Siren Statues, versões gigantes das [[mermaid-statues]], que criam uma cúpula que fere quem está dentro."] }],
      related: ["tt-dark-brethren", "mermaid-statues"]
    }),

    /* ---------- The Legend of Monkey Island ---------- */
    tale({
      id: "tt-journey-to-melee-island", sol: ["Siga Guybrush até **Mêlée Island** e explore a cidade, o Scumm Bar e a floresta.", "Resolva os enigmas no estilo Monkey Island falando com os personagens e usando os itens que você pega.", "Para a condecoração: sente nos **10 pontos de memórias** (um banquinho com tinteiro, um bote atracado na frente do Scumm Bar...). Guybrush comenta cada lugar."], sub: "mi", order: 1,
      title: "The Journey to Mêlée Island", pt: "A Jornada à Ilha Mêlée", aka: ["guybrush", "monkey island"],
      img: "tt-journey-to-melee-island",
      summary: "A pedido do Pirate Lord, uma viagem ao Sea of the Damned atrás de Guybrush Threepwood.",
      info: comum("1 de 3", "Capsize Charters em **qualquer** outpost", "The Legend of Monkey Island"),
      body: [{ h: "História", p: ["Começo do crossover com Monkey Island: procurar o desaparecido Guybrush Threepwood. Lançada em 20/07/2023."] }],
      tips: ["As lorotas de Monkey Island têm muitos quebra-cabeças de diálogo e itens, no estilo dos jogos clássicos."],
      related: ["tt-quest-for-guybrush"], conf: "verificar"
    }),
    tale({
      id: "tt-quest-for-guybrush", sol: ["Procure Guybrush seguindo as pistas pela ilha (o escritório do Stan, a placa de madeira perto da árvore grande).", "Resolva os enigmas de diálogo e de itens para avançar.", "Condecoração: 10 pontos de memórias (ex.: barril com tinteiro na frente do escritório do Stan; pedra com tinteiro perto da árvore grande)."], sub: "mi", order: 2,
      title: "The Quest for Guybrush", pt: "A Busca por Guybrush",
      img: "tt-quest-for-guybrush",
      summary: "Um grimório misterioso chegou do Sea of the Damned. Hora de trazer Guybrush de volta à realidade.",
      info: comum("2 de 3", "Capsize Charters em qualquer outpost", "The Legend of Monkey Island"),
      body: [{ h: "História", p: ["Continuação direta. Lançada em 31/08/2023."] }],
      related: ["tt-journey-to-melee-island", "tt-lair-of-lechuck"], conf: "verificar"
    }),
    tale({
      id: "tt-lair-of-lechuck", sol: ["Siga até o covil de **LeChuck** pelo pântano.", "Resolva os enigmas do covil com os itens do caminho e prepare-se para o confronto final com LeChuck.", "Condecoração: 10 pontos de memórias (ex.: pedra vermelha com tinteiro em frente a Guybrush; árvore de raízes enormes ao sul da saída de água do pântano) e as notas do Herman."], sub: "mi", order: 3,
      title: "The Lair of LeChuck", pt: "O Covil de LeChuck",
      img: "tt-lair-of-lechuck",
      summary: "Hora de navegar até Monkey Island e enfrentar LeChuck nos Tunnels of the Damned.",
      info: comum("3 de 3", "Capsize Charters em qualquer outpost", "The Legend of Monkey Island"),
      body: [{ h: "História", p: ["O final do arco: reencontrar Guybrush e enfrentar LeChuck. Lançada em 28/09/2023."] }],
      related: ["tt-quest-for-guybrush"], conf: "verificar"
    })
  ]);
})();

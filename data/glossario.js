/*
 * Glossário: nomes oficiais em português (PT-BR) do jogo.
 * O site aplica isto na hora de mostrar o texto (js/app.js, função gl), então os dados podem continuar com o nome
 * em inglês da wiki. O artigo mostra o nome em inglês como subtítulo.
 *
 *   terms: [inglês, português, situação]
 *          "o" = oficial, visto em seaofthieves.com/pt-br (Academia Pirata, páginas das temporadas e das companhias)
 *          "p" = provável: segue o padrão oficial, mas ainda não foi visto escrito pela Rare
 *   keep:  nomes que NÃO mudam (ilhas, lugares e nomes próprios que contêm uma palavra do glossário)
 *   fixes: acertos de gênero depois da troca ("da Ossos do Ceifador" -> "dos Ossos do Ceifador")
 *
 * Termo novo: inclua aqui. A ordem não importa (o mais comprido ganha). Apóstrofos ' e ’ valem os dois.
 */
window.SOT_DATA.glossary = {
  terms: [
    /* Companhias e facções */
    ["Trading Companies", "Companhias de Comércio", "o"], ["Trading Company", "Companhia de Comércio", "o"],
    ["The Gold Hoarders", "Acumuladores de Ouro", "o"], ["Gold Hoarders", "Acumuladores de Ouro", "o"], ["Gold Hoarder", "Acumulador de Ouro", "o"],
    ["The Order of Souls", "Ordem das Almas", "o"], ["Order of Souls", "Ordem das Almas", "o"],
    ["The Merchant Alliance", "Aliança Mercante", "o"], ["Merchant Alliance", "Aliança Mercante", "o"],
    ["The Reaper's Bones", "Ossos do Ceifador", "o"], ["Reaper's Bones", "Ossos do Ceifador", "o"],
    ["The Hunter's Call", "Chamado do Caçador", "o"], ["Hunter's Call", "Chamado do Caçador", "o"],
    ["Athena's Fortune", "Fortuna de Atena", "o"],
    ["The Guardians of Fortune", "Guardiões da Fortuna", "o"], ["Guardians of Fortune", "Guardiões da Fortuna", "o"],
    ["The Servants of the Flame", "Serviçais da Chama", "o"], ["Servants of the Flame", "Serviçais da Chama", "o"],
    ["Bilge Rats", "Xexelentos", "o"], ["Sovereigns", "Soberanos", "o"],
    ["The Smugglers' League", "Liga dos Contrabandistas", "o"], ["Smugglers' League", "Liga dos Contrabandistas", "o"],
    ["Order of Bone and Blade", "Ordem dos Ossos e Lâminas", "o"], ["Dark Brethren", "Irmandade Sombria", "o"],
    ["Pirate Legends", "Lendas dos Piratas", "o"], ["Pirate Legend", "Lenda dos Piratas", "o"],
    ["Pirate Lord", "Senhor dos Piratas", "o"], ["Tavern of Legends", "Taverna das Lendas", "o"], ["Ferryman", "Barqueiro", "o"],
    ["Mysterious Stranger", "Estranho Misterioso", "p"], ["The Reaper's Hideout", "Esconderijo do Ceifador", "p"], ["Reaper's Hideout", "Esconderijo do Ceifador", "p"],

    /* Eventos e lugares */
    ["Skeleton Forts", "Fortes de Esqueleto", "o"], ["Skeleton Fort", "Forte de Esqueleto", "o"],
    ["Forts of Fortune", "Fortes da Fortuna", "o"], ["Fort of Fortune", "Forte da Fortuna", "o"],
    ["Reaper Fortresses", "Fortalezas do Ceifador", "o"], ["Reaper Fortress", "Fortaleza do Ceifador", "o"],
    ["Fort of the Damned", "Forte dos Ferrados", "o"], ["Sea of the Damned", "Mar dos Ferrados", "o"],
    ["Skeleton Fleet", "Frota Esqueleto", "p"], ["Fleet of Fortune", "Frota da Fortuna", "p"],
    ["Ghost Fleet", "Frota Fantasma", "o"], ["Ghost Ships", "Navios Fantasma", "o"], ["Ghost Ship", "Navio Fantasma", "o"],
    ["Skeleton Ships", "Navios Esqueleto", "o"], ["Skeleton Ship", "Navio Esqueleto", "o"],
    ["Legend of the Veil", "Lenda do Véu", "o"], ["Haunted Islands", "Ilhas Assombradas", "o"], ["Haunted Island", "Ilha Assombrada", "o"],
    ["Shipwreck Graveyards", "Cemitérios de Navios", "o"], ["Shipwreck Graveyard", "Cemitério de Navios", "o"],
    ["Ghost Garrisons", "Guarnições Fantasma", "o"], ["Ghost Garrison", "Guarnição Fantasma", "o"],
    ["Sea Forts", "Fortes Marítimos", "o"], ["Sea Fort", "Forte Marítimo", "o"],
    ["Skeleton Camps", "Acampamentos de Esqueletos", "o"], ["Skeleton Camp", "Acampamento de Esqueletos", "o"],
    ["Ancient Temples", "Templos Antigos", "o"], ["Ancient Temple", "Templo Antigo", "o"],
    ["The Sunken Kingdom", "Reino Submerso", "o"], ["Sunken Kingdom", "Reino Submerso", "o"],
    ["Siren Shrines", "Santuários Sirênicos", "o"], ["Siren Shrine", "Santuário Sirênico", "o"],
    ["Siren Treasuries", "Tesourarias Sirênicas", "o"], ["Siren Treasury", "Tesouraria Sirênica", "o"],
    ["Treasuries", "Tesourarias", "o"], ["Treasury", "Tesouraria", "o"], ["Shrines", "Santuários", "o"],
    ["Sanctuaries of the Banished", "Santuários dos Banidos", "o"], ["Sanctuary of the Banished", "Santuário dos Banidos", "o"],
    ["Smugglers' Hideouts", "Esconderijos dos Contrabandistas", "o"], ["Smugglers' Tide", "Maré dos Contrabandistas", "o"],
    ["Message in a Bottle", "Mensagem em Uma Garrafa", "o"], ["Shipwrecks", "Naufrágios", "o"],
    ["Cursed Mermaid Statues", "Estátuas de Sereia Amaldiçoadas", "p"], ["Cursed Mermaid Statue", "Estátua de Sereia Amaldiçoada", "p"],
    ["Followers of the Flame", "Seguidores da Chama", "o"],
    ["Festival of Giving", "Festival do Desapego", "o"], ["Emporium Extravaganza", "Empório Extravagância", "o"],
    ["Last Ship Standing", "Até o Último Navio", "o"], ["Bilge Rats Weekender", "Fim de Semana dos Xexelentos", "o"],
    ["Sailor's Scrap", "Duelo de Marinheiros", "o"], ["Spotlight", "Destaque", "o"], ["Lost Shipments", "Carregamentos Perdidos", "o"],
    ["Pirate Emporium", "Empório Pirata", "o"], ["Plunder Pass", "Passe de Pilhagem", "o"], ["Season Pass", "Passe da Temporada", "o"],
    ["Safer Seas", "Mares Protegidos", "o"], ["Custom Seas", "Mares Personalizados", "o"], ["Quest Table", "Mesa de Missões", "o"],
    ["Broken Emissary Flags", "Bandeiras de Emissário Quebradas", "o"], ["Broken Emissary Flag", "Bandeira de Emissário Quebrada", "o"], ["Emissary Flags", "Bandeiras de Emissário", "o"], ["Emissary Flag", "Bandeira de Emissário", "o"], ["Emissary Table", "Mesa de Emissário", "o"],
    ["Maiden Voyage", "Primeira Viagem", "o"], ["Tall Tales", "Lorotas", "o"], ["Tall Tale", "Lorota", "o"],
    ["Captaincy", "Capitania", "o"], ["Distinction", "Distinção", "o"], ["Allegiance", "Fidelidade", "o"],
    ["Skeleton Curse", "Maldição do Esqueleto", "o"], ["Ghostly Curse", "Maldição Fantasmagórica", "o"],
    ["Outposts", "Postos Avançados", "o"], ["Outpost", "Posto Avançado", "o"], ["outposts", "postos avançados", "o"], ["outpost", "posto avançado", "o"],
    ["Seaposts", "Entrepostos Marinhos", "o"], ["Seapost", "Entreposto Marinho", "o"],

    /* Inimigos e criaturas */
    ["Skeleton Captains", "Capitães Esqueletos", "o"], ["Skeleton Captain", "Capitão Esqueleto", "o"],
    ["Skeleton Lords", "Senhores Esqueletos", "o"], ["Skeleton Lord", "Senhor Esqueleto", "o"],
    ["Ashen Lords", "Lordes Ashen", "o"], ["Ashen Lord", "Lorde Ashen", "o"], ["Ashen Skeletons", "Esqueletos Ashen", "o"],
    ["Obsidian Skeletons", "Esqueletos de Obsidiana", "o"], ["Obsidian Skeleton", "Esqueleto de Obsidiana", "o"],
    ["Ocean Crawlers", "Rastejantes do Oceano", "o"], ["Ocean Crawler", "Rastejante do Oceano", "o"],
    ["Sirens", "Sereias Amaldiçoadas", "o"], ["Phantoms", "Fantasmas", "o"], ["Phantom", "Fantasma", "o"],
    ["Gunpowder Skeletons", "Esqueletos de Pólvora", "p"], ["Gunpowder Skeleton", "Esqueleto de Pólvora", "p"],
    ["The Hungering One", "A Faminta", "o"],

    /* Tesouros e itens */
    ["Reaper's Chests", "Baús do Ceifador", "o"], ["Reaper's Chest", "Baú do Ceifador", "o"],
    ["Reaper's Bounties", "Prêmios do Ceifador", "o"], ["Reaper's Bounty", "Prêmio do Ceifador", "o"],
    ["Chests of Fortune", "Baús da Fortuna", "o"], ["Chest of Fortune", "Baú da Fortuna", "o"],
    ["Chests of Rage", "Baús da Fúria", "o"], ["Chest of Rage", "Baú da Fúria", "o"], ["Collector's Chest", "Baú de Colecionador", "o"],
    ["Ashen Chests", "Baús de Ashen", "o"], ["Ashen Chest", "Baú de Ashen", "o"], ["Ashen Keys", "Chaves de Ashen", "o"], ["Ashen Key", "Chave de Ashen", "o"],
    ["Ritual Skulls", "Caveiras Ritualísticas", "o"], ["Ritual Skull", "Caveira Ritualística", "o"], ["Skull of Destiny", "Caveira do Destino", "o"],
    ["Flames of Fate", "Chamas do Destino", "o"], ["Flame of Fate", "Chama do Destino", "o"],
    ["Skull of Siren Song", "Caveira do Canto da Sereia Amaldiçoada", "o"], ["Skulls of Siren Song", "Caveiras do Canto da Sereia Amaldiçoada", "o"],
    ["Blade of Souls", "Lâmina das Almas", "o"], ["Ashen Roar", "Rugido de Ashen", "o"], ["Cannon of Rage", "Canhão da Fúria", "o"],
    ["Vault Keys", "Chaves de Cofre", "o"], ["Vault Key", "Chave de Cofre", "o"], ["Vaults", "Cofres", "o"],
    ["Black Powder Barrels", "Barris de Pólvora Negra", "o"], ["Black Powder Barrel", "Barril de Pólvora Negra", "o"],
    ["Gunpowder Barrels", "Barris de Pólvora", "p"], ["Gunpowder Barrel", "Barril de Pólvora", "p"],
    ["Captain's Chests", "Baús do Capitão", "p"], ["Captain's Chest", "Baú do Capitão", "p"],
    ["Chests of Legends", "Baús das Lendas", "p"], ["Chest of Legends", "Baú das Lendas", "p"],
    ["Orbs of Secrets", "Orbes dos Segredos", "p"], ["Orb of Secrets", "Orbe dos Segredos", "p"],

    /* Navios e armas */
    ["Sloops", "Chalupas", "o"], ["Sloop", "Chalupa", "o"], ["Brigantines", "Bergantins", "o"], ["Brigantine", "Bergantim", "o"],
    ["Galleons", "Galeões", "o"], ["Galleon", "Galeão", "o"],
    ["Cutlass", "Alfanje", "o"], ["Flintlock Pistol", "Pistola de Pederneira", "o"], ["Flintlock", "Pistola de Pederneira", "o"],
    ["Blunderbuss", "Bacamarte", "o"], ["Eye of Reach", "Olho do Alcance", "o"], ["Double Barrel Pistol", "Pistola de Cano Duplo", "o"],
    ["Throwing Knives", "Facas de Arremesso", "o"], ["Bone Caller", "Invocador de Esqueletos", "o"],
    ["Scattershot", "Dispersão", "o"], ["scattershot", "dispersão", "o"], ["Horn of Fair Winds", "Corneta de Ventos Favoráveis", "o"],
    ["Harpoon Tightropes", "Cordas do Arpão", "o"],

    /* Palavras em português que viram o termo oficial */
    ["viagens", "jornadas", "o"], ["viagem", "jornada", "o"], ["Viagens", "Jornadas", "o"], ["Viagem", "Jornada", "o"],
    // tipos de jornada e páginas novas (nomes seguem o padrão oficial, mas não foram vistos escritos pela Rare)
    ["Buried Treasure Voyages", "Jornadas de Tesouro Enterrado", "p"], ["Riddle Voyages", "Jornadas de Enigma", "p"],
    ["Treasure Vault Voyages", "Jornadas de Cofre", "p"], ["Bounty Voyages", "Jornadas de Recompensa", "p"],
    ["Ghost Ship Battle Voyages", "Jornadas de Batalha Fantasma", "p"], ["Merchant Contract Voyages", "Jornadas de Contrato Mercante", "p"],
    ["Cargo Run Voyages", "Jornadas de Entrega de Carga", "p"], ["Lost Shipment Voyages", "Jornadas de Carregamento Perdido", "p"],
    ["Fishing Voyages", "Jornadas de Pesca", "p"], ["Raid Voyages", "Jornadas de Ataque", "p"], ["Legendary Searches", "Buscas Lendárias", "p"],
    ["Emissary Quests", "Missões de Emissário", "p"], ["Cursed Cannonballs", "Balas de Canhão Amaldiçoadas", "p"], ["Pets", "Mascotes", "p"],
    ["Maldição Fantasma", "Maldição Fantasmagórica", "o"], ["Lealdade", "Fidelidade", "o"]
  ],
  keep: [
    "Ashen Chest of Legends", "Ashen Captain's Chest", "Ashen Marauder's Chest", "Ashen Seafarer's Chest", "Ashen Castaway's Chest", "Ashen Chests of Legends", "Captain's Table", "Captain's Key", "Captain's Quarters",
    "Stronghold Gunpowder Barrels", "Stronghold Gunpowder Barrel", "Gold Hoarder Treasure Vaults", "Gold Hoarder Treasure Vault", "Gold Hoarder Treasure Vault Keys", "Ashen Key Voyage", "Ashen Key Master", "Ashen Key Masters", "Ashen Key Seeker", "Ashen Chest Voyage", "Ashen Chest Seeker", "Skeleton Captain's Chests", "Skeleton Captain's Chest", "Skeleton Captain's Skulls", "Skeleton Captain's Skull", "Phantom Jailor", "Phantom Fillet", "Skeleton Sloop", "Skeleton Galleon", "Fortress Treasury Key", "Skeleton Fort Skulls", "Sanctuary of the Banished Keys", "Glorious Sea Dog Eye of Reach", "Notorious Sea Dog Cutlass", "Legendary Sea Dog Blunderbuss", "Glorious Sea Dog Pistol", "Crab Jab Throwing Knives", "Gold Dust Throwing Knives", "Coin Throwing Knives", "Oracle Cutlass", "Festival of Giving Eye", "Fort of the Damned Vault", "Siren Treasury Vault", "Coral Message in a Bottle", "A Raid on a Skeleton Fort", "A Raid on a Skeleton Camp", "Raid on a Skeleton Fort", "Ashen Guardian", "Ashen Guardians", "Captain Skulls of the Damned", "Skulls of the Damned", "Chests of the Damned", "Ashes of the Damned",
    "Primeira Viagem", "Galleon's Grave", "Galleon's Grave Outpost", "Plunder Outpost", "Sanctuary Outpost", "Golden Sands Outpost",
    "Dagger Tooth Outpost", "Ancient Spire Outpost", "Morrow's Peak Outpost", "The North Star Seapost", "Stephen's Spoils Seapost",
    "The Three Paces East Seapost", "Brian's Bazaar Seapost", "Roaring Traders Seapost", "The Spoils of Plenty Seapost",
    "Shipwreck Bay", "Ferry of the Damned", "Captain of the Damned", "Captains of the Damned", "Sea of Thieves", "Old Sailor's Isle",
    "Shroudbreaker", "Chalice Key", "Sailor's Grave", "Kraken's Fall", "Cannon Cove", "Glorious Sea Dog Tavern"
  ],
  fixes: [
    ["(^|[\\s(“'‘\\\"])([DdNn])a (\\[\\[[a-z0-9:-]+\\|)?(Ossos do Ceifador)", "$1$2os $3$4"],
    ["(^|[\\s(“'‘\\\"])à (\\[\\[[a-z0-9:-]+\\|)?(Ossos do Ceifador)", "$1aos $2$3"],
    ["(^|[\\s(“'‘\\\"])[Aa] (\\[\\[[a-z0-9:-]+\\|)?(Ossos do Ceifador)", "$1os $2$3"],
    ["(^|[\\s(“'‘\\\"])([DdNn])a (\\[\\[[a-z0-9:-]+\\|)?(Chamado do Caçador)", "$1$2o $3$4"],
    ["(^|[\\s(“'‘\\\"])à (\\[\\[[a-z0-9:-]+\\|)?(Chamado do Caçador)", "$1ao $2$3"],
    ["(^|[\\s(“'‘\\\"])[Aa] (\\[\\[[a-z0-9:-]+\\|)?(Chamado do Caçador)", "$1o $2$3"],
    ["(^|[\\s(“'‘\\\"])([Uu])m (\\[\\[[a-z0-9:-]+\\|)?(Lâmina|Caveira|Frota|Fortaleza|Guarnição|Ilha|Tesouraria|Estátua|Pistola|Corneta|Mensagem|Chalupa|Chama|Bandeira)", "$1$2ma $3$4"],
    ["(^|[\\s(“'‘\\\"])([Uu])ma (\\[\\[[a-z0-9:-]+\\|)?(Baú|Navio|Forte|Acampamento|Santuário|Templo|Cemitério|Galeão|Bergantim|Bacamarte|Alfanje|Olho|Canhão|Barril|Rugido|Invocador|Rastejante|Capitão|Senhor|Lorde|Esqueleto|Orbe|Prêmio)(?=[\\s,.)]|$)", "$1$2m $3$4"],
    ["(^|[\\s(“'‘\\\"])([dn])o (\\[\\[[a-z0-9:-]+\\|)?(Chalupa|Fortaleza|Frota|Lenda do Véu|Ordem|Aliança|Fortuna de Atena|Lâmina|Caveira)", "$1$2a $3$4"],
    ["(^|[\\s(“'‘\\\"])([dn])a (\\[\\[[a-z0-9:-]+\\|)?(Galeão|Bergantim|Orbe|Baú|Navio)", "$1$2o $3$4"],
    ["(^|[\\s(“'‘\\\"])numa (\\[\\[[a-z0-9:-]+\\|)?(Galeão|Bergantim|Orbe|Baú|Navio)", "$1num $2$3"],
    ["(^|[\\s(“'‘\\\"])num (\\[\\[[a-z0-9:-]+\\|)?(Chalupa|Fortaleza|Caveira)", "$1numa $2$3"],
    ["(^|[\\s(“'‘\\\"])o (\\[\\[[a-z0-9:-]+\\|)?(Ordem das Almas|Aliança Mercante|Fortuna de Atena|Lâmina das Almas)", "$1a $2$3"]
  ]
};

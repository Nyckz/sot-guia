import json
def build(arts_path):
    A=json.load(open(arts_path)); m={}
    for a in A:
        if a["cat"] in("guias",) : continue
        m.setdefault(a["title"],a["id"])
        if a["src"] and a["cat"]!="ficha": m.setdefault(a["src"][0],a["id"])
    alias={"Skeleton Ships":"skeleton-ship","Skeleton Ship":"skeleton-ship","Sea Fort":"sea-forts","Skeleton Forts":"skeleton-fort",
      "Ghost Ship":"ghost-fleet","Ghost Ships":"ghost-fleet","Skeleton Camp":"skeleton-camps","Siren Shrine":"siren-shrines",
      "Siren Treasury":"siren-treasuries","Emissary Flags":"emissary-flag","Ritual Skulls":"ritual-skull","Fort of the Damned":"fort-of-the-damned",
      "Shipwreck":"shipwrecks","Storm":"storms","Volcano":"volcanoes","The Hunter's Call":"hunters-call","The Reaper's Bones":"reapers-bones",
      "Ocean Crawler":"ocean-crawlers","Siren":"sirens","Tall Tales":"lorotas-como-funciona","Tall Tale":"lorotas-como-funciona",
      "A Pirate's Life (Quest)":"tt-a-pirates-life","The Shroudbreaker (Quest)":"tt-shroudbreaker","Shores of Gold (Quest)":"tt-shores-of-gold",
      "Reaper Fortress":"reaper-fortress","Burning Blade":"burning-blade","Ashen Winds":"ashen-winds","Megalodons":"megalodon",
      "Vault":"vaults","Vaults of the Ancients":"vaults","Shrouded Ghost":"megalodon","Mermaid Statue":"mermaid-statues","Captain's Chests":"captains-chest",
      "Chests of Legends":"chest-of-legends","Villainous Skull":"villainous-skull","Ferry of the Damned":"ferry-of-the-damned","Galleons":"galleon","Sloops":"sloop","Brigantines":"brigantine"}
    for k,v in alias.items(): m.setdefault(k,v)
    # tirar entradas genéricas demais
    for k in ["Encounters","Season 22","Gilded Voyages"]: m.pop(k,None)
    return m

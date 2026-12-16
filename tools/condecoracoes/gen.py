"""Gera sot-guia/data/condecoracoes.js a partir dos dados da wiki (cm/rows.json) + traduções (cm/pt*.txt)."""
import json, re, sys, os, glob
S = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, S)
from slug import slug; from clean import clean; import linkmap, rwtr
OUT = sys.argv[1]
GL = json.load(open(S + "/glossario.json")) if os.path.exists(S + "/glossario.json") else {"terms": []}

rows = json.load(open(S + "/cm/rows.json")); LM = linkmap.build(S + "/arts.json")
names = {slug(x["name"]) for x in rows}
frozen = json.load(open(S + "/cm/frozen.json"))["texts"]
tr = {}
for f in sorted(glob.glob(S + "/cm/pt*.txt")):
    for line in open(f, encoding="utf-8"):
        if "\t" in line:
            i, t = line.rstrip("\n").split("\t", 1); tr[frozen[int(i)]] = t

# ---------- glossário oficial (EN -> PT) aplicado no texto em PT, sem mexer em ids de link ----------
def gloss(t):
    if not t: return t
    parts = re.split(r'(\[\[[^\]|]+\|?)', t)   # protege o alvo do link, troca só o rótulo/texto
    out = []
    for p in parts:
        if p.startswith("[["): out.append(p); continue
        for en, pt in GL["terms"]:
            p = re.sub(r"(?<![\w'])" + re.escape(en) + r"(?![\w])", pt, p)
        out.append(p)
    return "".join(out)

# ---------- grupos e seções ----------
G = [  # id, nome (EN oficial), ícone, imagem, artigo, descrição
 ("gold-hoarders", "Gold Hoarders", "💰", "gold-hoarders", "gold-hoarders", "Baús, mapas, cofres e o emissário dos Gold Hoarders."),
 ("order-of-souls", "Order of Souls", "💀", "order-of-souls", "order-of-souls", "Caveiras, capitães esqueleto, Fort of Fortune e Ghost Ships."),
 ("merchant-alliance", "Merchant Alliance", "📦", "merchant-alliance", "merchant-alliance", "Cargas, animais, encomendas perdidas e mercadorias."),
 ("reapers-bones", "Reaper's Bones", "🔥", "reapers-bones", "reapers-bones", "Roubo, bandeiras de emissário, Reaper's Chests e tributos."),
 ("hunters-call", "The Hunter's Call", "🎣", "hunters-call", "hunters-call", "Pesca (cada peixe e variação), cozinha, caça e Merrick."),
 ("athenas-fortune", "Athena's Fortune", "✨", "athenas-fortune", "athenas-fortune", "Pirate Legend, viagens lendárias e Legend of the Veil."),
 ("faccoes", "Guardians of Fortune e Servants of the Flame", "⚔️", "athenas-fortune", None, "As duas facções das Batalhas de Facção (PvP)."),
 ("aventuras", "Bilge Rats: aventuras e temporadas", "🐀", "skeleton-fleet", None, "Eventos, aventuras e temporadas, do Hungering Deep (2018) até hoje."),
 ("lorotas", "Lorotas", "📖", "tt-shroudbreaker", "lorotas-como-funciona", "Uma seção por lorota (Tall Tale), com os diários, segredos e a lorota completa."),
 ("sea-dogs", "Sea Dogs (Arena)", "🏟️", "pvp-naval", None, "A antiga Arena. O modo saiu do jogo em 2022."),
 ("creator-crew", "Creator Crew", "🎥", "pvp-naval", None, "Para criadores de conteúdo que fazem live do jogo."),
]
FOLDERS = {"hunters-call", "aventuras", "lorotas"}
BR = [  # aventuras: (prefixo da página, id, nome, ano/temporada, artigo)
 ("01 ", "hungering-deep", "The Hungering Deep", "2018", "megalodon"), ("02 ", "skeleton-thrones", "Skeleton Thrones", "2018", None),
 ("03 ", "gunpowder-skeletons", "Gunpowder Skeletons", "2018", "skeleton-fort"), ("04 ", "sunken-curse", "The Sunken Curse", "2018", "mermaid-statues"),
 ("05 ", "cursed-sails", "Cursed Sails", "2018", "skeleton-ship"), ("06 ", "cursed-crews", "The Cursed Crews", "2018", None),
 ("07 ", "forsaken-shores", "Forsaken Shores", "2018", None), ("08 ", "festival-of-the-damned", "Festival of the Damned", "2018", "ghost-fleet"),
 ("09 ", "shrouded-spoils", "Shrouded Spoils", "2018", "megalodon"), ("10 ", "rum-runner", "Rum-Runner (Mercenary Voyage)", "2019", None),
 ("11 ", "reapers-run-wanderers-refuge", "Reaper's Run of Wanderers Refuge", "2019", "reapers-bones"),
 ("12 ", "reapers-run-shipwreck-bay", "Reaper's Run of Shipwreck Bay", "2019", "reapers-bones"),
 ("13 ", "black-powder-stashes", "Black Powder Stashes", "2019", None), ("14 ", "dark-relics", "Dark Relics", "2019", "order-of-souls"),
 ("15 ", "smugglers-fortune", "Smuggler's Fortune", "2019", "merchant-alliance"), ("16 ", "fort-of-the-damned", "Fort of the Damned", "2019", "fort-of-the-damned"),
 ("17 ", "ashen-treasures", "Ashen Treasures", "2019", None), ("18 ", "festival-of-giving-2019", "Festival of Giving (2019)", "2019", None),
 ("19 ", "legends-of-the-sea", "Legends of the Sea", "2020", None), ("20 ", "crews-of-rage", "Crews of Rage", "2020", None),
 ("21 ", "athenas-run", "Athena's Run", "2020", "athenas-fortune"), ("22 ", "ashen-winds", "Ashen Winds", "2020", "ashen-winds"),
 ("23 ", "sunken-kingdom", "The Sunken Kingdom", "Temporada 4", "sunken-kingdom"), ("24 ", "buried-treasures", "Buried Treasures", "Temporada 5", None),
 ("25 ", "sea-forts", "Sea Forts", "Temporada 7", "sea-forts"), ("26 ", "mysteries", "Mysteries", "Temporada 6+", None),
 ("27 ", "chests-of-fortune", "Chests of Fortune", "Temporada 8", None), ("28 ", "rowboat-revelry", "Rowboat Revelry", "Temporada 9", None),
 ("29 ", "guilds-of-gold", "Guilds of Gold", "Temporada 10", None), ("30 ", "skull-of-siren-song", "The Skull of Siren Song", "Temporada 11", None),
 ("31 ", "treasures-of-adventure", "Treasures of Adventure", "Temporada 11", None), ("32 ", "war-chest", "The War Chest", "Temporada 12", None),
 ("33 ", "flame-rises", "The Flame Rises", "Temporada 13", "burning-blade"), ("34 ", "pirates-of-mischief", "Pirates of Mischief", "Temporada 14", None),
 ("35 ", "wild-seas", "Wild Seas", "Temporada 15", None), ("36 ", "reapers-rising", "Reapers Rising", "Temporada 16", "reaper-fortress"),
 ("37 ", "smugglers-tide", "Smugglers' Tide", "Temporada 17", None), ("38 ", "secrets-of-the-banished", "Secrets of the Banished", "Temporada 18", None),
 ("39 ", "last-ship-standing", "Last Ship Standing", "Temporada 20+", "last-ship-standing"),
]
TT = [("00 Maiden Voyage", "maiden-voyage", "Maiden Voyage", "tt-maiden-voyage")] + [
 (f"SOG/0{i} ", f"sog-{i}", n, a) for i, n, a in [(1, "The Shroudbreaker", "tt-shroudbreaker"), (2, "The Cursed Rogue", "tt-cursed-rogue"),
   (3, "The Legendary Storyteller", "tt-legendary-storyteller"), (4, "Stars of a Thief", "tt-stars-of-a-thief"), (5, "Wild Rose", "tt-wild-rose"),
   (6, "The Art of the Trickster", "tt-art-of-the-trickster"), (7, "The Fate of the Morningstar", "tt-fate-of-the-morningstar"),
   (8, "Revenge of the Morningstar", "tt-revenge-of-the-morningstar"), (9, "Shores of Gold", "tt-shores-of-gold")]] + [
 ("Ashen/The Seabound Soul", "seabound-soul", "The Seabound Soul", "tt-seabound-soul"), ("Ashen/Heart of Fire", "heart-of-fire", "Heart of Fire", "tt-heart-of-fire")] + [
 (f"APL/0{i} ", f"apl-{i}", n, a) for i, n, a in [(1, "A Pirate's Life", "tt-a-pirates-life"), (2, "The Sunken Pearl", "tt-sunken-pearl"),
   (3, "Captains of the Damned", "tt-captains-of-the-damned"), (4, "Dark Brethren", "tt-dark-brethren"), (5, "Lords of the Sea", "tt-lords-of-the-sea")]] + [
 (f"LOMI/0{i} ", f"mi-{i}", n, a) for i, n, a in [(1, "The Journey to Mêlée Island", "tt-journey-to-melee-island"), (2, "The Quest for Guybrush", "tt-quest-for-guybrush"),
   (3, "The Lair of LeChuck", "tt-lair-of-lechuck")]]

def where(x):
    p = x["_page"].replace("Data:Commendations/", ""); h = " ".join(x["_secs"])
    if p.startswith("Bilge Rats/"):
        b = p.split("/", 1)[1]
        for pre, sid, n, yr, a in BR:
            if b.startswith(pre): return "aventuras", sid
    if p.startswith("Tall Tales/"):
        b = p.split("/", 1)[1]
        for pre, sid, n, a in TT:
            if b.startswith(pre): return "lorotas", sid
    if p.startswith("Factions/"): return "faccoes", "guardians" if "Guardians" in p else "servants"
    if p.startswith("Creator Crew"): return "creator-crew", "creator-crew"
    if p.startswith("Companies/Sea Dogs"): return "sea-dogs", "triumphant" if "Triumphant" in h else "basicas"
    if p.startswith("Companies/Hunter's Call/"):
        return "hunters-call", slug(re.sub(r"^\d+ ", "", p.split("/")[-1]))
    if p.startswith("Companies/Athena's Fortune"):
        return "athenas-fortune", "emissario" if "Emissary" in p else "legend-of-the-veil" if "Veil" in p else "basicas"
    g = {"Companies/Gold Hoarders": "gold-hoarders", "Companies/Order of Souls": "order-of-souls",
         "Companies/Merchant Alliance": "merchant-alliance", "Companies/Reaper's Bones": "reapers-bones"}[p]
    if "Emissary" in h: return g, "emissario"
    for k, sid in (("Wayfinder", "wayfinder"), ("Fort of Fortune", "fort-of-fortune"), ("Ghost Ship", "ghost-ship"),
                   ("Lost Shipments", "lost-shipments"), ("Commodities", "commodities"), ("Vaults", "vaults")):
        if k in h: return g, sid
    return g, "basicas"

SECNAME = {"basicas": ("Básicas", None), "emissario": ("Emissário", "emissary-flag"), "wayfinder": ("Viagens Wayfinder", "vaults"),
  "fort-of-fortune": ("Fort of Fortune", "fort-of-fortune"), "ghost-ship": ("Ghost Ships", "ghost-fleet"), "lost-shipments": ("Lost Shipments", None),
  "commodities": ("Mercadorias (Commodities)", None), "vaults": ("Vaults of the Ancients", "vaults"), "legend-of-the-veil": ("Legend of the Veil", "legend-of-the-veil"),
  "guardians": ("Guardians of Fortune", "athenas-fortune"), "servants": ("Servants of the Flame", "reapers-bones"), "creator-crew": ("Creator Crew", None),
  "triumphant": ("Conjunto Triumphant Sea Dog", None), "cooking": ("Cozinha", None), "merricks-accolades": ("Merrick's Accolades", "hunters-call"),
  "call-of-the-hunter": ("Call of the Hunter", "hunters-call")}
for pre, sid, n, yr, a in BR: SECNAME[sid] = (n, a, yr)
for pre, sid, n, a in TT: SECNAME[sid] = (n, a)

# ---------- campos auxiliares ----------
GOAL = {"voyages": "viagens", "gold": "de ouro", "miles": "milhas", "chests": "baús", "times": "vezes", "fish": "peixes", "treasures": "tesouros",
  "ships": "navios", "crates": "caixas", "skulls": "caveiras", "contests": "disputas", "pieces": "peças", "players": "jogadores", "megalodons": "megalodons",
  "skeletons": "esqueletos", "distance travelled": "de distância", "commodities": "mercadorias", "forts": "fortes", "maps": "mapas", "treasure": "tesouros",
  "quests": "missões", "phantoms": "phantoms", "keys": "chaves", "animals": "animais", "kegs": "barris", "nautical miles": "milhas náuticas",
  "consignments": "encomendas", "flags": "bandeiras", "treasuries": "treasuries", "commendations": "condecorações", "dishes": "pratos", "shots": "tiros",
  "enemies": "inimigos", "masts": "mastros", "islands": "ilhas", "chests or keys": "baús ou chaves", "sharks": "tubarões", "sold": "vendidos",
  "player ships": "navios de jogadores", "cooked meat": "carnes cozidas", "artefacts": "artefatos", "rituals": "rituais"}
def goal(g):
    if not g: return ""
    k = g.lower().strip()
    return gloss(GOAL.get(k, g))

def reward(raw):
    if not raw: return ""
    s, ok = rwtr.tr(clean(raw, LM, names, mark=True))
    fixes = [(r"Antes dava o (.+?) \(título\)", r"Antes dava o título \1"), (r"Libera (Collector of [^(]+?) \(título\)", r"Libera o título \1"),
             (r'"([^"]+)" \(condecoração\) \(título\)', r'o título da condecoração "\1"'), (r"Libera access to", "Libera acesso a"),
             (r"alongside an? (\[\[[^\]]+\]\]) reputation of (\d+)", r"com reputação \2 na \1"), (r"of Wailing Barnacle", "of the Wailing Barnacle"),
             (r"^(.+?) \(título\)$", r"Título \1"), (r"» ornament", "» (enfeite)"), (r"\(título\) Antes", "(título). Antes")]
    for a, b in fixes: s = re.sub(a, b, s)
    s = s.replace("«", "").replace("»", "").replace("''", "")
    return gloss(s)

items = []; missing = 0
for x in rows:
    g, sid = where(x)
    en = clean(x["text"], LM, names)
    pt = tr.get(en)
    if pt is None: missing += 1; pt = en
    it = {"id": slug(x["name"]), "n": x["name"], "g": g, "s": sid, "t": gloss(pt)}
    gr = [x.get(f"grade{i}", "").replace(",", "").strip() for i in range(1, 11)]
    gr = [v for v in gr if v and v.lower() != "none"]
    if gr: it["gr"] = gr
    if x.get("goal-type"): it["u"] = goal(clean(x["goal-type"]))
    t = x.get("title", "").strip()
    if t: it["ti"] = x["name"] if t.lower() == "yes" else clean(t)
    rw = reward(x.get("reward", ""))
    if rw: it["rw"] = rw
    rg = [reward(x.get(f"reward{i}", "")) for i in range(1, 11)]
    rg = [v if (not v or re.match(r"(Libera|Necess|Antes|Título)", v)) else "Libera " + v for v in rg]
    if any(rg): it["rwg"] = rg[:max(len(gr), max(i for i, v in enumerate(rg) if v) + 1)]
    if x.get("d"):
        d = int(re.sub(r"\D", "", x["d"]) or 0)
        if d: it["d"] = d
    for k, f in (("timelimited", "tl"), ("highseas-only", "hs"), ("removed", "rm"), ("discontinued", "dc"), ("d-timelimited", "dtl")):
        if x.get(k, "").lower() in ("yes", "true"): it[f] = 1
    items.append(it)

# ordem das seções: na ordem em que aparecem
groups = []
for gid, n, ic, im, art, desc in G:
    secs = []
    for it in items:
        if it["g"] == gid and it["s"] not in [s["id"] for s in secs]:
            sn = SECNAME.get(it["s"], (it["s"].replace("-", " ").title(), None))
            sec = {"id": it["s"], "name": gloss(sn[0])}
            if sn[1]: sec["art"] = sn[1]
            if len(sn) > 2: sec["yr"] = sn[2]
            secs.append(sec)
    if gid in ("hunters-call",):  # nomes dos peixes ficam como no jogo
        for s in secs:
            if s["id"] not in SECNAME: s["name"] = gloss(re.sub(r"-", " ", s["id"]).title())
    gg = {"id": gid, "name": gloss(n), "icon": ic, "img": im, "desc": gloss(desc), "secs": secs}
    if art: gg["art"] = art
    if gid in FOLDERS: gg["folders"] = 1
    groups.append(gg)

# ---------- ligações artigo -> condecorações ----------
links = json.load(open(S + "/cm/links.json"))
A = json.load(open(S + "/arts.json")); aids = {a["id"] for a in A}
byid = {it["id"]: it for it in items}
def add(aid, cid):
    if aid in aids and cid in byid:
        links.setdefault(aid, [])
        if cid not in links[aid]: links[aid].append(cid)
# 1) texto da condecoração cita o artigo
for it in items:
    for m in re.finditer(r"\[\[([a-z0-9-]+)\|", it["t"]):
        if m.group(1) not in ("gold-hoarders", "order-of-souls", "merchant-alliance", "reapers-bones", "athenas-fortune", "hunters-call", "emissary-flag", "lorotas-como-funciona"):
            add(m.group(1), it["id"])
# 2) palavras-chave no texto original (inglês)
RULES = {"ghost-fleet": r"Ghost Ship", "skeleton-ship": r"Skeleton Ship", "skeleton-fleet": r"Skeleton Fleet|Skeleton Ships whilst",
  "ashen-winds": r"Ashen Lord|Ashen Winds Skull|Captain Grimm|Old Horatio|Red Ruth|Warden Chi", "sirens": r"\bSirens?\b(?! Song| Sorrow| Statue| Murals|'s Gale)",
  "siren-treasuries": r"Treasur(y|ies) of (Sunken|the Lost|the Secret)|Treasuries in the", "shipwrecks": r"Shipwrecked Chest|shipwrecks at",
  "volcanoes": r"volcano", "vaults": r"Treasure Vault|Ancient Vault|Vault Key", "kraken": r"\bKraken\b", "megalodon": r"Megalodon|Shrouded Ghost|Hungering One|Crested Queen|Shadowmaw|Ancient Terror",
  "storms": r"\bstorm", "message-in-a-bottle": r"[Bb]ottle", "ferry-of-the-damned": r"Ferry of the Damned|Flame of Fate",
  "fort-of-fortune": r"Forts? of Fortune", "burning-blade": r"Burning Blade|Blade of Souls|Ashen Roar|Rituals?\b.*Burning", "skeleton-camps": r"Skeleton Camp|Constellation",
  "orb-of-secrets": r"Orbs? of Secrets", "emissary-flag": r"Emissary Flags?", "chest-of-legends": r"Chests? of Legends", "captains-chest": r"Captain's Chest\b",
  "villainous-skull": r"Villainous (Bounty )?Skull", "ritual-skull": r"Ritual Skull", "sea-forts": r"Sea Fort", "reaper-fortress": r"Reaper Fortress",
  "legend-of-the-veil": r"Legend of the Veil|Shipwreck Graveyard|Ghost Garrison|Haunted Island", "ocean-crawlers": r"Ocean Crawler", "skeleton-fort": r"Skeleton Forts?\b|Stronghold",
  "sunken-kingdom": r"Sunken Kingdom|Shrine of", "siren-shrines": r"Shrine of", "mermaid-statues": r"Mermaid Statue", "galleon": r"\bGalleon\b(?:'s Grave)?(?!'s Grave)",
  "sloop": r"\bSloop\b", "brigantine": r"\bBrigantine\b", "fleet-of-fortune": r"Fleet of Fortune", "last-ship-standing": r"Last Ship Standing"}
en_of = {slug(x["name"]): x["text"] for x in rows}
for aid, rx in RULES.items():
    for cid, txt in en_of.items():
        if re.search(rx, clean(txt)): add(aid, cid)
# 3) seção ligada a artigo: tudo da seção
for g in groups:
    for s in g["secs"]:
        if s.get("art") and g["id"] in ("aventuras", "lorotas"):
            for it in items:
                if it["g"] == g["id"] and it["s"] == s["id"]: add(s["art"], it["id"])
# facções e guias: não listar tudo (o artigo mostra o atalho para o grupo)
for aid in ("gold-hoarders", "order-of-souls", "merchant-alliance", "reapers-bones", "athenas-fortune", "hunters-call"):
    links.pop(aid, None)
links = {k: v for k, v in links.items() if v}

js = ("/*\n * Condecorações (Commendations): todas as da wiki, em grupos e seções, com a descrição traduzida.\n"
      " * GERADO por script a partir de seaofthieves.wiki.gg (Data:Commendations). Para mudar um texto, edite aqui mesmo.\n"
      " * Campos: id, n (nome oficial em inglês), g/s (grupo/seção), t (descrição), gr (metas por grau), u (unidade da meta),\n"
      " *   ti (título que libera), rw (recompensa), rwg (recompensa por grau), d (doubloons), tl (por tempo limitado),\n"
      " *   hs (só no modo Aventura), rm (removida), dc (descontinuada). Imagem: assets/img/cm/<id>.webp\n"
      " * commLinks: artigo -> ids das condecorações relacionadas (aparecem no fim do artigo).\n */\n"
      "window.SOT_DATA.commGroups = " + json.dumps(groups, ensure_ascii=False, indent=1) + ";\n"
      "window.SOT_DATA.comms = [\n" + ",\n".join(json.dumps(it, ensure_ascii=False, separators=(",", ":")) for it in items) + "\n];\n"
      "window.SOT_DATA.commLinks = " + json.dumps(links, ensure_ascii=False, separators=(",", ":")) + ";\n")
open(OUT, "w", encoding="utf-8").write(js)
print("itens", len(items), "sem tradução", missing, "links", len(links), sum(len(v) for v in links.values()), "bytes", len(js.encode()))

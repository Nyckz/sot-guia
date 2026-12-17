# Gera data/tesouros.js (valores em ouro de cada tesouro) a partir de treasures.json.
# Uso (de dentro de sot-guia/):
#   python3 -I tools/tesouros/baixar.py          -> baixa da wiki (Template:Treasure) e cria treasures.json
#   python3 -I tools/tesouros/gerar.py treasures.json data/tesouros.js
import json, re, sys
src = json.load(open(sys.argv[1]))
CO = {"Gold Hoarders": "gold-hoarders", "Order of Souls": "order-of-souls", "Merchant Alliance": "merchant-alliance",
      "The Hunter's Call": "hunters-call", "Hunter's Call": "hunters-call", "Reaper's Bones": "reapers-bones",
      "Athena's Fortune": "athenas-fortune", "Smugglers' League": "smugglers"}
SPECIAL = {"Orb of Secrets": "any", "Orb of the Banished": "any"}
KIND = [("chest", "bau"), ("skull", "caveira"), ("artefact", "artefato"), ("animal", "animal"), ("explosive", "explosivo"),
        ("treasured fish", "peixe"), ("urn", "ceifador"), ("casket", "ceifador"), ("reaper's box", "ceifador"),
        ("lighthouse", "ceifador"), ("gift", "ceifador"), ("banished", "ceifador"), ("crate", "caixa"), ("coffer", "caixa"),
        ("manifest", "caixa"), ("scroll", "caixa"), ("commodit", "caixa"), ("pack", "caca"), ("tusk", "caca"),
        ("megalodon", "caca"), ("kraken", "caca"), ("talisman", "lendario"), ("legend of the veil", "lendario"),
        ("gem", "gema"), ("breath", "gema"), ("painting", "contrabando"), ("chronicle", "contrabando"), ("relic", "artefato"),
        ("eye of souls", "caveira"), ("reliquary", "artefato"), ("vault key", "chave")]
def num(v):
    v = re.sub(r"<!--.*?-->", "", v or "").replace(",", "").strip()
    return int(v) if v.isdigit() else None
out = []
for name, f in sorted(src.items()):
    co = SPECIAL.get(name) or CO.get((f.get("company") or "").split(",")[0].strip())
    sub = (f.get("subtype") or f.get("type") or "").lower()
    if re.search(r"mermaid gem|siren gem|breath of the sea", name, re.I): co = "merchant-alliance"
    if not co or "container" in sub or name.startswith("Broken ") and name != "Broken Emissary Flags": continue
    lo, hi = num(f.get("reward-min")), num(f.get("reward-max"))
    if not lo: continue
    if name == "Broken Emissary Flags": name = "Broken Emissary Flag"
    kind = next((k for w, k in KIND if w in sub or w in name.lower()), "outro")
    o = {"n": name, "c": co, "k": kind, "v": [lo, hi] if hi and hi != lo else [lo]}
    ev = num(f.get("emissary-value"))
    if ev: o["e"] = ev
    out.append(o)
js = ("/*\n * Valores em ouro de cada tesouro (base, sem bônus de emissário). GERADO por tools/tesouros/gerar.py\n"
      " * a partir da seaofthieves.wiki.gg (predefinição Treasure: reward-min / reward-max).\n"
      " * n = nome em inglês (o glossário traduz na tela) · c = companhia que compra · k = tipo · v = [mín, máx] ou [fixo] · e = valor de emissário (base)\n */\n"
      "window.SOT_DATA.treasureDB = [\n" + ",\n".join(json.dumps(o, ensure_ascii=False) for o in out) + "\n];\n")
open(sys.argv[2], "w").write(js)
print(len(out), "tesouros")

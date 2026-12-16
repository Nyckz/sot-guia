import json,re,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from slug import slug
A=json.load(open("arts.json")); P=json.load(open("srcpages.json")); R=json.load(open("cm/rows.json"))
names={slug(x["name"]):x["name"] for x in R}
def comms_in(t):
    out=[]
    for m in re.finditer(r'\{\{\s*list comms\s*(.*?)\}\}',t,re.S|re.I):
        for part in m.group(1).split("|"):
            s=slug(re.sub(r'<!--.*?-->','',part).strip())
            if s in names and s not in out: out.append(s)
    for m in re.finditer(r'\{\{\s*comm\s*\|([^}|]+)',t,re.I):
        s=slug(m.group(1).strip())
        if s in names and s not in out: out.append(s)
    return out
skip={"Encounters","Season 22","Hazards","Ships","Player","World Events","Supplies","Tall Tales","Sunken Kingdom" }
links={}
for a in A:
    if a["cat"] in ("ficha","guias"): continue
    got=[]
    srcs=a["src"][:1] if a["cat"] in("faccoes",) else [s for s in a["src"] if s not in skip or s==a["src"][0]]
    for s in srcs:
        for c in comms_in(P.get(s,"")):
            if c not in got: got.append(c)
    if got: links[a["id"]]=got
extra={"burning-blade":["Blade of Souls","Obsidian Skeleton"],"ashen-winds":["Ashen Lords"],"skeleton-fleet":[],"megalodon":["Shrouded Ghost"]}
for aid,pages in extra.items():
    for s in pages:
        for c in comms_in(P.get(s,"")):
            links.setdefault(aid,[])
            if c not in links[aid]: links[aid].append(c)
json.dump(links,open("cm/links.json","w"),indent=0)
for k,v in links.items(): print(k,len(v),v[:6])

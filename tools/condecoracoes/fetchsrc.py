import json,urllib.request,urllib.parse,time,sys
W="https://seaofthieves.wiki.gg/api.php";UA={"User-Agent":"SotGuiaFanSite/1.0 (personal fan guide)"}
def api(**p):
    p["format"]="json";return json.loads(urllib.request.urlopen(urllib.request.Request(W+"?"+urllib.parse.urlencode(p),headers=UA),timeout=60).read())
A=json.load(open(sys.argv[1])); titles=set()
skip={"Encounters","Season 22","Hazards","Ships","Player","World Events","Supplies","Tall Tales"}
for a in A:
    for s in a["src"]:
        if s not in skip: titles.add(s)
titles|={"Blade of Souls","Servants of the Flame","Guardians of Fortune","Shrouded Ghost","Skeleton Lords","Ashen Lords","Ghost Ship","Fort of Fortune","Reaper's Chest","Obsidian Skeleton","Bilge Rats"}
titles=sorted(titles); out={}
for i in range(0,len(titles),40):
    d=api(action="query",prop="revisions",rvprop="content",rvslots="main",redirects=1,titles="|".join(titles[i:i+40]))
    q=d["query"]; back={}
    for n in q.get("normalized",[]): back[n["to"]]=n["from"]
    for r in q.get("redirects",[]): back[r["to"]]=back.get(r["from"],r["from"])
    for p in q["pages"].values():
        if "revisions" in p: out[back.get(p["title"],p["title"])]=p["revisions"][0]["slots"]["main"]["*"]
    time.sleep(0.3)
json.dump(out,open(sys.argv[2],"w"),ensure_ascii=False)
print(len(titles),len(out),[t for t in titles if t not in out])

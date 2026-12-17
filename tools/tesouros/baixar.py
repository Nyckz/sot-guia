import json,re,urllib.request,urllib.parse,sys
API="https://seaofthieves.wiki.gg/api.php"
def q(params):
    params.update(format="json",formatversion="2")
    req=urllib.request.Request(API+"?"+urllib.parse.urlencode(params),headers={"User-Agent":"Mozilla/5.0 sot-guia"})
    return json.load(urllib.request.urlopen(req,timeout=60))
titles=[];cont={}
while True:
    d=q(dict(action="query",list="embeddedin",eititle="Template:Treasure",eilimit="500",einamespace="0",**cont))
    titles+= [p["title"] for p in d["query"]["embeddedin"]]
    if "continue" in d: cont={"eicontinue":d["continue"]["eicontinue"]}
    else: break
print(len(titles),file=sys.stderr)
out={}
for i in range(0,len(titles),50):
    d=q(dict(action="query",prop="revisions",rvprop="content",rvslots="main",titles="|".join(titles[i:i+50])))
    for p in d["query"]["pages"]:
        t=p["revisions"][0]["slots"]["main"]["content"]
        m=re.search(r"\{\{treasure(.*?)\n\}\}",t,re.S|re.I)
        if not m: continue
        f=dict((k.strip(),v.strip()) for k,v in re.findall(r"\|\s*([\w-]+)\s*=([^\n|]*)",m.group(1)))
        out[p["title"]]=f
json.dump(out,open(sys.argv[1] if len(sys.argv)>1 else "treasures.json","w"),indent=0,ensure_ascii=False)
print(len(out),file=sys.stderr)

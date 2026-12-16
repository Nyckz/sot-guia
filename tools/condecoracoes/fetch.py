import json,urllib.request,urllib.parse,time,sys,os
W="https://seaofthieves.wiki.gg/api.php";UA={"User-Agent":"SotGuiaFanSite/1.0 (personal fan guide)"}
def api(**p):
    p["format"]="json";return json.loads(urllib.request.urlopen(urllib.request.Request(W+"?"+urllib.parse.urlencode(p),headers=UA),timeout=60).read())
pages=[];cont={}
while True:
    d=api(action="query",list="allpages",apnamespace=10000,apprefix="Commendations/",aplimit=500,**cont)
    pages+= [p["title"] for p in d["query"]["allpages"]]
    if "continue" in d: cont={"apcontinue":d["continue"]["apcontinue"]}
    else: break
print(len(pages))
out={}
for i in range(0,len(pages),40):
    d=api(action="query",prop="revisions",rvprop="content",rvslots="main",titles="|".join(pages[i:i+40]))
    for p in d["query"]["pages"].values():
        if "revisions" in p: out[p["title"]]=p["revisions"][0]["slots"]["main"]["*"]
    time.sleep(0.3)
json.dump(out,open(sys.argv[1],"w"),ensure_ascii=False,indent=0)
print(len(out))

import json,urllib.request,urllib.parse,time,sys
W="https://seaofthieves.wiki.gg/api.php";UA={"User-Agent":"SotGuiaFanSite/1.0 (personal fan guide)"}
def api(**p):
    p["format"]="json";return json.loads(urllib.request.urlopen(urllib.request.Request(W+"?"+urllib.parse.urlencode(p),headers=UA),timeout=60).read())
r=json.load(open(sys.argv[1]))
files={x["name"]:(x.get("image") or x["name"]+" emblem.png") for x in r}
names=list(set(files.values())); info={}
for i in range(0,len(names),50):
    d=api(action="query",prop="imageinfo",iiprop="url|size",iiurlwidth=96,titles="|".join("File:"+n for n in names[i:i+50]))
    norm={n["to"]:n["from"] for n in d["query"].get("normalized",[])}
    for p in d["query"]["pages"].values():
        t=norm.get(p["title"],p["title"])[5:]
        if "imageinfo" in p: ii=p["imageinfo"][0]; info[t]={"url":ii.get("thumburl") or ii["url"],"w":ii["width"],"h":ii["height"],"size":ii["size"]}
    time.sleep(0.2)
json.dump({"files":files,"info":info},open(sys.argv[2],"w"))
print(len(names),len(info))
import statistics; print(statistics.mean(v["w"] for v in info.values()), statistics.mean(v["size"] for v in info.values()))

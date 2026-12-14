import sys, json, urllib.request, urllib.parse, io, os, time
# Baixa imagens da seaofthieves.wiki.gg e converte para WebP.
# Uso: python3 -I tools/baixar-imagens.py spec.json assets/img assets/img/CREDITOS.json
# spec.json: {"id-da-imagem": ["file", "Nome do Arquivo.png", 640]} ou ["page", "Título da Página", 640]
# (com "page" usa a imagem principal da página). Pula imagens que já existem. Requer Pillow.
from PIL import Image
W="https://seaofthieves.wiki.gg/api.php"; UA={"User-Agent":"SotGuiaFanSite/1.0 (personal fan guide)"}
def get(u): return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=40).read()
def api(**p):
    p["format"]="json"; return json.loads(get(W+"?"+urllib.parse.urlencode(p)))
spec=json.load(open(sys.argv[1])); out=sys.argv[2]; os.makedirs(out,exist_ok=True)
credits_path=os.path.join(sys.argv[3]); credits=json.load(open(credits_path)) if os.path.exists(credits_path) else {}
# resolve pages -> file names
pages=[v for k,(kind,v,w) in spec.items() if kind=="page"]
pagefile={}
for i in range(0,len(pages),40):
    d=api(action="query",prop="pageimages",piprop="name",redirects=1,titles="|".join(pages[i:i+40]))
    q=d["query"]; m={}
    for n in q.get("normalized",[]): m[n["to"]]=n["from"]
    rd={r["to"]:r["from"] for r in q.get("redirects",[])}
    for p in q["pages"].values():
        t=p["title"]; src=rd.get(t,t); src=m.get(src,src)
        if "pageimage" in p: pagefile[src]=p["pageimage"]; pagefile[t]=p["pageimage"]
fail=[]
for k,(kind,v,w) in spec.items():
    dst=os.path.join(out,k+".webp")
    if os.path.exists(dst): continue
    fn = v if kind=="file" else pagefile.get(v) or pagefile.get(v.replace("_"," "))
    if not fn: fail.append((k,"no pageimage "+v)); continue
    try:
        d=api(action="query",prop="imageinfo",iiprop="url|size",iiurlwidth=w,titles="File:"+fn)
        p=list(d["query"]["pages"].values())[0]; ii=p["imageinfo"][0]
        url=ii.get("thumburl") or ii["url"]
        if ii.get("width",0)<=w: url=ii["url"]
        im=Image.open(io.BytesIO(get(url)))
        im.load()
        if im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
        if im.mode not in("RGB","RGBA"): im=im.convert("RGBA")
        im.save(dst,"WEBP",quality=80,method=6)
        credits[k]={"file":fn,"page":ii.get("descriptionurl")}
        print("ok",k,fn,im.size,os.path.getsize(dst)//1024,"KB")
    except Exception as e: fail.append((k,fn+" "+repr(e)))
    time.sleep(0.15)
json.dump(credits,open(credits_path,"w"),indent=1,ensure_ascii=False)
print("FAIL",fail)

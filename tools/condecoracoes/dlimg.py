import json,urllib.request,io,os,sys,time
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from slug import slug
from PIL import Image
UA={"User-Agent":"SotGuiaFanSite/1.0 (personal fan guide)"}
d=json.load(open(sys.argv[1])); out=sys.argv[2]; os.makedirs(out,exist_ok=True)
cred={}; fail=[]
for name,fn in d["files"].items():
    ii=d["info"].get(fn); k=slug(name); dst=os.path.join(out,k+".webp")
    cred[k]=fn
    if os.path.exists(dst): continue
    if not ii: fail.append(name); continue
    for t in range(3):
        try:
            im=Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(ii["url"],headers=UA),timeout=40).read())); im.load()
            if im.width>96: im=im.resize((96,round(im.height*96/im.width)),Image.LANCZOS)
            if im.mode not in("RGB","RGBA"): im=im.convert("RGBA")
            im.save(dst,"WEBP",quality=78,method=6); break
        except Exception as e:
            if t==2: fail.append(name+" "+repr(e))
            time.sleep(1)
    time.sleep(0.05)
json.dump({"_fonte":"seaofthieves.wiki.gg, arquivos File:<nome>","files":cred},open(os.path.join(out,"CREDITOS.json"),"w"),indent=0,ensure_ascii=False)
print("FAIL",len(fail),fail[:20])

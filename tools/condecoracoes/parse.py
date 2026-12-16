import json,re,sys
d=json.load(open(sys.argv[1]))
def rows_of(txt):
    i=0;out=[]
    pat=re.compile(r'^(={2,4})\s*(.+?)\s*\1\s*$|\{\{\s*store commendation/row',re.M|re.I)
    while True:
        m=pat.search(txt,i)
        if not m: break
        if m.group(1): out.append(("h",len(m.group(1)),m.group(2))); i=m.end(); continue
        j=m.end(); depth=1
        while depth and j<len(txt):
            if txt.startswith("{{",j): depth+=1; j+=2
            elif txt.startswith("}}",j): depth-=1; j+=2
            else: j+=1
        out.append(("r",txt[m.end():j-2])); i=j
    return out
def split_params(body):
    parts=[];depth=0;cur="";k=0
    while k<len(body):
        if body.startswith("{{",k) or body.startswith("[[",k): depth+=1;cur+=body[k:k+2];k+=2;continue
        if body.startswith("}}",k) or body.startswith("]]",k): depth-=1;cur+=body[k:k+2];k+=2;continue
        if body[k]=="|" and depth==0: parts.append(cur);cur="";k+=1;continue
        cur+=body[k];k+=1
    parts.append(cur)
    f={}
    for p in parts:
        if "=" in p:
            a,b=p.split("=",1); f[a.strip()]=re.sub(r'<!--.*?-->','',b,flags=re.S).strip()
    return f
rows=[]
for page,txt in d.items():
    sec=None;secs={}
    for it in rows_of(txt):
        if it[0]=="h": secs[it[1]]=it[2]; [secs.pop(l) for l in list(secs) if l>it[1]]; continue
        f=split_params(it[1]); f["_page"]=page; f["_secs"]=[secs[l] for l in sorted(secs)]
        rows.append(f)
json.dump(rows,open(sys.argv[2],"w"),ensure_ascii=False,indent=0)
print(len(rows))

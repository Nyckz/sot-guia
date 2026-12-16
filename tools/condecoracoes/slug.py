import re,unicodedata
def slug(s):
    s=unicodedata.normalize("NFKD",s).encode("ascii","ignore").decode().lower()
    s=s.replace("'","").replace("’","")
    return re.sub(r"[^a-z0-9]+","-",s).strip("-")

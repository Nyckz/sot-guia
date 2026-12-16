import re
# tradução de recompensas por regra; nomes de itens ficam protegidos entre « »
def tr(t):
    if not t: return t, True
    parts=re.split(r'(«[^»]*»|\[\[[^\]]*\]\])',t)
    out=[]
    for p in parts:
        if p.startswith("«") or p.startswith("[["): out.append(p); continue
        q=p
        R=[(r'\bUnlocks the\b','Libera'),(r'\bUnlocks\b','Libera'),(r'\bunlocks the\b','libera'),(r'\bunlocks\b','libera'),
           (r'\bRequired to unlock the\b','Necessária para liberar'),(r'\bRequired to unlock\b','Necessária para liberar'),
           (r'\bfor purchase at the\b','para compra na loja'),(r'\bfor purchase at\b','para compra em'),(r'\bfor purchase\b','para compra'),
           (r'\bin conjunction with the\b','junto com'),(r'\bin conjunction with\b','junto com'),(r'\bUnlocks access to\b','Libera acesso a'),
           (r'\bPreviously rewarded the\b','Antes dava o'),(r'\bPreviously unlocked the\b','Antes liberava'),(r'\bPreviously unlocked\b','Antes liberava'),
           (r'\b[Tt]itle\b','(título)'),(r'\bCommendation\b','(condecoração)'),(r'\bGrade (III|3)\b','Grau 3'),(r'\bat Grau 3\b','no Grau 3'),
           (r'\balong with the\b','junto com'),(r'\balong with\b','junto com'),(r'\bTrophy\b','(troféu)'),(r'\bVoyage at the\b','(viagem) na'),
           (r'\balongside an? (.*?) reputation of (\d+)',r'com reputação \2 na \1'),(r'\bfor purchase in\b','para compra em'),
           (r'\bin the\b','no'),(r'\bin\b','em'),(r'\bof the Wailing Barnacle\b','of the Wailing Barnacle'),(r',? and the\b',' e'),(r',? and\b',' e'),(r'\bthe\b',''),
           (r'\bitems\b','(itens)'),(r'\bset items\b','(itens do conjunto)'),(r'\bClothing\b','Roupas'),(r'\bVanity\b','Vaidade'),(r'\bEquipment\b','Equipamento'),
           (r'\bWeapons?\b','Armas'),(r'\bPreviously rewarded\b','Antes dava'),(r'\ball\b','todos os'),
           (r'\bwhich is\b','que é'),(r'\bthe Commendations?\b','as condecorações'),(r'\bCommendations?\b','condecoração')]
        for a,b in R: q=re.sub(a,b,q)
        out.append(q)
    s=re.sub(r'\s+',' ',"".join(out)).strip()
    s=re.sub(r'\s+([,.)])',r'\1',s).replace("( ","(")
    left=re.sub(r'(«[^»]*»|\[\[[^\]]*\]\])','',s)
    ok=not re.search(r'\b(the|of|for|with|to|from|by|is|are|when|after|in|on|at|Grade|grade|unlocked|reward|purchase|available|only)\b',left)
    return s, ok

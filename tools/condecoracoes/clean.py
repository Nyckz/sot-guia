import re,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from slug import slug
def clean(t, linkmap=None, names=None, mark=False):
    """wikitext -> texto com [[id|rótulo]] (artigos do site) e [[k:slug|rótulo]] (condecorações)"""
    t=re.sub(r'<!--.*?-->','',t,flags=re.S)
    t=re.sub(r'<br\s*/?>',' ',t)
    t=re.sub(r'<ref.*?(/>|</ref>)','',t,flags=re.S)
    t=re.sub(r'</?(small|span|sup|code|b|i)[^>]*>','',t)
    def comm(m):
        n=m.group(1).strip(); s=slug(n)
        return f'[[k:{s}|{n}]]' if (names is None or s in names) else n
    t=re.sub(r'\{\{\s*comm\s*\|([^}|]+)(?:\|[^}]*)?\}\}',comm,t)
    t=re.sub(r'\{\{\s*g\s*\|\s*([\d,\.]+)\s*\}\}',lambda m:m.group(1)+' gold',t)
    t=re.sub(r'\{\{\s*d\s*\|\s*([\d,\.]+)\s*\}\}',lambda m:m.group(1)+' doubloons',t)
    t=re.sub(r'\{\{\s*(?:title|ship|tt|text)\s*\|(?:[^}|]*=)?([^}|]+)(?:\|[^}]*)?\}\}',r'\1',t)
    t=re.sub(r'\{\{\s*[Aa]ch\s*(\|[^}]*)?\}\}','',t)
    t=re.sub(r'\{\{[^}]*\}\}','',t)
    def link(m):
        if m.group(1).startswith('k:'): return m.group(0)
        tgt=m.group(1).split('#')[0].strip(); lbl=(m.group(2) or m.group(1)).strip()
        if lbl.startswith(':'): lbl=lbl[1:]
        if linkmap and tgt in linkmap: return f'[[{linkmap[tgt]}|{lbl}]]'
        return ('«'+lbl+'»') if mark else lbl
    t=re.sub(r'\[\[(?:File|Image|Category):[^\]]*\]\]','',t)
    t=re.sub(r'\[\[([^\]|]+)(?:\|([^\]]*))?\]\]',link,t)
    t=re.sub(r'\[https?://\S+ ([^\]]+)\]',r'\1',t)
    t=re.sub(r"'''?",'',t)
    t=re.sub(r'\s+',' ',t).strip()
    return t

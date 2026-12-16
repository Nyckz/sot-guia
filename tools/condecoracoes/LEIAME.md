# Condecorações: como regenerar `data/condecoracoes.js`

Os dados vêm da seaofthieves.wiki.gg (páginas `Data:Commendations/*`). Rode tudo de dentro desta pasta, com `python3 -I`.

1. `python3 -I fetch.py cm/raw.json` baixa as páginas de dados (todas as condecorações).
2. `python3 -I parse.py cm/raw.json cm/rows.json` transforma em lista.
3. Gere `arts.json` (artigos do site) a partir de `sot-guia/`:
   `node -e 'global.window={};for(const f of ["data","wiki-eventos","wiki-lorotas","wiki-mundo","wiki-ficha"])require("./data/"+f+".js");require("fs").writeFileSync("tools/condecoracoes/arts.json",JSON.stringify(window.SOT_DATA.articles.map(a=>({id:a.id,cat:a.cat,sub:a.sub,title:a.title,src:a.src||[],order:a.order}))))'`
4. `python3 -I fetchsrc.py arts.json srcpages.json` e `python3 -I links.py` refazem `cm/links.json` (artigo -> condecorações listadas na página da wiki).
5. `python3 -I gen.py ../../data/condecoracoes.js` gera o arquivo do site.
6. Imagens novas: `python3 -I imgcheck.py cm/rows.json cm/imgs.json` e `python3 -I dlimg.py cm/imgs.json ../../assets/img/cm` (pula as que já existem).

## Traduções
- `cm/frozen.json` é a lista de descrições em inglês na ordem em que foram traduzidas; `cm/pt*.txt` têm `número<TAB>tradução`.
- Condecoração nova: o `gen.py` avisa "sem tradução" e usa o texto em inglês. Acrescente a linha no fim de `frozen.json` e a tradução num `pt7.txt` com o mesmo número.
- Os nomes oficiais em PT-BR (Ordem das Almas etc.) **não** entram aqui: o site aplica `data/glossario.js` na hora de mostrar.

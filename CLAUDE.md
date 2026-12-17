# Guia do Pirata — Sea of Thieves

Site de consulta para Sea of Thieves, feito para abrir no **navegador do overlay da Steam (Shift+Tab)** e no celular. Interface e conteúdo em **português do Brasil**.

## Stack e regras
- HTML + CSS + JS puro. **Sem build, sem framework, sem npm.** Abre direto no navegador.
- Sem fontes ou libs externas (overlay precisa ser leve e funcionar offline).
- Todo dado exibido passa por `esc()` em `js/app.js` (parte dos dados vem da internet).
- `localStorage` sempre dentro de try/catch.
- Visual: escuro e limpo, poucos toques temáticos (bússola, ondas, dourado). Ver variáveis em `css/style.css`.

## Estrutura
```
index.html          casca: topo com busca, menu lateral, conteúdo, painel de timers + ordem dos scripts
css/style.css       tema (variáveis no :root; --link = azul dos links da wiki)
js/config.js        URL remota de atualização (REMOTE_BASE_URL)
data/data.js        categorias, temporada, cozinha, tabelas (fallback offline) -> window.SOT_DATA
data/wiki-*.js      artigos da wiki -> SOT_DATA.articles (formato no topo de wiki-mundo.js; wiki-ficha.js = ficha técnica)
data/condecoracoes.js  condecorações (commGroups, comms, commLinks) — GERADO por tools/condecoracoes (ver LEIAME.md)
data/wiki-viagens.js   jornadas (Voyages) de cada companhia + guias "melhor-viagem" e "niveis-reputacao" (campo voy, ver topo do arquivo)
data/tesouros.js    valor em ouro de ~300 tesouros (treasureDB) — GERADO por tools/tesouros/gerar.py
data/promocoes.js   promoções de cada companhia por nível (promotions) — gerado da página Promotions da wiki
data/ilhas.js       106 locais do mapa com coordenada (islandsDB) — gerado das páginas Islands/Locations
data/glossario.js   nomes oficiais em PT-BR; app.js aplica na hora de mostrar (gl)
js/updater.js       baixa remote/manifest.json e mescla em SOT_DATA (com cache)
js/timers.js        timers de cozinha (vários ao mesmo tempo, beep via WebAudio; lista + painel fixo)
js/app.js           rotas (#/, #/c/cat/sub, #/w/artigo, #/cozinha, #/temporada, #/calculadora, #/mapa[/local], #/cond...), wiki, busca, glossário
sw.js               service worker (offline + sempre busca a versão nova); manifest.webmanifest = app instalável
version.json        número da publicação; o app compara com window.SOT_BUILD (js/config.js) e oferece "Atualizar agora"
assets/img/         imagens WebP da seaofthieves.wiki.gg + CREDITOS.json (emblemas das condecorações em assets/img/cm/)
tools/              baixar-imagens.py (imagens da wiki), tesouros/ (valores), publicar.sh (versão nova + commit + push)
remote/             arquivos publicados na internet (GitHub raw)
```

## Wiki
- Artigo novo = objeto em `data/wiki-*.js` com `id`, `cat`, `sub`, `title`, `img`, `summary`, `info`, `body`, `tips`, `related`, `src`.
- Links no texto: `[[id]]` ou `[[id|texto]]` (azul). `[[c-<categoria>]]` aponta para um catálogo. `**negrito**`. Link para artigo inexistente vira texto puro.
- Campo `specs` ([["Rótulo","Valor"]]) mostra a caixa "📐 Ficha técnica" no artigo. A categoria `ficha` (data/wiki-ficha.js) junta os números do jogo.
- `#/temporada/<id>` abre a Temporada já na descrição da recompensa `<id>` (a busca usa isso).
- Imagem nova: rode `tools/baixar-imagens.py` com um spec.json e use o id como `img`.
- `[[k:<id>]]` aponta para uma condecoração (`#/cond/<id>`).
- **Nomes**: escreva nos dados o nome em inglês da wiki. O glossário (`data/glossario.js`) troca pelo nome oficial em PT-BR na tela; o artigo mostra o inglês como subtítulo. Termo novo vai no glossário, com "o" (visto no site oficial pt-br) ou "p" (provável). Nome composto em inglês que não deve mudar vai em `keep`. Recompensas e nomes de condecorações/itens não passam pelo glossário.
- **Condecorações**: rotas `#/cond`, `#/cond/g/<grupo>`, `#/cond/s/<grupo>/<seção>[/<foco>]`, `#/cond/<id>`. O botão "Voltar" da condecoração leva à seção-mãe com ela em destaque. As relacionadas aparecem sozinhas no fim do artigo (via `commLinks`).
- **Jornadas**: categoria `jornadas`; cada artigo tem `co` (companhia) e `voy` (versões com nível, duração 1–5 e `loot` com nomes de `treasureDB`). O ouro estimado e o ranking do guia `melhor-viagem` são calculados sozinhos.
- **Lorotas**: `sol` (passo a passo) e `jr` (diários) aparecem escondidos em "Mostrar a solução".
- **No navegador** (localStorage): `sotguia.cmDone` (condecorações feitas), `sotguia.favs` (favoritos), `sotguia.compact` (modo compacto), `sotguia.calc` (calculadora), `sotguia.passLevel`.
- Depois de mexer nos dados, valide os links (todo `[[id]]` e `related` precisa existir) e as imagens (`assets/img/<img>.webp`).

## Sistema de atualização online
1. `data/data.js` carrega primeiro (sempre funciona).
2. `updater.js` aplica o cache do `localStorage`, depois busca `REMOTE_BASE_URL + manifest.json`.
3. O manifest lista arquivos por chave: `{"files": {"season": "season.json", "passItems": "pass-items.json"}}`. Cada arquivo **substitui** `SOT_DATA[chave]`.
4. **Proteção:** o manifest tem `dataVersion` (AAAAMMDDnn). Se for menor que `SOT_DATA.meta.dataVersion` (em `data/data.js`), os dados online e o cache são ignorados, para uma versão velha nunca apagar conteúdo novo.
5. Checa de novo a cada `AUTO_REFRESH_MIN` minutos e quando o usuário toca no indicador "● atualizado".
6. Para publicar dados novos: editar `data/data.js`, regenerar `remote/season.json` e `remote/pass-items.json` a partir dele (script node de 3 linhas, ver CONTEXTO.md), **subir `version` e `dataVersion`** no manifest (e o `meta.dataVersion` igual), dar push.

## Convenções de dados
- `conf: "verificar"` = não conferido em fonte confiável; a UI mostra a etiqueta "verificar".
- Datas em ISO UTC. Tempos de cozinha em segundos.
- Fontes preferidas: seaofthieves.wiki.gg, seaofthieves.com (notícias/release notes).

## Roadmap (próximos passos)
1. **Publicado** em https://nyckz.github.io/sot-guia/ (repo `Nyckz/sot-guia`, Pages na branch `main`, raiz). Publicar = commit + push; o Pages atualiza em ~1 min. Falta testar no overlay da Steam.
   **Publique sempre com `tools/publicar.sh "mensagem"`**: ele troca a versão no `?v=` do `index.html`, no `sw.js`, no `js/config.js` (SOT_BUILD) e no `version.json`, faz commit e push. Sem isso o navegador fica com arquivos velhos (o Pages guarda por 10 min) e não aparece o aviso de versão nova.
2. **Passe da temporada**: feito (50 níveis em `season.pass.levels`, descrições em `passItems`). Na próxima temporada, trocar níveis, itens e imagens `r-*`.
3. **Automação**: GitHub Action agendada (ex.: diária) com script Node que consulta a API MediaWiki da wiki (`https://seaofthieves.wiki.gg/api.php`) e regenera `remote/*.json` + versão do manifest. Validar o JSON antes do commit.
4. **Ilhas**: o mapa (`#/mapa`) já tem os 106 locais com coordenada; só 15 têm artigo. Falta artigo das ilhas grandes restantes e um mapa desenhado (hoje é a grade).
5. **Tesouros**: feito (valores de ~300 tesouros + calculadora). Regenerar com `tools/tesouros/` quando a wiki mudar.
6. **Facções**: promoções por nível feitas (guia `niveis-reputacao`). O XP por nível não é público.
7. **PvE/PvP**: conferir itens marcados "verificar"; adicionar armas e arremessáveis com dicas.
8. Extras feitos: favoritos, modo compacto, PWA. Falta: sincronizar progresso entre overlay e celular.

## Testar localmente
```bash
cd sot-guia
python3 -m http.server 8765   # abrir http://localhost:8765
```

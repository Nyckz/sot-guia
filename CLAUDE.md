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
data/glossario.js   nomes oficiais em PT-BR; app.js aplica na hora de mostrar (gl)
js/updater.js       baixa remote/manifest.json e mescla em SOT_DATA (com cache)
js/timers.js        timers de cozinha (vários ao mesmo tempo, beep via WebAudio; lista + painel fixo)
js/app.js           rotas (#/, #/c/cat/sub, #/w/artigo, #/cozinha, #/temporada, #/cond...), wiki, busca, glossário
assets/img/         imagens WebP da seaofthieves.wiki.gg + CREDITOS.json (emblemas das condecorações em assets/img/cm/)
tools/              baixar-imagens.py (baixa e converte imagens da wiki)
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
   **Antes de publicar, suba o `?v=AAAAMMDDnn` de todos os `<script>`/`<link>` do `index.html`** (o Pages manda o navegador guardar os arquivos por 10 min; sem isso o celular fica com o JS velho e as rotas novas dão "Página não encontrada"). Um comando: `sed -i -E 's/\?v=[0-9]+/?v=NOVO/g' index.html`.
2. **Passe da temporada**: feito (50 níveis em `season.pass.levels`, descrições em `passItems`). Na próxima temporada, trocar níveis, itens e imagens `r-*`.
3. **Automação**: GitHub Action agendada (ex.: diária) com script Node que consulta a API MediaWiki da wiki (`https://seaofthieves.wiki.gg/api.php`) e regenera `remote/*.json` + versão do manifest. Validar o JSON antes do commit.
4. **Ilhas**: hoje são 15 artigos. Importar a lista completa (todas as ilhas, forts, seaposts) com região e coordenada do mapa (ex.: "F7"); adicionar mapa SVG simples clicável por grade.
5. **Tesouros**: preencher valores base em ouro e calculadora com multiplicador de grau de emissário.
6. **Facções**: níveis e recompensas por nível (as condecorações já estão em `#/cond`).
7. **PvE/PvP**: conferir itens marcados "verificar"; adicionar armas e arremessáveis com dicas.
8. Extras: marcador de favoritos, modo compacto pro overlay, PWA (service worker) para offline real.

## Testar localmente
```bash
cd sot-guia
python3 -m http.server 8765   # abrir http://localhost:8765
```

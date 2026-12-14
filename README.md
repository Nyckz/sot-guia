# Guia do Pirata ⚓

Guia interativo de Sea of Thieves para o overlay da Steam e celular: timers de cozinha, ilhas, facções (com dicas para upar), tesouros, PvE, PvP e a temporada atual, atualizada pela internet.

## Rodar
Abra `index.html` no navegador, ou:
```bash
python3 -m http.server 8000
```
e acesse http://localhost:8000

## Usar no Sea of Thieves (Steam)
1. Publique no GitHub Pages (Settings → Pages → branch `main`).
2. No jogo, Shift+Tab → Navegador → cole a URL do Pages.
3. Os timers apitam quando a comida fica pronta e antes de queimar.

## Atualizar os dados sem mexer no código
Edite `remote/season.json` (ou crie novos arquivos), aumente `version` em `remote/manifest.json` e dê push. Quem estiver com o site aberto recebe em até 30 min (ou ao tocar no indicador de status no topo).

Projeto de fã, sem vínculo com a Rare ou a Microsoft.

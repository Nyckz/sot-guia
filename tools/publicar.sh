#!/bin/bash
# Publica no GitHub Pages com uma versão nova em tudo que o navegador guarda em cache.
# Uso (de dentro de sot-guia/): tools/publicar.sh "mensagem do commit"
# Troca a versão em: ?v= do index.html, sw.js (cache do modo offline), js/config.js (SOT_BUILD) e version.json.
# O site compara SOT_BUILD com version.json e oferece "Atualizar agora" quando sai versão nova.
set -e
cd "$(dirname "$0")/.."
V=$(date +%Y%m%d%H%M)
sed -i -E "s/\?v=[0-9]+/?v=$V/g" index.html
sed -i -E "s/^const VERSION = \"[0-9]+\";/const VERSION = \"$V\";/" sw.js
sed -i -E "s/window.SOT_BUILD = \"[0-9]+\";/window.SOT_BUILD = \"$V\";/" js/config.js
echo "{ \"build\": \"$V\" }" > version.json
git add -A
git commit -m "$1"
git push
echo "Publicado: versão $V"

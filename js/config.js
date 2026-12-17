/*
 * Configuração do sistema de atualização online.
 *
 * REMOTE_BASE_URL aponta para uma pasta na internet com:
 *   manifest.json  -> { "version": "...", "files": { "season": "season.json", ... } }
 *   season.json    -> substitui SOT_DATA.season
 *   (qualquer outra chave de SOT_DATA pode ser atualizada do mesmo jeito)
 *
 * Sugestão: subir a pasta remote/ do projeto no GitHub e usar o "raw":
 *   https://raw.githubusercontent.com/NyckZ/sot-guia/main/remote/
 * (o GitHub libera CORS no raw, então o navegador consegue baixar.)
 *
 * Deixe vazio ("") para usar só os dados locais.
 */
// Versão desta publicação (tools/publicar.sh troca junto com version.json, sw.js e os ?v= do index.html).
// O app compara com version.json no site: se lá for mais nova, oferece recarregar.
window.SOT_BUILD = "202612171540";

window.SOT_CONFIG = {
  REMOTE_BASE_URL: "https://raw.githubusercontent.com/NyckZ/sot-guia/main/remote/",
  AUTO_REFRESH_MIN: 30,
  CACHE_KEY: "sotguia.remote.v1"
};

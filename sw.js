/*
 * Service worker: deixa o site abrir sem internet e garante a versão mais nova.
 * - Páginas, scripts, estilos e dados: rede primeiro (sempre confere se mudou); sem rede, usa a cópia guardada.
 * - Imagens (assets/): cópia guardada primeiro, porque nunca mudam.
 * Ao publicar, tools/publicar.sh troca a versão abaixo para jogar fora o cache antigo.
 */
const VERSION = "202612171540";
const CACHE = "sotguia-" + VERSION;
const IMG = "sotguia-img";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== IMG).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return; // dados remotos (raw.githubusercontent) seguem direto
  if (url.pathname.includes("/assets/")) {
    e.respondWith(caches.open(IMG).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) c.put(req, res.clone());
      return res;
    }))));
    return;
  }
  e.respondWith(fetch(req, { cache: "no-cache" }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: req.mode === "navigate" }).then(hit => hit || caches.match("./"))));
});

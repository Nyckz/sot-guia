/*
 * Atualizador: baixa dados novos da internet e mescla em SOT_DATA.
 * Ordem: dados base (data.js) -> cache local (localStorage) -> internet.
 * Se a internet falhar, o site continua com o que tiver.
 */
(function () {
  const cfg = window.SOT_CONFIG || {};
  const listeners = [];
  const state = { status: "local", lastCheck: null, remoteVersion: null, error: null };
  // dados online mais velhos que os do próprio site não podem apagar conteúdo novo
  const localData = Number(((window.SOT_DATA || {}).meta || {}).dataVersion) || 0;
  const fresh = v => (Number(v) || 0) >= localData;

  function store(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* storage indisponível */ }
  }
  function load(key) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch (e) { return null; }
  }

  function merge(payload) {
    if (!payload || typeof payload !== "object") return;
    for (const [k, v] of Object.entries(payload)) {
      if (v !== null && v !== undefined) window.SOT_DATA[k] = v;
    }
  }

  function emit() { listeners.forEach(fn => { try { fn(state); } catch (e) {} }); }

  async function fetchJSON(url) {
    const sep = url.includes("?") ? "&" : "?";
    const res = await fetch(url + sep + "t=" + Date.now(), { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status + " em " + url);
    return res.json();
  }

  async function check() {
    const base = cfg.REMOTE_BASE_URL;
    if (!base) { state.status = "local"; emit(); return; }
    state.status = "checando"; emit();
    try {
      const manifest = await fetchJSON(base + "manifest.json");
      state.status = "online";
      state.remoteVersion = manifest.version || null;
      state.error = null;
      state.lastCheck = new Date().toISOString();
      if (fresh(manifest.dataVersion)) {
        const payload = {};
        const files = manifest.files || {};
        await Promise.all(Object.entries(files).map(async ([key, file]) => {
          payload[key] = await fetchJSON(base + file);
        }));
        merge(payload);
        store(cfg.CACHE_KEY, { version: state.remoteVersion, dataVersion: manifest.dataVersion, at: state.lastCheck, payload });
      }
    } catch (e) {
      state.status = state.remoteVersion ? "cache" : "local";
      state.error = String(e.message || e);
      state.lastCheck = new Date().toISOString();
    }
    emit();
  }

  // aplica cache antes de tudo, para abrir rápido
  const cached = load(cfg.CACHE_KEY);
  if (cached && cached.payload && fresh(cached.dataVersion)) {
    merge(cached.payload);
    state.status = "cache";
    state.remoteVersion = cached.version;
    state.lastCheck = cached.at;
  }

  window.SOT_UPDATER = {
    state,
    check,
    onChange(fn) { listeners.push(fn); },
    start() {
      check();
      const min = Number(cfg.AUTO_REFRESH_MIN) || 0;
      if (min > 0) setInterval(check, min * 60 * 1000);
    }
  };
})();

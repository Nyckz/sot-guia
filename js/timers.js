/*
 * Timers de cozinha: vários ao mesmo tempo, com aviso sonoro
 * quando fica pronto e alarme antes de queimar.
 * Desenha em vários lugares: a lista grande da página Cozinha e o
 * painel compacto fixo no canto (que continua visível em qualquer página).
 */
(function () {
  let audioCtx = null;
  function beep(freq = 880, dur = 0.18, times = 1) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      for (let i = 0; i < times; i++) {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.frequency.value = freq;
        o.type = "sine";
        const t = audioCtx.currentTime + i * (dur + 0.08);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.35, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(audioCtx.destination);
        o.start(t); o.stop(t + dur + 0.02);
      }
    } catch (e) { /* sem áudio */ }
  }

  const timers = []; // {id, item, startedAt, flags}
  const containers = new Map(); // elemento -> compacto?
  let seq = 0;
  let tick = null;

  function fmt(s) {
    s = Math.max(0, Math.floor(s));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function stage(item, t) {
    if (item.burnt != null && t >= item.burnt) return { key: "burnt", label: "QUEIMOU" };
    if (item.cooked != null && t >= item.cooked) return { key: "cooked", label: "PRONTO — tire agora" };
    if (item.under != null && t >= item.under) return { key: "under", label: "Malpassado" };
    return { key: "raw", label: "Cru" };
  }

  function html(compact) {
    if (!timers.length) return compact ? "" : '<p class="muted">Nenhum timer rodando. Toque em um alimento acima.</p>';
    const now = performance.now();
    return timers.map(tm => {
      const it = tm.item;
      const t = (now - tm.startedAt) / 1000;
      const st = stage(it, t);
      const max = it.burnt || 60;
      const pct = Math.min(100, (t / max) * 100);
      const marks = [];
      if (it.under) marks.push(`<i class="mark" style="left:${(it.under / max) * 100}%"></i>`);
      if (it.cooked) marks.push(`<i class="mark ok" style="left:${(it.cooked / max) * 100}%"></i>`);
      const next = it.cooked != null && t < it.cooked
        ? `pronto em ${fmt(it.cooked - t)}`
        : (t < max ? `queima em ${fmt(max - t)}` : "tire do fogo!");
      return `
        <div class="timer st-${st.key}${compact ? " compact" : ""}">
          <div class="timer-head">
            <span class="timer-name">${it.icon || ""} ${it.name}</span>
            <span class="timer-time">${fmt(t)}</span>
            <button class="icon-btn" data-stop="${tm.id}" aria-label="Parar">✕</button>
          </div>
          <div class="bar"><div class="fill" style="width:${pct}%"></div>${marks.join("")}</div>
          <div class="timer-foot"><b>${st.label}</b><span>${next}</span></div>
        </div>`;
    }).join("");
  }

  function render() {
    for (const [el, compact] of containers) {
      if (!document.body.contains(el)) { containers.delete(el); continue; }
      el.innerHTML = html(compact);
    }
    document.body.classList.toggle("has-timers", timers.length > 0);
  }

  function loop() {
    const now = performance.now();
    timers.forEach(tm => {
      const t = (now - tm.startedAt) / 1000;
      const it = tm.item;
      if (it.cooked != null && t >= it.cooked && !tm.flags.cooked) { tm.flags.cooked = true; beep(880, 0.2, 3); }
      const warnAt = it.burnt != null ? it.burnt - 10 : null;
      if (warnAt != null && it.cooked != null && t >= warnAt && !tm.flags.warn) { tm.flags.warn = true; beep(520, 0.25, 2); }
      if (it.burnt != null && t >= it.burnt && !tm.flags.burnt) { tm.flags.burnt = true; beep(300, 0.5, 2); }
    });
    render();
  }

  // botão ✕ de qualquer lista de timers
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-stop]");
    if (!b) return;
    const i = timers.findIndex(t => String(t.id) === b.getAttribute("data-stop"));
    if (i >= 0) timers.splice(i, 1);
    render();
  });

  window.SOT_TIMERS = {
    mount(el, compact) {
      containers.set(el, !!compact);
      render();
      if (!tick) tick = setInterval(loop, 250);
    },
    start(item) {
      beep(660, 0.08, 1); // também "desbloqueia" o áudio no navegador
      timers.push({ id: ++seq, item, startedAt: performance.now(), flags: {} });
      render();
    },
    clear() { timers.length = 0; render(); },
    get count() { return timers.length; }
  };
})();

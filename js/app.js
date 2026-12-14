/*
 * App principal: wiki com categorias, catálogo, artigos e ferramentas.
 * Rotas por hash: #/ (início), #/c/<categoria>[/<sub>], #/w/<artigo>, #/cozinha, #/temporada.
 * Tudo que vem de dados é escapado com esc(), porque parte pode vir da internet.
 */
(function () {
  const D = () => window.SOT_DATA;
  const $ = (s, el = document) => el.querySelector(s);

  function esc(v) {
    return String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const img = id => `assets/img/${encodeURIComponent(id)}.webp`;
  const IMG_ERR = `onerror="this.parentNode.classList.add('noimg');this.remove()"`;

  // ferramentas: páginas fixas que também podem ser linkadas com [[cozinha]] / [[temporada]]
  const TOOLS = { cozinha: { name: "Cozinha", icon: "🍳" }, temporada: { name: "Temporada", icon: "🏴" } };
  const LEGACY = { inicio: "#/", cozinha: "#/cozinha", temporada: "#/temporada", ilhas: "#/c/ilhas", faccoes: "#/c/faccoes",
    tesouros: "#/c/tesouros", pve: "#/c/eventos", pvp: "#/w/pvp-naval" };

  /* ---------- índice de artigos ---------- */
  let IDX = new Map();
  function reindex() { IDX = new Map((D().articles || []).map(a => [a.id, a])); }
  const art = id => IDX.get(id);
  const cat = id => (D().categories || []).find(c => c.id === id);
  const subOf = (c, id) => (c && c.subs || []).find(s => s.id === id);
  const inCat = (cid, sid) => (D().articles || []).filter(a => a.cat === cid && (!sid || a.sub === sid))
    .sort((a, b) => (a.order || 0) - (b.order || 0)); // sort estável: sem "order", vale a ordem dos dados

  /* ---------- texto rico: [[id|rótulo]] e **negrito** ---------- */
  // [[c-<categoria>]] aponta para o catálogo da categoria
  const catLink = id => id.startsWith("c-") ? cat(id.slice(2)) : null;
  function href(id) { return TOOLS[id] ? `#/${id}` : catLink(id) ? `#/c/${id.slice(2)}` : `#/w/${id}`; }
  function label(id) { return TOOLS[id] ? TOOLS[id].name : catLink(id) ? catLink(id).name : (art(id) ? art(id).title : id); }
  function rich(text) {
    return esc(text)
      .replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (m, id, lbl) =>
        (TOOLS[id] || catLink(id) || art(id)) ? `<a class="wl" href="${href(id)}">${lbl || esc(label(id))}</a>` : (lbl || esc(id)))
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  }
  // versão sem links (para dentro de cards, que já são links, e para a busca)
  const plainRaw = t => String(t || "").replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (m, id, l) => l || label(id)).replace(/\*\*/g, "");
  const plain = t => esc(plainRaw(t));

  const confTag = c => c === "verificar" ? '<span class="tag warn" title="Algumas informações ainda precisam ser conferidas">verificar</span>' : "";
  const tipsBox = (list, title = "Dicas") => !list || !list.length ? "" :
    `<aside class="tips"><h3>⚓ ${esc(title)}</h3><ul>${list.map(t => `<li>${rich(t)}</li>`).join("")}</ul></aside>`;
  const gold = n => n == null ? "—" : Number(n).toLocaleString("pt-BR") + " 🪙";

  /* ---------- datas e status de eventos ---------- */
  const fmtDate = iso => new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
  function span(ms) {
    const d = Math.floor(ms / 86400000), h = Math.floor((ms % 86400000) / 3600000);
    return d > 0 ? `${d}d ${h}h` : `${h}h ${Math.floor((ms % 3600000) / 60000)}min`;
  }
  function evStatus(start, end) {
    const now = Date.now(), s = Date.parse(start), e = Date.parse(end);
    if (now < s) return { k: "soon", label: "começa em " + span(s - now) };
    if (now < e) return { k: "live", label: "acaba em " + span(e - now) };
    return { k: "ended", label: "encerrado" };
  }
  function seasonInfo() {
    const s = D().season, now = Date.now();
    const start = Date.parse(s.start), end = Date.parse(s.endEstimate);
    const pct = Math.max(0, Math.min(100, ((now - start) / (end - start)) * 100));
    const left = Math.max(0, end - now);
    return { s, pct, left, ended: left === 0 };
  }

  /* ---------- peças de UI ---------- */
  function thumb(id, fit) {
    return `<div class="thumb${fit === "contain" ? " contain" : ""}">${id ? `<img src="${img(id)}" alt="" loading="lazy" ${IMG_ERR}>` : ""}</div>`;
  }
  function badgeFor(a) {
    if (a.cat === "lorotas" && a.order) return `<span class="tag">Parte ${a.order}</span>`;
    if (a.cat === "ilhas") return `<span class="tag">${esc(a.type || "")}${a.grid ? " · " + esc(a.grid) : ""}</span>`;
    if (a.start && a.end) { const st = evStatus(a.start, a.end); return `<span class="tag st-${st.k}">${esc(st.label)}</span>`; }
    return "";
  }
  function card(a) {
    return `<a class="xcard" href="#/w/${esc(a.id)}"${a.color ? ` style="--fc:${esc(a.color)}"` : ""}>
      ${thumb(a.img, a.imgFit)}
      <div class="xbody">
        <div class="xtitle">${esc(a.title)}</div>
        ${a.pt && a.pt !== a.title ? `<div class="xpt">${esc(a.pt)}</div>` : ""}
        <p>${plain(a.summary)}</p>
        <div class="xfoot">${badgeFor(a)} ${confTag(a.conf)}</div>
      </div></a>`;
  }
  const cards = list => list.length ? `<div class="cards">${list.map(card).join("")}</div>` : '<p class="muted">Nada encontrado.</p>';
  function mini(a) {
    return `<a class="mini" href="#/w/${esc(a.id)}">${thumb(a.img, a.imgFit)}<span><b>${esc(a.title)}</b><small>${plain(a.summary)}</small></span></a>`;
  }
  function crumbs(parts) {
    return `<nav class="crumbs" aria-label="Você está em"><a href="#/">Início</a>${parts.map(p =>
      p.href ? ` <span>›</span> <a href="${p.href}">${esc(p.name)}</a>` : ` <span>›</span> <em>${esc(p.name)}</em>`).join("")}</nav>`;
  }
  const wikiUrl = t => "https://seaofthieves.wiki.gg/wiki/" + encodeURIComponent(String(t).replace(/ /g, "_"));

  /* ---------- widgets usados dentro de artigos ---------- */
  const widgets = {
    sky() {
      const list = (D().articles || []).filter(a => a.sky);
      return `<div class="skygrid">${list.map(a => `
        <a class="sky" href="#/w/${esc(a.id)}">${thumb(a.cloud || a.img)}
          <b>${esc(a.title)}</b><small>${plain(a.sky)}</small></a>`).join("")}</div>`;
    },
    tales() {
      const c = cat("lorotas");
      return c.subs.map(s => {
        const list = inCat("lorotas", s.id);
        return list.length ? `<h4>${esc(s.name)}</h4><ol class="talelist">${list.map(a =>
          `<li><a class="wl" href="#/w/${esc(a.id)}">${esc(a.title)}</a> <span class="muted">· ${plain((a.info.find(r => r[0] === "Onde começa") || [])[1] || "")}</span></li>`).join("")}</ol>` : "";
      }).join("");
    },
    pvpNaval: () => pvpList(D().pvpNaval),
    pvpLand: () => pvpList(D().pvpLand)
  };
  const pvpList = arr => (arr || []).map(x => `<div class="pvp-item"><b>${esc(x.title)}</b><p>${rich(x.text)}</p></div>`).join("");

  function section(s) {
    let h = s.h ? `<h2>${esc(s.h)}</h2>` : "";
    if (s.p) h += [].concat(s.p).map(t => `<p>${rich(t)}</p>`).join("");
    if (s.list) h += `<ul>${s.list.map(t => `<li>${rich(t)}</li>`).join("")}</ul>`;
    if (s.table) h += `<div class="tablewrap"><table class="table"><thead><tr>${s.table.head.map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead>
      <tbody>${s.table.rows.map(r => `<tr>${r.map(c => `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    if (s.gallery) h += `<div class="gallery">${s.gallery.map(g => `<figure>${thumb(g.img, "contain")}<figcaption>${rich(g.cap)}</figcaption></figure>`).join("")}</div>`;
    if (s.widget && widgets[s.widget]) h += widgets[s.widget]();
    return `<section>${h}</section>`;
  }

  /* ---------- telas ---------- */
  const views = {
    home() {
      const { s, pct, left, ended } = seasonInfo();
      const evs = (s.events || []).map(e => Object.assign({}, e, { st: evStatus(e.start, e.end) }))
        .filter(e => e.st.k !== "ended").slice(0, 4);
      const sky = (D().articles || []).filter(a => a.sky);
      return `
        <section class="hero">
          <h1>Guia do Pirata</h1>
          <p class="muted">Wiki de bolso do Sea of Thieves: eventos, lorotas, ilhas e ferramentas para usar durante a partida.</p>
        </section>

        <div class="homegrid">
          <a class="panel season-panel" href="#/temporada">
            ${thumb(s.img)}
            <div class="pbody">
              <div class="row-between"><h2>🏴 ${esc(s.name)}</h2><span class="tag">patch ${esc(s.patch)}</span></div>
              <div class="bar big"><div class="fill" style="width:${pct.toFixed(1)}%"></div></div>
              <p class="muted small">${ended ? "Temporada deve ter acabado: aguardando atualização" :
                `Termina em ~${span(left)}${s.endIsEstimate ? " (estimativa)" : ""}`}</p>
            </div>
          </a>
          <div class="panel">
            <h2>📅 Agora e em breve</h2>
            ${evs.length ? `<ul class="evlist">${evs.map(e => `
              <li><a class="wl" href="${e.id && art(e.id) ? "#/w/" + esc(e.id) : "#/temporada"}">${esc(e.name)}</a>
              <span class="tag st-${e.st.k}">${esc(e.st.label)}</span>
              <small class="muted">${fmtDate(e.start)} – ${fmtDate(e.end)}</small></li>`).join("")}</ul>`
              : '<p class="muted">Nenhum evento marcado.</p>'}
          </div>
        </div>

        <div class="panel">
          <div class="row-between"><h2>☁️ Viu isso no céu?</h2><a class="wl small" href="#/w/como-ler-o-ceu">guia completo →</a></div>
          <div class="skystrip">${sky.map(a => `<a class="sky" href="#/w/${esc(a.id)}">${thumb(a.cloud || a.img)}<b>${esc(a.title)}</b></a>`).join("")}</div>
        </div>

        <h2 class="sect">📚 Wiki</h2>
        <div class="catgrid">${(D().categories || []).map(c => `
          <a class="catcard" href="#/c/${esc(c.id)}">${thumb(c.img)}
            <div><b>${c.icon} ${esc(c.name)}</b> <span class="tag">${inCat(c.id).length}</span><p>${esc(c.desc)}</p></div></a>`).join("")}
        </div>

        <div class="panel">
          <div class="row-between"><h2>🍳 Timer rápido</h2><a class="wl small" href="#/cozinha">cozinha →</a></div>
          <div class="chips">${D().cooking.items.filter(i => i.cooked).map(i =>
            `<button class="chip" data-cook="${esc(i.id)}">${i.icon} ${esc(i.name)} · ${i.cooked}s</button>`).join("")}</div>
          <p class="muted small">Os timers aparecem no canto da tela e continuam rodando enquanto você navega.</p>
        </div>`;
    },

    category(cid, sid) {
      const c = cat(cid);
      if (!c) return views.notFound();
      const sub = subOf(c, sid);
      let extra = "";
      if (cid === "tesouros") extra = treasureTables();
      if (cid === "faccoes" && art("upar-faccoes")) extra = `<div class="panel">${mini(art("upar-faccoes"))}</div>`;
      if (cid === "lorotas" && art("lorotas-como-funciona")) extra = `<div class="panel">${mini(art("lorotas-como-funciona"))}</div>`;
      if (cid === "eventos" && art("como-ler-o-ceu")) extra = `<div class="panel">${mini(art("como-ler-o-ceu"))}</div>`;
      return `
        ${crumbs(sub ? [{ name: c.name, href: "#/c/" + c.id }, { name: sub.name }] : [{ name: c.name }])}
        <h1>${c.icon} ${esc(sub ? sub.name : c.name)} ${c.alt && !sub ? `<small class="muted">${esc(c.alt)}</small>` : ""}</h1>
        <p class="lead">${esc(sub && sub.desc ? sub.desc : c.desc)}</p>
        ${extra}
        <div class="filterbar">
          <input class="search" id="cat-q" placeholder="Filtrar ${esc((sub ? sub.name : c.name).toLowerCase())}..." autocomplete="off">
          ${c.subs ? `<div class="chips">
            <a class="chip${!sub ? " active" : ""}" href="#/c/${esc(c.id)}">Todas</a>
            ${c.subs.filter(s => inCat(c.id, s.id).length).map(s =>
              `<a class="chip${sub && sub.id === s.id ? " active" : ""}" href="#/c/${esc(c.id)}/${esc(s.id)}">${s.icon ? s.icon + " " : ""}${esc(s.name)}</a>`).join("")}
          </div>` : ""}
        </div>
        <div id="cat-list" data-cat="${esc(c.id)}" data-sub="${esc(sub ? sub.id : "")}"></div>`;
    },

    article(id) {
      const a = art(id);
      if (!a) return views.notFound();
      const c = cat(a.cat), sub = subOf(c, a.sub);
      const path = [];
      if (c) path.push({ name: c.name, href: "#/c/" + c.id });
      if (sub) path.push({ name: sub.name, href: `#/c/${c.id}/${sub.id}` });
      path.push({ name: a.title });

      // lorotas: anterior / próxima dentro do arco
      let nav = "";
      if (a.cat === "lorotas" && a.order) {
        const arc = inCat(a.cat, a.sub), i = arc.indexOf(a);
        const p = arc[i - 1], n = arc[i + 1];
        if (p || n) nav = `<nav class="talenav">${p ? `<a href="#/w/${esc(p.id)}">← ${esc(p.title)}</a>` : "<span></span>"}${n ? `<a href="#/w/${esc(n.id)}">${esc(n.title)} →</a>` : ""}</nav>`;
      }
      const rel = (a.related || []).map(art).filter(Boolean);
      return `
        ${crumbs(path)}
        <article class="art"${a.color ? ` style="--fc:${esc(a.color)}"` : ""}>
          <header class="arthead">
            <h1>${esc(a.title)}</h1>
            ${a.pt && a.pt !== a.title ? `<p class="artsub">${esc(a.pt)}</p>` : ""}
            ${confTag(a.conf)}
          </header>
          ${(a.info || []).length || a.cloud || a.start ? `<aside class="infobox">
            ${a.img ?`<figure>${thumb(a.img, a.imgFit)}${a.imgCap ? `<figcaption>${esc(a.imgCap)}</figcaption>` : ""}</figure>` : ""}
            ${(a.info || []).length ? `<dl>${a.info.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${rich(v)}</dd>`).join("")}</dl>` : ""}
            ${a.cloud ? `<figure class="cloudfig">${thumb(a.cloud)}<figcaption>Sinal no céu</figcaption></figure>` : ""}
            ${a.start && a.end ? (() => { const st = evStatus(a.start, a.end); return `<p class="evstate"><span class="tag st-${st.k}">${esc(st.label)}</span></p>`; })() : ""}
          </aside>` : ""}
          <p class="lead">${rich(a.summary)}</p>
          ${(a.specs || []).length ? `<section class="specbox"><h2>📐 Ficha técnica</h2>
            <div class="tablewrap"><table class="table"><tbody>${a.specs.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${rich(v)}</td></tr>`).join("")}</tbody></table></div>
            ${a.cat !== "ficha" ? `<p class="small muted">Mais números na <a class="wl" href="#/c/ficha">Ficha técnica</a>.</p>` : ""}</section>` : ""}
          ${(a.body || []).map(section).join("")}
          ${tipsBox(a.tips)}
          ${nav}
          <div class="clear"></div>
          ${rel.length ? `<h2>Veja também</h2><div class="minis">${rel.map(mini).join("")}</div>` : ""}
          ${(a.src || []).length ? `<p class="sources">Fonte: ${a.src.map(t => `<a href="${wikiUrl(t)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(", ")} (seaofthieves.wiki.gg)</p>` : ""}
        </article>`;
    },

    temporada() {
      const { s, pct, left } = seasonInfo();
      const evs = (s.events || []).map(e => Object.assign({}, e, { st: evStatus(e.start, e.end) }));
      return `
        ${crumbs([{ name: "Temporada" }])}
        <h1>🏴 ${esc(s.name)} <small class="muted">patch ${esc(s.patch)}</small></h1>
        <div class="chips">
          <button class="chip" data-goto="calendario">📅 Eventos ↓</button>
          <button class="chip" data-goto="pass">🎖️ Passe (50 níveis) ↓</button>
          <button class="chip" data-goto="rewards">📜 Recompensas em detalhe ↓</button>
        </div>
        <div class="panel season-panel big">
          ${thumb(s.img)}
          <div class="pbody">
            <div class="row-between"><span>Início ${fmtDate(s.start)}</span><span>Fim ${s.endIsEstimate ? "~" : ""}${fmtDate(s.endEstimate)}</span></div>
            <div class="bar big"><div class="fill" style="width:${pct.toFixed(1)}%"></div></div>
            <p class="muted">${pct.toFixed(0)}% da temporada · faltam ~${span(left)}</p>
          </div>
        </div>
        <div class="panel"><h2>Destaques</h2><ul>${(s.highlights || []).map(h => `<li>${rich(h)}</li>`).join("")}</ul></div>
        <div class="panel" id="calendario">
          <h2>Calendário de eventos</h2>
          <ul class="timeline">${evs.map(e => `
            <li class="st-${e.st.k}"><span class="when">${fmtDate(e.start)} – ${fmtDate(e.end)}</span>
            ${e.id && art(e.id) ? `<a class="wl" href="#/w/${esc(e.id)}">${esc(e.name)}</a>` : `<b>${esc(e.name)}</b>`}
            <span class="tag st-${e.st.k}">${esc(e.st.label)}</span>${e.desc ? `<p class="muted">${rich(e.desc)}</p>` : ""}</li>`).join("")}
          </ul>
        </div>
        ${passView(s)}
        ${tipsBox(["Renome sobe com os Deeds da temporada: faça os semanais primeiro.", "Eventos com data marcada costumam dar Renome extra.",
          "Nos níveis de escolha, pegue o que vale mais na Emporium (o valor aparece em cada recompensa), a não ser que você queira algo específico."])}
        ${(s.sources || []).length ? `<p class="sources">Fontes: ${s.sources.map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\//, ""))}</a>`).join(", ")}</p>` : ""}`;
    },

    cozinha() {
      const c = D().cooking;
      return `
        ${crumbs([{ name: "Cozinha" }])}
        <h1>🍳 Cozinha</h1>
        <p class="lead">Toque no alimento no mesmo instante em que colocar na panela. O timer apita quando fica pronto, avisa 10s antes de queimar e continua rodando no canto da tela enquanto você navega pela wiki.</p>
        <div class="panel">
          <div class="foodgrid">${c.items.filter(i => i.burnt).map(i => `
            <button class="food" data-cook="${esc(i.id)}">${thumb(i.img, "contain")}<b>${esc(i.name)}</b>
            <small>${i.cooked ? `pronto em ${i.cooked}s` : `queima em ${i.burnt}s`}</small></button>`).join("")}</div>
          <div class="timers"></div>
          <button class="btn ghost" data-clear>Limpar todos</button>
        </div>
        <div class="panel">
          <h2>Tempos (segundos)</h2>
          <div class="tablewrap"><table class="table"><thead><tr><th>Alimento</th><th>Malpassado</th><th>Cozido</th><th>Queima</th></tr></thead><tbody>
          ${c.items.map(i => `<tr><td><span class="foodcell"><img src="${img(i.img)}" alt="" ${IMG_ERR}>${esc(i.name)}</span>${i.note ? `<small class="muted">${esc(i.note)}</small>` : ""}</td>
            <td>${i.under ?? "—"}</td><td class="ok">${i.cooked ?? "—"}</td><td class="bad">${i.burnt ?? "—"}</td></tr>`).join("")}
          </tbody></table></div>
        </div>
        <div class="panel"><h2>Bom saber</h2><ul>${c.facts.map(f => `<li>${rich(f)}</li>`).join("")}</ul></div>
        ${tipsBox(c.tips)}
        <p class="sources">Fonte: <a href="${esc(c.source)}" target="_blank" rel="noopener">seaofthieves.wiki.gg/wiki/Cooking</a></p>`;
    },

    notFound() {
      return `${crumbs([{ name: "Não encontrado" }])}<h1>Página não encontrada</h1>
        <p>Esse link não existe (ainda). Use a busca lá em cima ou volte ao <a class="wl" href="#/">início</a>.</p>`;
    }
  };

  function treasureTables() {
    const d = D();
    const fac = f => art(f) ? `<a class="wl" href="#/w/${esc(f)}">${esc(art(f).title)}</a>` : esc(f);
    return `
      <div class="panel">
        <h2>Raridade (do menor pro maior)</h2>
        <ol class="tiers">${d.treasureTiers.map(t => `<li><b>${esc(t.name)}</b> <span class="muted">${esc(t.note)}</span></li>`).join("")}</ol>
      </div>
      <div class="panel">
        <h2>Itens e valores base</h2>
        <div class="tablewrap"><table class="table"><thead><tr><th>Item</th><th>Vende para</th><th>Ouro</th></tr></thead><tbody>
        ${d.treasures.map(t => `<tr><td>${t.id && art(t.id) ? `<a class="wl" href="#/w/${esc(t.id)}">${esc(t.name)}</a>` : esc(t.name)} ${confTag(t.conf)}${t.use ? `<br><small class="muted">${esc(t.use)}</small>` : ""}</td><td>${fac(t.faction)}</td><td>${gold(t.gold)}</td></tr>`).join("")}
        </tbody></table></div>
      </div>
      ${tipsBox(d.treasureTips)}`;
  }

  /* ---------- passe da temporada: trilha de níveis + descrição de cada recompensa ---------- */
  const TRACK = { free: "grátis", premium: "premium" };
  const LV_KEY = "sotguia.passLevel";
  function myLevel() { try { return Number(localStorage.getItem(LV_KEY)) || 0; } catch (e) { return 0; } }
  const passItem = id => (D().passItems || {})[id];
  const itemName = (id, n) => { const it = passItem(id); return (n ? n + " " : "") + (it ? it.name : id); };

  function passView(s) {
    const p = s.pass;
    if (!p || !(p.levels || []).length) return `<div class="panel"><h2>Passe da temporada</h2><p class="muted">As recompensas ainda não foram cadastradas.</p></div>`;
    const lv = myLevel();
    // em quais níveis cada recompensa aparece e em qual trilha
    const where = {};
    p.levels.forEach(l => l.ids.forEach(id => { (where[id] = where[id] || { lvs: [], t: l.t }).lvs.push(l.lv); }));

    const opt = (id, l) => {
      const it = passItem(id) || { name: id };
      return `<button class="opt" data-goto="rw-${esc(id)}" title="Ver a descrição">
        ${thumb(it.img, it.imgFit)}<span>${esc(l.n ? l.n + " " + it.name : it.name)}</span><i aria-hidden="true">↓</i></button>`;
    };
    const card = l => `
      <div class="lvl t-${esc(l.t)}${l.star ? " star" : ""}${lv >= l.lv ? " got" : ""}" id="lv-${l.lv}" data-t="${esc(l.t)}">
        <div class="lvl-head"><b>Nível ${l.lv}</b><span class="tag ${l.t === "premium" ? "gold" : "free"}">${TRACK[l.t] || esc(l.t)}</span></div>
        ${l.ids.length > 1 ? `<div class="lvl-choose">Escolha 1 de ${l.ids.length}${l.note ? " · " + esc(l.note) : ""}</div>` : l.star ? `<div class="lvl-choose">⭐ Prêmio final</div>` : ""}
        <div class="opts">${l.ids.map(id => opt(id, l)).join("")}</div>
      </div>`;
    const sets = [];
    for (let i = 0; i < p.levels.length; i += 5) sets.push(p.levels.slice(i, i + 5));

    // descrição detalhada, agrupada
    const ids = Object.keys(where);
    const groups = [
      { h: "💰 Moedas", f: id => (passItem(id) || {}).kind === "moeda" },
      { h: "🗺️ Viagens à escolha (grátis)", f: id => (passItem(id) || {}).kind === "viagem" },
      { h: "⛵ Conjunto Forked Tongue (premium)", f: id => where[id].t === "premium" && (passItem(id) || {}).kind !== "moeda" },
      { h: "🎁 Cosméticos à escolha (grátis)", f: id => where[id].t === "free" && !["moeda", "viagem"].includes((passItem(id) || {}).kind) && !p.levels.some(l => l.star && l.ids.includes(id)) },
      { h: "⭐ Prêmio final", f: id => p.levels.some(l => l.star && l.ids.includes(id)) }
    ];
    const detail = id => {
      const it = passItem(id) || { name: id }, w = where[id];
      return `<article class="rw" id="rw-${esc(id)}">
        <div class="rw-img">${thumb(it.img, it.imgFit || (it.kind === "viagem" ? "" : "contain"))}</div>
        <div class="rw-body">
          <h3>${esc(it.name)}${it.pt ? ` <small>${esc(it.pt)}</small>` : ""}</h3>
          <div class="rw-tags">
            <span class="tag ${w.t === "premium" ? "gold" : "free"}">${TRACK[w.t]}</span>
            ${it.type ? `<span class="tag">${plain(it.type)}</span>` : ""}
            ${it.set ? `<span class="tag">conjunto ${esc(it.set)}</span>` : ""}
            ${it.value ? `<span class="tag">vale ${esc(it.value)} AC na Emporium</span>` : ""}
          </div>
          ${it.quote ? `<blockquote>“${esc(it.quote)}”<small>descrição do jogo</small></blockquote>` : ""}
          ${it.desc ? `<p>${rich(it.desc)}</p>` : ""}
          ${(it.info || []).length ? `<dl class="rw-info">${it.info.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${rich(v)}</dd>`).join("")}</dl>` : ""}
          <div class="rw-lvls">Aparece no${w.lvs.length > 1 ? "s níveis" : " nível"} ${w.lvs.map(n => `<button class="chip small" data-goto="lv-${n}">↑ ${n}</button>`).join("")}</div>
        </div>
      </article>`;
    };

    return `
      <div class="panel pass" id="pass">
        <div class="row-between"><h2>🎖️ Passe da temporada · ${esc(s.passLevels || p.levels.length)} níveis</h2>
          <label class="mylv">Meu nível <input type="number" id="mylv" min="0" max="${p.levels.length}" value="${lv || ""}" placeholder="0" inputmode="numeric"></label></div>
        <ul class="passinfo">${(p.summary || []).map(t => `<li>${rich(t)}</li>`).join("")}</ul>
        <div class="passtot">
          <div><b>${p.totals ? esc(p.totals.doubloons) : "—"}</b><small>Doubloons grátis</small></div>
          <div><b>${p.totals ? esc(p.totals.ancientCoins) : "—"}</b><small>Ancient Coins (premium)</small></div>
          <div><b>${esc(s.premiumPrice || "—")}</b><small>preço do premium</small></div>
        </div>
        <div class="chips passfilter" role="group" aria-label="Filtrar trilha">
          <button class="chip active" data-pf="all">Todas</button>
          <button class="chip" data-pf="free">Só grátis</button>
          <button class="chip" data-pf="premium">Só premium</button>
        </div>
        <p class="muted small">Toque numa recompensa para descer até a explicação dela.</p>
        <div class="track" data-filter="all">
          ${sets.map((set, i) => `<h3 class="setname">Conjunto ${i + 1} <small class="muted">níveis ${set[0].lv}–${set[set.length - 1].lv}</small></h3>
            <div class="lvls">${set.map(card).join("")}</div>`).join("")}
        </div>
      </div>
      <div class="panel" id="rewards">
        <h2>📜 Recompensas em detalhe</h2>
        <p class="muted small">O texto entre aspas é a descrição do item no jogo, traduzida. O valor em AC é quanto o item custa na Pirate Emporium, para comparar as escolhas.</p>
        ${groups.map(g => { const list = ids.filter(g.f); return list.length ? `<h3 class="sect">${g.h}</h3>${list.map(detail).join("")}` : ""; }).join("")}
      </div>`;
  }

  function goTo(id, instant) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: instant ? "auto" : "smooth", block: "start" });
    el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
  }

  /* ---------- lista filtrável das categorias ---------- */
  function drawCatList() {
    const box = $("#cat-list");
    if (!box) return;
    const c = cat(box.dataset.cat), sid = box.dataset.sub;
    const q = norm(($("#cat-q") || {}).value);
    const match = a => !q || norm([a.title, a.pt, (a.aka || []).join(" "), plainRaw(a.summary)].join(" ")).includes(q);
    if (c.subs && !sid) {
      box.innerHTML = c.subs.map(s => {
        const list = inCat(c.id, s.id).filter(match);
        return list.length ? `<h2 class="sect">${s.icon ? s.icon + " " : ""}<a href="#/c/${esc(c.id)}/${esc(s.id)}">${esc(s.name)}</a> <span class="tag">${list.length}</span></h2>${cards(list)}` : "";
      }).join("") || '<p class="muted">Nada encontrado.</p>';
    } else {
      box.innerHTML = cards(inCat(c.id, sid || null).filter(match));
    }
  }

  /* ---------- busca global ---------- */
  function search(q) {
    q = norm(q).trim();
    if (q.length < 2) return [];
    const res = [];
    for (const a of D().articles || []) {
      const t = norm(a.title), p = norm(a.pt), k = norm((a.aka || []).join(" "));
      let score = 0;
      if (t.startsWith(q) || p.startsWith(q)) score = 3;
      else if (t.includes(q) || p.includes(q) || k.includes(q)) score = 2;
      else if (norm(plainRaw(a.summary)).includes(q)) score = 1;
      if (score) res.push({ a, score });
    }
    for (const [id, t] of Object.entries(TOOLS)) if (norm(t.name).includes(q)) res.push({ tool: id, score: 4 });
    for (const [id, it] of Object.entries(D().passItems || {})) {
      if (norm(it.name).includes(q) || norm(it.pt).includes(q)) res.push({ reward: id, it, score: 1.5 });
    }
    return res.sort((x, y) => y.score - x.score).slice(0, 8);
  }
  function wireSearch() {
    const input = $("#q"), box = $("#qres");
    let results = [];
    const close = () => { box.hidden = true; };
    const draw = () => {
      results = search(input.value);
      if (!input.value.trim()) return close();
      box.innerHTML = results.length ? results.map((r, i) => r.tool
        ? `<a href="#/${r.tool}" class="${i ? "" : "first"}"><span class="qi">${TOOLS[r.tool].icon}</span><span><b>${esc(TOOLS[r.tool].name)}</b><small>Ferramenta</small></span></a>`
        : r.reward
        ? `<a href="#/temporada/${esc(r.reward)}" class="${i ? "" : "first"}">${thumb(r.it.img, "contain")}<span><b>${esc(r.it.name)}</b><small>Passe da temporada${r.it.pt ? " · " + esc(r.it.pt) : ""}</small></span></a>`
        : `<a href="#/w/${esc(r.a.id)}" class="${i ? "" : "first"}">${thumb(r.a.img, r.a.imgFit)}<span><b>${esc(r.a.title)}</b><small>${esc((cat(r.a.cat) || {}).name || "")}${r.a.pt && r.a.pt !== r.a.title ? " · " + esc(r.a.pt) : ""}</small></span></a>`).join("")
        : '<p class="muted">Nada encontrado.</p>';
      box.hidden = false;
    };
    input.addEventListener("input", draw);
    input.addEventListener("focus", draw);
    input.addEventListener("keydown", e => {
      if (e.key === "Enter" && results[0]) {
        const r0 = results[0];
        location.hash = r0.tool ? "#/" + r0.tool : r0.reward ? "#/temporada/" + r0.reward : "#/w/" + r0.a.id;
        input.value = ""; close(); input.blur();
      }
      if (e.key === "Escape") { input.value = ""; close(); input.blur(); }
    });
    box.addEventListener("click", () => { input.value = ""; close(); });
    document.addEventListener("click", e => { if (!e.target.closest(".searchwrap")) close(); });
    document.addEventListener("keydown", e => {
      if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
    });
  }

  /* ---------- menu lateral ---------- */
  function renderSide(route) {
    const cur = route.cat || (route.art && (art(route.art) || {}).cat);
    const curSub = route.sub || (route.art && (art(route.art) || {}).sub);
    const link = (h, txt, active, cls = "") => `<a href="${h}" class="${cls}${active ? " active" : ""}">${txt}</a>`;
    $("#side").innerHTML = `
      ${link("#/", "🧭 Início", route.view === "home")}
      <div class="sidehead">Ferramentas</div>
      ${link("#/cozinha", "🍳 Cozinha", route.view === "cozinha")}
      ${link("#/temporada", "🏴 Temporada", route.view === "temporada")}
      <div class="sidehead">Wiki</div>
      ${(D().categories || []).map(c => `
        ${link("#/c/" + c.id, `${c.icon} ${esc(c.name)} <span class="count">${inCat(c.id).length}</span>`, cur === c.id && !curSub && route.view === "category")}
        ${c.subs && cur === c.id ? `<div class="subnav">${c.subs.filter(s => inCat(c.id, s.id).length).map(s =>
          link(`#/c/${c.id}/${s.id}`, esc(s.name), curSub === s.id)).join("")}</div>` : ""}`).join("")}
      <div class="sidefoot">Dados e imagens: <a href="https://seaofthieves.wiki.gg" target="_blank" rel="noopener">seaofthieves.wiki.gg</a></div>`;
  }

  /* ---------- roteador ---------- */
  function parse() {
    const h = location.hash || "#/";
    if (!h.startsWith("#/")) return null; // hash antigo
    const [a, b, c] = h.slice(2).split("/").map(decodeURIComponent);
    if (!a) return { view: "home" };
    if (a === "c") return { view: "category", cat: b, sub: c };
    if (a === "w") return { view: "article", art: b };
    if (TOOLS[a]) return { view: a, arg: b };
    return { view: "notFound" };
  }

  function route(keepScroll) {
    const old = (location.hash || "").slice(1);
    if (old && !old.startsWith("/")) { location.replace(LEGACY[old] || "#/"); return; }
    reindex();
    const r = parse() || { view: "home" };
    const html = r.view === "category" ? views.category(r.cat, r.sub)
      : r.view === "article" ? views.article(r.art)
      : (views[r.view] || views.notFound)();
    $("#view").innerHTML = html;
    document.body.dataset.view = r.view;
    renderSide(r);
    wire();
    const a = r.art && art(r.art);
    document.title = (a ? a.title : r.cat && cat(r.cat) ? cat(r.cat).name : TOOLS[r.view] ? TOOLS[r.view].name : "Início") + " · Guia do Pirata";
    document.body.classList.remove("nav-open");
    if (keepScroll !== true) window.scrollTo(0, 0);
    if (r.arg && keepScroll !== true) setTimeout(() => goTo("rw-" + r.arg, true), 50); // #/temporada/<recompensa>
  }

  function wire() {
    const main = $("#view");
    main.querySelectorAll("[data-cook]").forEach(b => b.addEventListener("click", () => {
      const it = D().cooking.items.find(i => i.id === b.dataset.cook);
      if (it) window.SOT_TIMERS.start(it);
    }));
    const tbox = main.querySelector(".timers");
    if (tbox) window.SOT_TIMERS.mount(tbox);
    const clr = main.querySelector("[data-clear]");
    if (clr) clr.addEventListener("click", () => window.SOT_TIMERS.clear());
    const cq = $("#cat-q");
    if (cq) { cq.addEventListener("input", drawCatList); drawCatList(); }
    // passe: botões que descem até a descrição (e voltam para o nível)
    main.querySelectorAll("[data-goto]").forEach(b => b.addEventListener("click", () => goTo(b.dataset.goto)));
    main.querySelectorAll("[data-pf]").forEach(b => b.addEventListener("click", () => {
      main.querySelectorAll("[data-pf]").forEach(x => x.classList.toggle("active", x === b));
      $(".track", main).dataset.filter = b.dataset.pf;
    }));
    const ml = $("#mylv", main);
    if (ml) ml.addEventListener("input", () => {
      const n = Math.max(0, Math.min(Number(ml.max) || 50, Number(ml.value) || 0));
      try { localStorage.setItem(LV_KEY, String(n)); } catch (e) { /* sem storage: só não lembra */ }
      main.querySelectorAll(".lvl").forEach(c => c.classList.toggle("got", Number(c.id.slice(3)) <= n));
    });
  }

  let shownVersion = null;
  function renderStatus(st) {
    const el = $("#sync");
    const lbl = { local: "dados locais", cache: "cache", online: "atualizado", checando: "verificando…" }[st.status] || st.status;
    const when = st.lastCheck ? new Date(st.lastCheck).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : "";
    el.className = "sync s-" + st.status;
    el.title = st.error ? "Falhou: " + st.error : (st.remoteVersion ? "Versão " + st.remoteVersion : "Verificar atualizações");
    el.innerHTML = `<i></i><span>${esc(lbl + (when && st.status !== "checando" ? " " + when : ""))}</span>`;
  }

  function init() {
    shownVersion = window.SOT_UPDATER.state.remoteVersion;
    window.addEventListener("hashchange", () => route());
    $("#sync").addEventListener("click", () => window.SOT_UPDATER.check());
    $("#menu").addEventListener("click", () => document.body.classList.toggle("nav-open"));
    $("#scrim").addEventListener("click", () => document.body.classList.remove("nav-open"));
    wireSearch();
    window.SOT_TIMERS.mount($("#dock-list"), true);
    $("#dock-clear").addEventListener("click", () => window.SOT_TIMERS.clear());
    window.SOT_UPDATER.onChange(st => {
      renderStatus(st);
      // re-renderiza a tela atual quando chegam dados novos (sem matar timers)
      if (st.status === "online" && st.remoteVersion !== shownVersion) {
        shownVersion = st.remoteVersion;
        route(true);
      }
    });
    renderStatus(window.SOT_UPDATER.state);
    route();
    window.SOT_UPDATER.start();
  }

  document.addEventListener("DOMContentLoaded", init);
})();

/*
 * App principal: wiki com categorias, catálogo, artigos e ferramentas.
 * Rotas por hash: #/ (início), #/c/<categoria>[/<sub>], #/w/<artigo>, #/cozinha, #/temporada,
 *   #/cond (condecorações) · #/cond/g/<grupo> · #/cond/s/<grupo>/<seção>[/<foco>] · #/cond/<id>.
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
  const TOOLS = { cozinha: { name: "Cozinha", icon: "🍳" }, temporada: { name: "Temporada", icon: "🏴" },
    calculadora: { name: "Calculadora de entrega", icon: "🧮" }, mapa: { name: "Mapa das ilhas", icon: "🗺️" } };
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
  // categoria "comms" (condecorações) não tem artigos: conta e abre as condecorações
  const catCount = c => c.comms ? (D().comms || []).length : inCat(c.id).length;
  const catHref = c => c.comms ? "#/cond" : "#/c/" + c.id;

  /* ---------- condecorações (data/condecoracoes.js) ---------- */
  let CM = null;
  function cmIndex() {
    const list = D().comms || [];
    if (CM && CM.list === list) return CM;
    const rev = {}; // condecoração -> artigos que a citam
    for (const [aid, ids] of Object.entries(D().commLinks || {})) ids.forEach(id => (rev[id] = rev[id] || []).push(aid));
    CM = { list, by: new Map(list.map(c => [c.id, c])), groups: D().commGroups || [], rev };
    return CM;
  }
  const comm = id => cmIndex().by.get(id);
  const cgroup = id => cmIndex().groups.find(g => g.id === id);
  const csec = (g, id) => (g && g.secs || []).find(s => s.id === id);
  const inSec = (gid, sid) => cmIndex().list.filter(c => c.g === gid && (!sid || c.s === sid));
  const cimg = id => `assets/img/cm/${encodeURIComponent(id)}.webp`;
  const secHref = (gid, sid, focus) => `#/cond/s/${gid}/${sid}${focus ? "/" + focus : ""}`;

  /* ---------- preferências guardadas no navegador (localStorage sempre em try/catch) ---------- */
  function load(key, def) { try { const v = localStorage.getItem(key); return v == null ? def : JSON.parse(v); } catch (e) { return def; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* sem storage: só não lembra */ } }

  // condecorações marcadas como feitas
  const DONE_KEY = "sotguia.cmDone";
  let DONE = null;
  const doneSet = () => DONE || (DONE = new Set(load(DONE_KEY, [])));
  const isDone = id => doneSet().has(id);
  function setDone(id, on) { const s = doneSet(); if (on) s.add(id); else s.delete(id); save(DONE_KEY, [...s]); }
  // barra "x de y feitas"; data-g/data-s deixam o wire() recalcular sem redesenhar a página
  function cmProg(list, g, s, small) {
    const n = list.filter(c => isDone(c.id)).length, pct = list.length ? n / list.length * 100 : 0;
    return `<div class="cmprog${small ? " small" : ""}${n === list.length && n ? " full" : ""}" data-g="${esc(g || "")}" data-s="${esc(s || "")}">
      <div class="bar"><div class="fill" style="width:${pct.toFixed(1)}%"></div></div><span>${n} de ${list.length}${small ? "" : " feitas"}</span></div>`;
  }

  /* ---------- texto rico: [[id|rótulo]] e **negrito** ---------- */
  // [[c-<categoria>]] aponta para o catálogo da categoria; [[k:<id>]] para uma condecoração
  const catLink = id => id.startsWith("c-") ? cat(id.slice(2)) : null;
  const known = id => id.startsWith("k:") ? comm(id.slice(2)) : (TOOLS[id] || catLink(id) || art(id));
  function href(id) { return id.startsWith("k:") ? `#/cond/${id.slice(2)}` : TOOLS[id] ? `#/${id}` : catLink(id) ? `#/c/${id.slice(2)}` : `#/w/${id}`; }
  function label(id) {
    if (id.startsWith("k:")) return comm(id.slice(2)) ? comm(id.slice(2)).n : id.slice(2);
    return TOOLS[id] ? TOOLS[id].name : catLink(id) ? catLink(id).name : (art(id) ? tt(art(id)) : id);
  }
  const LINK_RX = /\[\[((?:k:)?[a-z0-9-]+)(?:\|([^\]]+))?\]\]/g;

  /* ---------- glossário: troca o nome em inglês pelo oficial em PT-BR (data/glossario.js) ---------- */
  let GL = null;
  function glInit() {
    const g = D().glossary || {};
    const rxEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/['’]/g, "['’]");
    const map = new Map();
    (g.keep || []).forEach(k => map.set(k.replace(/’/g, "'"), k));
    (g.terms || []).forEach(([en, pt]) => map.set(en.replace(/’/g, "'"), pt));
    const all = [...map.keys()].sort((a, b) => b.length - a.length); // o mais comprido ganha
    GL = { src: g, map, rx: all.length ? new RegExp(`(?<![\\wÀ-ÿ'’])(?:${all.map(rxEsc).join("|")})(?![\\wÀ-ÿ'’])`, "g") : null,
      fixes: (g.fixes || []).map(([r, s]) => [new RegExp(r, "g"), s]) };
  }
  const glWords = s => s.replace(GL.rx, m => GL.map.get(m.replace(/’/g, "'")) ?? m);
  function gl(text) {
    if (!GL || GL.src !== D().glossary) glInit();
    let s = String(text ?? "");
    if (!GL.rx || !s) return s;
    // link sem rótulo ganha o nome mostrado, para o acerto de gênero ("da Ossos" -> "dos Ossos") funcionar
    s = s.replace(/\[\[((?:k:)?[a-z0-9-]+)\]\]/g, (m, id) => known(id) ? `[[${id}|${label(id)}]]` : m);
    // troca no texto e nos rótulos dos links, nunca no id do link
    s = s.split(/(\[\[(?:k:)?[a-z0-9-]+\|?)/).map(p => p.startsWith("[[") ? p : glWords(p)).join("");
    for (const [r, t] of GL.fixes) s = s.replace(r, t);
    return s;
  }
  const tt = a => gl(a.title); // título mostrado (PT oficial quando existe)
  // subtítulo: o nome em inglês quando o título foi traduzido; senão a tradução descritiva
  const subT = a => tt(a) !== a.title ? a.title : (a.pt && a.pt !== a.title ? a.pt : "");

  function richRaw(text) { // sem glossário: recompensas e nomes de itens ficam como no jogo
    return esc(text)
      .replace(LINK_RX, (m, id, lbl) => known(id) ? `<a class="wl" href="${href(id)}">${lbl || esc(label(id))}</a>` : (lbl || esc(id)))
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  }
  const rich = text => richRaw(gl(text));
  // versão sem links (para dentro de cards, que já são links, e para a busca)
  const plainRaw = t => gl(t).replace(LINK_RX, (m, id, l) => l || label(id)).replace(/\*\*/g, "");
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

  /* ---------- tesouros e viagens: valores em ouro (data/tesouros.js) ---------- */
  let TDB = null;
  function tdb() {
    const l = D().treasureDB || [];
    if (!TDB || TDB.l !== l) TDB = { l, by: new Map(l.map(t => [t.n.toLowerCase(), t])) };
    return TDB;
  }
  const tre = n => tdb().by.get(String(n).toLowerCase());
  const tmid = t => t.v.length > 1 ? (t.v[0] + t.v[1]) / 2 : t.v[0];
  const GRADES = [1, 1.33, 1.67, 2, 2.5]; // multiplicador do emissário, Grau I a V
  const COS = ["gold-hoarders", "order-of-souls", "merchant-alliance", "hunters-call", "reapers-bones", "athenas-fortune"];
  const coName = id => id === "smugglers" ? "Liga dos Contrabandistas" : id === "any" ? "Qualquer companhia" : art(id) ? tt(art(id)) : id;
  const coLink = id => art(id) ? `<a class="wl" href="#/w/${esc(id)}">${esc(coName(id))}</a>` : esc(coName(id));
  const fmt = n => Math.round(n).toLocaleString("pt-BR");
  function lootSum(loot) {
    let lo = 0, hi = 0;
    (loot || []).forEach(([n, q]) => { const t = tre(n); if (t) { lo += t.v[0] * q; hi += (t.v[1] || t.v[0]) * q; } });
    return (lo + hi) / 2;
  }
  const lenBars = n => `<span class="lenbar" title="Duração ${n} de 5">${"●".repeat(n || 0)}${"○".repeat(5 - (n || 0))}</span>`;
  const lootTxt = loot => (loot || []).map(([n, q]) => `${q}× ${esc(gl(n))}`).join(", ");
  // todas as versões de viagem do site, já com a companhia e o ouro estimado
  const allVoy = () => (D().articles || []).flatMap(a => (a.voy || []).map(v => Object.assign({ a, co: v.co || a.co, gold: lootSum(v.loot) }, v, { co: v.co || a.co })));
  function voyTable(a) {
    return `<section class="voybox"><h2>🗺️ Versões e recompensas</h2>
      <div class="tablewrap"><table class="table"><thead><tr><th>Jornada e loot</th><th>Nível</th><th>Duração</th><th>Onde</th><th>Ouro estimado</th></tr></thead><tbody>
      ${a.voy.map(v => `<tr><td><b>${esc(v.n)}</b>${v.co && v.co !== a.co ? ` <span class="tag">${esc(coName(v.co))}</span>` : ""}
        <br><small class="muted">${lootTxt(v.loot)}${v.note ? " · " + esc(v.note) : ""}</small></td>
        <td>${v.lv ? v.lv : "—"}</td><td>${lenBars(v.len)}</td><td>${esc(gl(v.dest || ""))}</td><td class="num">~${gold(Math.round(lootSum(v.loot)))}</td></tr>`).join("")}
      </tbody></table></div>
      <p class="small muted">Ouro estimado = soma do valor médio de cada tesouro, sem bônus. No Grau V de emissário da mesma companhia, multiplique por 2,5. Nível = nível mínimo na companhia. Duração = as barrinhas do jogo (1 a 5).</p></section>`;
  }
  // tabela de tesouros com o ouro em cada grau de emissário (usada em Tesouros e no guia de reputação)
  function treasureGrid(first) {
    const KIND = { bau: "Baú", caveira: "Caveira", artefato: "Artefato", caixa: "Caixa / mercadoria", animal: "Animal", explosivo: "Explosivo", peixe: "Peixe troféu",
      caca: "Caça e pesca", gema: "Gema", contrabando: "Contrabando", ceifador: "Item do Ceifador", lendario: "Lendário", chave: "Chave", outro: "Outro" };
    const cos = COS.concat(["smugglers", "any"]).filter(c => tdb().l.some(t => t.c === c));
    const list = tdb().l.slice().sort((x, y) => tmid(y) - tmid(x));
    return `<div class="filterbar"><input class="search" data-tgq placeholder="Procurar tesouro (português ou inglês)..." autocomplete="off">
      <div class="chips" role="group" aria-label="Companhia">${cos.map(c => `<button class="chip${c === first ? " active" : ""}" data-tgc="${esc(c)}">${esc(coName(c))}</button>`).join("")}</div></div>
      <div class="tablewrap"><table class="table tgrid" data-tg="${esc(first)}"><thead><tr><th>Tesouro</th><th>Grau I (base)</th><th>II</th><th>III</th><th>IV</th><th>V</th><th title="Pontos no ranking mensal do emissário (Ledger), no Grau I">Valor de emissário</th></tr></thead><tbody>
      ${list.map(t => `<tr data-c="${esc(t.c)}" data-q="${esc(norm(t.n + " " + gl(t.n)))}"${t.c === first ? "" : " hidden"}><td><b>${esc(gl(t.n))}</b>${gl(t.n) !== t.n ? `<br><small class="muted">${esc(t.n)}</small>` : ""}<br><small class="muted">${esc(KIND[t.k] || "")}</small></td>
        ${GRADES.map(m => `<td class="num">${t.v.length > 1 ? `${fmt(t.v[0] * m)}–${fmt(t.v[1] * m)}` : fmt(t.v[0] * m)}</td>`).join("")}<td class="num">${t.e ? fmt(t.e) : "—"}</td></tr>`).join("")}
      </tbody></table></div>
      <p class="small muted">Valores em ouro da <a class="wl" href="${wikiUrl("Treasure")}" target="_blank" rel="noopener">wiki</a> (predefinição de cada tesouro). O bônus do grau só vale vendendo para a companhia da sua bandeira. ${tdb().l.length} tesouros.</p>`;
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
        <div class="xtitle">${esc(tt(a))}</div>
        ${subT(a) ? `<div class="xpt">${esc(subT(a))}</div>` : ""}
        <p>${plain(a.summary)}</p>
        <div class="xfoot">${badgeFor(a)} ${confTag(a.conf)}</div>
      </div></a>`;
  }
  const cards = list => list.length ? `<div class="cards">${list.map(card).join("")}</div>` : '<p class="muted">Nada encontrado.</p>';
  function mini(a) {
    return `<a class="mini" href="#/w/${esc(a.id)}">${thumb(a.img, a.imgFit)}<span><b>${esc(tt(a))}</b><small>${plain(a.summary)}</small></span></a>`;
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
          <b>${esc(tt(a))}</b><small>${plain(a.sky)}</small></a>`).join("")}</div>`;
    },
    tales() {
      const c = cat("lorotas");
      return c.subs.map(s => {
        const list = inCat("lorotas", s.id);
        return list.length ? `<h4>${esc(s.name)}</h4><ol class="talelist">${list.map(a =>
          `<li><a class="wl" href="#/w/${esc(a.id)}">${esc(tt(a))}</a> <span class="muted">· ${plain((a.info.find(r => r[0] === "Onde começa") || [])[1] || "")}</span></li>`).join("")}</ol>` : "";
      }).join("");
    },
    glossario() {
      const t = ((D().glossary || {}).terms || []).filter(([en, pt]) => /^[A-Z]/.test(en) && en !== pt && !/^The /.test(en))
        .slice().sort((a, b) => norm(a[1]).localeCompare(norm(b[1])));
      return `<div class="filterbar"><input class="search" data-glq placeholder="Procurar nome em português ou inglês..." autocomplete="off"></div>
        <div class="tablewrap"><table class="table" id="gltab"><thead><tr><th>Em português</th><th>Em inglês</th><th>Situação</th></tr></thead><tbody>
        ${t.map(([en, pt, st]) => `<tr data-q="${esc(norm(en + " " + pt))}"><td><b>${esc(pt)}</b></td><td>${esc(en)}</td>
          <td>${st === "o" ? '<span class="tag free">oficial</span>' : '<span class="tag warn" title="Segue o padrão oficial, mas ainda não foi visto escrito pela Rare">provável</span>'}</td></tr>`).join("")}
        </tbody></table></div>`;
    },
    voyRank() {
      const all = allVoy();
      return COS.concat(["smugglers"]).map(co => {
        const l = all.filter(v => v.co === co).sort((x, y) => y.gold - x.gold);
        if (!l.length) return "";
        return `<h4>${esc(coName(co))}</h4><div class="tablewrap"><table class="table rank"><thead><tr><th>#</th><th>Jornada</th><th>Nível</th><th>Duração</th><th>Ouro estimado</th><th title="Ouro estimado dividido pelas barrinhas de duração">Rende por ●</th></tr></thead><tbody>
          ${l.map((v, i) => `<tr${i === 0 ? ' class="top1"' : ""}><td>${i === 0 ? "⭐" : i + 1}</td><td><a class="wl" href="#/w/${esc(v.a.id)}">${esc(v.n)}</a></td><td>${v.lv || "—"}</td>
            <td>${lenBars(v.len)}</td><td class="num">~${gold(Math.round(v.gold))}</td><td class="num">${fmt(v.gold / (v.len || 1))}</td></tr>`).join("")}
          </tbody></table></div>`;
      }).join("") + `<p class="small muted">Calculado com os valores médios dos tesouros, sem emissário. Jornadas com loot variável (cofres, contratos, carga) aparecem pelo valor mínimo garantido.</p>`;
    },
    repLevels() {
      const P = D().promotions || {}, all = allVoy();
      return COS.map(co => {
        const promo = P[co] || [], voys = all.filter(v => v.co === co && v.lv);
        const lvs = [...new Set(promo.map(p => p[0]).concat(voys.map(v => v.lv)).concat(co === "athenas-fortune" ? [] : [15, 50]))].sort((x, y) => x - y);
        return `<details class="replv"${co === "gold-hoarders" ? " open" : ""}><summary>${esc(coName(co))} <span class="muted small">${promo.length} promoções</span></summary>
          <div class="tablewrap"><table class="table"><thead><tr><th>Nível</th><th>Promoção (custo)</th><th>O que libera</th></tr></thead><tbody>
          ${lvs.map(lv => {
            const p = promo.find(x => x[0] === lv), vs = voys.filter(v => v.lv === lv);
            const extra = [];
            if (lv === 15 && co !== "athenas-fortune") extra.push(co === "reapers-bones" ? "Emissário da Reaper's Bones não exige nível" : "<b>Bandeira de emissário</b>");
            if (lv === 50 && ["gold-hoarders", "order-of-souls", "merchant-alliance"].includes(co)) extra.push("Conta para <b>Pirate Legend</b> (3 companhias no 50)");
            return `<tr><th>${lv}</th><td>${p ? `<b>${esc(p[1])}</b><br><small class="muted">${gold(p[2])}</small>` : "—"}</td>
              <td>${[].concat(extra, p ? p[3].map(esc) : [], vs.map(v => `🗺️ <a class="wl" href="#/w/${esc(v.a.id)}">${esc(v.n)}</a>`)).join("<br>") || "—"}</td></tr>`;
          }).join("")}</tbody></table></div></details>`;
      }).join("");
    },
    treasureGrid: () => treasureGrid("gold-hoarders"),
    pvpNaval: () => pvpList(D().pvpNaval),
    pvpLand: () => pvpList(D().pvpLand)
  };
  const pvpList = arr => (arr || []).map(x => `<div class="pvp-item"><b>${esc(x.title)}</b><p>${rich(x.text)}</p></div>`).join("");

  function section(s) {
    let h = s.h ? `<h2>${esc(gl(s.h))}</h2>` : "";
    if (s.p) h += [].concat(s.p).map(t => `<p>${rich(t)}</p>`).join("");
    if (s.list) h += `<ul>${s.list.map(t => `<li>${rich(t)}</li>`).join("")}</ul>`;
    if (s.table) h += `<div class="tablewrap"><table class="table"><thead><tr>${s.table.head.map(x => `<th>${esc(gl(x))}</th>`).join("")}</tr></thead>
      <tbody>${s.table.rows.map(r => `<tr>${r.map(c => `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    if (s.gallery) h += `<div class="gallery">${s.gallery.map(g => `<figure>${thumb(g.img, "contain")}<figcaption>${rich(g.cap)}</figcaption></figure>`).join("")}</div>`;
    if (s.widget && widgets[s.widget]) h += widgets[s.widget]();
    return `<section>${h}</section>`;
  }

  /* ---------- peças das condecorações ---------- */
  const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  const num = v => /^\d+$/.test(v) ? Number(v).toLocaleString("pt-BR") : v;
  const ONE = { vezes: "vez", jornadas: "jornada", "baús": "baú", peixes: "peixe", tesouros: "tesouro", navios: "navio", caixas: "caixa",
    caveiras: "caveira", disputas: "disputa", "peças": "peça", jogadores: "jogador", esqueletos: "esqueleto", fortes: "forte", mapas: "mapa",
    "missões": "missão", chaves: "chave", animais: "animal", barris: "barril", encomendas: "encomenda", bandeiras: "bandeira", milhas: "milha",
    "milhas náuticas": "milha náutica", mercadorias: "mercadoria", "condecorações": "condecoração", pratos: "prato", tiros: "tiro",
    inimigos: "inimigo", mastros: "mastro", ilhas: "ilha", "tubarões": "tubarão", rituais: "ritual", artefatos: "artefato", phantoms: "phantom" };
  const qty = (v, u) => { u = gl(u || ""); return num(v) + (u ? " " + (v === "1" && ONE[u] ? ONE[u] : u) : ""); };
  function cmTags(c) {
    const t = [];
    if (c.gr && c.gr.length > 1) t.push(`<span class="tag">${c.gr.length} graus</span>`);
    if (c.ti) t.push(`<span class="tag gold">título</span>`);
    if (c.d) t.push(`<span class="tag">🪙 ${c.d} doubloons</span>`);
    if (c.tl) t.push(`<span class="tag st-soon">tempo limitado</span>`);
    if (c.hs) t.push(`<span class="tag" title="Só conta no modo Aventura (mar aberto)">só Aventura</span>`);
    if (c.rm) t.push(`<span class="tag warn">removida</span>`);
    if (c.dc) t.push(`<span class="tag warn">descontinuada</span>`);
    return t.join(" ");
  }
  const cmQ = c => esc(norm(c.n + " " + plainRaw(c.t) + " " + (c.ti || "")));
  const chk = id => `<button class="cmchk" type="button" data-cmdone="${esc(id)}" aria-pressed="${isDone(id)}" title="Marcar como feita">✓</button>`;
  function cmRow(c, focus) {
    return `<div class="cmrow${c.rm || c.dc ? " off" : ""}${focus === c.id ? " flash" : ""}${isDone(c.id) ? " done" : ""}" id="cm-${esc(c.id)}" data-q="${cmQ(c)}">
      <a class="cmlink" href="#/cond/${esc(c.id)}"><span class="cmimg"><img src="${cimg(c.id)}" alt="" loading="lazy" ${IMG_ERR}></span>
      <span class="cmtxt"><b>${esc(c.n)}</b><small>${plain(c.t)}</small><span class="cmtags">${cmTags(c)}</span></span></a>${chk(c.id)}</div>`;
  }
  const cmShow = () => `<div class="chips cmshow" role="group" aria-label="Mostrar">
    <button class="chip active" data-cmshow="all">Todas</button><button class="chip" data-cmshow="todo">Faltam</button><button class="chip" data-cmshow="done">Feitas</button></div>`;
  const cmRows = (list, focus) => `<div class="cmlist">${list.map(c => cmRow(c, focus)).join("")}</div>`;
  const cmFilter = what => `<input class="search" data-cmfilter placeholder="Filtrar ${esc(what)}..." autocomplete="off">`;
  const cmCrumbs = (g, s, last) => {
    const p = [{ name: "Condecorações", href: "#/cond" }];
    if (g) p.push({ name: gl(g.name), href: "#/cond/g/" + g.id });
    if (s) p.push({ name: gl(s.name), href: secHref(g.id, s.id) });
    if (last) p.push({ name: last });
    p[p.length - 1] = { name: p[p.length - 1].name }; // último item sem link
    return crumbs(p);
  };
  // bloco "Condecorações relacionadas" no fim dos artigos
  function cmRelated(a) {
    const groups = cmIndex().groups;
    const g = groups.find(x => x.art === a.id);
    const secs = [];
    groups.forEach(x => x.secs.forEach(s => { if (s.art === a.id) secs.push([x, s]); }));
    const ids = (D().commLinks || {})[a.id] || [];
    const list = ids.map(comm).filter(Boolean);
    if (!g && !secs.length && !list.length) return "";
    const FIRST = 8;
    return `<section class="cmrel"><h2>🎖️ Condecorações relacionadas</h2>
      ${g ? `<a class="cmgo" href="#/cond/g/${esc(g.id)}">Ver as ${inSec(g.id).length} condecorações de ${esc(gl(g.name))} →</a>` : ""}
      ${secs.length ? `<div class="chips">${secs.map(([x, s]) => `<a class="chip" href="${secHref(x.id, s.id)}">${x.icon} ${esc(gl(s.name))} · ${inSec(x.id, s.id).length}</a>`).join("")}</div>` : ""}
      ${list.length ? cmRows(list.slice(0, FIRST)) + (list.length > FIRST ? `<details class="cmmore"><summary>Mostrar mais ${list.length - FIRST}</summary>${cmRows(list.slice(FIRST))}</details>` : "") : ""}
    </section>`;
  }

  const condViews = {
    index() {
      const { list, groups } = cmIndex();
      return `
        ${crumbs([{ name: "Condecorações" }])}
        <h1>🎖️ Condecorações <small class="muted">Commendations</small></h1>
        <p class="lead">As ${list.length.toLocaleString("pt-BR")} condecorações do jogo, separadas como na aba Reputação. Toque numa para ver as metas de cada grau, o que ela libera e onde fazer.</p>
        <div class="panel">
          <h2>Como funcionam</h2>
          <ul>
            <li>A maioria das condecorações das companhias tem <b>5 graus</b>: o progresso continua de um grau para o outro, só a meta aumenta.</li>
            <li>Elas liberam <b>cosméticos</b> para comprar, <b>títulos</b> e às vezes <b>doubloons</b>. Salvo aviso, a recompensa vem no último grau.</li>
            <li>Toda condecoração de companhia também dá um pouco de <b>reputação</b> (uma vez por grau).</li>
            <li>No jogo: menu ▸ Reputação ▸ escolha a companhia. A etiqueta <span class="tag">só Aventura</span> marca as que não contam em Mares Personalizados nem em eventos à parte.</li>
          </ul>
        </div>
        <div class="panel"><div class="row-between"><h2>✅ Meu progresso</h2><span class="muted small">toque no ✓ de cada condecoração para marcar</span></div>
          ${cmProg(list)}<p class="muted small">Fica salvo neste navegador (o overlay da Steam e o celular guardam cada um o seu).</p></div>
        <div class="filterbar">
          <input class="search" id="cm-q" placeholder="Buscar entre todas as condecorações (nome ou descrição)..." autocomplete="off">
        </div>
        <div id="cm-res"></div>
        <div class="catgrid" id="cm-groups">${groups.map(g => `
          <a class="catcard" href="#/cond/g/${esc(g.id)}">${thumb(g.img)}
            <div><b>${g.icon} ${esc(gl(g.name))}</b> <span class="tag">${inSec(g.id).length}</span><p>${esc(gl(g.desc))}</p>${cmProg(inSec(g.id), g.id, "", true)}</div></a>`).join("")}
        </div>
        <p class="sources">Fonte: <a href="${wikiUrl("Commendations")}" target="_blank" rel="noopener">Commendations</a> (seaofthieves.wiki.gg). Descrições traduzidas por nós; os nomes ficam como no jogo.</p>`;
    },

    group(gid) {
      const g = cgroup(gid);
      if (!g) return views.notFound();
      const body = g.folders
        ? `<div class="catgrid cmfolders">${g.secs.map(s => { const l = inSec(g.id, s.id); return `
            <a class="catcard" href="${secHref(g.id, s.id)}" data-q="${esc(norm(s.name + " " + l.map(c => c.n).join(" ")))}">
              <div class="thumb contain"><img src="${cimg(l[0].id)}" alt="" loading="lazy" ${IMG_ERR}></div>
              <div><b>${esc(gl(s.name))}</b> <span class="tag">${l.length}</span><p>${s.yr ? esc(s.yr) : ""}${s.art && art(s.art) ? `${s.yr ? " · " : ""}${esc(tt(art(s.art)))}` : ""}</p>${cmProg(l, g.id, s.id, true)}</div></a>`; }).join("")}</div>`
        : g.secs.map(s => `<h2 class="sect"><a href="${secHref(g.id, s.id)}">${esc(gl(s.name))}</a> <span class="tag">${inSec(g.id, s.id).length}</span></h2>
            ${cmRows(inSec(g.id, s.id))}`).join("");
      return `
        ${cmCrumbs(g)}
        <h1>${g.icon} ${esc(gl(g.name))}</h1>
        <p class="lead">${esc(gl(g.desc))}</p>
        ${cmProg(inSec(g.id), g.id)}
        ${g.art && art(g.art) ? `<div class="panel">${mini(art(g.art))}</div>` : ""}
        <div class="filterbar">${cmFilter(g.folders ? "seções" : "condecorações")}${g.folders ? "" : cmShow()}</div>
        <div data-cmbox>${body}</div>`;
    },

    section(gid, sid, focus) {
      const g = cgroup(gid), s = csec(g, sid);
      if (!s) return views.notFound();
      const i = g.secs.indexOf(s), p = g.secs[i - 1], n = g.secs[i + 1];
      return `
        ${cmCrumbs(g, s)}
        <h1>${g.icon} ${esc(gl(s.name))} ${s.yr ? `<small class="muted">${esc(s.yr)}</small>` : ""}</h1>
        <p class="lead">${inSec(g.id, s.id).length} condecorações de ${esc(gl(g.name))}.</p>
        ${cmProg(inSec(g.id, s.id), g.id, s.id)}
        ${s.art && art(s.art) ? `<div class="panel"><div class="small muted">Onde fazer</div>${mini(art(s.art))}</div>` : ""}
        <div class="filterbar">${cmFilter("condecorações")}${cmShow()}</div>
        <div data-cmbox>${cmRows(inSec(g.id, s.id), focus)}</div>
        ${p || n ? `<nav class="talenav">${p ? `<a href="${secHref(g.id, p.id)}">← ${esc(gl(p.name))}</a>` : "<span></span>"}${n ? `<a href="${secHref(g.id, n.id)}">${esc(gl(n.name))} →</a>` : ""}</nav>` : ""}`;
    },

    item(id) {
      const c = comm(id);
      if (!c) return views.notFound();
      const g = cgroup(c.g), s = csec(g, c.s);
      const sibs = inSec(c.g, c.s).filter(x => x !== c);
      const where = [...new Set([].concat(s && s.art ? [s.art] : [], cmIndex().rev[c.id] || []))].map(art).filter(Boolean);
      const grades = (c.gr || []).length > 1 || (c.rwg || []).some(Boolean);
      return `
        ${cmCrumbs(g, s, c.n)}
        <a class="backbtn" href="${secHref(c.g, c.s, c.id)}">← Voltar para ${esc(gl(s.name))}</a>
        <article class="art cmitem">
          <header class="cmhead">
            <div class="cmbig"><img src="${cimg(c.id)}" alt="" ${IMG_ERR}></div>
            <div>
              <h1>${esc(c.n)}</h1>
              <p class="artsub">${g.icon} ${esc(gl(g.name))} · ${esc(gl(s.name))}</p>
              <div class="cmtags">${cmTags(c)}</div>
              <button class="btn cmbigchk" type="button" data-cmdone="${esc(c.id)}" aria-pressed="${isDone(c.id)}"><span class="on">✓ Feita</span><span class="off">☐ Marcar como feita</span></button>
            </div>
          </header>
          <p class="lead">${rich(c.t)}</p>
          ${grades ? `<section><h2>Graus</h2><div class="tablewrap"><table class="table"><thead><tr><th>Grau</th><th>Meta</th><th>Recompensa</th></tr></thead><tbody>
            ${Array.from({ length: Math.max((c.gr || []).length, (c.rwg || []).length) }, (_, i) => `<tr><th>${ROMAN[i] || i + 1}</th>
              <td>${c.gr && c.gr[i] ? esc(qty(c.gr[i], c.u)) : "—"}</td><td>${c.rwg && c.rwg[i] ? richRaw(c.rwg[i]) : '<span class="muted">—</span>'}</td></tr>`).join("")}
            </tbody></table></div></section>` : (c.gr && c.gr[0] && c.gr[0] !== "1" ? `<p><b>Meta:</b> ${esc(qty(c.gr[0], c.u))}</p>` : "")}
          ${c.rw || c.ti || c.d ? `<section><h2>Recompensa</h2><ul>
            ${c.ti ? `<li>Título <b>${esc(c.ti)}</b></li>` : ""}
            ${c.rw ? `<li>${richRaw(c.rw)}</li>` : ""}
            ${c.d ? `<li>${c.d} doubloons${c.dtl ? " (só enquanto o evento durou)" : ""}</li>` : ""}</ul></section>` : ""}
          ${c.tl || c.rm || c.dc || c.hs ? `<aside class="tips"><h3>⚓ Bom saber</h3><ul>
            ${c.tl ? "<li>Era de um evento <b>por tempo limitado</b>: só dava para fazer enquanto ele durou.</li>" : ""}
            ${c.rm ? "<li>Esta condecoração foi <b>removida</b> do jogo.</li>" : ""}
            ${c.dc ? "<li><b>Descontinuada</b>: não dá mais para progredir nela.</li>" : ""}
            ${c.hs ? "<li>Só conta no <b>modo Aventura</b> (não conta em Mares Personalizados).</li>" : ""}</ul></aside>` : ""}
          ${where.length ? `<h2>Onde fazer e relacionados</h2><div class="minis">${where.map(mini).join("")}</div>` : ""}
          ${sibs.length ? `<h2>Mais em ${esc(gl(s.name))} <span class="tag">${sibs.length}</span></h2>${cmRows(sibs.slice(0, 12))}
            ${sibs.length > 12 ? `<p><a class="wl" href="${secHref(c.g, c.s)}">Ver todas as ${sibs.length + 1} →</a></p>` : ""}` : ""}
          <p class="sources">Fonte: <a href="${wikiUrl("Commendations")}#${encodeURIComponent(c.n.replace(/ /g, "_"))}" target="_blank" rel="noopener">Commendations</a> (seaofthieves.wiki.gg)</p>
        </article>`;
    }
  };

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

        ${favs().length ? `<div class="panel favpanel"><div class="row-between"><h2>⭐ Favoritos</h2><span class="muted small">toque na ★ ao lado do título de uma página para fixar aqui</span></div>
          <div class="chips">${favList("chip")}</div></div>` : ""}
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
              <li><a class="wl" href="${e.id && art(e.id) ? "#/w/" + esc(e.id) : "#/temporada"}">${esc(gl(e.name))}</a>
              <span class="tag st-${e.st.k}">${esc(e.st.label)}</span>
              <small class="muted">${fmtDate(e.start)} – ${fmtDate(e.end)}</small></li>`).join("")}</ul>`
              : '<p class="muted">Nenhum evento marcado.</p>'}
          </div>
        </div>

        <div class="panel">
          <div class="row-between"><h2>☁️ Viu isso no céu?</h2><a class="wl small" href="#/w/como-ler-o-ceu">guia completo →</a></div>
          <div class="skystrip">${sky.map(a => `<a class="sky" href="#/w/${esc(a.id)}">${thumb(a.cloud || a.img)}<b>${esc(tt(a))}</b></a>`).join("")}</div>
        </div>

        <h2 class="sect">📚 Wiki</h2>
        <div class="catgrid">${(D().categories || []).map(c => `
          <a class="catcard" href="${catHref(c)}">${thumb(c.img)}
            <div><b>${c.icon} ${esc(c.name)}</b> <span class="tag">${catCount(c)}</span><p>${esc(c.desc)}</p></div></a>`).join("")}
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
      if (cid === "jornadas") extra = `<div class="panel minis">${["melhor-viagem", "niveis-reputacao"].map(art).filter(Boolean).map(mini).join("")}</div>`;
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
      path.push({ name: tt(a) });

      // lorotas: anterior / próxima dentro do arco
      let nav = "";
      if (a.cat === "lorotas" && a.order) {
        const arc = inCat(a.cat, a.sub), i = arc.indexOf(a);
        const p = arc[i - 1], n = arc[i + 1];
        if (p || n) nav = `<nav class="talenav">${p ? `<a href="#/w/${esc(p.id)}">← ${esc(tt(p))}</a>` : "<span></span>"}${n ? `<a href="#/w/${esc(n.id)}">${esc(tt(n))} →</a>` : ""}</nav>`;
      }
      const rel = (a.related || []).map(art).filter(Boolean);
      return `
        ${crumbs(path)}
        <article class="art"${a.color ? ` style="--fc:${esc(a.color)}"` : ""}>
          <header class="arthead">
            <h1>${esc(tt(a))}</h1>
            ${subT(a) ? `<p class="artsub">${esc(subT(a))}${subT(a) === a.title ? ' <span class="muted small">(nome em inglês)</span>' : ""}</p>` : ""}
            ${confTag(a.conf)}
          </header>
          ${(a.info || []).length || a.cloud || a.start ? `<aside class="infobox">
            ${a.img ?`<figure>${thumb(a.img, a.imgFit)}${a.imgCap ? `<figcaption>${esc(a.imgCap)}</figcaption>` : ""}</figure>` : ""}
            ${(a.info || []).length ? `<dl>${a.info.map(([k, v]) => `<dt>${esc(gl(k))}</dt><dd>${rich(v)}</dd>`).join("")}</dl>` : ""}
            ${a.cloud ? `<figure class="cloudfig">${thumb(a.cloud)}<figcaption>Sinal no céu</figcaption></figure>` : ""}
            ${a.start && a.end ? (() => { const st = evStatus(a.start, a.end); return `<p class="evstate"><span class="tag st-${st.k}">${esc(st.label)}</span></p>`; })() : ""}
          </aside>` : ""}
          <p class="lead">${rich(a.summary)}</p>
          ${(a.specs || []).length ? `<section class="specbox"><h2>📐 Ficha técnica</h2>
            <div class="tablewrap"><table class="table"><tbody>${a.specs.map(([k, v]) => `<tr><th>${esc(gl(k))}</th><td>${rich(v)}</td></tr>`).join("")}</tbody></table></div>
            ${a.cat !== "ficha" ? `<p class="small muted">Mais números na <a class="wl" href="#/c/ficha">Ficha técnica</a>.</p>` : ""}</section>` : ""}
          ${(a.voy || []).length ? voyTable(a) : ""}
          ${a.cat === "faccoes" && inCat("jornadas").some(v => v.co === a.id) ? `<section><h2>🧭 Jornadas desta companhia</h2>
            <div class="minis">${inCat("jornadas").filter(v => v.co === a.id || (v.voy || []).some(x => x.co === a.id)).map(mini).join("")}</div>
            <p class="small"><a class="wl" href="#/w/melhor-viagem">Qual jornada upa mais rápido →</a> · <a class="wl" href="#/w/niveis-reputacao">Níveis de reputação →</a></p></section>` : ""}
          ${(a.body || []).map(section).join("")}
          ${(a.sol || []).length ? `<details class="spoiler"><summary>🔓 Mostrar a solução <span class="muted small">(spoiler)</span></summary>
            <ol>${a.sol.map(t => `<li>${rich(t)}</li>`).join("")}</ol>
            ${(a.jr || []).length ? `<h4>📓 Onde estão os diários (condecoração)</h4><ul>${a.jr.map(t => `<li>${rich(t)}</li>`).join("")}</ul>` : ""}
            <p class="small muted">Resumo baseado nos guias da wiki. Algumas etapas (ilhas e enigmas) mudam de uma partida para outra.</p></details>` : ""}
          ${tipsBox(a.tips)}
          ${nav}
          <div class="clear"></div>
          ${cmRelated(a)}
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
            ${e.id && art(e.id) ? `<a class="wl" href="#/w/${esc(e.id)}">${esc(gl(e.name))}</a>` : `<b>${esc(gl(e.name))}</b>`}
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

    calculadora() {
      return `
        ${crumbs([{ name: "Calculadora de entrega" }])}
        <h1>🧮 Calculadora de entrega</h1>
        <p class="lead">Marque o que está no navio e veja quanto vai render no outpost, com o bônus do emissário. Fica salvo neste navegador.</p>
        <div class="calc" id="calc">
          <div class="panel calcset">
            <label>Bandeira de emissário <select id="calc-co"><option value="">Nenhuma</option>${COS.map(c => `<option value="${esc(c)}">${esc(coName(c))}</option>`).join("")}</select></label>
            <div class="chips" role="group" aria-label="Grau">${GRADES.map((m, i) => `<button class="chip" data-grade="${i + 1}">Grau ${ROMAN[i]}</button>`).join("")}</div>
            <div class="chips" role="group" aria-label="Evento">
              <button class="chip" data-ev="1">Sem evento</button><button class="chip" data-ev="1.5">Gold Rush +50%</button><button class="chip" data-ev="2">Gold &amp; Glory +100%</button></div>
          </div>
          <div class="panel calctot" id="calc-tot"></div>
          <div class="panel">
            <h2>Adicionar tesouro</h2>
            <input class="search" id="calc-q" placeholder="Digite o nome (ex.: baú do capitão, villainous, diamonds)..." autocomplete="off">
            <div class="calcres" id="calc-res"></div>
          </div>
          <div class="panel"><div class="row-between"><h2>⛵ No navio</h2><button class="btn ghost" data-calcclear>Esvaziar</button></div><div id="calc-list"></div></div>
        </div>
        ${tipsBox(["O bônus do grau só vale para o tesouro da companhia da sua bandeira. Com a bandeira do Ceifador o bônus vale para tudo que você vende na Reaper's Hideout (verificar).",
          "Os valores mudam um pouco a cada venda (o jogo sorteia entre o mínimo e o máximo). O total mostra a faixa e a média.",
          "Valores da wiki; veja a tabela completa em [[c-tesouros|Tesouros]]."])}`;
    },

    mapa() {
      const L = D().islandsDB || [];
      const REG = { shores: "Shores of Plenty", ancient: "Ancient Isles", wilds: "The Wilds", roar: "Devil's Roar" };
      const types = [...new Set(L.map(x => x.t))];
      const col = g => g.charCodeAt(0) - 65, row = g => Number(g.split("-")[1]) - 1;
      const per = {};
      const dots = L.map((x, i) => {
        const k = x.g, n = per[k] = (per[k] || 0) + 1;
        const cx = col(x.g) * 30 + 15 + (n - 1) * 7 - (n > 1 ? 3 : 0), cy = row(x.g) * 30 + 15 + (n - 1) * 5;
        return `<a href="${x.id ? "#/w/" + esc(x.id) : "#/mapa/" + encodeURIComponent(x.n)}" data-i="${i}" class="dot r-${esc(x.r)}${/Outpost|Seapost/.test(x.t) ? " big" : ""}" data-t="${esc(x.t)}">
          <circle cx="${cx}" cy="${cy}" r="${/Outpost|Seapost/.test(x.t) ? 7 : /grande|Fort|Fortaleza|Guarni/.test(x.t) ? 6 : 4.5}"><title>${esc(gl(x.n))} · ${esc(x.g)} · ${esc(x.t)}</title></circle></a>`;
      }).join("");
      const letters = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));
      return `
        ${crumbs([{ name: "Mapa das ilhas" }])}
        <h1>🗺️ Mapa das ilhas</h1>
        <p class="lead">Os ${L.length} locais do mar com a coordenada da grade do jogo. Toque num ponto para ver o nome; os que têm página abrem o artigo. O desenho é um esquema da grade, não o mapa pintado do jogo.</p>
        <div class="filterbar"><input class="search" id="map-q" placeholder="Procurar ilha ou coordenada (ex.: Crescent, F-7)..." autocomplete="off">
          <div class="chips" role="group" aria-label="Tipo"><button class="chip active" data-mt="">Todos</button>${types.map(t => `<button class="chip" data-mt="${esc(t)}">${esc(t)}</button>`).join("")}</div></div>
        <div class="maplegend">${Object.entries(REG).map(([k, v]) => `<span><i class="r-${k}"></i>${esc(gl(v))}</span>`).join("")}<span><i class="big"></i>Outpost / Seapost</span></div>
        <div class="mapwrap"><svg class="seamap" viewBox="-22 -22 812 812" role="img" aria-label="Grade do mapa">
          ${letters.map((l, i) => `<text x="${i * 30 + 15}" y="-8" class="gl">${l}</text>`).join("")}
          ${letters.map((_, i) => `<text x="-12" y="${i * 30 + 19}" class="gl">${i + 1}</text>`).join("")}
          ${letters.map((_, i) => `<line x1="${i * 30}" y1="0" x2="${i * 30}" y2="780"/><line x1="0" y1="${i * 30}" x2="780" y2="${i * 30}"/>`).join("")}
          <rect x="0" y="0" width="780" height="780" fill="none"/>
          ${dots}</svg>
          <div class="mapinfo" id="map-info"><span class="muted">Toque num ponto do mapa.</span></div></div>
        <div class="tablewrap"><table class="table" id="map-tab"><thead><tr><th>Local</th><th>Coordenada</th><th>Região</th><th>Tipo</th></tr></thead><tbody>
          ${L.slice().sort((a, b) => a.n.localeCompare(b.n)).map(x => `<tr data-q="${esc(norm(x.n + " " + gl(x.n) + " " + x.g + " " + x.t))}" data-t="${esc(x.t)}" id="mp-${esc(norm(x.n).replace(/[^a-z0-9]+/g, "-"))}">
            <td>${x.id ? `<a class="wl" href="#/w/${esc(x.id)}">${esc(gl(x.n))}</a>` : `<b>${esc(gl(x.n))}</b>`}</td><td><b>${esc(x.g)}</b></td><td>${esc(gl(REG[x.r] || x.r))}</td><td>${esc(x.t)}</td></tr>`).join("")}
        </tbody></table></div>
        <p class="sources">Fonte: <a href="${wikiUrl("Islands")}" target="_blank" rel="noopener">Islands</a> e <a href="${wikiUrl("Locations")}" target="_blank" rel="noopener">Locations</a> (seaofthieves.wiki.gg)</p>`;
    },

    notFound() {
      return `${crumbs([{ name: "Não encontrado" }])}<h1>Página não encontrada</h1>
        <p>Esse link não existe (ainda). Use a busca lá em cima ou volte ao <a class="wl" href="#/">início</a>.</p>`;
    }
  };

  function treasureTables() {
    const d = D();
    return `
      <div class="panel">
        <h2>Raridade (do menor pro maior)</h2>
        <ol class="tiers">${d.treasureTiers.map(t => `<li><b>${esc(t.name)}</b> <span class="muted">${esc(t.note)}</span></li>`).join("")}</ol>
      </div>
      <div class="panel">
        <div class="row-between"><h2>Valores de todos os tesouros</h2><a class="wl small" href="#/calculadora">🧮 calculadora de entrega →</a></div>
        ${treasureGrid("gold-hoarders")}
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
    const match = a => !q || norm([a.title, tt(a), a.pt, (a.aka || []).join(" "), plainRaw(a.summary)].join(" ")).includes(q);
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
      const t = norm(tt(a)) + " " + norm(a.title), p = norm(a.pt), k = norm((a.aka || []).join(" "));
      let score = 0;
      if (t.startsWith(q) || norm(a.title).startsWith(q) || p.startsWith(q)) score = 3;
      else if (t.includes(q) || p.includes(q) || k.includes(q)) score = 2;
      else if (norm(plainRaw(a.summary)).includes(q)) score = 1;
      if (score) res.push({ a, score });
    }
    for (const [id, t] of Object.entries(TOOLS)) if (norm(t.name).includes(q)) res.push({ tool: id, score: 4 });
    for (const [id, it] of Object.entries(D().passItems || {})) {
      if (norm(it.name).includes(q) || norm(it.pt).includes(q)) res.push({ reward: id, it, score: 1.5 });
    }
    for (const x of D().islandsDB || []) {
      if (x.id) continue; // já aparece como artigo
      const n = norm(x.n + " " + gl(x.n));
      if (n.includes(q) || norm(x.g) === q) res.push({ isl: x, score: n.startsWith(q) ? 1.6 : 1.1 });
    }
    for (const c of cmIndex().list) {
      const n = norm(c.n);
      if (n.startsWith(q)) res.push({ cm: c, score: 1.8 });
      else if (n.includes(q)) res.push({ cm: c, score: 1.2 });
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
        : r.isl
        ? `<a href="#/mapa/${encodeURIComponent(r.isl.n)}" class="${i ? "" : "first"}"><span class="qi">🗺️</span><span><b>${esc(gl(r.isl.n))}</b><small>${esc(r.isl.t)} · ${esc(r.isl.g)}</small></span></a>`
        : r.cm
        ? `<a href="#/cond/${esc(r.cm.id)}" class="${i ? "" : "first"}"><div class="thumb contain"><img src="${cimg(r.cm.id)}" alt="" loading="lazy" ${IMG_ERR}></div><span><b>${esc(r.cm.n)}</b><small>Condecoração · ${esc(gl((cgroup(r.cm.g) || {}).name || ""))}</small></span></a>`
        : `<a href="#/w/${esc(r.a.id)}" class="${i ? "" : "first"}">${thumb(r.a.img, r.a.imgFit)}<span><b>${esc(tt(r.a))}</b><small>${esc((cat(r.a.cat) || {}).name || "")}${subT(r.a) ? " · " + esc(subT(r.a)) : ""}</small></span></a>`).join("")
        : '<p class="muted">Nada encontrado.</p>';
      box.hidden = false;
    };
    input.addEventListener("input", draw);
    input.addEventListener("focus", draw);
    input.addEventListener("keydown", e => {
      if (e.key === "Enter" && results[0]) {
        const r0 = results[0];
        location.hash = r0.tool ? "#/" + r0.tool : r0.reward ? "#/temporada/" + r0.reward : r0.isl ? "#/mapa/" + encodeURIComponent(r0.isl.n) : r0.cm ? "#/cond/" + r0.cm.id : "#/w/" + r0.a.id;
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
    const inCm = route.view.startsWith("cond");
    const cmG = route.g || (route.id && comm(route.id) ? comm(route.id).g : null);
    const cur = inCm ? "condecoracoes" : route.cat || (route.art && (art(route.art) || {}).cat);
    const curSub = inCm ? cmG : route.sub || (route.art && (art(route.art) || {}).sub);
    const link = (h, txt, active, cls = "") => `<a href="${h}" class="${cls}${active ? " active" : ""}">${txt}</a>`;
    const subsOf = c => c.comms
      ? cmIndex().groups.map(g => link("#/cond/g/" + g.id, esc(gl(g.name)), curSub === g.id)).join("")
      : (c.subs || []).filter(s => inCat(c.id, s.id).length).map(s => link(`#/c/${c.id}/${s.id}`, esc(s.name), curSub === s.id)).join("");
    $("#side").innerHTML = `
      ${link("#/", "🧭 Início", route.view === "home")}
      ${favs().length ? `<div class="sidehead">Favoritos</div><div class="sidefav">${favList("")}</div>` : ""}
      <div class="sidehead">Ferramentas</div>
      ${Object.entries(TOOLS).map(([id, t]) => link("#/" + id, `${t.icon} ${esc(t.name)}`, route.view === id)).join("")}
      <div class="sidehead">Wiki</div>
      ${(D().categories || []).map(c => `
        ${link(catHref(c), `${c.icon} ${esc(c.name)} <span class="count">${catCount(c)}</span>`, cur === c.id && !curSub && (route.view === "category" || route.view === "cond"))}
        ${(c.subs || c.comms) && cur === c.id ? `<div class="subnav">${subsOf(c)}</div>` : ""}`).join("")}
      <div class="sidefoot">Dados e imagens: <a href="https://seaofthieves.wiki.gg" target="_blank" rel="noopener">seaofthieves.wiki.gg</a></div>`;
  }

  /* ---------- roteador ---------- */
  function parse() {
    const h = location.hash || "#/";
    if (!h.startsWith("#/")) return null; // hash antigo
    const [a, b, c, d, e] = h.slice(2).split("/").map(decodeURIComponent);
    if (!a) return { view: "home" };
    if (a === "c" && b === "condecoracoes") return c ? { view: "condGroup", g: c } : { view: "cond" };
    if (a === "cond") {
      if (!b) return { view: "cond" };
      if (b === "g") return { view: "condGroup", g: c };
      if (b === "s") return { view: "condSec", g: c, s: d, focus: e };
      return { view: "condItem", id: b };
    }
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
      : r.view === "cond" ? condViews.index()
      : r.view === "condGroup" ? condViews.group(r.g)
      : r.view === "condSec" ? condViews.section(r.g, r.s, r.focus)
      : r.view === "condItem" ? condViews.item(r.id)
      : (views[r.view] || views.notFound)();
    $("#view").innerHTML = html;
    document.body.dataset.view = r.view;
    renderSide(r);
    wire();
    const a = r.art && art(r.art), cm = r.id && comm(r.id), cg = r.g && cgroup(r.g);
    document.title = (a ? tt(a) : cm ? cm.n : cg ? gl((csec(cg, r.s) || cg).name) : r.view === "cond" ? "Condecorações"
      : r.cat && cat(r.cat) ? cat(r.cat).name : TOOLS[r.view] ? TOOLS[r.view].name : "Início") + " · Guia do Pirata";
    favStar();
    document.body.classList.remove("nav-open");
    if (keepScroll !== true) window.scrollTo(0, 0);
    if (r.arg && keepScroll !== true) setTimeout(() => goTo("rw-" + r.arg, true), 50); // #/temporada/<recompensa>
    if (r.focus && keepScroll !== true) setTimeout(() => goTo("cm-" + r.focus, true), 50); // voltar da condecoração para a seção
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
    // condecorações: filtro da página (esconde linhas/pastas) e busca geral no índice
    const cf = $("[data-cmfilter]", main), cbox = $("[data-cmbox]", main);
    if (cf && cbox) {
      cf.addEventListener("input", cmApply);
      main.querySelectorAll("[data-cmshow]").forEach(b => b.addEventListener("click", () => {
        main.querySelectorAll("[data-cmshow]").forEach(x => x.classList.toggle("active", x === b));
        cbox.dataset.show = b.dataset.cmshow;
        cmApply();
      }));
    }
    const glq = $("[data-glq]", main);
    if (glq) glq.addEventListener("input", () => {
      const q = norm(glq.value).trim();
      main.querySelectorAll("#gltab tbody tr").forEach(tr => { tr.hidden = !!q && !tr.dataset.q.includes(q); });
    });
    const cmq = $("#cm-q", main);
    if (cmq) cmq.addEventListener("input", () => {
      const q = norm(cmq.value).trim(), res = $("#cm-res", main);
      $("#cm-groups", main).hidden = q.length >= 2;
      if (q.length < 2) { res.innerHTML = ""; return; }
      const hits = cmIndex().list.filter(c => cmQ(c).includes(esc(q)));
      res.innerHTML = `<p class="muted small">${hits.length} encontrada${hits.length === 1 ? "" : "s"}${hits.length > 80 ? " (mostrando 80)" : ""}</p>` + cmRows(hits.slice(0, 80));
    });
    // tabela de tesouros: companhia (chips) ou busca em todas
    const tg = $(".tgrid", main), tq = $("[data-tgq]", main);
    if (tg && tq) {
      const apply = () => {
        const v = norm(tq.value).trim();
        tg.querySelectorAll("tbody tr").forEach(tr => { tr.hidden = v.length >= 2 ? !tr.dataset.q.includes(v) : tr.dataset.c !== tg.dataset.tg; });
      };
      tq.addEventListener("input", apply);
      main.querySelectorAll("[data-tgc]").forEach(b => b.addEventListener("click", () => {
        main.querySelectorAll("[data-tgc]").forEach(x => x.classList.toggle("active", x === b));
        tg.dataset.tg = b.dataset.tgc; tq.value = ""; apply();
      }));
    }
    if ($("#calc", main)) calcInit();
    if ($(".seamap", main)) mapInit();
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

  // filtro das listas de condecorações: texto + "Todas / Faltam / Feitas"
  function cmApply() {
    const main = $("#view"), cf = $("[data-cmfilter]", main), cbox = $("[data-cmbox]", main);
    if (!cf || !cbox) return;
    const q = norm(cf.value).trim(), show = cbox.dataset.show || "all";
    cbox.querySelectorAll("[data-q]").forEach(el => {
      const d = el.classList.contains("done");
      el.hidden = (!!q && !el.dataset.q.includes(q)) || (show === "todo" && d) || (show === "done" && !d);
    });
    cbox.querySelectorAll("h2.sect").forEach(h => { const l = h.nextElementSibling; h.hidden = !!l && ![...l.children].some(x => !x.hidden); });
  }
  function toggleDone(id) {
    const on = !isDone(id);
    setDone(id, on);
    const main = $("#view");
    main.querySelectorAll(`[data-cmdone="${CSS.escape(id)}"]`).forEach(b => b.setAttribute("aria-pressed", on));
    const row = document.getElementById("cm-" + id);
    if (row) row.classList.toggle("done", on);
    main.querySelectorAll(".cmprog").forEach(el => { el.outerHTML = cmProg(inSec(el.dataset.g, el.dataset.s), el.dataset.g, el.dataset.s, el.classList.contains("small")); });
    cmApply();
  }

  /* ---------- calculadora de entrega ---------- */
  const CALC_KEY = "sotguia.calc";
  function calcInit() {
    const main = $("#view");
    const st = Object.assign({ items: {}, co: "", grade: 1, ev: 1 }, load(CALC_KEY, {}));
    const mult = t => (st.co && (t.c === st.co || st.co === "reapers-bones") ? GRADES[st.grade - 1] : 1) * st.ev;
    const saveSt = () => save(CALC_KEY, st);
    function draw() {
      $("#calc-co", main).value = st.co;
      main.querySelectorAll("[data-grade]").forEach(b => { b.classList.toggle("active", Number(b.dataset.grade) === st.grade); b.disabled = !st.co; });
      main.querySelectorAll("[data-ev]").forEach(b => b.classList.toggle("active", Number(b.dataset.ev) === st.ev));
      const rows = Object.entries(st.items).map(([n, q]) => ({ t: tre(n), q })).filter(r => r.t && r.q > 0);
      let lo = 0, hi = 0, cnt = 0;
      const by = {};
      rows.forEach(({ t, q }) => { const m = mult(t); lo += t.v[0] * m * q; hi += (t.v[1] || t.v[0]) * m * q; cnt += q; by[t.c] = (by[t.c] || 0) + tmid(t) * m * q; });
      $("#calc-tot", main).innerHTML = `<div class="calcbig"><small>Total estimado</small><b>${gold(Math.round((lo + hi) / 2))}</b>
        <span class="muted small">${cnt} ${cnt === 1 ? "item" : "itens"} · faixa ${fmt(lo)}–${fmt(hi)}</span></div>
        ${Object.keys(by).length ? `<div class="calcby">${Object.entries(by).sort((a, b) => b[1] - a[1]).map(([c, v]) => `<span><b>${esc(coName(c))}</b> ${fmt(v)}</span>`).join("")}</div>` : ""}`;
      $("#calc-list", main).innerHTML = rows.length ? `<div class="tablewrap"><table class="table"><tbody>${rows.sort((a, b) => tmid(b.t) * b.q - tmid(a.t) * a.q).map(({ t, q }) => `
        <tr><td><b>${esc(gl(t.n))}</b><br><small class="muted">${esc(coName(t.c))}${mult(t) !== 1 ? ` · ×${String(mult(t)).replace(".", ",")}` : ""}</small></td>
        <td class="calcq"><button class="qbtn" data-qd="${esc(t.n)}" aria-label="Tirar um">−</button><b>${q}</b><button class="qbtn" data-qa="${esc(t.n)}" aria-label="Pôr mais um">+</button></td>
        <td class="num">${fmt(tmid(t) * mult(t) * q)}</td></tr>`).join("")}</tbody></table></div>` : '<p class="muted">Nada no navio ainda. Procure um tesouro acima.</p>';
    }
    function search() {
      const q = norm($("#calc-q", main).value).trim();
      const l = tdb().l.filter(t => !q ? ["Captain's Chest", "Marauder's Chest", "Seafarer's Chest", "Castaway's Chest", "Villainous Bounty Skull", "Hateful Bounty Skull", "Chest of Legends", "Reaper's Bounty", "Crate of Immaculate Diamonds", "Cradle of Virtue"].includes(t.n)
        : norm(t.n + " " + gl(t.n)).includes(q))
        .sort((x, y) => !q ? 0 : (norm(y.n).startsWith(q) || norm(gl(y.n)).startsWith(q)) - (norm(x.n).startsWith(q) || norm(gl(x.n)).startsWith(q))).slice(0, 14);
      $("#calc-res", main).innerHTML = l.map(t => `<button class="calcadd" data-qa="${esc(t.n)}"><span><b>${esc(gl(t.n))}</b><small>${esc(coName(t.c))} · ${t.v.length > 1 ? fmt(t.v[0]) + "–" + fmt(t.v[1]) : fmt(t.v[0])}</small></span><i>+</i></button>`).join("") || '<p class="muted">Nada encontrado.</p>';
    }
    $("#calc-co", main).addEventListener("change", e => { st.co = e.target.value; saveSt(); draw(); });
    $("#calc-q", main).addEventListener("input", search);
    main.querySelector("#calc").addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.grade) st.grade = Number(b.dataset.grade);
      else if (b.dataset.ev) st.ev = Number(b.dataset.ev);
      else if (b.dataset.qa) st.items[b.dataset.qa] = (st.items[b.dataset.qa] || 0) + 1;
      else if (b.dataset.qd) { st.items[b.dataset.qd] = (st.items[b.dataset.qd] || 0) - 1; if (st.items[b.dataset.qd] <= 0) delete st.items[b.dataset.qd]; }
      else if ("calcclear" in b.dataset) st.items = {};
      else return;
      saveSt(); draw();
    });
    search(); draw();
  }

  /* ---------- mapa: busca, filtro por tipo e ponto em destaque ---------- */
  function mapInit() {
    const main = $("#view"), L = D().islandsDB || [], q = $("#map-q", main);
    let type = "";
    const show = x => `<b>${esc(gl(x.n))}</b> · <b class="gold">${esc(x.g)}</b> · ${esc(x.t)}${x.id ? ` · <a class="wl" href="#/w/${esc(x.id)}">abrir página →</a>` : ""}`;
    function apply() {
      const v = norm(q.value).trim();
      main.querySelectorAll(".seamap .dot").forEach(a => {
        const x = L[a.dataset.i], hit = (!type || x.t === type) && (!v || norm(x.n + " " + gl(x.n) + " " + x.g).includes(v));
        a.classList.toggle("dim", !hit);
      });
      main.querySelectorAll("#map-tab tbody tr").forEach(tr => { tr.hidden = (type && tr.dataset.t !== type) || (v && !tr.dataset.q.includes(v)); });
    }
    q.addEventListener("input", apply);
    main.querySelectorAll("[data-mt]").forEach(b => b.addEventListener("click", () => {
      main.querySelectorAll("[data-mt]").forEach(x => x.classList.toggle("active", x === b)); type = b.dataset.mt; apply();
    }));
    main.querySelectorAll(".seamap .dot").forEach(a => a.addEventListener("click", e => {
      const x = L[a.dataset.i];
      main.querySelectorAll(".seamap .dot.on").forEach(d => d.classList.remove("on"));
      a.classList.add("on");
      $("#map-info", main).innerHTML = show(x);
      e.preventDefault(); // o toque mostra o nome; o link para a página fica no texto embaixo do mapa
    }));
    const r = parse();
    if (r && r.arg) { q.value = r.arg; apply(); const i = L.findIndex(x => x.n === r.arg); if (i >= 0) { $("#map-info", main).innerHTML = show(L[i]); main.querySelector(`.dot[data-i="${i}"]`).classList.add("on"); } }
  }

  /* ---------- favoritos: estrela ao lado do título de qualquer página ---------- */
  const FAV_KEY = "sotguia.favs";
  const favs = () => load(FAV_KEY, []);
  const isFav = h => favs().some(f => f.h === h);
  function toggleFav(h, t) {
    const l = favs(), i = l.findIndex(f => f.h === h);
    if (i >= 0) l.splice(i, 1); else l.push({ h, t });
    save(FAV_KEY, l);
    return i < 0;
  }
  function favStar() {
    const h1 = $("#view h1"), h = location.hash || "#/";
    if (!h1 || h === "#/" || document.body.dataset.view === "notFound" || $("#view .favbtn")) return;
    const t = document.title.replace(/ · Guia do Pirata$/, "");
    h1.insertAdjacentHTML("beforeend", ` <button class="favbtn" type="button" data-fav="${esc(h)}" data-favt="${esc(t)}" aria-pressed="${isFav(h)}" title="Favoritar esta página">★</button>`);
  }
  const favList = cls => favs().map(f => `<a class="${cls}" href="${esc(f.h)}">⭐ ${esc(f.t)}</a>`).join("");

  /* ---------- modo compacto (para a janela pequena do overlay da Steam) ---------- */
  const COMPACT_KEY = "sotguia.compact";
  function setCompact(on) {
    document.body.classList.toggle("compact", on);
    const b = $("#compact");
    if (b) { b.setAttribute("aria-pressed", on); b.title = on ? "Sair do modo compacto" : "Modo compacto (bom para o overlay)"; }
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
    setCompact(load(COMPACT_KEY, false));
    $("#compact").addEventListener("click", () => { const on = !document.body.classList.contains("compact"); save(COMPACT_KEY, on); setCompact(on); });
    $("#view").addEventListener("click", e => {
      const d = e.target.closest("[data-cmdone]");
      if (d) { e.preventDefault(); toggleDone(d.dataset.cmdone); return; }
      const f = e.target.closest("[data-fav]");
      if (f) { f.setAttribute("aria-pressed", toggleFav(f.dataset.fav, f.dataset.favt)); renderSide(parse() || { view: "home" }); }
    });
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
    if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
    checkBuild();
    setInterval(checkBuild, 10 * 60000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) checkBuild(); });
    $("#newver-go").addEventListener("click", () => location.reload());
  }

  // versão nova publicada? (version.json sem cache) -> mostra a faixa "Atualizar agora"
  let builtAt = Date.now();
  function checkBuild() {
    fetch("version.json?t=" + Date.now(), { cache: "no-store" }).then(r => r.ok ? r.json() : null).then(v => {
      if (!v || !v.build || v.build === window.SOT_BUILD) return;
      // logo depois de abrir, recarrega sozinho; com o site já em uso, só avisa
      if (Date.now() - builtAt < 8000 && !sessionStorageGet("sotguia.reloaded")) { sessionStorageSet("sotguia.reloaded", v.build); location.reload(); return; }
      $("#newver").hidden = false;
    }).catch(() => { /* sem internet: segue com o que tem */ });
  }
  function sessionStorageGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sessionStorageSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* ignora */ } }

  document.addEventListener("DOMContentLoaded", init);
})();

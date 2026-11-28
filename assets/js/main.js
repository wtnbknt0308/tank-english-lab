(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- LINE links ---------- */
  const lineReady = !SITE.lineUrl.includes("REPLACE_WITH");

  /* ---------- note profile links ---------- */
  if (SITE.noteUrl) document.querySelectorAll(".js-note").forEach((a) => {
    a.href = SITE.noteUrl; a.target = "_blank"; a.rel = "noopener"; a.hidden = false;
  });
  document.querySelectorAll(".js-line").forEach((a) => {
    a.href = lineReady ? SITE.lineUrl : "#line";
    if (lineReady) { a.target = "_blank"; a.rel = "noopener"; }
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = $(".menu-btn"), nav = $(".nav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A") nav.classList.remove("open"); });

  /* ---------- Category tiles ---------- */
  const tiles = [
    ...Object.entries(CATEGORIES).map(([k, c]) => ({ ...c, href: "#posts", cat: k })),
    { label: "自作アプリ", en: "Apps", icon: "🧪", href: "#apps" },
    { label: "学活ロードマップ", en: "Homeroom", icon: "📅", href: "#homeroom" },
  ];
  $("#tiles").innerHTML = tiles.map((t) => `
    <a class="tile" href="${t.href}" ${t.cat ? `data-cat="${t.cat}"` : ""}>
      <span class="tile-icon bubble-icon">${t.icon}</span>
      <span class="tile-label">${esc(t.label)}</span>
      <span class="tile-en">${esc(t.en)}</span>
    </a>`).join("");

  /* ---------- Posts ---------- */
  let currentCat = "all", query = "";
  const filters = [["all", { label: "すべて", icon: "✨" }], ...Object.entries(CATEGORIES)];
  $("#filters").innerHTML = filters.map(([k, c]) =>
    `<button role="tab" class="chip" data-cat="${k}" aria-selected="${k === "all"}">${c.icon} ${esc(c.label)}</button>`).join("");

  const sorted = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
  function renderPosts() {
    const q = query.trim().toLowerCase();
    const list = sorted.filter((p) =>
      (currentCat === "all" || p.cat === currentCat) &&
      (!q || [p.title, p.summary, p.grade, ...(p.tags || [])].join(" ").toLowerCase().includes(q)));
    $("#postGrid").innerHTML = list.map((p) => {
      const c = CATEGORIES[p.cat];
      const attrs = p.note
        ? `href="${esc(p.note)}" target="_blank" rel="noopener"`
        : `type="button" data-id="${p.id}"`;
      const tag = p.note ? "a" : "button";
      return `<${tag} class="post-card cat-${p.cat}" ${attrs}>
        <span class="post-meta"><span class="badge">${c.icon} ${esc(c.label)}</span><span>${esc(p.grade)}</span><time>${p.date.replaceAll("-", ".")}</time></span>
        <span class="post-title">${esc(p.title)}</span>
        <span class="post-summary">${esc(p.summary)}</span>
        <span class="tags">${(p.tags || []).map((t) => `<span>#${esc(t)}</span>`).join("")}</span>
        <span class="post-go">${p.note ? "noteで読む・コメントする ↗" : "続きを読む →"}</span>
      </${tag}>`;
    }).join("");
    $("#empty").hidden = list.length > 0;
  }
  function setCat(cat) {
    currentCat = cat;
    document.querySelectorAll("#filters .chip").forEach((b) => b.setAttribute("aria-selected", b.dataset.cat === cat));
    renderPosts();
  }
  $("#filters").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) setCat(b.dataset.cat); });
  $("#tiles").addEventListener("click", (e) => { const t = e.target.closest("[data-cat]"); if (t) setCat(t.dataset.cat); });
  $("#search").addEventListener("input", (e) => { query = e.target.value; renderPosts(); });
  renderPosts();

  /* ---------- Modal ---------- */
  const modal = $("#postModal");
  function openPost(id) {
    const p = POSTS.find((x) => x.id === id); if (!p) return;
    if (p.note) { location.href = p.note; return; }
    const c = CATEGORIES[p.cat];
    $("#modalBody").innerHTML = `
      <p class="post-meta"><span class="badge">${c.icon} ${esc(c.label)}</span><span>${esc(p.grade)}</span><time>${p.date.replaceAll("-", ".")}</time></p>
      <h3 class="modal-title">${esc(p.title)}</h3>
      <div class="prose">${p.body}</div>
      <p class="tags">${(p.tags || []).map((t) => `<span>#${esc(t)}</span>`).join("")}</p>
      <div class="modal-line">この実践への意見・改善案をください → <a class="js-line-m" href="${lineReady ? SITE.lineUrl : "#line"}" ${lineReady ? 'target="_blank" rel="noopener"' : ""}>💬 ${esc(SITE.lineName)}</a></div>`;
    modal.showModal();
    history.replaceState(null, "", "#post/" + id);
  }
  $("#postGrid").addEventListener("click", (e) => { const b = e.target.closest(".post-card[data-id]"); if (b) openPost(b.dataset.id); });
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest(".modal-close") || e.target.closest(".js-line-m[href='#line']")) modal.close(); });
  modal.addEventListener("close", () => { if (location.hash.startsWith("#post/")) history.replaceState(null, "", "#posts"); });
  if (location.hash.startsWith("#post/")) openPost(location.hash.slice(6));

  /* ---------- Apps ---------- */
  $("#appGrid").innerHTML = APPS.map((a) => `
    <a class="app-card" href="${encodeURI(a.file)}" target="_blank" rel="noopener">
      <span class="app-icon bubble-icon">${a.icon}</span>
      <span class="app-for">${esc(a.for)}</span>
      <span class="app-name">${esc(a.name)}</span>
      <span class="app-desc">${esc(a.desc)}</span>
      <span class="app-open">開く ↗</span>
    </a>`).join("");

  /* ---------- Roadmap ---------- */
  const MONTH_ORDER = [4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3];
  const now = new Date();
  let year = 1, month = now.getMonth() + 1;
  $("#yearTabs").innerHTML = Object.entries(ROADMAP).map(([y, d]) =>
    `<button role="tab" class="year-tab" data-y="${y}">${d.label}<small>${(y - 1) * 12 + 1}〜${y * 12}ヶ月目</small></button>`).join("");

  function renderRoadmap() {
    const Y = ROADMAP[year];
    document.querySelectorAll(".year-tab").forEach((b) => b.setAttribute("aria-selected", +b.dataset.y === year));
    $("#yearMotto").textContent = `${Y.label}のテーマ：${Y.motto}`;
    $("#monthStrip").innerHTML = MONTH_ORDER.map((m, i) => `
      <button role="tab" class="month ${m === month ? "on" : ""} ${m === now.getMonth() + 1 ? "now" : ""}" data-m="${m}" aria-selected="${m === month}">
        <span class="m-num">${m}月</span><span class="m-idx">${(year - 1) * 12 + i + 1}</span>
      </button>`).join("");
    const M = Y.months[month], idx = (year - 1) * 12 + MONTH_ORDER.indexOf(month) + 1;
    $("#monthDetail").innerHTML = `
      <div class="md-head"><span class="md-count">${idx}<small>/36</small></span>
        <div><p class="md-label">${Y.label} ${month}月</p><h4>${esc(M.theme)}</h4></div></div>
      <ul class="checks dark">${M.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      <div class="progress"><span style="width:${(idx / 36) * 100}%"></span></div>`;
  }
  $("#yearTabs").addEventListener("click", (e) => { const b = e.target.closest(".year-tab"); if (b) { year = +b.dataset.y; renderRoadmap(); } });
  $("#monthStrip").addEventListener("click", (e) => { const b = e.target.closest(".month"); if (b) { month = +b.dataset.m; renderRoadmap(); } });
  renderRoadmap();

  /* ---------- Seasons ---------- */
  $("#seasonGrid").innerHTML = SEASONS.map((s) => `
    <div class="season"><p class="season-head"><span>${s.icon}</span>${esc(s.name)}<small>${esc(s.months)}</small></p>
    <ul>${s.keys.map((k) => `<li>${esc(k)}</li>`).join("")}</ul></div>`).join("");

  /* ---------- Events ---------- */
  const col = (t, cls, arr) => `<div class="phase ${cls}"><p class="phase-t">${t}</p><ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
  $("#eventList").innerHTML = EVENTS.map((ev, i) => `
    <details class="event" ${i === 0 ? "open" : ""}>
      <summary><span>${ev.icon}</span>${esc(ev.name)}</summary>
      <div class="phases">${col("事前", "p1", ev.before)}${col("直前", "p2", ev.just)}${col("事後", "p3", ev.after)}</div>
    </details>`).join("");

  $("#year").textContent = now.getFullYear();
})();

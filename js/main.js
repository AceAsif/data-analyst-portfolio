// Builds the page from data/projects.js. You normally only edit that data file.
{
  const S = window.SITE, P = window.PROJECTS, J = window.JOBS, E = window.EDUCATION;
  // Templates live in js/render.js so scripts/build-static.mjs can write the same HTML into index.html
  const { esc, fmt, kpis, card, job, skill, edu } = window.RENDER;
  const $ = id => document.getElementById(id);

  // ---- Profile photo: show initials if the photo file is missing ----
  const img = $("photo");
  img.src = S.photo;
  img.addEventListener("error", () => { img.style.display = "none"; });
  $("resumeLink").href = S.resume;

  // ---- Key indicators ----
  $("kpis").innerHTML = kpis(P, J);

  // ---- Career Gantt chart ----
  const toNum = ym => { const [y, m] = ym.split("-").map(Number); return y + (m - 1) / 12; };
  const nowD = new Date(), now = nowD.getFullYear() + nowD.getMonth() / 12;
  const start = 2019, end = Math.ceil(now + 0.1);
  const pct = v => ((v - start) / (end - start)) * 100;
  const rows = [...J].reverse().map((j, i) => {
    const a = toNum(j.from), b = j.to ? toNum(j.to) + 1 / 12 : now;
    const cls = !j.to ? "now" : j.org === "Hydro Tasmania" ? "hydro" : "";
    const when = `${fmt(j.from)} – ${j.to ? fmt(j.to) : "now"}`;
    return `<div class="g-row"><div class="g-label">${esc(j.role)}<small>${esc(j.org)}</small></div>
      <div class="g-track"><div class="g-bar ${cls}" style="--i:${i};left:${pct(a)}%;width:${pct(b) - pct(a)}%" title="${esc(when)}"></div></div></div>`;
  }).join("");
  let ticks = "";
  for (let y = Math.ceil(start); y <= end; y++) ticks += `<span style="left:${pct(y)}%">${y}</span>`;
  $("gantt").innerHTML = rows +
    `<div class="g-row"><div></div><div class="g-axis">${ticks}</div></div>` +
    `<div class="g-legend"><span><i></i>Other employers</span><span><i class="hydro"></i>Hydro Tasmania</span><span><i class="now"></i>Current role</span></div>`;

  // Bars grow once the chart scrolls into view (skipped for reduced motion)
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && "IntersectionObserver" in window) {
    const g = $("gantt"); g.classList.add("anim");
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { g.classList.add("go"); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(g);
  }

  // ---- Project filter chips + cards ----
  const FILTERS = ["All", "R", "Python", "SQL", "Power BI", "Statistics", "GitHub Actions", "Flutter"];
  let active = "All";
  try { active = localStorage.getItem("filter") || "All"; } catch (e) {}
  if (!FILTERS.includes(active)) active = "All";
  // Status groups use the status field in data/projects.js
  const STATUSES = { "Any status": null, "Live": ["live", "running"], "Complete": ["complete"], "In progress": ["progress", "planned"] };
  let status = "Any status";
  // Search: every typed word must appear somewhere in the project's text
  let words = [];
  const text = p => [p.title, p.summary, p.problem, p.data, p.method, p.findings, p.statusText, ...p.tools].join(" ").toLowerCase();
  const toWords = v => v.toLowerCase().split(/\s+/).filter(Boolean);
  // Status and search live in the address (?status=in-progress&q=python) so a filtered view can be shared
  const urlKey = s => s.toLowerCase().replace(/ /g, "-");
  const params = new URLSearchParams(location.search);
  status = Object.keys(STATUSES).find(k => STATUSES[k] && urlKey(k) === params.get("status")) || status;
  $("q").value = params.get("q") || ""; words = toWords($("q").value);
  const saveUrl = () => {
    const u = new URL(location.href);
    STATUSES[status] ? u.searchParams.set("status", urlKey(status)) : u.searchParams.delete("status");
    $("q").value.trim() ? u.searchParams.set("q", $("q").value.trim()) : u.searchParams.delete("q");
    history.replaceState(null, "", u);
  };

  const chips = list => list.map(f => `<button class="chip" type="button" data-f="${esc(f)}">${esc(f)}</button>`).join("");
  $("chips").innerHTML = chips(FILTERS);
  $("statusChips").innerHTML = chips(Object.keys(STATUSES));
  $("chips").hidden = $("statusChips").hidden = false; // empty rows stay hidden without JavaScript
  const render = () => {
    // Only flip aria-pressed so the pressed button keeps keyboard focus
    $("chips").querySelectorAll(".chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === active));
    $("statusChips").querySelectorAll(".chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === status));
    const list = P.filter(p => (active === "All" || p.tools.some(t => t === active || (active === "SQL" && t === "SQL Server")))
      && (!STATUSES[status] || STATUSES[status].includes(p.status))
      && words.every(w => text(p).includes(w)));
    $("count").textContent = `Showing ${list.length} of ${P.length} projects` + (active === "All" ? "" : ` using ${active}`)
      + (STATUSES[status] ? ` (${status.toLowerCase()})` : "") + (words.length ? ` matching "${$("q").value.trim()}"` : "");
    $("cards").innerHTML = list.length ? list.map(card).join("") : `<p class="empty">No projects match this filter yet.</p>`;
  };
  $("chips").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    active = b.dataset.f;
    try { localStorage.setItem("filter", active); } catch (e) {}
    render();
  });
  $("statusChips").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    status = b.dataset.f; render(); saveUrl();
  });
  $("searchBox").hidden = false;
  $("q").addEventListener("input", e => { words = toWords(e.target.value); render(); saveUrl(); });
  render();

  // ---- Shareable project links: #project-id opens that case study ----
  const openFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!P.some(p => p.id === id)) return;
    if (!document.getElementById(id)) { active = "All"; status = "Any status"; words = []; $("q").value = ""; render(); saveUrl(); }
    const c = document.getElementById(id);
    c.querySelector("details").open = true;
    c.scrollIntoView({ block: "start" });
  };
  addEventListener("hashchange", openFromHash);
  openFromHash();

  // ---- Experience ----
  $("jobs").innerHTML = J.map(job).join("");

  // ---- Skills with evidence ----
  $("skillRows").innerHTML = window.SKILLS.map(skill).join("");
  $("edu").innerHTML = E.map(edu).join("");

  // ---- Contact ----
  $("email").textContent = S.email; $("email").href = "mailto:" + S.email;
  $("linkedin").href = S.linkedin; $("github").href = S.github;

  // ---- Hero: messy dots gather into a bar chart ----
  const cv = $("heroCanvas"), ctx = cv.getContext("2d"), phaseEl = $("phase"), replay = $("replay");
  const LABELS = ["Messy data, scattered", "Cleaning and validating…", "From scattered data to a clean report"];
  const VALS = [18, 26, 24, 40, 52, 63, 78, 92], YEARS = ["2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"];
  let W = 0, H = 0, base = 0, pts = [], col = [], elapsed = 0, last = 0, raf = 0, onScreen = true, phase = -1;
  let mouse = { x: -999, y: -999 };
  const readColors = () => { const s = getComputedStyle(document.documentElement); col = ["--blue", "--blue-2", "--amber", "--muted", "--body"].map(v => s.getPropertyValue(v).trim()); };
  const setup = () => {
    const d = devicePixelRatio || 1; W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return;
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const n = W < 500 ? 900 : 1600, bw = W / VALS.length, gap = bw * 0.22, total = VALS.reduce((a, b) => a + b, 0);
    base = H - 30; pts = [];
    VALS.forEach((v, i) => {
      const k = Math.round(n * v / total), h = (H - 70) * v / 100, x0 = i * bw + gap / 2, w = bw - gap;
      for (let j = 0; j < k; j++) pts.push({ tx: x0 + Math.random() * w, ty: base - Math.random() * h, x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 1.2, vy: (Math.random() - 0.5) * 1.2, c: i === VALS.length - 1 ? 2 : Math.random() < 0.5 ? 0 : 1 });
    });
    elapsed = 0;
  };
  const draw = () => {
    const m = reduced ? 1 : Math.min(1, Math.max(0, (elapsed - 2.2) / 2.2)), e = m < 0.5 ? 4 * m * m * m : 1 - Math.pow(-2 * m + 2, 3) / 2;
    const ph = m <= 0 ? 0 : m < 1 ? 1 : 2;
    if (ph !== phase) { phase = ph; phaseEl.textContent = LABELS[ph]; }
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      if (!reduced) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
      let x = p.x + (p.tx - p.x) * e, y = p.y + (p.ty - p.y) * e;
      const dx = x - mouse.x, dy = y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 6400) { const f = (6400 - d2) / 6400 * 26, dd = Math.sqrt(d2) || 1; x += dx / dd * f; y += dy / dd * f; }
      ctx.fillStyle = col[p.c]; ctx.globalAlpha = 0.55 + 0.45 * e; ctx.fillRect(x, y, 2, 2);
    }
    ctx.globalAlpha = 1;
    if (e > 0.95) {
      ctx.strokeStyle = col[3]; ctx.beginPath(); ctx.moveTo(0, base + 6); ctx.lineTo(W, base + 6); ctx.stroke();
      ctx.fillStyle = col[4]; ctx.font = "13px 'Public Sans', sans-serif"; ctx.textAlign = "center";
      const bw = W / YEARS.length; YEARS.forEach((y, i) => ctx.fillText(y, i * bw + bw / 2, H - 8));
    }
  };
  const tick = now => { elapsed += Math.min(now - last, 50) / 1000; last = now; draw(); raf = onScreen ? requestAnimationFrame(tick) : 0; };
  const run = () => { if (!raf && !reduced && onScreen) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  readColors();
  new ResizeObserver(() => { setup(); reduced ? draw() : run(); }).observe(cv);

  // ---- Theme toggle: dark by default, light remembered in localStorage ----
  const root = document.documentElement, themeBtn = $("themeBtn");
  const label = () => themeBtn.setAttribute("aria-label", root.dataset.theme === "light" ? "Switch to dark theme" : "Switch to light theme");
  themeBtn.hidden = false; label();
  themeBtn.addEventListener("click", () => {
    const light = root.dataset.theme !== "light";
    if (light) root.dataset.theme = "light"; else delete root.dataset.theme;
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
    label(); readColors(); draw();
  });

  // ---- Print: light colours and every case study open, restored afterwards ----
  let printState = null;
  addEventListener("beforeprint", () => {
    const shut = [...document.querySelectorAll("details:not([open])")];
    printState = { theme: root.dataset.theme, shut };
    root.dataset.theme = "light"; shut.forEach(d => d.open = true);
  });
  addEventListener("afterprint", () => {
    if (!printState) return;
    if (printState.theme) root.dataset.theme = printState.theme; else delete root.dataset.theme;
    printState.shut.forEach(d => d.open = false); printState = null;
  });
  // ---- Back-to-top button: shown once the hero is off-screen ----
  const toTop = $("toTop");
  new IntersectionObserver(es => { toTop.hidden = es[0].isIntersecting; }).observe($("summary"));
  // ---- Nav: mark the section currently in view ----
  const navLinks = [...document.querySelectorAll("#siteNav a")];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(a => a.setAttribute("aria-current", String(a.hash === "#" + e.target.id)));
  }), { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach(a => { const s = document.querySelector(a.hash); if (s) spy.observe(s); });

  // ---- Phone menu: one button opens the section links ----
  const top = document.querySelector(".top"), menuBtn = $("menuBtn");
  const setMenu = open => {
    top.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menuBtn.hidden = false;
  menuBtn.addEventListener("click", () => setMenu(!top.classList.contains("open")));
  $("siteNav").addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && top.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });
  if (!reduced) {
    // Pause the loop while the hero is off-screen
    new IntersectionObserver(es => { onScreen = es[0].isIntersecting; run(); }).observe(cv);
    cv.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
    cv.addEventListener("pointerleave", () => { mouse = { x: -999, y: -999 }; });
    replay.hidden = false;
    replay.addEventListener("click", () => { setup(); run(); });
  }
}

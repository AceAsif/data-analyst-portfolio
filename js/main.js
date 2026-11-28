// Builds the page from data/projects.js. You normally only edit that data file.
{
  const S = window.SITE, P = window.PROJECTS, J = window.JOBS, E = window.EDUCATION;

  // Escape text before putting it into HTML (safe even if data has < or &)
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const $ = id => document.getElementById(id);

  // ---- Profile photo: show initials if the photo file is missing ----
  const img = $("photo");
  img.src = S.photo;
  img.addEventListener("error", () => { img.style.display = "none"; });
  $("resumeLink").href = S.resume;

  // ---- Key indicators ----
  const hydroRoles = J.filter(j => j.org === "Hydro Tasmania").length;
  const live = P.filter(p => p.status === "live").length;
  const kpis = [
    ["4+", "years in IT and data roles"],
    [P.length, "portfolio projects"],
    [live, "apps live and in use"],
    [hydroRoles, "roles at Hydro Tasmania"]
  ];
  $("kpis").innerHTML = kpis.map(([n, t]) => `<div class="kpi"><b>${esc(n)}</b><span>${esc(t)}</span></div>`).join("");

  // ---- Career Gantt chart ----
  const toNum = ym => { const [y, m] = ym.split("-").map(Number); return y + (m - 1) / 12; };
  const nowD = new Date(), now = nowD.getFullYear() + nowD.getMonth() / 12;
  const start = 2019.5, end = Math.ceil(now + 0.1);
  const pct = v => ((v - start) / (end - start)) * 100;
  const fmt = ym => new Date(ym + "-01").toLocaleDateString("en-AU", { month: "short", year: "numeric" });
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

  const card = p => `
    <article class="card" id="${esc(p.id)}">
      <span class="status ${esc(p.status)}">${esc(p.statusText)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <ul class="tags">${p.tools.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <details>
        <summary>Read the case study</summary>
        <dl>
          <dt>Problem</dt><dd>${esc(p.problem)}</dd>
          <dt>Data</dt><dd>${esc(p.data)}</dd>
          <dt>Method</dt><dd>${esc(p.method)}</dd>
          <dt>Findings</dt><dd>${esc(p.findings)}</dd>
        </dl>
      </details>
      ${p.links.length ? `<div class="links">${p.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>` : ""}
    </article>`;

  const render = () => {
    $("chips").innerHTML = FILTERS.map(f =>
      `<button class="chip" type="button" data-f="${esc(f)}" aria-pressed="${f === active}">${esc(f)}</button>`).join("");
    const list = active === "All" ? P : P.filter(p => p.tools.some(t => t === active || (active === "SQL" && t === "SQL Server")));
    $("cards").innerHTML = list.length ? list.map(card).join("") : `<p class="empty">No projects with this tool yet.</p>`;
  };
  $("chips").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    active = b.dataset.f;
    try { localStorage.setItem("filter", active); } catch (e) {}
    render();
  });
  render();

  // ---- Experience ----
  $("jobs").innerHTML = J.map(j => `
    <li class="job">
      <time>${esc(fmt(j.from))} – ${esc(j.to ? fmt(j.to) : "Present")}</time>
      <div><h3>${esc(j.role)}</h3><p class="org">${esc(j.org)}</p>
      <ul>${j.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
    </li>`).join("");

  // ---- Skills with evidence ----
  const SKILLS = [
    ["SQL", "Snowflake and SAP HANA pipelines (Hydro Tasmania), MySQL (trading software), SQLite snapshots (dividend screener)"],
    ["R", "Flight price analysis, hydro generation and spot price analysis, hotel data at Federal Group"],
    ["Python", "Snowflake extracts, weather data at Monash, flight tracker, Bank Insights, budget assistant"],
    ["Power BI", "Capex/Opex reports, SAP and Changepoint reconciliation, Databricks hotel dashboards"],
    ["Excel", "Contractor and vendor registers, timesheet analysis, Power Query merging of 500+ files"],
    ["Data quality", "Leave data reconciliation, CMDB data quality dashboards, Bureau of Meteorology data checks"],
    ["Automation", "Matillion, Azure Data Factory, Logic Apps, GitHub Actions scheduled jobs"],
    ["Stakeholders", "Business cases and requirements, Scrum Master, central contact for SAP contractors and vendors"],
    ["Also", "ServiceNow, SAP, Azure, AWS (Cloud Practitioner), Flutter, React, Firebase"]
  ];
  $("skillRows").innerHTML = SKILLS.map(([s, w]) => `<tr><td data-l="Skill">${esc(s)}</td><td data-l="Evidence">${esc(w)}</td></tr>`).join("");
  $("edu").innerHTML = E.map(x => `<li><strong>${esc(x.title)}</strong>, ${esc(x.org)} (${esc(x.when)})</li>`).join("");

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
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { readColors(); if (reduced) draw(); });
  if (!reduced) {
    // Pause the loop while the hero is off-screen
    new IntersectionObserver(es => { onScreen = es[0].isIntersecting; run(); }).observe(cv);
    cv.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
    cv.addEventListener("pointerleave", () => { mouse = { x: -999, y: -999 }; });
    replay.hidden = false;
    replay.addEventListener("click", () => { setup(); run(); });
  }
}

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
  const rows = [...J].reverse().map(j => {
    const a = toNum(j.from), b = j.to ? toNum(j.to) + 1 / 12 : now;
    const cls = !j.to ? "now" : j.org === "Hydro Tasmania" ? "hydro" : "";
    const when = `${fmt(j.from)} – ${j.to ? fmt(j.to) : "now"}`;
    return `<div class="g-row"><div class="g-label">${esc(j.role)}<small>${esc(j.org)}</small></div>
      <div class="g-track"><div class="g-bar ${cls}" style="left:${pct(a)}%;width:${pct(b) - pct(a)}%" title="${esc(when)}"></div></div></div>`;
  }).join("");
  let ticks = "";
  for (let y = Math.ceil(start); y <= end; y++) ticks += `<span style="left:${pct(y)}%">${y}</span>`;
  $("gantt").innerHTML = rows +
    `<div class="g-row"><div></div><div class="g-axis">${ticks}</div></div>` +
    `<div class="g-legend"><span><i style="background:var(--teal-2)"></i>Other employers</span><span><i class="g-bar hydro" style="position:static"></i>Hydro Tasmania</span><span><i style="background:var(--accent)"></i>Current role</span></div>`;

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
}

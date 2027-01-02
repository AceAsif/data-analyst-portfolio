// HTML templates shared by the browser (js/main.js) and the static build (scripts/build-static.mjs).
// Pure string functions: no DOM, so Node can run them too.
(function (root) {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const fmt = ym => new Date(ym + "-01T00:00:00Z").toLocaleDateString("en-AU", { month: "short", year: "numeric", timeZone: "UTC" });

  const kpis = (P, J) => [
    ["4+", "years in IT and data roles"],
    [P.length, "portfolio projects"],
    [P.filter(p => p.status === "live").length, "apps live and in use"],
    [J.filter(j => j.org === "Hydro Tasmania").length, "roles at Hydro Tasmania"]
  ].map(([n, t]) => `<div class="kpi"><b>${esc(n)}</b><span>${esc(t)}</span></div>`).join("");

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
      <div class="links">${p.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}<a class="permalink" href="#${esc(p.id)}" aria-label="Link to this project: ${esc(p.title)}">Link to this project</a></div>
    </article>`;

  const job = j => `
    <li class="job">
      <time>${esc(fmt(j.from))} to ${esc(j.to ? fmt(j.to) : "Present")}</time>
      <div><h3>${esc(j.role)}</h3><p class="org">${esc(j.org)}</p>
      <ul>${j.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
    </li>`;

  const skill = ([s, w]) => `<tr><td data-l="Skill">${esc(s)}</td><td data-l="Evidence">${esc(w)}</td></tr>`;
  const edu = x => `<li><strong>${esc(x.title)}</strong>, ${esc(x.org)} (${esc(x.when)})</li>`;

  // Every tool named in the projects, most used first (ties in A-Z order)
  const tools = P => {
    const n = {};
    P.forEach(p => p.tools.forEach(t => { n[t] = (n[t] || 0) + 1; }));
    return Object.keys(n).sort((a, b) => n[b] - n[a] || a.localeCompare(b))
      .map(t => `<li>${esc(t)} <small>${n[t]} ${n[t] === 1 ? "project" : "projects"}</small></li>`).join("");
  };

  root.RENDER = { esc, fmt, kpis, card, job, skill, edu, tools };
})(typeof window !== "undefined" ? window : globalThis);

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
      <div class="links">${p.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}<a href="projects/${esc(p.id)}.html">Case study page</a><a class="permalink" href="#${esc(p.id)}" aria-label="Link to this project: ${esc(p.title)}">Link to this project</a></div>
    </article>`;

  const job = j => `
    <li class="job">
      <time>${esc(fmt(j.from))} to ${esc(j.to ? fmt(j.to) : "Present")}</time>
      <div><h3>${esc(j.role)}</h3><p class="org">${esc(j.org)}</p>
      <ul>${j.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
    </li>`;

  const skill = ([s, w]) => `<tr><td data-l="Skill">${esc(s)}</td><td data-l="Evidence">${esc(w)}</td></tr>`;
  const edu = x => `<li><strong>${esc(x.title)}</strong>, ${esc(x.org)} (${esc(x.when)})</li>`;

  // One stand-alone page per project, written to projects/<id>.html by scripts/build-static.mjs
  const LIVE = "https://aceasif.github.io/data-analyst-portfolio/";
  const page = (p, S) => `<!DOCTYPE html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}</script>
<title>${esc(p.title)} | ${esc(S.name)}</title>
<meta name="description" content="${esc(p.summary)}">
<link rel="canonical" href="${LIVE}projects/${esc(p.id)}.html">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.summary)}">
<meta property="og:url" content="${LIVE}projects/${esc(p.id)}.html">
<meta property="og:image" content="${LIVE}assets/images/og/${esc(p.id)}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/style.css">
</head>
<body>
<main class="band case" id="main">
  <p><a href="../#${esc(p.id)}">← Back to all projects</a></p>
  <span class="status ${esc(p.status)}">${esc(p.statusText)}</span>
  <h1>${esc(p.title)}</h1>
  <p class="lead">${esc(p.summary)}</p>
  <ul class="tags">${p.tools.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
  <h2>Problem</h2><p>${esc(p.problem)}</p>
  <h2>Data</h2><p>${esc(p.data)}</p>
  <h2>Method</h2><p>${esc(p.method)}</p>
  <h2>Findings</h2><p>${esc(p.findings)}</p>
  <div class="links">${p.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>
</main>
<footer class="foot"><p>By ${esc(S.name)}. <a href="../">See the whole portfolio</a></p></footer>
</body>
</html>
`;

  root.RENDER = { esc, fmt, kpis, card, job, skill, edu, page };
})(typeof window !== "undefined" ? window : globalThis);

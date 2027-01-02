// In-browser SQL demo: loads SQLite (sql.js, about 700 KB) only when the visitor asks for it,
// and fills two tables from data/projects.js. Queries never leave the browser.
{
  const $ = id => document.getElementById(id), { esc } = window.RENDER;
  const CDN = "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/";
  let db = null, loading = false;
  $("sqlDemo").hidden = false;

  const loadScript = () => new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = CDN + "sql-wasm.js";
    s.integrity = "sha384-8D3Rsfo535FqoC1pHCCQMrNf75UgzyoG/HQm9zOzITRrz3QKzecc2E7JXKGCXoWu";
    s.crossOrigin = "anonymous";
    s.onload = ok; s.onerror = () => fail(new Error("could not download sql.js"));
    document.head.append(s);
  });

  $("sqlLoad").addEventListener("click", async () => {
    const btn = $("sqlLoad");
    if (loading) return; // clicks while it downloads do nothing; the site avoids disabled buttons
    loading = true; $("sqlMsg").textContent = "Loading SQLite…";
    try {
      await loadScript();
      // sql.js does not always reject when the .wasm download fails, so give up after 20 s
      const SQL = await Promise.race([window.initSqlJs({ locateFile: f => CDN + f }),
        new Promise((_, no) => setTimeout(() => no(new Error("download timed out")), 20000))]);
      db = new SQL.Database();
      db.run("CREATE TABLE projects (id TEXT PRIMARY KEY, title TEXT, status TEXT); CREATE TABLE project_tools (project_id TEXT, tool TEXT);");
      for (const p of window.PROJECTS) {
        db.run("INSERT INTO projects VALUES (?, ?, ?)", [p.id, p.title, p.status]);
        for (const t of p.tools) db.run("INSERT INTO project_tools VALUES (?, ?)", [p.id, t]);
      }
      btn.hidden = true; $("sqlBox").hidden = false; $("sqlQ").focus();
      run();
    } catch (e) {
      loading = false; $("sqlMsg").textContent = "Sorry, the SQL demo could not load (" + e.message + ").";
    }
  });

  const MAX = 50;
  const run = () => {
    try {
      const res = db.exec($("sqlQ").value);
      const last = res[res.length - 1];
      if (!last) { $("sqlOut").innerHTML = ""; $("sqlMsg").textContent = "Done. The query returned no rows."; return; }
      const rows = last.values.slice(0, MAX);
      $("sqlOut").innerHTML = `<table><thead><tr>${last.columns.map(c => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>`
        + `<tbody>${rows.map(r => `<tr>${r.map(v => `<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      $("sqlMsg").textContent = `${last.values.length} row${last.values.length === 1 ? "" : "s"}` + (last.values.length > MAX ? `, first ${MAX} shown` : "") + ".";
    } catch (e) {
      $("sqlOut").innerHTML = ""; $("sqlMsg").textContent = "SQL error: " + e.message;
    }
  };
  $("sqlRun").addEventListener("click", run);
  // Ctrl+Enter (or Cmd+Enter) in the box runs the query
  $("sqlQ").addEventListener("keydown", e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); } });
}

// Writes the no-JavaScript fallback into index.html from data/projects.js, using the same
// templates as the browser (js/render.js). Run after editing the data:
//   node scripts/build-static.mjs          update index.html and write projects/<id>.html
//   node scripts/build-static.mjs --check  exit 1 if any of them is out of date
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { runInNewContext } from "node:vm";

const root = new URL("../", import.meta.url);
const read = f => readFileSync(new URL(f, root), "utf8");
const ctx = { window: {} };
runInNewContext(read("data/projects.js") + "\n" + read("js/render.js"), ctx);
const { SITE: S, PROJECTS: P, JOBS: J, EDUCATION: E, SKILLS, RENDER: R } = ctx.window;

const parts = {
  kpis: R.kpis(P, J),
  cards: P.map(R.card).join(""),
  jobs: J.map(R.job).join(""),
  skills: SKILLS.map(R.skill).join(""),
  edu: E.map(R.edu).join("")
};

const before = read("index.html");
let html = before;
for (const [name, body] of Object.entries(parts)) {
  const re = new RegExp(`(<!-- static:${name} -->)[\\s\\S]*?(<!-- /static:${name} -->)`);
  if (!re.test(html)) throw new Error(`index.html is missing the static:${name} markers`);
  html = html.replace(re, (_, a, b) => a + body + b);
}
// Contact links: real hrefs so they work without JavaScript
const attr = (id, href, text) => {
  const re = new RegExp(`<a id="${id}" href="[^"]*">[^<]*</a>`);
  if (!re.test(html)) throw new Error(`index.html is missing <a id="${id}">`);
  html = html.replace(re, `<a id="${id}" href="${R.esc(href)}">${R.esc(text)}</a>`);
};
attr("email", "mailto:" + S.email, S.email);
attr("linkedin", S.linkedin, "linkedin.com/in/md-asif-iqbal");
attr("github", S.github, "github.com/AceAsif");

// One case study page per project
const pages = Object.fromEntries(P.map(p => [`projects/${p.id}.html`, R.page(p, S)]));

if (process.argv.includes("--check")) {
  // Ignore CRLF vs LF: Windows checkouts convert line endings
  const lf = s => s.replace(/\r\n/g, "\n");
  if (lf(html) !== lf(before)) { console.error("index.html is out of date: run node scripts/build-static.mjs"); process.exit(1); }
  const stale = Object.keys(pages).filter(f => !existsSync(new URL(f, root)) || lf(read(f)) !== lf(pages[f]));
  if (stale.length) { console.error(`Out of date: ${stale.join(", ")}: run node scripts/build-static.mjs`); process.exit(1); }
  // Each project page must be listed in sitemap.xml (added by hand, so other tools can add <lastmod>)
  const map = read("sitemap.xml"), unlisted = Object.keys(pages).filter(f => !map.includes(`/data-analyst-portfolio/${f}</loc>`));
  if (unlisted.length) { console.error(`Add to sitemap.xml: ${unlisted.join(", ")}`); process.exit(1); }
  console.log("index.html and projects/*.html are in sync with data/projects.js");
} else {
  writeFileSync(new URL("index.html", root), html);
  mkdirSync(new URL("projects/", root), { recursive: true });
  for (const [f, body] of Object.entries(pages)) writeFileSync(new URL(f, root), body);
  console.log(html === before ? "index.html already up to date" : "index.html updated", `and ${Object.keys(pages).length} project pages written`);
}

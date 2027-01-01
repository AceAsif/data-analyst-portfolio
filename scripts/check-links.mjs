// Finds broken links in the HTML pages at the site root. Run: node scripts/check-links.mjs
// Local links: the file must exist and any #anchor must be an id in that page.
// Web links: 404, 410 or an unknown host fails; other errors (LinkedIn blocks robots) only warn.
import { readFileSync, existsSync, readdirSync } from "node:fs";
import assert from "node:assert";

const SITE = "/data-analyst-portfolio/"; // GitHub Pages path, used by 404.html's <base>
const LIVE = "https://aceasif.github.io" + SITE;
const root = new URL("../", import.meta.url);
const PAGES = readdirSync(root).filter(f => f.endsWith(".html")); // every page at the site root
const read = f => readFileSync(new URL(f, root), "utf8");

// href/src of <a>, <link>, <script> and <img>; preconnect hints are not pages
const links = html => [...html.matchAll(/<(?:a|link|script|img)\b[^>]*>/gi)]
  .filter(([tag]) => !/rel="preconnect"/.test(tag))
  .flatMap(([tag]) => [...tag.matchAll(/\b(?:href|src)="([^"]*)"/g)].map(m => m[1].replace(/&amp;/g, "&")));
assert.deepEqual(links('<a href="a#x"><link rel="preconnect" href="p"><img alt src="b?c=1&amp;d=2"><base href="z">'), ["a#x", "b?c=1&d=2"]);

const ids = f => new Set([...read(f).matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
const bad = [], warn = [], web = new Set();

for (const page of PAGES) {
  for (const link of new Set(links(read(page)))) {
    if (/^mailto:/.test(link)) continue;
    if (/^https?:/.test(link) && !link.startsWith(LIVE)) { web.add(link); continue; }
    let [path, hash] = link.split("#"); // links to this site's live URL are checked as local files
    path = path.split("?")[0].replace(LIVE, "").replace(SITE, "").replace(/^\.?\//, "");
    if (path === "" || path.endsWith("/")) path += "index.html";
    if (!link.startsWith("#") && !existsSync(new URL(path, root))) { bad.push(`${page}: ${link} (no such file)`); continue; }
    if (hash && /\.html$/.test(path) && !ids(link.startsWith("#") ? page : path).has(decodeURIComponent(hash))) bad.push(`${page}: ${link} (no id="${hash}")`);
  }
}

await Promise.all([...web].map(async url => {
  try {
    const r = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(20000), headers: { "user-agent": "Mozilla/5.0 (link check)" } });
    if (r.status === 404 || r.status === 410) bad.push(`${url} (${r.status})`);
    else if (!r.ok) warn.push(`${url} (${r.status})`);
  } catch (e) {
    const code = e.cause?.code;
    if (code === "ENOTFOUND") bad.push(`${url} (unknown host)`); else warn.push(`${url} (${code || e.name})`);
  }
}));

warn.forEach(w => console.log("warning:", w));
bad.forEach(b => console.error("broken:", b));
console.log(`Checked ${PAGES.length} pages and ${web.size} web links: ${bad.length} broken, ${warn.length} warnings`);
process.exit(bad.length ? 1 : 0);

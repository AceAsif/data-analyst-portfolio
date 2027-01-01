// Sets each page's <lastmod> in sitemap.xml to the date its content last changed in git.
// Run after editing a page or data/projects.js: node scripts/sitemap-dates.mjs
// A file with uncommitted changes counts as changed today.
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const LIVE = "https://aceasif.github.io/data-analyst-portfolio/";
const root = new URL("../", import.meta.url);
const git = (...a) => execFileSync("git", a, { cwd: root, encoding: "utf8" }).trim();
const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local time

// The home page is built from data/projects.js, so its changes count too
const sources = page => page === "index.html" ? [page, "data/projects.js"] : [page];
const changed = files => git("status", "--porcelain", "--", ...files) ? today() : git("log", "-1", "--format=%cs", "--", ...files) || today();

const before = readFileSync(new URL("sitemap.xml", root), "utf8");
const after = before.replace(/<url><loc>([^<]+)<\/loc>(?:<lastmod>[^<]*<\/lastmod>)?<\/url>/g, (_, loc) =>
  `<url><loc>${loc}</loc><lastmod>${changed(sources(loc.replace(LIVE, "") || "index.html"))}</lastmod></url>`);
writeFileSync(new URL("sitemap.xml", root), after);
console.log(after === before ? "sitemap.xml already up to date" : "sitemap.xml updated");

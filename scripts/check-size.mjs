// Performance budget: fails if the home page's own files get too heavy. Run: node scripts/check-size.mjs
// Counts index.html plus the local stylesheets, scripts and images it loads (raw bytes, before gzip).
// Google Fonts and links to other pages (like the résumé PDF) are not counted.
import { readFileSync, statSync } from "node:fs";

const BUDGET_KB = 200;
const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("index.html", root), "utf8");
const files = ["index.html", ...new Set([...html.matchAll(/<(?:script|img)\b[^>]*\bsrc="([^"]+)"|<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)]
  .map(m => m[1] || m[2]).filter(u => !/^(https?:)?\/\//.test(u)))];

let total = 0;
for (const f of files) {
  const kb = statSync(new URL(f, root)).size / 1024;
  total += kb;
  console.log(`${kb.toFixed(1).padStart(7)} KB  ${f}`);
}
console.log(`${total.toFixed(1).padStart(7)} KB  total (budget ${BUDGET_KB} KB)`);
if (total > BUDGET_KB) { console.error(`Over budget by ${(total - BUDGET_KB).toFixed(1)} KB: make a file smaller or raise BUDGET_KB on purpose.`); process.exit(1); }

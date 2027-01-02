// Performance budget: fails if any page at the site root gets too heavy. Run: node scripts/check-size.mjs
// Counts each page plus the local stylesheets, scripts and images it loads (raw bytes, before gzip).
// Google Fonts and links to other pages (like the résumé PDF) are not counted.
import { readFileSync, readdirSync, statSync } from "node:fs";

const BUDGET_KB = 200; // per page
const root = new URL("../", import.meta.url);
let over = 0;

for (const page of readdirSync(root).filter(f => f.endsWith(".html"))) {
  const html = readFileSync(new URL(page, root), "utf8");
  const files = [page, ...new Set([...html.matchAll(/<(?:script|img)\b[^>]*\bsrc="([^"]+)"|<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)]
    .map(m => m[1] || m[2]).filter(u => !/^(https?:)?\/\//.test(u)))];
  let total = 0;
  console.log(page);
  for (const f of files) {
    const kb = statSync(new URL(f, root)).size / 1024;
    total += kb;
    console.log(`${kb.toFixed(1).padStart(7)} KB  ${f}`);
  }
  console.log(`${total.toFixed(1).padStart(7)} KB  total (budget ${BUDGET_KB} KB)\n`);
  if (total > BUDGET_KB) { over++; console.error(`${page} is over budget by ${(total - BUDGET_KB).toFixed(1)} KB: make a file smaller or raise BUDGET_KB on purpose.`); }
}
process.exit(over ? 1 : 0);

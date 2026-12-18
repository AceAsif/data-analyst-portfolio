# Feature report

Ten features, each on its own branch from `main` with its own PR. Nothing is merged.

**Before testing any feature:** check out its branch, then serve the folder locally, for example:

```
git checkout <branch>
python -m http.server 8000
```

Open http://localhost:8000/ and press Ctrl+Shift+R so the browser does not use old cached files.

**Merge note:** PRs 2, 3, 5 and 7 each add a few lines at the same spots in `js/main.js` and `css/style.css`. After merging the first one, GitHub may show a small conflict on the others: keep both sides.

---

## 1. Location says "Australia" only
- **What it does:** Removes the city and state from the meta descriptions, the hero line under your photo and the education list. Employer names (Hydro Tasmania) and project subjects (the airfare routes) are unchanged.
- **Branch:** `feature/location-australia`
- **PR:** https://github.com/AceAsif/data-analyst-portfolio/pull/1
- **Test:**
  1. Open the page. Under your photo, expect "Australia, Permanent Resident".
  2. Scroll to Skills > Education: expect "Indus Institute" with no city.
  3. Right-click > View page source, search for "Hobart,": expect no match in the meta tags.

## 2. Active section highlight in the nav
- **What it does:** The nav link for the section on screen gets an amber underline.
- **Branch:** `feature/nav-scrollspy`
- **PR:** https://github.com/AceAsif/data-analyst-portfolio/pull/2
- **Test:**
  1. Use a wide window (the nav is visible, not the menu button).
  2. Scroll slowly down the page.
  3. Expect the underline to move Summary > Projects > Experience > Skills > Contact.

## 3. Back-to-top button
- **What it does:** A round arrow button appears bottom-right once the hero has scrolled away.
- **Branch:** `feature/back-to-top`
- **PR:** https://github.com/AceAsif/data-analyst-portfolio/pull/3
- **Test:**
  1. At the top of the page, expect no button.
  2. Scroll down one screen: expect the button bottom-right.
  3. Click it: expect a scroll back to the top, and the button hides.
  4. Toggle the theme (sun/moon icon): the button still looks right in light mode.

## 4. Midnight-styled 404 page
- **What it does:** Missing pages show a branded "404 missing record" page with links back.
- **Branch:** `feature/404-page`
- **PR:** https://github.com/AceAsif/data-analyst-portfolio/pull/4
- **Test (locally the page needs the repo folder name in the URL):**
  1. Serve the **parent** folder: `cd ..` then `python -m http.server 8000`.
  2. Open http://localhost:8000/data-analyst-portfolio/404.html
  3. Expect the dark page with "This page is not in the dataset." and two buttons.
  4. Click "Go to the portfolio": expect the home page. Go back, click "See projects": expect the Projects section.
  5. After merge, on the live site open any wrong URL such as https://aceasif.github.io/data-analyst-portfolio/abc

## 5. Print-friendly résumé
- **What it does:** Printing switches to light colours, opens every case study, hides header, buttons, animation and footer, and prints link URLs. The page goes back to normal afterwards.
- **Branch:** `feature/print-styles`
- **PR:** https://github.com/AceAsif/data-analyst-portfolio/pull/5
- **Test:**
  1. Stay in the dark theme. Press Ctrl+P.
  2. In the preview expect white background, dark text, no header or hero animation.
  3. Every project shows Problem / Data / Method / Findings.
  4. Cancel. Expect the page dark again with case studies closed.

## 6. Skip-to-content link
- **What it does:** Keyboard users can jump past the header.
- **Branch:** `feature/skip-link`
- **PR:** https://github.com/AceAsif/data-analyst-portfolio/pull/6
- **Test:**
  1. Load the page and click the address bar, then press Tab once (or twice) into the page.
  2. Expect an amber "Skip to content" button top-left.
  3. Press Enter: focus moves to the main content; the next Tab goes to "View projects".

## 7. Project count on the filter
- **What it does:** Shows "Showing X of 8 projects" above the cards and announces it to screen readers.
- **Branch:** `feature/filter-count`
- **PR:** https://github.com/AceAsif/data-analyst-portfolio/pull/7
- **Test:**
  1. Go to Projects. Expect "Showing 8 of 8 projects".
  2. Click the "R" chip. Expect "Showing 3 of 8 projects using R" and 3 cards.
  3. Click "All" to go back to 8.

## 8. Shareable project links
- **What it does:** Each card has "Link to this project". A URL ending in `#project-id` scrolls to that card and opens its case study, even if a filter was hiding it.
- **Branch:** `feature/project-deep-links`
- **PR:** https://github.com/AceAsif/data-analyst-portfolio/pull/8
- **Test:**
  1. In Projects, click the "Flutter" chip (only one card shows).
  2. Open http://localhost:8000/#hydro-nem in the same tab and refresh.
  3. Expect the filter back on "All", the page scrolled to the hydro card, and its case study open.
  4. Click "Link to this project" on any card: the address bar shows that card's `#id`.

## 9. Structured data, sitemap and robots.txt
- **What it does:** Adds schema.org Person data (country AU only), `sitemap.xml` and `robots.txt` for search engines.
- **Branch:** `feature/seo-structured-data`
- **PR:** https://github.com/AceAsif/data-analyst-portfolio/pull/9
- **Test:**
  1. Open http://localhost:8000/sitemap.xml: expect one URL.
  2. View page source, find `application/ld+json`: check name, job title and links are right.
  3. After merge, paste the live URL into https://search.google.com/test/rich-results: expect a valid Person.
  4. Optional: submit the sitemap in Google Search Console. (Crawlers read robots.txt only at the domain root, so on this project site it is informational.)

## 10. CI check on every PR
- **What it does:** GitHub Actions checks the JavaScript parses and the no-JavaScript fallback in `index.html` matches `data/projects.js`. The check now ignores Windows line endings, which made it fail on Windows before.
- **Branch:** `feature/ci-static-check`
- **PR:** https://github.com/AceAsif/data-analyst-portfolio/pull/10
- **Test:**
  1. Open PR 10 > Checks tab: expect "Check" passed.
  2. Locally on the branch, run `node scripts/build-static.mjs --check`: expect "in sync".
  3. Change a word in `data/projects.js` and run it again: expect "out of date" (exit 1). Undo the change.

---

## All PRs
- https://github.com/AceAsif/data-analyst-portfolio/pull/1 Location says Australia only
- https://github.com/AceAsif/data-analyst-portfolio/pull/2 Nav section highlight
- https://github.com/AceAsif/data-analyst-portfolio/pull/3 Back-to-top button
- https://github.com/AceAsif/data-analyst-portfolio/pull/4 404 page
- https://github.com/AceAsif/data-analyst-portfolio/pull/5 Print styles
- https://github.com/AceAsif/data-analyst-portfolio/pull/6 Skip link
- https://github.com/AceAsif/data-analyst-portfolio/pull/7 Filter count
- https://github.com/AceAsif/data-analyst-portfolio/pull/8 Shareable project links
- https://github.com/AceAsif/data-analyst-portfolio/pull/9 Structured data, sitemap, robots.txt
- https://github.com/AceAsif/data-analyst-portfolio/pull/10 CI check
- Report and plan: this PR

## Notes
- claude-mem was active during this run (worker v17.13.0 running). Its setup page still waits for your choices: http://localhost:37705/?setup=1
- Every branch was checked in a local browser before its PR: page rendered with no console errors.
- Not checked: real phones, and the live GitHub Pages site (nothing is merged yet).

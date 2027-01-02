# Features: data-analyst-portfolio

Updated 2 Jan 2027. One list of what is built, what is waiting for review, and what is left.
Sources: merged and open pull requests on GitHub (since 1 Dec 2026), the January 2027 feature plan,
the build tracker and the audits. Plan item numbers refer to the January 2027 feature plan.

## Built and merged (13 since 1 Dec 2026)

| PR | Feature | Plan item | Merged |
|---|---|---|---|
| #1 | Show location as Australia only | - | 2026-12-23 |
| #2 | Highlight the current section in the nav | - | 2026-12-23 |
| #3 | Add a back-to-top button | - | 2026-12-23 |
| #4 | Add a Midnight-styled 404 page | - | 2026-12-23 |
| #5 | Make the page print cleanly as a résumé | - | 2026-12-23 |
| #6 | Add a skip-to-content link | - | 2026-12-23 |
| #7 | Show how many projects match the filter | - | 2026-12-23 |
| #8 | Add shareable links to each project | - | 2026-12-23 |
| #9 | Add structured data, sitemap and robots.txt | - | 2026-12-23 |
| #10 | Run the static-build check in CI | - | 2026-12-23 |
| #11 | Add feature plan and report | - | 2026-12-23 |
| #12 | Use LF line endings in the repo and on disk | - | 2026-12-24 |
| #13 | Add Tas hospital waits and BreachMap project cards | 1, 2 | 2027-01-01 |

Plan items that turned out to be built already, or covered by another feature:

- 5 (Skills matrix): already built (Skills section, tool chips)
- 13 (Project tag filter by tool): already built (Skills section, tool chips)

## Built, PR open (2)

Built and tested, waiting for review. Nothing here is merged.

| PR | Feature | Plan item | Opened |
|---|---|---|---|
| #20 | Fail CI if the home page gets too heavy | 31 | 2027-01-02 |
| #39 | Check the size budget on every page | - | 2027-01-02 |

## Remaining planned (45)

| Item | Feature | What it does | Size | Risk or note |
|---|---|---|---|---|
| 3 | Add bank-insights (anonymised) | A card showing method and screenshots with fake data only | S | **No real figures**: fake data screenshots |
| 4 | Case study pages | One page per project: problem, data, method, result | M | - |
| 6 | Certificates section | Shows certificates with links to verify them | S | - |
| 7 | Live GitHub stats | Recent repos and commit activity from the GitHub API | S | API rate limit. Public data |
| 8 | In-browser SQL demo | Run SQL on a small public dataset (sql.js) | M | Adds a ~1 MB library |
| 9 | Image optimisation | WebP images and lazy loading for faster loads | S | - |
| 10 | Lighthouse CI | CI fails if performance or accessibility scores drop | S | - |
| 11 | Word résumé download | A .docx version next to the PDF | S | - |
| 12 | Experience timeline | A visual timeline of jobs and study | S | - |
| 14 | "Now" section | What you are learning or building this month | S | - |
| 15 | Contact by mailto | A simple email button (no form service) | S | Shows an email address publicly. Your choice |
| 16 | Dashboard screenshots gallery | A lightbox of report screenshots | S | - |
| 17 | Bengali / English toggle | The page in two languages | M | Human-checked Bengali |
| 18 | Accessibility audit | Fix contrast, focus and the alt text on all images | S | - |
| 19 | Privacy-friendly visit count | GoatCounter (free) | S | **Third-party script**: needs a privacy note |
| 20 | Blog / notes page | Short write-ups from Markdown files | M | - |
| 21 | Status filter | Filter projects by Live / Complete / In progress | S | - |
| 22 | Screenshots per theme | Light and dark screenshots swap with the theme | S | - |
| 23 | Recommendations | Real quotes from managers (with permission) | S | Ask people first |
| 24 | Portfolio PDF | A downloadable PDF of the whole site | S | - |
| 25 | Reading list | Books and courses | S | - |
| 26 | Talks | Presentations you gave | S | - |
| 27 | Repo numbers | Commits and last update pulled at build | S | GitHub API limit |
| 28 | Counting KPIs | Numbers count up when seen | S | Respect reduce motion |
| 29 | Preview image per project | A link preview picture for each project | S | - |
| 30 | Accessibility statement | A short page | S | - |
| 32 | LinkedIn contact button | Instead of email (decided in Part 1) | S | - |
| 33 | Two résumés | Data analyst and BI developer versions | S | - |
| 34 | Job landing pages | `?for=powerbi` highlights matching projects | M | - |
| 35 | Proof links | Each skill links to exact code lines | S | Public repos only |
| 36 | SQL samples | A gallery of SQL queries | S | - |
| 37 | DAX snippets | The best measures from Tas Health | S | - |
| 38 | Notebooks | Python notebooks as HTML pages | M | - |
| 39 | Community section | Shoutloop and volunteer work | S | - |
| 40 | Blog feed | RSS for the blog (Part 1, item 20) | S | Needs 20 |
| 41 | Project search | Search across project text | S | - |
| 42 | Keyboard check | Keyboard-only navigation fixed | S | - |
| 43 | Sitemap dates | Last-changed dates from git | S | - |
| 44 | Link checker | CI finds broken links | S | - |
| 45 | App icon | Favicon and manifest | S | - |
| 46 | Demo videos | 30-second clips of each app | M | File size |
| 47 | STAR stories | Problem → action → result stories | S | - |
| 48 | Data ethics note | How you handle private data | S | - |
| 49 | Tools page | The tools you use | S | - |
| 50 | Availability badge | An "Open to work" badge | S | - |

## Nice to have

- Theme colour for the browser bar follows the light theme too (from the audit of #18).
- Remember the status filter and search text in the URL (from the audit of #15, #16).
- Hide the empty filter button rows when JavaScript is off (from the audit of #15).
- Add the icon links to accessibility.html once #18 and #19 are both merged.

## Improvements needed (bugs, audit findings, tech debt)

- Nothing open from the audits.

---
Keep this file up to date: each feature PR also updates its line here.

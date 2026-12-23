# Feature plan

Ten improvements, Midnight Data design work first. Each one is on its own branch from `main` with its own PR. Nothing is merged.

| # | Feature | Branch | Why |
|---|---------|--------|-----|
| 1 | Location says "Australia" only | `feature/location-australia` | Public text named a city and state. |
| 2 | Active section highlight in the nav | `feature/nav-scrollspy` | Shows where you are on a long one-page site. |
| 3 | Back-to-top button | `feature/back-to-top` | Quick return to the top on phones. |
| 4 | Midnight-styled 404 page | `feature/404-page` | Broken links land on a branded page, not the GitHub default. |
| 5 | Print stylesheet for the résumé | `feature/print-styles` | Recruiters can print or save as PDF cleanly, in light colours. |
| 6 | Skip-to-content link | `feature/skip-link` | Keyboard and screen reader users skip the header. |
| 7 | Project count on the filter | `feature/filter-count` | "Showing 3 of 8 projects", announced to screen readers. |
| 8 | Shareable project links | `feature/project-deep-links` | `#project-id` in the URL opens that case study. |
| 9 | Structured data, sitemap and robots.txt | `feature/seo-structured-data` | Better search results and indexing. |
| 10 | CI check on every PR | `feature/ci-static-check` | GitHub Actions runs the static-build check. |

Project subjects (for example the airfare routes) keep their place names because they describe the data, not where the owner lives.

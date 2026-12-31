# Progress - Two new project cards (feature plan Jan 2027, portfolio 1 and 2)
Branch: feature/new-project-cards (made from main)
Last updated: 2027-01-01

## Done
- data/projects.js: Tasmanian hospital waiting times (Power BI, complete) and BreachMap AU (live
  site + public GitHub). index.html rebuilt with scripts/build-static.mjs; --check is in sync.
- The Tas Health card has no GitHub link: that repo is private (plan question for Boss).

## Next step
- Owner: check the wording, then merge. Add a GitHub link to the Tas Health card if the repo goes public.

# Progress - 10 portfolio features
Branch: docs/feature-report (one branch per feature, see docs/FEATURE_PLAN.md)
Last updated: 2026-12-18

## Done
- Plan written
- Features 1-10 built, each with its own PR (#1-#10)
- docs/FEATURE_REPORT.md written

## Next step
- User reviews and merges PRs; nothing left for Claude.

## Decisions
- Feature branches are independent from main; PRs 2, 3, 5, 7 touch the same lines in main.js/style.css, so expect small merge conflicts.
- Project subject place names (airfare routes) kept: they describe the data, not the owner's location.
- robots.txt is informational on a project site.

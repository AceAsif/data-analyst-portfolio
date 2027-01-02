# Md Asif Iqbal — Data Analyst Résumé and Portfolio

My résumé and data project portfolio website, hosted on GitHub Pages at https://aceasif.github.io/data-analyst-portfolio/

## Structure
- `index.html` — page layout
- `css/style.css` — design (government report style, hydro teal)
- `js/main.js` — builds the page from the data file
- `data/projects.js` — **edit this file** to add projects, jobs and education
- `assets/images/profile.jpg` — profile photo
- `assets/resume.pdf` — downloadable résumé

## Add a project
Copy one block in `PROJECTS` inside `data/projects.js`, change the text, then run `node scripts/build-static.mjs` (it updates `index.html` and writes the case study page `projects/<id>.html`), add that page to `sitemap.xml` (the check tells you if you forget), commit and push.

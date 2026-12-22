# Dr. John Rey Alipe — Personal Website (`jralipe25.github.io`)

Personal academic & software monograph website for **Dr. John Rey Alcances Alipe, DIT (Artificial Intelligence)** — Faculty, Research Coordinator & BSIT Program Chair at the College of Information and Communications Technology (CICT), Iloilo State University of Fisheries Science and Technology (ISUFST), Main Campus–Poblacion Site, Barotac Nuevo, Iloilo, Philippines.

Live site: **https://jralipe25.github.io/**

## Design & Architecture
- **Aesthetic:** *Warm Editorial Monograph* (Warm Archival Ivory default + **Deep Navy Nocturne** dark-mode toggle).
- **Stack:** Vanilla HTML5, Vanilla CSS3, and Vanilla ES6 JavaScript — zero frameworks, zero build step, fast static hosting on GitHub Pages.
- **Typography:** `Newsreader` (editorial serif), `Plus Jakarta Sans` (body/UI), and `JetBrains Mono` (indices, years, tabular metrics, BibTeX).
- **Pages:**
  - `/` — Home (hero, JRA engraved monogram crest dossier, selected works, research preview, recent Field Notes, ISUFST leadership quote)
  - `/works/` — Software & collaborative systems with theme-reactive inline SVG architectural schematics and interactive Case Study modal
  - `/research/` — Filterable archive of 7 verified Google Scholar records with search, sort, expandable abstracts, BibTeX & APA copy
  - `/posts/` — Field Notes & Build Logs (5 launch essays)
  - `/cv/` — Printable academic CV (`@media print` PDF stylesheet) and client-side Smart Inquiry Composer (`mailto:jralipe@isufst.edu.ph`)

## Quick Customization Notes
- **Drop in a portrait photo:** Save your image as `assets/portrait.jpg`, then in `index.html` replace the `<svg class="monograph-crest">...</svg>` block inside `.dossier-visual` with:
  ```html
  <img src="assets/portrait.jpg" alt="Dr. John Rey Alipe" class="monograph-portrait">
  ```
- **Update works, publications, or post metadata:** Edit `assets/js/data.js` (single source of truth).
- **Add a new Field Notes essay:** Create `posts/<slug>/index.html` mirroring an existing essay, register its metadata in `assets/js/data.js`, and append the URL to `sitemap.xml`.

## Deployment
Automatically deployed to GitHub Pages via `.github/workflows/deploy-pages.yml` on every push to `main`.

# SD Soil Health Coalition Conference Dashboard

An interactive data visualization dashboard analyzing survey results from the South Dakota Soil Health Coalition's Annual Soil Health Conferences (2022–2026).

## Overview

This dashboard presents a comprehensive analysis of **366 conference survey responses** across five years (2022–2026), demonstrating the Coalition's impact and reach across South Dakota's agricultural community and beyond. It is a single-page React application (Vite) that loads the survey and geographic CSVs at runtime and renders interactive charts and maps.

## Key Findings (2022–2026)

- **97% Implementation Rate**: 321 of 332 applicable respondents are "Likely" or "Very Likely" to implement changes — extraordinarily high impact.
- **91% High Satisfaction**: 334 of 366 respondents rated the conference ≥4 out of 5 stars, sustained across all years.
- **1,656 Total Registrations**: Attendance grew from 251 (2022) to a peak of 391 (2025), then 353 (2026).
- **International Reach**: Attendees from 260+ cities, 48 states & provinces, and 16 countries (as far as Morocco, Greece, India, Fiji, and Nigeria).
- **85% High Knowledge Gain**: 312 of 366 reported knowledge gain of ≥3 out of 4.
- **Technician Program**: Overall interest averages 34% (77 of 228 applicable), having declined from 46.9% (2022) to ~26% in 2025–2026.
- **2026 Audience Shift**: Land Managers & Owners jumped to 17.0% (from 7.3% in 2025); Students & Educators fell to 4.3% (from 17.4%).
- **Trending Topics**: Soil Testing & Monitoring, Economics & Financial, and Soil Biology & Microbiology are trending up in 2026.

## Dashboard Sections

1. **Overview** — Attendance & survey-response trends by year, the strongest impact correlations, key insights, and a link to the full metric tables PDF.
2. **Demographics** — Attendee-type distribution, distribution by year, and trends over time.
3. **Impact Metrics** — Implementation likelihood, satisfaction, and knowledge-gain distributions, plus a satisfaction-drivers analysis.
4. **Topic Trends** — Topic popularity, a topic × attendee-type interest heatmap, and a topic co-occurrence evolution network.
5. **Technician Program** — Interest levels overall and by attendee type, plus a program-potential flow analysis.
6. **Geographic Reach** — Top states, an international-reach breakdown (16 countries), a South Dakota city map (Leaflet), and a link to the attendee maps PDF.

## UI Features

- **Dark mode** — A light/dark toggle in the header; the choice is saved to `localStorage` and defaults to the OS `prefers-color-scheme` on first visit. Theming is driven by CSS custom properties (see `src/index.css`).
- **Font schemes** — A three-way font toggle in the header:
  - **Tracker** (default) — Silkscreen for titles/headings, JetBrains Mono for body (matches the SDSHC-tracker project); loaded via Google Fonts.
  - **Classic** — the original system sans-serif stack.
  - **Browser** — the browser's own default font.

## Tech Stack

- **React 19** + **Vite 7** (single-page app)
- **Recharts** — bar, line, pie, area, scatter, and composed charts
- **Leaflet** + **react-leaflet** — the South Dakota city map
- **PapaParse** — client-side CSV parsing
- No backend; all data is served as static files from `public/`.

## Project Structure

```
public/
  2022-2026/           # current data: survey + arcgis CSVs, metric-tables PDF/DOCX, source XLSX
  2022-2025/           # prior-year data (archived)
  2022-25 ... Maps.pdf # attendee maps (2026 maps pending)
  sdshc-logo.png
src/
  App.jsx              # loads CSVs, renders header/stats/nav/sections/footer
  main.jsx             # entry; wraps App in ThemeProvider
  index.css            # design tokens (color + font), theme/font schemes
  App.css              # layout, header, cards, tooltips, Recharts theming
  theme/ThemeProvider.jsx
  components/          # section + chart + control components
  constants/topicColors.js  # shared categorical topic palette
```

Data is loaded in `src/App.jsx` from `public/2022-2026/` (survey: `soil_health_survey_enhanced_2026_upgrade.csv`; geography: the four `arcgis_*.csv` files).

> Note: the root-level `dashboard.html`, `dashboard.js`, `styles.css`, and `index_static_backup.html` are a **deprecated** legacy static (Chart.js) implementation and are not part of the build or deployment.

## Usage

```bash
npm install        # install dependencies
npm run dev        # start the Vite dev server
npm run build      # production build to dist/
npm run preview    # preview the production build
npm run deploy     # build + publish dist/ to GitHub Pages (gh-pages)
```

The app is configured for GitHub Pages under the base path `/SDSHC-conference-dashboard/` (see `vite.config.js`). See `DEPLOYMENT.md` for deployment details.

## Updating the Data

The survey and geographic CSVs, plus the metric-tables PDF, live in `public/2022-2026/`. To refresh for a new year, add the updated files and update the CSV paths and hardcoded summary figures/highlights (hero stat cards in `App.jsx`, and the "Key Insights" blocks and static arrays in each section component). Topic categories and their colors are defined in `src/constants/topicColors.js`; country code → name mappings are in `src/components/GeographySection.jsx`.

## Contact

**South Dakota Soil Health Coalition**
- Website: [sdsoilhealthcoalition.org](https://www.sdsoilhealthcoalition.org)
- Email: ashley@sdsoil.org

## License

Dashboard created for the South Dakota Soil Health Coalition. Survey data remains property of SDSHC.

---

*Analyzing five years of conference impact (2022–2026).*

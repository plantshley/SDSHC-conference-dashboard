# Deployment Guide

This is a **React + Vite** single-page app. It builds to static files in `dist/` and is hosted on **GitHub Pages** under the base path `/SDSHC-conference-dashboard/` (configured in `vite.config.js`).

## Local Development

```bash
npm install      # install dependencies (first time)
npm run dev      # start the Vite dev server (hot reload)
```

Vite prints a local URL (e.g. `http://localhost:5173/SDSHC-conference-dashboard/`). Data CSVs are served from `public/` during dev, so no separate server is needed.

To preview an exact production build locally:

```bash
npm run build
npm run preview
```

## Deployment

There are two paths to production. **Both build the same `dist/` and publish to GitHub Pages** — pick one.

### 1. GitHub Actions (automatic, recommended)

`.github/workflows/deploy.yml` runs on every push to `main` (and can be triggered manually via *Actions → Deploy to GitHub Pages → Run workflow*). It:

1. checks out the repo and sets up Node 20,
2. runs `npm ci` and `npm run build`,
3. adds a `.nojekyll` file (so Pages serves the Vite `assets/` folder as-is),
4. uploads `dist/` and deploys it to the `github-pages` environment.

One-time repo setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

After a push, watch the **Actions** tab; the site updates at:

```
https://plantshley.github.io/SDSHC-conference-dashboard/
```

### 2. Manual (`gh-pages` branch)

```bash
npm run deploy
```

This runs the `predeploy` build and pushes `dist/` to a `gh-pages` branch via the `gh-pages` package. If you use this path, set **Settings → Pages → Source: Deploy from a branch → `gh-pages` / root**.

> Don't mix the two sources. Using GitHub Actions is recommended; the `npm run deploy` script is a fallback.

## Project / Build Notes

- **Base path**: `base: '/SDSHC-conference-dashboard/'` in `vite.config.js`. If the repo is renamed, update this or asset URLs will 404 on Pages.
- **Static data**: everything in `public/` (including `public/2022-2026/`) is copied verbatim into `dist/`. The app fetches CSVs and the metric-tables PDF from `import.meta.env.BASE_URL + '2022-2026/...'`.
- **`.nojekyll`**: required so GitHub Pages doesn't strip the hashed `assets/` directory. The Actions workflow creates it; `gh-pages` deploys already include it if present in `dist/`.

## Troubleshooting

- **Blank page / 404 on assets after deploy** — almost always a base-path mismatch. Confirm `vite.config.js` `base` matches the repo name and that `.nojekyll` is present in the published output.
- **Data doesn't load (CSV 404)** — check the browser console/network tab. Paths are relative to the base URL; confirm the files exist under `public/2022-2026/` and that the filenames in `src/App.jsx` match exactly.
- **Fonts don't change in "Tracker" mode** — the Google Fonts `<link>` in `index.html` must load (needs internet); check the network tab for `fonts.googleapis.com`.
- **Actions deploy fails** — ensure Pages source is set to "GitHub Actions" and the workflow has `pages: write` / `id-token: write` permissions (already set in `deploy.yml`).

## Privacy

100% client-side; no backend, analytics, or cookies. The only external requests are OpenStreetMap map tiles (Leaflet) and Google Fonts.

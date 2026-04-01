# Ether Healing Website

React + GSAP one-page site inspired by your references and built around your palette:

- `#316A3F`
- `#7F9775`
- `#A6AD90`
- `#CCC3AB`
- `#F9D8D8`

## Run

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

This project now includes a GitHub Actions workflow at `.github/workflows/deploy-pages.yml`.

The Vite base path is resolved automatically:

- locally it uses `/`
- on GitHub Actions it uses `/<repo-name>/` for project Pages sites
- for `username.github.io` repositories it uses `/`

If you need to override the base path manually, set `VITE_BASE_PATH` before building.

## Logo files

GSAP draw animation uses:

`public/ether-logo.svg`

This repo now includes a vector-drawn logo file at that path.

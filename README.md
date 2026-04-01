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

- by default it uses relative asset URLs via `./`, which works for both GitHub Pages project paths and custom domains
- if you need a fixed base path, set `VITE_BASE_PATH` before building

If you use a custom domain, include a `public/CNAME` file so GitHub Pages keeps serving the site from that domain.

## Logo files

GSAP draw animation uses:

`public/ether-logo.svg`

This repo now includes a vector-drawn logo file at that path.

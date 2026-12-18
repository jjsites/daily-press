# The Daily Press

Static site for The Daily Press, a cafe at 22001 Michigan Ave, Suite 150, West Dearborn, MI. Built as a redesign pitch. Hosted on GitHub Pages.

## Stack

Vite, React, React Router, Framer Motion. Fonts are self-hosted through Fontsource: Anton (display), Fraunces (drink and dish names), DM Sans (text).

## Run it

```bash
npm install
npm run dev        # local dev at http://localhost:5173
npm run build      # type-check, build, then generate the SEO bundle
npm run preview
```

## One place to change things

`site.config.json` is the source of truth: name, tagline, theme colors, address, phone, hours, order link, social, routes with their titles and descriptions, and the footer credit.

**Moving to a real domain:** set `"customDomain": "dailypresscafe.com"` in `site.config.json`. CI then builds with base path `/`, writes a `CNAME`, and uses that domain for canonical URLs, the sitemap and the OG tags. Nothing else changes.

Without a custom domain, CI reads the repo name and builds for `https://<owner>.github.io/<repo>/` (see `scripts/ci-env.mjs`).

## What the build generates

`scripts/postbuild.mjs` runs after `vite build` and writes into `dist/`:

- favicon set from one source (`public/images/brand/logo-square.png`): `favicon.ico`, 16/32 PNGs, apple touch icon, 192/512 and a maskable icon
- `og/og-default.jpg`, rendered from the logo and the tagline
- `site.webmanifest`, `robots.txt`, `sitemap.xml` with absolute URLs
- per-route HTML (`/`, `/menu/`), pre-rendered with React at build time so content shows before JavaScript loads (`src/entry-server.tsx`), with title, description, canonical, Open Graph and `CafeOrCoffeeShop` JSON-LD
- `404.html` so unknown paths still load the app and show the not found page

## Content

- Menu data: `src/data/menu.ts` (90 items scraped from the cafe's order page)
- Images: `public/images/menu` (product shots, named by item), `public/images/drinks` (hero renders: backdrop plates, cup cutouts, card crops, thumbnails) and `public/images/brand`
- Hero drink carousel and menu cards: `src/data/drinks.ts` (which drinks, colors sampled from the renders, taglines)
- "Make it yours" options: `src/data/options.ts` (the cafe's real modifiers and prices)
- Sources for every fact and image: `docs/SOURCES.md`

Menu photos by saba productions.

## Deploy

Push to `main`. `.github/workflows/deploy.yml` builds and publishes to GitHub Pages. In the repo settings, set Pages source to "GitHub Actions".

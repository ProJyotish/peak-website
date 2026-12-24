# AGENTS.md — Peak Website (`peaklife.me`)

Quick engineering reference for `peak-website` so agents do not have to re-map the repo.

---

## 1. Tech Stack & Hosting

- **Framework:** Vite 5 + React 18 + TypeScript + Tailwind CSS 3 + React Router 6 + TanStack Query 5 + `react-helmet-async`.
- **No Node runtime in production:** Static site hosted on **AWS S3 (`ap-south-1`) + CloudFront** (`E3JRZB3NUFKIKH` prod; CloudFront Function `scripts/aws/cloudfront-url-rewrite.js` rewrites `/path/` → `/path/index.html`).
- **Build-time prerendering:** `npm run build` runs three steps in order:
  1. `vite build` — emits client bundle + `dist/index.html` SPA shell.
  2. `node scripts/prerender.mjs` — loads `src/entry-server.tsx` via Vite SSR, renders all routes (`collectPrerenderRoutes`) to `dist/<route>/index.html` + `dist/404.html`, seeds build-time Shopify pooja catalog into `window.__REACT_QUERY_STATE__`, and inlines critical above-the-fold CSS on `/` while deferring the main stylesheet.
  3. `node scripts/postbuild.mjs` — generates static zero-JS HTML pages (`/careers/`), `careers/status.json`, `sitemap.xml`, and copies `apple-app-site-association` to root.

---

## 2. Key Directory Layout

```
index.html                  # SPA shell (WebView embed/contact script, Fraunces preload, <!--critical-css-->)
vite.config.ts              # Vite config (React SWC, @/ alias, SSR noExternal)
public/
  fonts/                    # Self-hosted .woff2 fonts (Fraunces, Lato, Inter, JetBrains Mono, Work Sans)
  home/                     # Homepage assets (AVIF + WebP + fallback JPG/PNG, SVGs)
  product/                  # Product tour screenshots
  .well-known/              # assetlinks.json, apple-app-site-association
site-pages/                 # Markdown CMS pages (e.g. /jyotish/*)
scripts/
  prerender.mjs             # Build-time React SSR to static HTML
  critical-css.mjs          # Critical above-the-fold CSS for / + non-blocking stylesheet rewrite
  postbuild.mjs             # Static pages (/careers/), sitemap, app-links copy
  pooja-catalog.mjs         # Build-time Shopify pooja catalog fetch
  aws/
    sync-s3.sh              # Tiered Cache-Control S3 sync (called by CI + manual deploy)
    upload-app-links.sh     # Uploads .well-known/* + apple-app-site-association as application/json
    deploy-drafts.sh        # Manual staging deploy script
    cloudfront-*.json       # CloudFront distribution configs
src/
  main.tsx                  # Client entry: scheduleTracking(), UTM attribution, hydrateRoot/createRoot
  entry-server.tsx          # SSR entry: synchronous renderToString with eager page imports
  AppShell.tsx              # Single canonical <Routes> definition (shared by client + SSR)
  App.tsx                   # Client wrapper: eager Index + React.lazy() for all secondary routes
  index.css                 # Imports fonts.css + Tailwind layers + WebView dark/light overrides
  styles/
    fonts.css               # Self-hosted @font-face declarations with font-display: swap
    peak-tokens.css         # Design system tokens (synced from Peak Design System)
    peak-home.css           # Scoped .peak-home styles for /
  lib/
    tracking.ts             # Single source of truth for deferred 3rd-party scripts (GTM, GA4, PostHog, Meta Pixel, Clarity, Reddit)
    homeCopy.ts             # All homepage copy, product cards, founder bios, FAQs
    routes.ts               # Route constants + POOJA_ENABLED flag
    utm.ts                  # Landing attribution & OneLink/web UTM helpers
    embed.ts                # Peak mobile app WebView (?embed=app) helpers
  pages/                    # Route components (Index.tsx is homepage)
  test/                     # Vitest unit/component tests
```

---

## 3. Performance Architecture

1. **Self-hosted Fonts (`public/fonts/` + `src/styles/fonts.css`):**
   - No external `fonts.googleapis.com` / `fonts.gstatic.com` requests.
   - All `@font-face` rules use `font-display: swap`.
   - Headline font (`/fonts/fraunces-normal.woff2`) is preloaded in `index.html` and `scripts/postbuild.mjs`.
2. **Critical CSS (`scripts/critical-css.mjs` + `scripts/prerender.mjs`):**
   - Homepage (`/`) inlines above-the-fold tokens + `.peak-home` nav/hero/band CSS in `<style id="critical-css">` and converts Vite's `<link rel="stylesheet">` to `rel="preload" as="style" onload="this.onload=null;this.rel='stylesheet'"` with `<noscript>` fallback.
   - Keep `scripts/critical-css.mjs` in sync if you change hero/nav styles in `src/styles/peak-home.css` or `src/styles/peak-tokens.css`.
3. **Images (`public/home/` + `src/pages/Index.tsx`):**
   - Homepage screenshots (`screen-today`, `screen-ask`, `screen-goals`, `screen-profile`), founder portraits, and footer lockup are resized to 2x display width and served via `<picture>` with AVIF → WebP → compressed JPG/PNG fallback, explicit `width`/`height`, `loading="lazy"`, and `decoding="async"`.
   - Note: parallax in `Index.tsx` resolves `.device__screen` via `img.closest(".device__screen")` because `<img>` is inside `<picture>`.
4. **JavaScript & Third-Party Scripts:**
   - `App.tsx` keeps `Index` eager and lazy-loads all secondary routes via `React.lazy` so heavy dependencies (`framer-motion`, `react-markdown`, `worldLandPaths`, `astroCities`, `react-day-picker`) stay out of the homepage bundle.
   - `AppShell.tsx` shares the route tree with `entry-server.tsx` (which uses eager imports for synchronous `renderToString`).
   - `src/lib/tracking.ts` owns all third-party trackers (GTM, GA4, PostHog, Meta/Facebook Pixel, Clarity, Reddit Pixel) with duplicate-injection guards. `scheduleTracking()` sets up a zero-network `gtag` stub immediately and defers all external script loads until after `window.load` + `requestIdleCallback`.
5. **Caching (`scripts/aws/sync-s3.sh`):**
   - `assets/*` (hashed Vite JS/CSS) & `fonts/*`: `public, max-age=31536000, immutable` (1 year).
   - Static media/icons (`*.avif`, `*.webp`, `*.jpg`, `*.png`, `*.svg`, `*.ico`): `public, max-age=2592000, stale-while-revalidate=86400` (30 days).
   - HTML & metadata (`*.html`, `*.xml`, `*.txt`, `*.json`, `CNAME`): `public, max-age=0, must-revalidate`.
   - `.well-known/*` & `apple-app-site-association`: `application/json`, `public, max-age=3600` (via `upload-app-links.sh`).

---

## 4. Commands & Workflows

```bash
npm run dev            # Vite dev server on :8080
npm run build          # Vite build + prerender + postbuild
npm test               # Vitest test suite (vitest run)
npm run preview:pages  # Local preview of prerendered dist/
```

- **Prod deploy:** `.github/workflows/deploy.yml` (on push to `main` or `shopify-catalog-changed` dispatch) → `npm ci` → `npm run build` → `scripts/aws/sync-s3.sh` → CloudFront invalidation → IndexNow.
- **Drafts deploy:** `.github/workflows/deploy-drafts.yml` (on push to `drafts`) or manual `scripts/aws/deploy-drafts.sh`.

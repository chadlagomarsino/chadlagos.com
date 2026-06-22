# Deployment

## Cloudflare Pages

- Project name suggestion: `chadlagos`
- Production branch: `main`
- Framework preset: `Astro`
- Package manager: `npm`
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- Node version: `22`

Set `NODE_VERSION=22` in Cloudflare Pages if the project does not inherit a modern Node runtime.

## Project Shape

- Framework: Astro
- Rendering: static output
- Static output: `dist`
- Server-only features: none
- Runtime requirements: none

The site is fully static. Cloudflare Pages can serve the generated `dist` directory directly.

## Local Commands

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
npm run preview
```

`npm run preview` serves the built `dist` directory locally with Astro.

## Routes And Redirects

Canonical routes:

- `/`
- `/consulting/`
- `/products/`
- `/writing/`
- `/about/`
- `/tags/`

Cloudflare redirects in `public/_redirects` preserve older or alternate routes:

- `/policy/` -> `/writing/`
- `/tools/` -> `/products/`
- `/contact/` -> `/about/#contact`

## SEO And Static Assets

The Astro build includes:

- `robots.txt`
- `sitemap.xml`
- canonical URLs using `https://chadlagos.com/`
- Open Graph metadata
- Twitter card metadata
- JSON-LD structured data on the homepage and article pages
- favicon and Apple touch icon generated from the Chad Lagos logo

No analytics, CMS, backend contact form, database, or server runtime is required.

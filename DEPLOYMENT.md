# Deployment

## Cloudflare Pages

- Project name suggestion: `chadlagos`
- Production branch: `main`
- Package manager: `npm`
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- Node version: `22`

Set `NODE_VERSION=22` in Cloudflare Pages if the project does not inherit a modern Node runtime. The build uses Node's standard filesystem APIs and does not require a framework adapter.

## Project Shape

- Framework: none; custom static HTML/CSS/JavaScript
- Routing: static folders with `index.html` files
- Static output: `dist`
- Server-only features: none
- Runtime requirements: none

The site is fully static. Cloudflare Pages can serve the generated `dist` directory directly.

## Local Commands

```bash
npm install
npm run lint
npm run typecheck
npm run build
npm run preview
```

`npm run preview` serves the built `dist` directory locally at `http://localhost:4173/`.

## SEO And Static Assets

The static build includes:

- `robots.txt`
- `sitemap.xml`
- canonical URLs using `https://chadlagos.com/`
- Open Graph metadata
- Twitter card metadata
- JSON-LD structured data on the homepage
- favicon and Apple touch icon generated from the Chad Lagos logo

No analytics, CMS, backend contact form, or server runtime is required.

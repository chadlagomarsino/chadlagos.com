import { access, readFile } from "node:fs/promises";

const requiredFiles = [
  "index.html",
  "consulting/index.html",
  "products/index.html",
  "writing/index.html",
  "writing/what-makes-ai-ethical/index.html",
  "writing/privacy-preserving-ai-by-default/index.html",
  "writing/tools-that-preserve-learning/index.html",
  "about/index.html",
  "contact/index.html",
  "styles/global.css",
  "src/content/siteGraph.js",
  "src/components/EnhancedLink.js",
  "src/components/LinkPreview.js",
  "src/components/PageWindow.js",
  "src/components/ThemeToolbar.js",
  "src/components/Sidenote.js",
  "src/components/RelatedLinks.js",
  "DEPLOYMENT.md",
  "public/brand/chad-lagos-logo.png",
  "public/apple-touch-icon.png",
  "public/favicon.png",
  "public/favicon.ico",
  "public/robots.txt",
  "public/sitemap.xml"
];

for (const file of requiredFiles) {
  await access(file);
}

const routeFiles = requiredFiles.filter((file) => file.endsWith(".html"));
const routeHtml = await Promise.all(routeFiles.map((file) => readFile(file, "utf8")));
const css = await readFile("styles/global.css", "utf8");

const requiredTokens = [
  "--color-maroon: #67192B;",
  "--color-maroon-dark: #3B0D18;",
  "--color-bronze: #A27A49;",
  "--color-bronze-light: #C4A06A;",
  "--color-charcoal: #1D1B1B;",
  "--color-muted: #6F6661;",
  "--color-cream: #F8F5EF;",
  "--color-white: #FFFFFF;",
  "--color-border: #E5DDD2;"
];

for (const token of requiredTokens) {
  if (!css.includes(token)) {
    throw new Error(`Missing design token: ${token}`);
  }
}

const requiredLinks = ["/consulting/", "/products/", "/writing/", "/about/", "/contact/"];
const requiredMeta = [
  'rel="canonical"',
  'rel="apple-touch-icon"',
  'rel="icon"',
  'property="og:title"',
  'property="og:description"',
  'property="og:url"',
  'property="og:image"',
  'name="twitter:card"',
  'name="twitter:title"',
  'name="twitter:description"'
];
const requiredHypertext = [
  'src="/src/components/LinkPreview.js"',
  'data-preview-id=',
  'class="site-tools"',
  'data-font-toggle'
];
const semanticZoomFiles = [
  "consulting/index.html",
  "products/index.html",
  "writing/index.html"
];

for (const [index, html] of routeHtml.entries()) {
  if (!html.includes("Chad Lagos logo, a maroon and bronze monogram mark")) {
    throw new Error(`Logo alt text is missing or incorrect in ${routeFiles[index]}.`);
  }

  if (!html.includes("<footer class=\"site-footer\">")) {
    throw new Error(`Footer is missing in ${routeFiles[index]}.`);
  }

  if (!html.includes('href="/" aria-label="Chad Lagos home"')) {
    throw new Error(`Home logo link is missing in ${routeFiles[index]}.`);
  }

  for (const link of requiredLinks) {
    if (!html.includes(`href="${link}"`)) {
      throw new Error(`Missing navigation link ${link} in ${routeFiles[index]}.`);
    }
  }

  for (const meta of requiredMeta) {
    if (!html.includes(meta)) {
      throw new Error(`Missing SEO metadata ${meta} in ${routeFiles[index]}.`);
    }
  }

  for (const marker of requiredHypertext) {
    if (!html.includes(marker)) {
      throw new Error(`Missing hypertext marker ${marker} in ${routeFiles[index]}.`);
    }
  }
}

if (!routeHtml[0].includes('type="application/ld+json"')) {
  throw new Error("Homepage JSON-LD is missing.");
}

for (const file of semanticZoomFiles) {
  const html = await readFile(file, "utf8");

  if (!html.includes('class="on-this-page"')) {
    throw new Error(`Missing On this page navigation in ${file}.`);
  }

  if (!html.includes('class="heading-anchor"')) {
    throw new Error(`Missing heading anchors in ${file}.`);
  }

  if (!html.includes('class="disclosure"')) {
    throw new Error(`Missing disclosure component in ${file}.`);
  }
}

const writing = await readFile("writing/index.html", "utf8");

if (!writing.includes('id="tag-index"') || !writing.includes('class="tag-chip"')) {
  throw new Error("Writing tag system is missing.");
}

console.log("Static checks passed.");

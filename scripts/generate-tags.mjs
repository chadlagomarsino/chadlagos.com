import { mkdir, rm, writeFile } from "node:fs/promises";
import { siteGraph } from "../src/content/siteGraph.js";

const outputDir = "tags";
const siteUrl = "https://chadlagos.com";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function slugifyTag(tag) {
  return tag
    .toLowerCase()
    .replaceAll("&", "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function policyNotes() {
  return Object.values(siteGraph).filter((entry) => entry.type === "Policy Note");
}

export function tagMap() {
  const tags = new Map();

  for (const note of policyNotes()) {
    for (const tag of note.tags || []) {
      const slug = slugifyTag(tag);
      const existing = tags.get(slug) || { name: tag, slug, entries: [] };
      existing.entries.push(note);
      tags.set(slug, existing);
    }
  }

  return [...tags.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function head({ title, description, path }) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="${escapeHtml(description)}">
    <link rel="canonical" href="${siteUrl}${path}">
    <meta property="og:site_name" content="Chad Lagos">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${siteUrl}${path}">
    <meta property="og:image" content="${siteUrl}/brand/chad-lagos-logo.png">
    <meta property="og:image:alt" content="Chad Lagos logo, a maroon and bronze monogram mark">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="${escapeHtml(title)}">
    <meta name="twitter:description" content="${escapeHtml(description)}">
    <meta name="twitter:image" content="${siteUrl}/brand/chad-lagos-logo.png">
    <meta name="twitter:image:alt" content="Chad Lagos logo, a maroon and bronze monogram mark">
    <title>${escapeHtml(title)}</title>
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">
    <link rel="icon" href="/favicon.png" type="image/png">
    <link rel="stylesheet" href="/styles/global.css">
  </head>
  <body id="top">`;
}

function header() {
  return `
    <header class="site-header">
      <div class="container site-header__inner">
        <a class="brand-link" href="/" aria-label="Chad Lagos home">
          <img class="logo-mark" src="/brand/chad-lagos-logo.png" alt="Chad Lagos logo, a maroon and bronze monogram mark" width="56" height="56">
        </a>
        <nav class="site-nav" aria-label="Primary navigation">
          <a href="/products/">Tools</a>
          <a href="/consulting/">Consulting</a>
          <a href="/policy/">Writing &amp; Policy</a>
          <a href="/about/">Contact Me</a>
        </nav>
      </div>
    </header>

    <aside class="site-tools" aria-label="Display tools">
      <button class="tool-button" type="button" data-theme-toggle aria-pressed="false">
        <strong>◐</strong>
        <span>Dark</span>
      </button>
      <button class="tool-button" type="button" data-font-toggle aria-label="Set font size. Current size: medium.">
        <strong>Aa</strong>
        <span>medium</span>
      </button>
      <a class="tool-button tag-browser-trigger" href="/tags/">
        <strong>#</strong>
        <span>Tags</span>
      </a>
      <button class="tool-button" type="button" data-preview-toggle aria-pressed="true" aria-label="Turn link previews off. Current state: on.">
        <strong>↗</strong>
        <span>Previews</span>
      </button>
    </aside>
    <noscript>
      <p class="container noscript-note">Link previews require JavaScript; all links remain available normally.</p>
    </noscript>`;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="container site-footer__inner">
        <a class="brand-link" href="/" aria-label="Chad Lagos home">
          <img class="logo-mark logo-mark--small" src="/brand/chad-lagos-logo.png" alt="Chad Lagos logo, a maroon and bronze monogram mark" width="40" height="40">
        </a>
        <p><strong>Chad Lagos LLC</strong> is the official consulting, product, and policy company of Chad Lagomarsino.</p>
      </div>
    </footer>
    <script type="module" src="/src/components/LinkPreview.js"></script>
  </body>
</html>`;
}

function noteCard(note) {
  return `<article class="tag-result-card">
            <p class="backlink-meta">${escapeHtml(note.status || "Note")}</p>
            <h2><a href="${note.url}" data-preview-id="${note.slug}">${escapeHtml(note.title)}</a></h2>
            <p>${escapeHtml(note.thesis || note.description)}</p>
          </article>`;
}

function indexPage(tags) {
  const description = "Browse Chad Lagos writing and policy notes by topic, including responsible AI, privacy, governance, learning, and public-interest technology.";
  const links = tags
    .map((tag) => `<a href="/tags/${tag.slug}/">${escapeHtml(tag.name)} <span>${tag.entries.length}</span></a>`)
    .join("\n              ");

  return `${head({ title: "Tags | Chad Lagos", description, path: "/tags/" })}
${header()}
    <main class="page-shell">
      <section class="page-hero section">
        <div class="container page-hero__inner">
          <p class="eyebrow">Tags</p>
          <h1>Tags</h1>
          <p class="page-hero__lede">Browse writing and policy notes by topic.</p>
        </div>
      </section>

      <section class="section section--ruled">
        <div class="container tag-index tag-index--full">
          <div>
            <p class="eyebrow">Topic index</p>
            <h2>All tags.</h2>
          </div>
          <div class="tag-index__grid" aria-label="All tags">
            ${links}
          </div>
        </div>
      </section>
    </main>
${footer()}`;
}

function tagPage(tag) {
  const description = `Articles and notes tagged with ${tag.name}.`;
  const cards = tag.entries.map(noteCard).join("\n          ");

  return `${head({ title: `${tag.name} | Chad Lagos`, description, path: `/tags/${tag.slug}/` })}
${header()}
    <main class="page-shell">
      <section class="page-hero section">
        <div class="container page-hero__inner">
          <p class="eyebrow">Tag</p>
          <h1>${escapeHtml(tag.name)}</h1>
          <p class="page-hero__lede">Articles and notes tagged with ${escapeHtml(tag.name)}.</p>
        </div>
      </section>

      <section class="section section--ruled">
        <div class="container tag-results">
          ${cards}
        </div>
      </section>
    </main>
${footer()}`;
}

export async function generateTags() {
  const tags = tagMap();

  await rm(outputDir, { force: true, recursive: true });
  await mkdir(outputDir, { recursive: true });
  await writeFile(`${outputDir}/index.html`, indexPage(tags));

  for (const tag of tags) {
    await mkdir(`${outputDir}/${tag.slug}`, { recursive: true });
    await writeFile(`${outputDir}/${tag.slug}/index.html`, tagPage(tag));
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await generateTags();
}

import { writeFile } from "node:fs/promises";
import { tagMap } from "./generate-tags.mjs";

const baseUrl = "https://chadlagos.com";
const staticPaths = [
  "/",
  "/products/",
  "/consulting/",
  "/policy/",
  "/policy/what-makes-ai-ethical/",
  "/policy/privacy-preserving-ai-by-default/",
  "/policy/tools-that-preserve-learning/",
  "/about/",
  "/tags/"
];

export async function generateSitemap() {
  const tagPaths = tagMap().map((tag) => `/tags/${tag.slug}/`);
  const urls = [...staticPaths, ...tagPaths]
    .map((path) => `  <url>\n    <loc>${baseUrl}${path}</loc>\n  </url>`)
    .join("\n");

  await writeFile(
    "public/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await generateSitemap();
}

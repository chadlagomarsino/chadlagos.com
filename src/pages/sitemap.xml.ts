import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { articlePath, canonical, publicWriting, tagSlug } from "../lib/site";

export const GET: APIRoute = async () => {
  const notes = publicWriting(await getCollection("writing"));
  const tags = new Set<string>();

  for (const note of notes) {
    for (const tag of note.data.tags) {
      tags.add(tagSlug(tag));
    }
  }

  const paths = [
    "/",
    "/consulting/",
    "/products/",
    "/writing/",
    "/about/",
    "/tags/",
    ...notes.map((note) => articlePath(note.id)),
    ...[...tags].sort().map((tag) => `/tags/${tag}/`)
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url>\n    <loc>${canonical(path)}</loc>\n  </url>`).join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" }
  });
};

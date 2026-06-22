import { cp, mkdir, rm } from "node:fs/promises";
import { generateTags } from "./generate-tags.mjs";
import { generateSitemap } from "./generate-sitemap.mjs";

const routes = ["products", "consulting", "policy", "about", "tags"];

await generateTags();
await generateSitemap();
await rm("dist", { force: true, recursive: true });
await mkdir("dist", { recursive: true });
await cp("index.html", "dist/index.html");
for (const route of routes) {
  await cp(route, `dist/${route}`, { recursive: true });
}
await cp("styles", "dist/styles", { recursive: true });
await cp("public", "dist", { recursive: true });
await cp("src", "dist/src", { recursive: true });

console.log("Built static site to dist/");

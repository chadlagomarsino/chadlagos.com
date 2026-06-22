import { cp, mkdir, rm } from "node:fs/promises";

const routes = ["consulting", "products", "writing", "about", "contact"];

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

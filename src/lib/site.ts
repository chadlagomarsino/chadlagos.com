import type { CollectionEntry } from "astro:content";

export const site = {
  name: "Chad Lagos",
  url: "https://chadlagos.com",
  logo: "/brand/chad-lagos-logo.png",
  logoAlt: "Chad Lagos logo, a maroon and bronze monogram mark"
};

export const navItems = [
  { label: "Consulting", href: "/consulting/", id: "consulting" },
  { label: "Tools", href: "/products/", id: "products" },
  { label: "Writing & Policy", href: "/writing/", id: "writing" },
  { label: "Contact Me", href: "/about/#contact", id: "about" }
];

export const statusLabels: Record<string, string> = {
  "working-note": "Working note",
  "planned-note": "Planned note",
  draft: "Draft",
  published: "Published"
};

export function canonical(path = "/") {
  return new URL(path, site.url).toString();
}

export function tagSlug(tag: string) {
  return tag
    .toLowerCase()
    .replaceAll("&", "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function publicWriting(notes: CollectionEntry<"writing">[]) {
  return notes
    .filter((note) => !note.data.noindex && note.data.status !== "draft")
    .sort((a, b) => a.data.title.localeCompare(b.data.title));
}

export function articlePath(slug: string) {
  return `/writing/${slug}/`;
}

export function relatedFor(
  note: CollectionEntry<"writing">,
  notes: CollectionEntry<"writing">[]
) {
  const related = note.data.related || [];
  return related
    .map((slug) => notes.find((entry) => entry.id === slug))
    .filter(Boolean) as CollectionEntry<"writing">[];
}

export function backlinksFor(
  note: CollectionEntry<"writing">,
  notes: CollectionEntry<"writing">[]
) {
  return notes.filter((entry) => (entry.data.related || []).includes(note.id));
}

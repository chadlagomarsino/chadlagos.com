import { siteGraph } from "../content/siteGraph.js";

export function relatedEntries(slug) {
  const entry = siteGraph[slug];

  if (!entry) {
    return [];
  }

  return entry.related.map((relatedSlug) => siteGraph[relatedSlug]).filter(Boolean);
}

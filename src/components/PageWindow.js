export function renderPageWindow(entry, siteGraph) {
  const tags = (entry.tags || [])
    .slice(0, 4)
    .map((tag) => `<span>${tag}</span>`)
    .join("");

  const related = (entry.related || [])
    .map((slug) => siteGraph[slug])
    .filter(Boolean)
    .slice(0, 3)
    .map((relatedEntry) => `<a href="${relatedEntry.url}">${relatedEntry.title}</a>`)
    .join("");

  return `
    <div class="page-window__meta">${entry.type}</div>
    <h2>${entry.title}</h2>
    <p>${entry.description}</p>
    ${entry.status ? `<div class="page-window__status">${entry.status}</div>` : ""}
    <div class="page-window__tags">${tags}</div>
    <div class="page-window__url">${entry.url}</div>
    ${related ? `<div class="page-window__related" aria-label="Related links">${related}</div>` : ""}
  `;
}

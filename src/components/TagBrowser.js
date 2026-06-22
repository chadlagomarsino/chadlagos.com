import { siteGraph } from "../content/siteGraph.js";

function slugifyTag(tag) {
  return tag
    .toLowerCase()
    .replaceAll("&", "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function collectTags() {
  const tags = new Map();

  Object.values(siteGraph)
    .filter((entry) => entry.type === "Policy Note")
    .forEach((entry) => {
      (entry.tags || []).forEach((tag) => {
        const slug = slugifyTag(tag);
        const existing = tags.get(slug) || { name: tag, slug, count: 0 };
        existing.count += 1;
        tags.set(slug, existing);
      });
    });

  return [...tags.values()].sort((a, b) => a.name.localeCompare(b.name));
}

const tags = collectTags();
let panel = null;
let trigger = null;

function renderTag(tag) {
  return `<a href="/tags/${tag.slug}/" data-tag-name="${tag.name.toLowerCase()}">${tag.name} <span>${tag.count}</span></a>`;
}

function ensurePanel() {
  if (panel) {
    return panel;
  }

  panel = document.createElement("aside");
  panel.className = "tag-browser-panel";
  panel.hidden = true;
  panel.innerHTML = `
    <div class="tag-browser-panel__inner" role="dialog" aria-modal="false" aria-labelledby="tag-browser-heading">
      <div class="tag-browser-panel__header">
        <div>
          <p class="eyebrow">Tags</p>
          <h2 id="tag-browser-heading">Browse tags</h2>
        </div>
        <button type="button" class="tag-browser-panel__close" data-tag-browser-close aria-label="Close tag browser">×</button>
      </div>
      <label class="tag-browser-panel__search">
        <span>Search tags</span>
        <input type="search" placeholder="Search tags…" autocomplete="off" data-tag-browser-search>
      </label>
      <div class="tag-browser-panel__list" data-tag-browser-list>
        ${tags.map(renderTag).join("")}
      </div>
    </div>
  `;

  document.body.append(panel);
  panel.querySelector("[data-tag-browser-close]").addEventListener("click", closePanel);
  panel.querySelector("[data-tag-browser-search]").addEventListener("input", filterTags);
  panel.addEventListener("click", (event) => {
    if (event.target === panel) {
      closePanel();
    }
  });

  return panel;
}

function filterTags(event) {
  const query = event.currentTarget.value.trim().toLowerCase();

  panel.querySelectorAll("[data-tag-name]").forEach((link) => {
    link.hidden = query && !link.dataset.tagName.includes(query);
  });
}

function openPanel(event) {
  event.preventDefault();
  trigger = event.currentTarget;
  const currentPanel = ensurePanel();

  currentPanel.hidden = false;
  trigger.setAttribute("aria-expanded", "true");
  currentPanel.querySelector("[data-tag-browser-search]").focus();
}

function closePanel() {
  if (!panel) {
    return;
  }

  panel.hidden = true;

  if (trigger) {
    trigger.setAttribute("aria-expanded", "false");
    trigger.focus();
  }
}

export function initTagBrowser() {
  document.querySelectorAll(".tag-browser-trigger").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("aria-expanded", "false");
    link.addEventListener("click", openPanel);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closePanel();
    }
  });
}

initTagBrowser();

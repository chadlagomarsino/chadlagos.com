import { siteGraph, getGraphEntry } from "../content/siteGraph.js";
import { enhanceLinks } from "./EnhancedLink.js";
import { renderPageWindow } from "./PageWindow.js";
import { labelSidenotes } from "./Sidenote.js";
import "./TagBrowser.js";
import "./ThemeToolbar.js";

const desktopQuery = window.matchMedia("(min-width: 820px) and (hover: hover)");
let activeLink = null;
let openTimer = 0;
let closeTimer = 0;
let previewsEnabled = true;

function storageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Preference storage is optional.
  }
}

function setPreviewState(enabled) {
  previewsEnabled = enabled;
  document.documentElement.classList.toggle("link-previews-enabled", enabled);
  document.documentElement.classList.toggle("link-previews-disabled", !enabled);

  const button = document.querySelector("[data-preview-toggle]");

  if (button) {
    button.setAttribute("aria-pressed", enabled ? "true" : "false");
    button.setAttribute("aria-label", `Turn link previews ${enabled ? "off" : "on"}. Current state: ${enabled ? "on" : "off"}.`);
    button.querySelector("span").textContent = enabled ? "Previews" : "No previews";
  }
}

function initPreviewPreference() {
  const stored = storageGet("chadlagos.linkPreviews");
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const enabled = stored === "off" ? false : stored === "on" ? true : !isCoarsePointer;

  setPreviewState(enabled);

  document.querySelector("[data-preview-toggle]")?.addEventListener("click", () => {
    const next = !previewsEnabled;
    storageSet("chadlagos.linkPreviews", next ? "on" : "off");
    setPreviewState(next);
    closePreview();
  });
}

function previewElement() {
  let preview = document.querySelector("[data-page-window]");

  if (!preview) {
    preview = document.createElement("aside");
    preview.className = "page-window";
    preview.dataset.pageWindow = "";
    preview.hidden = true;
    document.body.append(preview);
  }

  return preview;
}

function positionPreview(preview, link) {
  const rect = link.getBoundingClientRect();
  const viewportPadding = 18;
  const width = Math.min(360, window.innerWidth - viewportPadding * 2);
  const left = Math.min(
    Math.max(viewportPadding, rect.left + window.scrollX),
    window.scrollX + window.innerWidth - width - viewportPadding
  );
  const top = rect.bottom + window.scrollY + 12;

  preview.style.width = `${width}px`;
  preview.style.left = `${left}px`;
  preview.style.top = `${top}px`;
}

function openPreview(link) {
  if (!previewsEnabled || !desktopQuery.matches) {
    return;
  }

  const entry = getGraphEntry(link.dataset.previewId);

  if (!entry) {
    return;
  }

  window.clearTimeout(closeTimer);
  activeLink = link;

  const preview = previewElement();
  preview.innerHTML = renderPageWindow(entry, siteGraph);
  positionPreview(preview, link);
  preview.hidden = false;
  link.setAttribute("aria-expanded", "true");
}

function closePreview() {
  window.clearTimeout(openTimer);
  const preview = previewElement();

  preview.hidden = true;

  if (activeLink) {
    activeLink.setAttribute("aria-expanded", "false");
  }

  activeLink = null;
}

function scheduleClose() {
  window.clearTimeout(closeTimer);
  closeTimer = window.setTimeout(closePreview, 140);
}

function scheduleOpen(link) {
  window.clearTimeout(openTimer);
  window.clearTimeout(closeTimer);
  openTimer = window.setTimeout(() => openPreview(link), 190);
}

function attachPreview(link) {
  if (link.closest(".site-nav") || link.closest(".site-footer")) {
    return;
  }

  link.setAttribute("aria-haspopup", "dialog");
  link.setAttribute("aria-expanded", "false");

  link.addEventListener("mouseenter", () => scheduleOpen(link));
  link.addEventListener("focus", () => scheduleOpen(link));
  link.addEventListener("mouseleave", scheduleClose);
  link.addEventListener("blur", scheduleClose);
}

function initPageWindows() {
  const links = document.querySelectorAll("a[data-preview-id]");

  links.forEach(attachPreview);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closePreview();
    }
  });

  window.addEventListener("scroll", closePreview, { passive: true });
  window.addEventListener("resize", closePreview);
}

initPreviewPreference();
enhanceLinks();
labelSidenotes();
initPageWindows();

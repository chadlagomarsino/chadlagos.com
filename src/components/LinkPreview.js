import { siteGraph, getGraphEntry } from "../content/siteGraph.js";
import { enhanceLinks } from "./EnhancedLink.js";
import { renderPageWindow } from "./PageWindow.js";
import { labelSidenotes } from "./Sidenote.js";
import "./ThemeToolbar.js";

const desktopQuery = window.matchMedia("(min-width: 820px) and (hover: hover)");
let activeLink = null;
let closeTimer = 0;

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
  if (!desktopQuery.matches) {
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

function attachPreview(link) {
  link.setAttribute("aria-haspopup", "dialog");
  link.setAttribute("aria-expanded", "false");

  link.addEventListener("mouseenter", () => openPreview(link));
  link.addEventListener("focus", () => openPreview(link));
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

enhanceLinks();
labelSidenotes();
initPageWindows();

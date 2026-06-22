export function enhanceLinks(root = document) {
  const links = root.querySelectorAll("a[href]");

  links.forEach((link) => {
    if (link.closest(".site-nav") || link.closest(".site-footer") || link.classList.contains("brand-link")) {
      return;
    }

    const url = new URL(link.href, window.location.href);
    const isExternal = url.origin !== window.location.origin;

    link.classList.add("enhanced-link");

    if (isExternal) {
      link.dataset.linkExternal = "true";
      link.rel = link.rel || "noopener";
    } else {
      link.dataset.linkInternal = "true";
    }
  });
}

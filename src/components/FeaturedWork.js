function initFeaturedWork() {
  const root = document.querySelector("[data-featured-work]");

  if (!root) {
    return;
  }

  const section = root.closest(".featured-work");
  const tabs = [...document.querySelectorAll("[data-featured-tab]")];
  const panels = [...root.querySelectorAll("[data-featured-panel]")];

  if (!section || tabs.length === 0 || panels.length === 0) {
    return;
  }

  section.classList.add("featured-work--enhanced");

  tabs.forEach((tab) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", `featured-${tab.dataset.featuredTab}`);
  });

  const nav = section.querySelector(".featured-work__nav");
  nav?.setAttribute("role", "tablist");

  panels.forEach((panel) => {
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("tabindex", "0");
  });

  function activate(id, options = {}) {
    const nextId = panels.some((panel) => panel.dataset.featuredPanel === id) ? id : panels[0].dataset.featuredPanel;

    tabs.forEach((tab) => {
      const isActive = tab.dataset.featuredTab === nextId;
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
      tab.setAttribute("aria-current", isActive ? "true" : "false");
      tab.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach((panel) => {
      panel.hidden = panel.dataset.featuredPanel !== nextId;
    });

    if (options.updateHash) {
      const activePanel = panels.find((panel) => panel.dataset.featuredPanel === nextId);
      if (activePanel) {
        history.replaceState(null, "", `#${activePanel.id}`);
      }
    }
  }

  function idFromHash() {
    const target = document.querySelector(window.location.hash);
    return target?.dataset?.featuredPanel;
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", (event) => {
      event.preventDefault();
      activate(tab.dataset.featuredTab, { updateHash: true });
      tab.focus();
    });

    tab.addEventListener("keydown", (event) => {
      const direction = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;

      if (!direction) {
        return;
      }

      event.preventDefault();
      const nextTab = tabs[(index + direction + tabs.length) % tabs.length];
      activate(nextTab.dataset.featuredTab, { updateHash: true });
      nextTab.focus();
    });
  });

  window.addEventListener("hashchange", () => {
    const nextId = idFromHash();
    if (nextId) {
      activate(nextId);
    }
  });

  activate(idFromHash() || "consulting");
}

initFeaturedWork();

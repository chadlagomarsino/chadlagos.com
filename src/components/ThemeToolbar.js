const root = document.documentElement;
const themeButton = document.querySelector("[data-theme-toggle]");
const fontButton = document.querySelector("[data-font-toggle]");
const fontScales = ["small", "medium", "large"];

function preferredTheme() {
  const stored = localStorage.getItem("theme");

  if (stored === "light" || stored === "dark") {
    return stored;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("theme", theme);

  if (themeButton) {
    themeButton.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    themeButton.querySelector("span").textContent = theme === "dark" ? "Light" : "Dark";
  }
}

function preferredFontScale() {
  const stored = localStorage.getItem("fontScale");

  return fontScales.includes(stored) ? stored : "medium";
}

function setFontScale(scale) {
  root.dataset.fontScale = scale;
  localStorage.setItem("fontScale", scale);

  if (fontButton) {
    fontButton.setAttribute("aria-label", `Set font size. Current size: ${scale}.`);
    fontButton.querySelector("strong").textContent = scale === "small" ? "A" : scale === "medium" ? "Aa" : "AA";
    fontButton.querySelector("span").textContent = scale;
  }
}

setTheme(preferredTheme());
setFontScale(preferredFontScale());

themeButton?.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

fontButton?.addEventListener("click", () => {
  const currentIndex = fontScales.indexOf(root.dataset.fontScale || "medium");
  const nextScale = fontScales[(currentIndex + 1) % fontScales.length];

  setFontScale(nextScale);
});

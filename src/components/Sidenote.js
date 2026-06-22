export function labelSidenotes(root = document) {
  const sidenotes = root.querySelectorAll(".sidenote");

  sidenotes.forEach((sidenote, index) => {
    if (!sidenote.hasAttribute("aria-label")) {
      sidenote.setAttribute("aria-label", `Sidenote ${index + 1}`);
    }
  });
}

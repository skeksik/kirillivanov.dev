// Theme toggle. Loaded in <head> without defer, so a saved choice is applied before the first paint.
// Without a saved choice the site follows the system setting (prefers-color-scheme).
(() => {
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch {}

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    if (!button) return;
    const system = matchMedia("(prefers-color-scheme: dark)");
    const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : system.matches);
    const sync = () => button.setAttribute("aria-pressed", String(isDark()));
    button.hidden = false;
    sync();
    system.addEventListener("change", sync);
    button.addEventListener("click", () => {
      const next = isDark() ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
      sync();
    });
  });
})();

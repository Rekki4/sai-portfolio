/* Theme toggle and footer year for 404 page */
const root = document.documentElement;
const btn = document.getElementById("theme-toggle");

if (btn) {
  const sync = (theme) => {
    root.setAttribute("data-theme", theme);
    btn.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
    btn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
  };
  sync(root.getAttribute("data-theme") || "dark");
  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    sync(next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch (_) {}
  });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

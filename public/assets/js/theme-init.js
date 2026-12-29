/* Early theme initialization (prevents theme flash, zero inline JS for strict CSP) */
(function () {
  var root = document.documentElement;
  root.classList.add("js-enabled");
  try {
    var saved = localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") {
      root.setAttribute("data-theme", saved);
    } else {
      root.setAttribute("data-theme", "dark");
    }
  } catch (_) {
    root.setAttribute("data-theme", "dark");
  }
})();

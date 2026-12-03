(() => {
  const key = "man-ho-lam.color-theme";
  const query = "screen and (prefers-color-scheme: dark)";
  const system = window.matchMedia(query);
  const sheet = document.getElementById("dark-style");
  const tint = document.querySelector('meta[name="theme-color"]');
  let choice = "system";
  let button;

  function loadChoice() {
    try {
      const saved = localStorage.getItem(key);
      choice = saved === "light" || saved === "dark" ? saved : "system";
    } catch {
      // Keep the current selection when the browser has disabled storage.
    }
  }

  function isDarkMode() {
    return choice === "dark" || (choice === "system" && system.matches);
  }

  function applyChoice() {
    const media = { system: query, light: "not all", dark: "screen" };
    sheet.media = media[choice];
    const isDark = isDarkMode();
    tint.content = isDark ? "#131923" : "#153d78";
    if (button) {
      button.setAttribute("aria-pressed", String(isDark));
      button.title = isDark ? "Switch to light mode" : "Switch to dark mode";
    }
  }

  function syncChoice() {
    loadChoice();
    applyChoice();
  }

  syncChoice();
  system.addEventListener("change", applyChoice);
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) syncChoice();
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) syncChoice();
  });

  document.addEventListener("DOMContentLoaded", () => {
    button = document.querySelector(".theme-toggle");
    applyChoice();
    button.hidden = false;
    button.addEventListener("click", () => {
      const next = isDarkMode() ? "light" : "dark";
      const systemTheme = system.matches ? "dark" : "light";
      choice = next === systemTheme ? "system" : next;
      applyChoice();
      try {
        if (choice === "system") localStorage.removeItem(key);
        else localStorage.setItem(key, choice);
      } catch {
        // Switching still works for this page when storage is unavailable.
      }
    });
  });
})();

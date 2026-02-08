const THEME_KEY = "theme";
let mediaQuery = null;

export function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "system";
  applyTheme(saved);
}

export function setTheme(mode) {
  localStorage.setItem(THEME_KEY, mode);
  applyTheme(mode);
}

function cleanupSystemListener() {
  if (mediaQuery) {
    mediaQuery.removeEventListener("change", handleSystemChange);
    mediaQuery = null;
  }
}

function handleSystemChange(e) {
  document.documentElement.classList.toggle("dark", e.matches);
}

function applyTheme(mode) {

  cleanupSystemListener();

  if (mode === "system") {
    mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    document.documentElement.classList.toggle("dark", mediaQuery.matches);
    mediaQuery.addEventListener("change", handleSystemChange);
    return;
  }

  // Manual mode MUST fully override system
  document.documentElement.classList.remove("dark");
  if (mode === "dark") {
    document.documentElement.classList.add("dark");
  }
}

"use strict";

// The small head script restores a saved choice before the first paint.
// CSS handles the system preference even when JavaScript is disabled.
const root = document.documentElement;
const toggle = document.querySelector("#theme");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const storageKey = "portfolio-theme";

function currentTheme() {
  return root.dataset.theme || (systemTheme.matches ? "dark" : "light");
}

function updateToggle() {
  const nextTheme = currentTheme() === "dark" ? "light" : "dark";
  const label = `Switch to ${nextTheme} mode`;
  toggle.setAttribute("aria-label", label);
  toggle.title = label;
  // Match browser UI chrome to the actual theme, including manual overrides.
  const color = currentTheme() === "dark" ? "#141416" : "#fafaf9";
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.content = color;
  });
}

toggle.addEventListener("click", () => {
  root.dataset.theme = currentTheme() === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(storageKey, root.dataset.theme);
  } catch {
    /* The theme still works without storage. */
  }
  updateToggle();
});

systemTheme.addEventListener?.("change", updateToggle);
updateToggle();
toggle.hidden = false;
document.querySelector("#year").textContent = new Date().getFullYear();

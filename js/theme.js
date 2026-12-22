const STORAGE_KEY = "alex-portfolio-theme";

export function initTheme() {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  setTheme(root, savedTheme || preferredTheme);

  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      setTheme(root, nextTheme);
      localStorage.setItem(STORAGE_KEY, nextTheme);
    });
  });
}

function setTheme(root, theme) {
  root.dataset.theme = theme;
  document.querySelectorAll(".theme-toggle").forEach((button) => {
    const light = theme === "dark";
    button.setAttribute("aria-label", `Switch to ${light ? "light" : "dark"} theme`);
    button.title = `Switch to ${light ? "light" : "dark"} theme`;
    button.innerHTML = `<span aria-hidden="true">${light ? "☼" : "☾"}</span>`;
  });
}

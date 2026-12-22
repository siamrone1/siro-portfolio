export function initNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;

  const close = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    links.classList.remove("is-open");
  };

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.setAttribute("aria-label", expanded ? "Close navigation" : "Open navigation");
    links.classList.toggle("is-open", expanded);
  });
  links.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });

  const currentPage = location.pathname.split("/").pop() || "index.html";
  const pageName = { "index.html": "home", "about.html": "about", "projects.html": "projects", "contact.html": "contact" }[currentPage];
  if (pageName) document.querySelector(`[data-nav="${pageName}"]`)?.setAttribute("aria-current", "page");
}

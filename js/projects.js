function safeExternalLink(url, label) {
  if (!url || !/^https?:\/\//i.test(url)) return "";
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function cardMarkup(project) {
  const technologies = project.technologies.map((technology) => `<span>${escapeHtml(technology)}</span>`).join("");
  const links = [safeExternalLink(project.demo, "Live preview"), safeExternalLink(project.source, "Source")].filter(Boolean).join("");
  return `<article class="project-card reveal" data-category="${escapeHtml(project.categoryKey)}">
    <div class="project-image"><img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.alt)}" loading="lazy" width="800" height="525"><span class="project-image-label">${escapeHtml(project.year)}</span></div>
    <div class="project-content"><div class="project-meta"><span>${escapeHtml(project.category)}</span><span>Selected project</span></div><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.description)}</p><div class="project-tech">${technologies}</div>${links ? `<div class="project-links">${links}</div>` : ""}</div>
  </article>`;
}

export function renderFeaturedProjects(projects) {
  const container = document.querySelector("#featured-projects");
  if (!container) return;
  container.innerHTML = projects.filter((project) => project.featured).slice(0, 3).map(cardMarkup).join("");
}

export function initProjects(projects) {
  const container = document.querySelector("#projects-grid");
  const filterContainer = document.querySelector("#project-filters");
  if (!container || !filterContainer) return;

  const categories = ["All", ...new Set(projects.map((project) => project.categoryKey))];
  const labels = new Map(projects.map((project) => [project.categoryKey, project.category]));
  filterContainer.innerHTML = categories.map((category, index) => {
    const label = category === "All" ? category : labels.get(category);
    return `<button type="button" class="filter-button" data-filter="${escapeHtml(category === "All" ? "all" : category)}" aria-pressed="${index === 0}">${escapeHtml(label)}</button>`;
  }).join("");

  const render = (filter) => {
    const matches = projects.filter((project) => filter === "all" || project.categoryKey === filter);
    container.innerHTML = matches.length ? matches.map(cardMarkup).join("") : '<p class="empty-state">No projects in this category just yet.</p>';
    const count = document.querySelector("#project-count");
    if (count) count.textContent = `${matches.length} project${matches.length === 1 ? "" : "s"} shown`;
  };
  filterContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    filterContainer.querySelectorAll("button").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    render(button.dataset.filter);
  });
  render("all");
}

import { initNavigation } from "./navigation.js";
import { initTheme } from "./theme.js";
import { initAnimations } from "./animations.js";
import { initContact } from "./contact.js";
import { initProjects, renderFeaturedProjects } from "./projects.js";

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function renderProfile(profile) {
  document.querySelectorAll("[data-profile-image]").forEach((image) => {
    if (profile.portrait) image.src = profile.portrait;
    image.alt = `Portrait illustration of ${profile.name}`;
  });
  document.querySelectorAll("[data-profile]").forEach((element) => {
    const value = profile[element.dataset.profile];
    if (value) element.textContent = value;
  });
  document.querySelectorAll("[data-profile-href]").forEach((element) => {
    const key = element.dataset.profileHref;
    if (profile[key]) {
      element.href = key === "email" ? `mailto:${profile[key]}` : profile[key];
    }
  });
  document.querySelectorAll("[data-social]").forEach((link) => {
    const url = profile.socials?.[link.dataset.social];
    if (url) link.href = url;
  });
  document.querySelectorAll("[data-year]").forEach((element) => { element.textContent = String(new Date().getFullYear()); });
  const description = document.querySelector('meta[name="description"]');
  if (description && profile.tagline && location.pathname.endsWith("index.html")) description.content = profile.tagline;
  document.title = document.title.replace("Alex Morgan", profile.name);
  const socialTitle = document.querySelector('meta[property="og:title"]');
  if (socialTitle) socialTitle.content = socialTitle.content.replace("Alex Morgan", profile.name);
  const socialImage = document.querySelector('meta[property="og:image"]');
  if (socialImage && profile.portrait) socialImage.content = new URL(profile.portrait, document.baseURI).href;
  document.querySelectorAll(".brand").forEach((brand) => brand.setAttribute("aria-label", `${profile.name} home`));
}

function renderStats(stats = []) {
  const container = document.querySelector("#stats");
  if (!container) return;
  container.innerHTML = stats.map((stat) => `<div class="stat-card glass reveal"><span class="stat-value">${escapeHtml(stat.value)}</span><span class="stat-label">${escapeHtml(stat.label)}</span></div>`).join("");
}

function renderSkills(skills = []) {
  const container = document.querySelector("#skills-grid");
  if (!container) return;
  container.innerHTML = skills.map((group, index) => `<article class="skill-card glass reveal"><div class="card-topline"><span class="skill-icon" aria-hidden="true">${escapeHtml(group.icon)}</span><span class="card-number">0${index + 1}</span></div><h3>${escapeHtml(group.group)}</h3>${group.items.map((skill) => `<div class="skill-item"><div class="skill-label"><span>${escapeHtml(skill.name)}</span><span>${Number(skill.level)}%</span></div><div class="skill-track" role="img" aria-label="${escapeHtml(skill.name)}: ${Number(skill.level)} percent"><span style="--skill-level:${Math.max(0, Math.min(100, Number(skill.level)))}%"></span></div></div>`).join("")}</article>`).join("");
}

function renderServices(services = []) {
  const container = document.querySelector("#services-grid");
  if (!container) return;
  container.innerHTML = services.map((service) => `<article class="service-card glass reveal"><div class="card-topline"><span class="service-icon" aria-hidden="true">${escapeHtml(service.icon)}</span><span class="service-number">${escapeHtml(service.number)}</span></div><h3>${escapeHtml(service.title)}</h3><p>${escapeHtml(service.description)}</p><div class="service-tags">${service.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div></article>`).join("");
}

function renderExperience(experience = []) {
  const container = document.querySelector("#experience");
  if (!container) return;
  container.innerHTML = experience.map((item) => `<article class="timeline-item reveal"><div class="timeline-date">${escapeHtml(item.date)}<span class="timeline-type">${escapeHtml(item.type)}</span></div><div class="timeline-content"><h3>${escapeHtml(item.title)}</h3><div class="timeline-org">${escapeHtml(item.organization)}</div><p>${escapeHtml(item.description)}</p></div></article>`).join("");
}

async function initialize() {
  initNavigation();
  initTheme();
  try {
    const [profileResponse, projectsResponse] = await Promise.all([
      fetch("./data/profile.json"), fetch("./data/projects.json")
    ]);
    if (!profileResponse.ok || !projectsResponse.ok) throw new Error("Portfolio content could not be loaded.");
    const [profile, projects] = await Promise.all([profileResponse.json(), projectsResponse.json()]);
    renderProfile(profile);
    renderStats(profile.stats);
    renderSkills(profile.skills);
    renderServices(profile.services);
    renderExperience(profile.experience);
    renderFeaturedProjects(projects);
    initProjects(projects);
    initContact(profile);
    initAnimations();
  } catch (error) {
    console.error("Portfolio initialization failed:", error);
    document.querySelectorAll("#skills-grid,#services-grid,#stats,#experience,#featured-projects,#projects-grid").forEach((container) => {
      container.innerHTML = '<p class="empty-state">Portfolio content is unavailable. Please try again later.</p>';
    });
    const status = document.querySelector("#form-status");
    if (status) { status.textContent = "Portfolio configuration could not be loaded. Please use the email link instead."; status.dataset.state = "error"; }
  }
}

initialize();

/**
 * Safe DOM & HTML Rendering Helpers (XSS-safe by default)
 */

import { iconSvg } from "./icons.js";

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function safeUrl(url) {
  const raw = String(url ?? "").trim();
  if (!raw) return "";
  if (raw.startsWith("https://") || raw.startsWith("http://") || raw.startsWith("mailto:") || raw.startsWith("tel:")) {
    return raw;
  }
  if (!raw.includes(":") && (raw.startsWith("/") || raw.startsWith("./") || raw.startsWith("assets/"))) {
    return raw;
  }
  return "";
}

export function renderFocusAreas(container, items) {
  if (!container) return;
  container.innerHTML = items
    .map(
      (item) => `
      <div class="focus-tile">
        <h4>${escapeHtml(item.title)}</h4>
        <p>${escapeHtml(item.description)}</p>
      </div>`
    )
    .join("");
}

export function renderSkillGroups(container, groups) {
  if (!container) return;
  container.innerHTML = groups
    .map(
      (group) => `
      <article class="skill-card" data-reveal>
        <div class="skill-card-head">
          <div class="skill-icon">${iconSvg(group.icon, 17)}</div>
          <div>
            <h3>${escapeHtml(group.title)}</h3>
            <p>${escapeHtml(group.subtitle)}</p>
          </div>
        </div>
        <div class="tag-list">
          ${group.skills.map((skill) => `<span class="tag">${escapeHtml(skill)}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");
}

export function renderFilterBar(container, categories, activeId = "all") {
  if (!container) return;
  container.innerHTML = categories
    .map(
      (cat) => `
      <button
        type="button"
        class="filter-btn${cat.id === activeId ? " is-active" : ""}"
        data-filter="${escapeHtml(cat.id)}"
        aria-pressed="${cat.id === activeId ? "true" : "false"}"
      >${escapeHtml(cat.label)}</button>`
    )
    .join("");
}

export function renderProjects(container, projects) {
  if (!container) return;
  container.innerHTML = projects
    .map((p) => {
      const live = safeUrl(p.liveUrl);
      const repo = safeUrl(p.githubUrl);
      const statusHtml = [
        live
          ? `<a class="project-ext-link" href="${escapeHtml(live)}" target="_blank" rel="noopener noreferrer">Live ${iconSvg("arrowUpRight", 13)}</a>`
          : "",
        repo
          ? `<a class="project-ext-link" href="${escapeHtml(repo)}" target="_blank" rel="noopener noreferrer">GitHub ${iconSvg("arrowUpRight", 13)}</a>`
          : "",
      ]
        .filter(Boolean)
        .join("");

      return `
      <article class="project-card" data-category="${escapeHtml(p.category)}" data-project-id="${escapeHtml(p.id)}" data-reveal>
        <div class="project-media">
          <img
            src="${escapeHtml(safeUrl(p.image))}"
            alt="${escapeHtml(p.imageAlt)}"
            width="640"
            height="360"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div class="project-body">
          <div class="project-meta-row">
            <span class="project-category">${escapeHtml(p.categoryLabel)}</span>
            <span class="project-duration">${escapeHtml(p.duration)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(p.title)}</h3>
          <p class="project-summary">${escapeHtml(p.summary)}</p>
          <div class="project-tech">
            ${p.technologies.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="project-footer">
            <button type="button" class="btn btn-sm" data-open-project="${escapeHtml(p.id)}">
              View Details
              ${iconSvg("arrowUpRight", 14)}
            </button>
            <div class="project-status-links">
              ${statusHtml || `<span>${escapeHtml(p.status)}</span>`}
            </div>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

export function renderJourney(container, projects) {
  if (!container) return;
  container.innerHTML = projects
    .map(
      (p) => `
      <li class="timeline-item" data-reveal>
        <div class="timeline-head">
          <h3>${escapeHtml(p.title)}</h3>
          <span class="timeline-duration">${escapeHtml(p.duration)}</span>
        </div>
        <div class="timeline-role">${escapeHtml(p.categoryLabel)} · ${escapeHtml(p.status)}</div>
        <p>${escapeHtml(p.summary)}</p>
      </li>`
    )
    .join("");
}

export function renderSimpleList(container, items) {
  if (!container) return;
  container.innerHTML = items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

export function renderSocialLinks(container, socials) {
  if (!container) return;
  const active = socials.filter((s) => Boolean(safeUrl(s.url)));
  container.innerHTML = active
    .map(
      (s) => `
      <a class="social-link" href="${escapeHtml(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer">
        ${iconSvg(s.id, 16)}
        <span>${escapeHtml(s.label)}</span>
        ${iconSvg("arrowUpRight", 13)}
      </a>`
    )
    .join("");
}

/**
 * Dedicated Resume / CV Page Renderer & Controls
 */

import { SITE_CONFIG } from "./site-config.js";
import { escapeHtml, safeUrl } from "./render.js";

function initThemeToggle() {
  const root = document.documentElement;
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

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

function renderResume() {
  const target = document.getElementById("resume-content");
  if (!target) return;

  const { person, socials, skillGroups, projects, education, languages, hobbies, resumeSummary } = SITE_CONFIG;
  const activeSocials = socials.filter((s) => Boolean(safeUrl(s.url)));

  target.innerHTML = `
    <header class="resume-header">
      <div class="resume-header-left">
        <div class="resume-photo">
          <img
            src="${escapeHtml(person.photo.webp480)}"
            alt="${escapeHtml(person.photo.alt)}"
            width="92"
            height="101"
          />
        </div>
        <div>
          <h1 class="resume-name">${escapeHtml(person.fullName)}</h1>
          <p class="resume-role">Fresher · Digital Business, Marketing &amp; Technology Enthusiast</p>
        </div>
      </div>
      <div class="resume-contact-list">
        <a href="mailto:${escapeHtml(person.email)}">${escapeHtml(person.email)}</a>
        <a href="tel:${escapeHtml(person.phoneHref)}">${escapeHtml(person.phoneDisplay)}</a>
        <span>${escapeHtml(person.location)}</span>
      </div>
    </header>

    <div class="resume-grid">
      <aside class="resume-sidebar">
        <section class="resume-block">
          <h2>Personal Info</h2>
          <div class="resume-meta-list">
            <div class="resume-meta-item"><span>Name</span><span>${escapeHtml(person.fullName)}</span></div>
            <div class="resume-meta-item"><span>Identity</span><span>${escapeHtml(person.nickname)}</span></div>
            <div class="resume-meta-item"><span>Status</span><span>Fresher</span></div>
            <div class="resume-meta-item"><span>City</span><span>${escapeHtml(person.city)}</span></div>
            <div class="resume-meta-item"><span>Country</span><span>${escapeHtml(person.country)}</span></div>
          </div>
        </section>

        <section class="resume-block">
          <h2>Skills</h2>
          ${skillGroups
            .map(
              (group) => `
              <div class="resume-skill-group">
                <h3>${escapeHtml(group.title)}</h3>
                <div class="resume-skill-tags">
                  ${group.skills.map((s) => `<span>${escapeHtml(s)}</span>`).join("")}
                </div>
              </div>`
            )
            .join("")}
        </section>

        <section class="resume-block">
          <h2>Languages</h2>
          <ul class="resume-simple-list">
            ${languages.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}
          </ul>
        </section>

        <section class="resume-block">
          <h2>Hobbies &amp; Interests</h2>
          <ul class="resume-simple-list">
            ${hobbies.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
        </section>

        <section class="resume-block">
          <h2>Social Profiles</h2>
          <ul class="resume-simple-list">
            ${activeSocials
              .map(
                (s) =>
                  `<li><a href="${escapeHtml(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}: ${escapeHtml(s.handle)}</a></li>`
              )
              .join("")}
          </ul>
        </section>
      </aside>

      <div class="resume-main">
        <section class="resume-block">
          <h2>Profile Summary</h2>
          <p class="resume-summary">${escapeHtml(resumeSummary)}</p>
        </section>

        <section class="resume-block">
          <h2>Projects &amp; Practical Experience</h2>
          ${projects
            .map(
              (p) => `
              <article class="resume-project">
                <div class="resume-project-head">
                  <h3>${escapeHtml(p.title)}</h3>
                  <span class="resume-project-duration">${escapeHtml(p.duration)}</span>
                </div>
                <div class="resume-project-cat">${escapeHtml(p.categoryLabel)} · ${escapeHtml(p.status)}</div>
                <ul class="resume-bullets">
                  ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
                </ul>
              </article>`
            )
            .join("")}
        </section>

        <section class="resume-block">
          <h2>Education</h2>
          ${education
            .map(
              (e) => `
              <div class="resume-edu-item">
                <h3>${escapeHtml(e.credential)} · ${escapeHtml(e.year)}</h3>
                <p>${escapeHtml(e.location)} · ${escapeHtml(e.medium)}</p>
              </div>`
            )
            .join("")}
        </section>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  renderResume();

  const printBtn = document.getElementById("print-resume");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});

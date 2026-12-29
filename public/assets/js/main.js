/**
 * Main Interactive Controller — Sai Suman Dey (Rekki) Portfolio
 */

import { SITE_CONFIG } from "./site-config.js";
import { iconSvg } from "./icons.js";
import {
  escapeHtml,
  safeUrl,
  renderFocusAreas,
  renderSkillGroups,
  renderFilterBar,
  renderProjects,
  renderJourney,
  renderSimpleList,
  renderSocialLinks,
} from "./render.js";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

/* ---------- Theme Toggle ---------- */
function initThemeToggle() {
  const root = document.documentElement;
  const toggles = document.querySelectorAll("[data-theme-toggle]");
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  const syncTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    if (metaTheme) metaTheme.setAttribute("content", theme === "light" ? "#fafafa" : "#09090b");
    toggles.forEach((btn) => {
      btn.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
      btn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
    });
  };

  syncTheme(root.getAttribute("data-theme") || "dark");

  toggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      syncTheme(next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (_) {}
    });
  });
}

/* ---------- Page Loader ---------- */
function initLoader() {
  const loader = document.getElementById("page-loader");
  if (!loader) return;
  const hide = () => loader.classList.add("is-done");
  if (prefersReducedMotion) {
    hide();
    return;
  }
  window.setTimeout(hide, 360);
  window.addEventListener("load", () => window.setTimeout(hide, 120), { once: true });
}

/* ---------- Header, Scroll Progress & Back-to-Top ---------- */
function initScrollChrome() {
  const header = document.getElementById("site-header");
  const progress = document.getElementById("page-progress");
  const topBtn = document.getElementById("back-to-top");

  const update = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (topBtn) topBtn.classList.toggle("is-visible", y > 460);
    if (progress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    }
  };

  window.addEventListener("scroll", update, { passive: true });
  update();

  if (topBtn) {
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
}

/* ---------- Mobile Navigation Drawer ---------- */
function initMobileMenu() {
  const openBtn = document.getElementById("menu-open");
  const closeBtn = document.getElementById("menu-close");
  const drawer = document.getElementById("mobile-drawer");
  if (!openBtn || !drawer) return;

  const setOpen = (isOpen) => {
    drawer.classList.toggle("is-open", isOpen);
    drawer.setAttribute("aria-hidden", isOpen ? "false" : "true");
    openBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    document.body.classList.toggle("menu-open", isOpen);
    if (isOpen && closeBtn) closeBtn.focus();
    if (!isOpen) openBtn.focus();
  };

  openBtn.addEventListener("click", () => setOpen(true));
  if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));

  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) setOpen(false);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      setOpen(false);
    }
  });
}

/* ---------- Active Nav Highlight ---------- */
function initActiveNav() {
  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll(".nav-link[data-section], .mobile-nav-links a[data-section]")];
  if (!sections.length || !links.length || !("IntersectionObserver" in window)) return;

  const setActive = (id) => {
    links.forEach((a) => a.classList.toggle("is-active", a.dataset.section === id));
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActive(visible[0].target.id);
    },
    { rootMargin: "-25% 0px -60% 0px", threshold: [0.05, 0.2, 0.5] }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ---------- Scroll Reveal ---------- */
function initScrollReveal() {
  const targets = [...document.querySelectorAll("[data-reveal]")];
  if (!targets.length) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ---------- Animated Role Text ---------- */
function initRoleRotator() {
  const el = document.getElementById("role-rotator");
  const roles = SITE_CONFIG.roles;
  if (!el || !roles.length) return;

  el.textContent = roles[0];
  if (prefersReducedMotion || roles.length < 2) return;

  let index = 0;
  window.setInterval(() => {
    el.classList.add("is-switching");
    window.setTimeout(() => {
      index = (index + 1) % roles.length;
      el.textContent = roles[index];
      el.classList.remove("is-switching");
    }, 220);
  }, 2900);
}

/* ---------- Project Filtering ---------- */
function initProjectFilter() {
  const bar = document.getElementById("project-filters");
  const grid = document.getElementById("projects-grid");
  if (!bar || !grid) return;

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    const category = btn.dataset.filter;

    bar.querySelectorAll("[data-filter]").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });

    grid.querySelectorAll("[data-category]").forEach((card) => {
      const match = category === "all" || card.dataset.category === category;
      card.classList.toggle("is-hidden", !match);
      if (match) card.classList.add("is-revealed");
    });
  });
}

/* ---------- Project Modal ---------- */
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const dialog = document.getElementById("modal-dialog");
  const closeBtn = document.getElementById("modal-close");
  const content = document.getElementById("modal-content");
  if (!modal || !dialog || !content) return;

  let lastTrigger = null;

  const openModal = (projectId, trigger) => {
    const project = SITE_CONFIG.projects.find((p) => p.id === projectId);
    if (!project) return;
    lastTrigger = trigger || null;

    const live = safeUrl(project.liveUrl);
    const repo = safeUrl(project.githubUrl);

    const actions = [
      live
        ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(live)}" target="_blank" rel="noopener noreferrer">Live Website ${iconSvg("arrowUpRight", 14)}</a>`
        : `<span class="btn btn-sm btn-disabled" aria-disabled="true">Live URL · Placeholder</span>`,
      repo
        ? `<a class="btn btn-sm" href="${escapeHtml(repo)}" target="_blank" rel="noopener noreferrer">GitHub ${iconSvg("arrowUpRight", 14)}</a>`
        : `<span class="btn btn-sm btn-disabled" aria-disabled="true">GitHub · Placeholder</span>`,
    ].join("");

    content.innerHTML = `
      <div class="modal-media">
        <img src="${escapeHtml(safeUrl(project.image))}" alt="${escapeHtml(project.imageAlt)}" width="640" height="360" />
      </div>
      <div class="modal-body">
        <div class="project-meta-row">
          <span class="project-category">${escapeHtml(project.categoryLabel)}</span>
          <span class="project-duration">${escapeHtml(project.duration)} · ${escapeHtml(project.status)}</span>
        </div>
        <h2 class="modal-title" id="modal-title">${escapeHtml(project.title)}</h2>
        <p class="modal-desc">${escapeHtml(project.description)}</p>
        <div>
          <div class="modal-section-label">Key Work & Focus</div>
          <ul class="modal-highlights">
            ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
        </div>
        <div>
          <div class="modal-section-label">Areas & Technologies</div>
          <div class="project-tech">
            ${project.technologies.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
        <div class="modal-actions">
          ${actions}
          ${!live && !repo ? `<span class="modal-placeholder-note">Links can be added in site-config.js once published.</span>` : ""}
        </div>
      </div>
    `;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-project]");
    if (trigger) {
      openModal(trigger.dataset.openProject, trigger);
    }
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      closeModal();
    }
  });
}

/* ---------- Copy Contact Buttons ---------- */
function initCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy || "";
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch (_) {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast(`Copied: ${text}`);
      }
    });
  });
}

/* ---------- Contact Form (Validation + Honeypot + Safe Dual Mode) ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const modeNote = document.getElementById("form-mode-note");
  if (!form || !status) return;

  const endpoint = safeUrl(SITE_CONFIG.contactForm.endpoint);
  const cooldownMs = (SITE_CONFIG.contactForm.cooldownSeconds || 15) * 1000;
  let lastSubmitTime = 0;

  if (modeNote) {
    modeNote.textContent = endpoint
      ? "Messages are sent securely via your configured form endpoint."
      : `Submits as a pre-filled email draft to ${SITE_CONFIG.person.email}.`;
  }

  const setFieldError = (id, message) => {
    const input = form.querySelector(`#${id}`);
    const err = form.querySelector(`[data-error-for="${id}"]`);
    if (input) input.classList.toggle("is-invalid", Boolean(message));
    if (err) err.textContent = message || "";
  };

  const setStatus = (type, text) => {
    status.className = `form-status is-visible is-${type}`;
    status.textContent = text;
  };

  const sanitize = (str) => String(str || "").trim().replace(/\s+/g, " ");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form-status";
    status.textContent = "";

    // Honeypot spam protection
    const hp = form.querySelector('[name="website"]');
    if (hp && hp.value.trim() !== "") {
      setStatus("error", "Submission blocked. Please try again.");
      return;
    }

    const now = Date.now();
    if (now - lastSubmitTime < cooldownMs) {
      setStatus("error", "Please wait a few seconds before sending another message.");
      return;
    }

    const name = sanitize(form.name.value);
    const email = sanitize(form.email.value);
    const subject = sanitize(form.subject.value);
    const message = String(form.message.value || "").trim();

    let valid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    setFieldError("contact-name", name.length >= 2 ? "" : "Please enter your name (at least 2 characters).");
    if (name.length < 2) valid = false;

    setFieldError("contact-email", emailRegex.test(email) ? "" : "Please enter a valid email address.");
    if (!emailRegex.test(email)) valid = false;

    setFieldError("contact-subject", subject.length >= 3 ? "" : "Please enter a short subject (at least 3 characters).");
    if (subject.length < 3) valid = false;

    setFieldError("contact-message", message.length >= 10 ? "" : "Please enter a message (at least 10 characters).");
    if (message.length < 10) valid = false;

    if (!valid) {
      setStatus("error", "Please check the highlighted fields and try again.");
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    lastSubmitTime = now;

    if (endpoint) {
      if (submitBtn) submitBtn.disabled = true;
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            website: hp ? hp.value.trim() : "",
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.ok === false) {
          throw new Error(data.error || "Request failed");
        }
        form.reset();
        setStatus("success", "Thank you — your message has been delivered. I’ll get back to you soon.");
      } catch (err) {
        const detail = err && err.message && err.message !== "Request failed" ? `${err.message} ` : "";
        setStatus(
          "error",
          `${detail}You can also email me directly at ${SITE_CONFIG.person.email}.`
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
      return;
    }

    // Documented zero-backend mode: open pre-filled email draft honestly
    const bodyText = `Hi Sai,\n\n${message}\n\n—\nFrom: ${name}\nEmail: ${email}`;
    const mailto = `mailto:${encodeURIComponent(SITE_CONFIG.person.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    setStatus(
      "success",
      `Validation passed! Opening your email client to send this message to ${SITE_CONFIG.person.email}. If nothing opens, copy the email address on the left.`
    );
    window.location.href = mailto;
  });

  // Clear inline error as the user fixes each field
  ["contact-name", "contact-email", "contact-subject", "contact-message"].forEach((id) => {
    const field = form.querySelector(`#${id}`);
    if (field) {
      field.addEventListener("input", () => setFieldError(id, ""));
    }
  });
}

/* ---------- Hydrate Sections from Config ---------- */
function hydrateContent() {
  renderFocusAreas(document.getElementById("focus-grid"), SITE_CONFIG.about.focusAreas);
  renderSkillGroups(document.getElementById("skills-grid"), SITE_CONFIG.skillGroups);
  renderFilterBar(document.getElementById("project-filters"), SITE_CONFIG.projectCategories, "all");
  renderProjects(document.getElementById("projects-grid"), SITE_CONFIG.projects);
  renderJourney(document.getElementById("journey-timeline"), SITE_CONFIG.projects);
  renderSimpleList(document.getElementById("languages-list"), SITE_CONFIG.languages);
  renderSimpleList(document.getElementById("hobbies-list"), SITE_CONFIG.hobbies);
  renderSocialLinks(document.getElementById("social-row"), SITE_CONFIG.socials);

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateContent();
  initThemeToggle();
  initLoader();
  initScrollChrome();
  initMobileMenu();
  initActiveNav();
  initRoleRotator();
  initProjectFilter();
  initProjectModal();
  initCopyButtons();
  initContactForm();
  initScrollReveal();
});

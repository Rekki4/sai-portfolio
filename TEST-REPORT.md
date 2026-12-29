# Audit, Upgrade & Verification Report

## 1. Original Project & Integrity Verification

All three original files match **100% by SHA-256 checksum**:

| File | SHA-256 | Verified Locations |
|---|---|---|
| `Sai-Suman-Dey-CV.pdf` | `2deb3e81...f3bec` | `sai-portfolio/`, `backup/`, `public/assets/docs/` |
| `profile.jpg` (PNG, 1199×1312) | `d4fb1204...20670` | `sai-portfolio/`, `backup/`, `public/assets/images/profile-original.jpg` |
| `index.html` | `f27c881f...ce81` | `sai-portfolio/`, `backup/` |

Total `public/` directory size: **2.8 MB** (2.0 MB is the untouched archival copy `profile-original.jpg`, never fetched on page load; optimized active hero portrait `profile-800.webp` is **68 KB**, **−96.6%** smaller).

## 2. Contact Backend & Security Preparation

- Added Cloudflare Pages Function: `functions/api/contact.js` (`/api/contact`)
  - Uses encrypted Cloudflare Environment Variables (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `ALLOWED_ORIGIN`) — **zero secrets in frontend JS or Git**.
  - Enforces `POST`-only (`405`), `application/json` (`415`), `16 KB` body limit, same-origin / `ALLOWED_ORIGIN` check (`403`), honeypot trap, CRLF stripping, HTML escaping, email regex check, and honest `503` if unconfigured.
- Added `.dev.vars.example` (template only, no real keys) and `.gitignore` (ignores `backup/`, `.dev.vars`, `.env*`, `*.zip`).
- Added Open Graph & Twitter preview metadata to `public/resume.html`.
- Local Git repo initialized on branch `main`; `git check-ignore -v backup/ .dev.vars` confirmed both are excluded.

## 3. Automated Functional & Security Test Results (Google Chrome 159)

### Cloudflare Function V8 Unit Checks (`functions/api/contact.js`)
- ES module syntax: **OK**
- Missing secrets (`RESEND_API_KEY`): returns **`503`** (honest unconfigured state)
- Honeypot triggered: returns **`200`** silently (drops bot spam)
- Invalid email address: returns **`400`**
- Non-POST method: returns **`405`**
- Wrong `Content-Type`: returns **`415`**
- Cross-origin rejection: enforced in runtime via `Origin` header check (`403` on Cloudflare Workers/Pages)

### Interactive & Link Audit (`public/index.html` + `resume.html` + `404.html`)
- Broken `#anchor` links: **`0`**
- Local `href` statuses: `resume.html` → **`200`**, `assets/docs/Sai-Suman-Dey-CV.pdf` → **`200`**
- External links missing `rel="noopener noreferrer"`: **`0`**
- All 4 project modals tested (`soma-marketplace`, `popfinity`, `scanify-tools`, `telegram-bots`): **all opened and closed via `Escape`**
- Project category filters: `all=4`, `business=1`, `web=2`, `automation=1` (**PASS**)
- Back-to-top button visible after scroll: **`True`**
- Contact form honeypot spam block: **`Submission blocked. Please try again.`** (**PASS**)
- Contact form empty submit validation: **4 field errors displayed** (**PASS**)
- Theme persistence across page navigation (`index.html` → `resume.html`): **`light → light → reset dark`** (**PASS**)
- Mobile drawer (`390×844`): **PASS**
- Resume Print-to-PDF (`Page.printToPDF`): **1-page A4 PDF** (`397 KB`), visually inspected (**PASS**)
- Console, CSP, and HTTP errors across all tests: **`0`**

### Responsive Overflow Matrix

| Page | `1920×1080` | `1440×900` | `1280×800` | `768×1024` | `390×844` | `360×740` |
|---|---|---|---|---|---|---|
| `index.html` | No overflow | No overflow | No overflow | `0px` | `0px` | `0px` |
| `resume.html` | No overflow | No overflow | No overflow | `0px` | `0px` | `0px` |
| `404.html` | `0px` | `0px` | `0px` | `0px` | `0px` | `0px` |

*(Negative desktop values `-10px` reflect thin overlay/scrollbar width inside `scrollWidth - innerWidth`; zero horizontal scrolling on any viewport.)*

## 4. Deployment Status

- Local Git repository initialized (`main`), **no remote added, nothing pushed, nothing deployed, nothing purchased**.
- Follow [CLOUDFLARE-DEPLOY.md](CLOUDFLARE-DEPLOY.md) for Nobara Linux 44 push & Cloudflare Pages connection steps.

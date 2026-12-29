# Sai Suman Dey (Rekki) — Personal Portfolio

Upgraded personal portfolio website built with clean, zero-dependency HTML5, CSS3, and modern ES6 modules — optimized for performance, accessibility, strict security (CSP), and Cloudflare Pages deployment.

## Project Structure

```text
portfolio/
├── backup/                        # Exact untouched backup of original sai-portfolio/
│   ├── index.html
│   ├── profile.jpg
│   └── Sai-Suman-Dey-CV.pdf
├── public/                        # Production-ready Cloudflare Pages output directory
│   ├── index.html                 # Main portfolio page
│   ├── resume.html                # Dedicated online & single-page A4 print/PDF CV
│   ├── 404.html                   # Custom branded 404 page
│   ├── site.webmanifest           # Web app manifest
│   ├── robots.txt                 # Search crawler directives
│   ├── sitemap.xml                # XML sitemap
│   ├── _headers                   # Cloudflare Pages security headers (incl. strict CSP)
│   ├── _redirects                 # Clean URL redirects (/cv, /resume, /home)
│   └── assets/
│       ├── css/
│       │   ├── tokens.css         # Design tokens (Dark default + Light theme)
│       │   ├── main.css           # Main responsive styles
│       │   └── resume.css         # Resume page + A4 single-page @media print styles
│       ├── js/
│       │   ├── site-config.js     # ⭐ Centralized config (edit your info here)
│       │   ├── theme-init.js      # Early theme setup (prevents FOUC)
│       │   ├── icons.js           # Inline monochrome SVG icon helpers
│       │   ├── render.js          # XSS-safe DOM rendering helpers
│       │   ├── main.js            # Interactive features & contact form logic
│       │   ├── resume.js          # Resume renderer & Print/PDF trigger
│       │   └── error.js           # 404 page theme & footer helper
│       ├── images/
│       │   ├── profile-original.jpg    # Preserved original portrait
│       │   ├── profile-800.webp / .jpg # Optimized 800px portrait (~68 KB WebP)
│       │   ├── profile-480.webp / .jpg # Optimized 480px portrait (~26 KB WebP)
│       │   ├── profile-avatar-256.webp # Square avatar (~7 KB WebP)
│       │   ├── og-cover.png            # 1200×630 Open Graph / Twitter share card
│       │   └── projects/               # Crisp monochrome SVG project visuals
│       ├── docs/
│       │   └── Sai-Suman-Dey-CV.pdf    # Preserved original CV PDF
│       └── icons/
│           ├── favicon.svg
│           ├── favicon-32x32.png
│           ├── apple-touch-icon.png
│           ├── icon-192.png
│           └── icon-512.png
├── README.md
├── CLOUDFLARE-DEPLOY.md           # Step-by-step deployment guide for Nobara Linux 44
└── TEST-REPORT.md                 # Automated & visual QA verification results
```

> **Note:** The original source folder `/home/rekki/Downloads/sai-portfolio` was left completely untouched, and a SHA-256-verified copy is stored in `backup/`.

## Updating Your Information

Edit **`public/assets/js/site-config.js`** to update:

- Name, tagline, bio, location, email, phone
- Social profile URLs (add your real GitHub or Telegram URLs to `socials` — empty entries remain hidden automatically)
- Skills & categories
- Projects (`liveUrl`, `githubUrl`, descriptions, highlights, durations)
- Education, languages, and hobbies
- Future business initiatives (commented placeholders ready for SOMA Enterprises, SOMA Flix, SOMA Labs)
- Contact form endpoint (optional Formspree / Web3Forms / Pages Function URL)

> Also remember to update static `<meta>`, `<link rel="canonical">`, `robots.txt`, and `sitemap.xml` when you connect a custom domain.

## Local Preview on Nobara Linux 44

No Node.js or build step is required. Using Python 3 (already installed on Nobara Linux 44):

```bash
cd /home/rekki/Downloads/portfolio/public
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser. Press `Ctrl+C` to stop the server.

## Contact Form Setup

Out of the box, the contact form performs:
- Client-side field validation
- Hidden honeypot spam protection
- Submission cooldown timer
- Input sanitization
- Opens a pre-filled `mailto:` email draft to `saisumandey@outlook.com` (honest zero-backend behavior — no fake "sent" message)

To enable direct server-backed submissions without exposing API keys:
1. Create a free form endpoint on [Formspree](https://formspree.io) (or deploy a Cloudflare Pages Function).
2. Paste the endpoint URL into `contactForm.endpoint` in `public/assets/js/site-config.js`.
3. Add that endpoint's origin (e.g. `https://formspree.io`) to `connect-src` in `public/_headers`.

## Deployment

See [CLOUDFLARE-DEPLOY.md](CLOUDFLARE-DEPLOY.md) for complete Cloudflare Pages instructions tailored to Nobara Linux 44. Nothing has been published or deployed automatically.

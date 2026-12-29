# Cloudflare Pages Free Hosting & Email Delivery Guide (Nobara Linux 44)

This repository is pre-configured for **Cloudflare Pages FREE tier** with a free `*.pages.dev` subdomain, automatic HTTPS, GitHub CI/CD, and an optional built-in serverless contact form backend (`functions/api/contact.js`).

> **Nothing has been deployed or purchased.** Follow the steps below whenever you are ready.

---

## 1. Choose Your Free `*.pages.dev` Subdomain

Your **Cloudflare Pages project name** becomes your free URL: `<project-name>.pages.dev`.

Recommended professional options (first choice currently referenced in the code):
1. `saisumandey.pages.dev` — cleanest personal brand for career + business (**currently configured**)
2. `saisumandey-portfolio.pages.dev` — clear backup if `saisumandey` is taken
3. `sai-suman-dey.pages.dev` — hyphenated alternative
4. `rekki.pages.dev` — short, memorable online identity (better if focused purely on personal/creative brand)

If you pick a different subdomain than `saisumandey.pages.dev`, update all 12 references in one command on Nobara Linux 44:

```bash
cd /home/rekki/Downloads/portfolio
grep -rl "saisumandey\.pages\.dev" public/ .dev.vars.example | xargs sed -i 's/saisumandey\.pages\.dev/YOUR-CHOSEN-NAME.pages.dev/g'
```

*(Files updated automatically: `public/index.html`, `public/resume.html`, `public/404.html`, `public/robots.txt`, `public/sitemap.xml`, `public/assets/js/site-config.js`, and `.dev.vars.example`.)*

---

## 2. Exact Git Commands for Nobara Linux 44

The local Git repository is already initialized on branch `main` with `.gitignore` protecting `backup/` and any `.env` / `.dev.vars` secrets.

```bash
cd /home/rekki/Downloads/portfolio

# 1. Set your Git identity (replace with your real GitHub email/name)
git config user.name "Sai Suman Dey"
git config user.email "saisumandey@outlook.com"

# 2. Review files to be committed (confirm backup/ is NOT listed)
git status

# 3. Stage and commit
git add .
git commit -m "Production-ready portfolio for Cloudflare Pages"

# 4. Create a new empty repository on https://github.com/new (e.g. sai-portfolio)
#    Do NOT check "Add a README", ".gitignore", or "license".

# 5. Connect and push to GitHub (replace YOUR_GITHUB_USERNAME)
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/sai-portfolio.git
git push -u origin main
```

*(If GitHub prompts for authentication over HTTPS, create a fine-grained Personal Access Token in GitHub → Settings → Developer settings, or authenticate via SSH.)*

---

## 3. Connect GitHub to Cloudflare Pages (Free Tier)

1. Sign in to [Cloudflare Dashboard](https://dash.cloudflare.com) (free account — no credit card required for Pages).
2. Open **Workers & Pages** → **Create** → **Pages** tab → **Connect to Git**.
3. Authorize GitHub and select your `sai-portfolio` repository.
4. Set the **Project name** (this becomes `<project-name>.pages.dev`, e.g., `saisumandey`).
5. Configure **Build settings**:
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `public`
   - **Root directory:** *(leave empty — required so Cloudflare auto-detects `functions/api/contact.js`)*
6. Click **Save and Deploy**.

Cloudflare deploys your site automatically with HTTPS, `_headers` security rules (strict CSP), `_redirects` (`/cv`, `/resume`, `/home`), and `404.html`. Every future `git push origin main` redeploys automatically.

---

## 4. Enable Real Email Delivery for the Contact Form

By default (`endpoint: ""`), the contact form honestly opens a pre-filled `mailto:` email draft to `saisumandey@outlook.com`. To receive **actual emails directly** from the form:

### Option A — Built-in Cloudflare Pages Function + Resend (Recommended, Free)
Already built at `functions/api/contact.js`. Free tier: **3,000 emails/month**, zero third-party branding, zero frontend API keys.

1. Create a free account at [resend.com](https://resend.com) using `saisumandey@outlook.com`.
2. Create an API key in **Resend → API Keys** (`re_...`).
3. In **Cloudflare Dashboard → Workers & Pages → your project → Settings → Variables and Secrets → Production**, add **Encrypted Secrets**:
   - `RESEND_API_KEY` = *(your `re_...` key — mark as **Secret / Encrypt**)*
   - `CONTACT_TO_EMAIL` = `saisumandey@outlook.com`
   - `CONTACT_FROM_EMAIL` = `Sai Suman Dey Portfolio <onboarding@resend.dev>`
   - `ALLOWED_ORIGIN` = `https://saisumandey.pages.dev` *(match your real `.pages.dev` URL)*
   > **Important Resend free-tier note:** With `onboarding@resend.dev`, Resend sends emails **only to the email address registered on your Resend account** (`saisumandey@outlook.com`). That is perfect for receiving contact form inquiries in your own inbox without owning a custom domain!
4. Edit `public/assets/js/site-config.js` and change:
   ```js
   endpoint: "/api/contact",
   ```
5. Commit, push (`git push`), and trigger a redeploy so the new secrets take effect. Test by submitting the live form once!

### Option B — Formspree (Zero Server Setup Alternative)
1. Create a free form at [formspree.io](https://formspree.io) (50 submissions/month free).
2. Paste your form URL (e.g., `https://formspree.io/f/your-id`) into `contactForm.endpoint` in `public/assets/js/site-config.js`.
3. Add `https://formspree.io` to `connect-src` in `public/_headers`.
4. Commit and push.

---

## 5. Final Deployment Checklist

- [ ] Review all personal info in `public/assets/js/site-config.js` (optional: add GitHub/Telegram URLs, live/repo project links, or uncomment SOMA Enterprises / Flix / Labs when ready)
- [ ] Confirm original backup exists locally at `backup/` and original files in `/home/rekki/Downloads/sai-portfolio/` are untouched
- [ ] Choose your free `*.pages.dev` subdomain (update references with the `sed` command above if different from `saisumandey.pages.dev`)
- [ ] Push local Git repo to GitHub (`backup/` and `.dev.vars` stay ignored)
- [ ] Connect GitHub repository to Cloudflare Pages (`Build output directory: public`, empty build command)
- [ ] Verify live site at `https://<your-name>.pages.dev`: dark/light mode, mobile menu, filters, modals, CV download, `resume.html` print PDF, and `/missing-page` → `404.html`
- [ ] Configure Option A (Resend secrets + `endpoint: "/api/contact"`) or Option B (Formspree) and send one real test email to confirm delivery
- [ ] Submit `https://<your-name>.pages.dev/sitemap.xml` to Google Search Console (optional, free)

# Deployment Guide — GitHub & Vercel

This guide explains how to deploy **BM Officers Academy** as an independent repository on GitHub and host it on Vercel.

## Recommended Identifiers

- **GitHub Repository:** `bm-officers-academy`
- **Vercel Project Name:** `bm-officers-academy`
- **Account Email:** `bmofficersacademy@gmail.com`

## 1. Push to a Standalone GitHub Repository

Run these commands **inside the `BM-Officers-Academy/` folder** (not the parent demos directory):

```bash
cd BM-Officers-Academy
git init
git branch -M main
git add .
git commit -m "Initial production website for BM Officers Academy"
git remote add origin https://github.com/<your-github-username>/bm-officers-academy.git
git push -u origin main
```

> Do not commit `dist/` or `node_modules/` — both are excluded by `.gitignore`. Vercel runs the build automatically.

## 2. Connect Repository to Vercel

1. Sign in to [Vercel](https://vercel.com/) using `bmofficersacademy@gmail.com` (or your authorized team account).
2. Click **Add New → Project**.
3. Import the `bm-officers-academy` GitHub repository.
4. Confirm the project settings (Vercel automatically reads `vercel.json`):
   - **Framework Preset:** Other
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** *(leave empty or default — zero external dependencies)*
5. Click **Deploy**.

## 3. Configure a Custom Domain

1. In Vercel, open your project → **Settings → Domains**.
2. Add your confirmed domain (for example, `bmofficersacademy.com` and `www.bmofficersacademy.com`).
3. Update your domain registrar's DNS records with the `A` / `CNAME` values shown by Vercel.
4. Wait for automatic HTTPS certificate provisioning.
5. Replace the placeholder `https://bmofficersacademy.example` domain in:
   - `config/site.config.js`
   - `index.html` (canonical, Open Graph, Twitter, JSON-LD)
   - `robots.txt`
   - `sitemap.xml`
6. Commit and push to `main` — Vercel will automatically redeploy.

## 4. Verify After Deployment

- Root URL `/` loads `index.html` directly (no demo selector).
- Unknown route (e.g. `/non-existent-page`) serves the custom `404.html` with HTTP `404`.
- All images, local WOFF fonts, SVG favicon, and `training.mp4` load with `200` / `206` status.
- Security headers (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) appear in HTTP response headers.
- WhatsApp enquiry draft, `tel:` call link, and `mailto:` email link open properly on desktop and mobile.

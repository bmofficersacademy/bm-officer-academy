# BM Officers Academy — Production Website

Standalone, production-ready website for **BM Officers Academy**, built from the approved **Demo 03 (`demo-03-officer-experience.html`)** experience using semantic HTML5, modular CSS3, and vanilla ES-module JavaScript.

No heavy frontend framework is required. The site ships with zero runtime dependencies and builds into a clean static `dist/` directory ready for GitHub and Vercel deployment.

## Technology Stack

- **Markup:** Semantic HTML5 (`lang="en-IN"`)
- **Styling:** Modular CSS3 with custom properties, Flexbox, Grid, and responsive typography
- **Scripting:** Vanilla JavaScript (ES modules, deferred loading)
- **Media:** Responsive WebP photographs (`720w` and full-size variants), local WOFF fonts (`font-display: swap`), SVG brand icon, and 15-second silent H.264 MP4 film
- **Tooling:** Lightweight zero-dependency Node.js scripts for dev server, CSS bundling/minification, and static validation
- **Hosting target:** Vercel (via GitHub repository `bm-officers-academy`)

## Project Structure

```text
BM-Officers-Academy/
├── index.html                  # Approved Demo 03 production page
├── 404.html                    # Custom branded 404 page
├── robots.txt                  # Search crawler rules
├── sitemap.xml                 # XML sitemap (update domain before launch)
├── site.webmanifest            # Web app manifest
├── vercel.json                 # Vercel headers, CSP, caching & build config
├── package.json                # npm scripts (dev, build, preview, validate)
├── .gitignore                  # Git ignore rules
├── README.md                   # Project overview and usage
├── config/
│   └── site.config.js          # Centralized branding, contact & session config
├── assets/
│   ├── css/                    # Modular CSS + main.css cascade entry
│   ├── js/                     # Modular ES JavaScript
│   ├── fonts/                  # Local WOFF fonts + SIL OFL licenses
│   ├── icons/                  # Provisional academy SVG emblem
│   ├── images/                 # Responsive WebP photographs
│   └── videos/                 # 15-second silent parade film (MP4)
├── scripts/
│   ├── dev.mjs                 # Local static server with MP4 range support
│   ├── build.mjs               # Production build -> dist/
│   └── validate.mjs            # Static QA & integrity checks
└── docs/
    ├── DEPLOYMENT.md           # GitHub & Vercel deployment guide
    ├── CONTENT-GUIDE.md        # Content, branding & pending client confirmations
    ├── SEO-REPORT.md           # SEO audit & configuration checklist
    └── TEST-REPORT.md          # Build, static, and browser verification report
```

## Quick Start

Requires **Node.js 18+**. No external packages need to be installed, though `npm install` runs cleanly if part of your CI pipeline.

```bash
# Start local development server (http://127.0.0.1:3000)
npm run dev

# Build production bundle into dist/
npm run build

# Preview production dist/ output (http://127.0.0.1:4173)
npm run preview

# Run static validation checks
npm run validate
```

## Official Contact & Configuration

Centralized in [`config/site.config.js`](config/site.config.js):

- **Brand:** BM Officers Academy
- **Official Email:** `bmofficersacademy@gmail.com`
- **Call:** `+91 8679643130` (`tel:+918679643130`)
- **WhatsApp:** `+91 9458376581` (`https://wa.me/919458376581`)
- **Admissions Session:** `2027–2028`

The admission enquiry form validates inputs client-side and opens a prefilled **WhatsApp draft**. Visitors review and send the message directly in WhatsApp; there is no fake server submission or exposed API key.

## SEO & Domain Configuration

Before going live on a custom domain, replace the placeholder domain `https://bmofficersacademy.example` in:

1. `config/site.config.js`
2. `index.html` (canonical URL, `og:url`, `og:image`, `twitter:image`, and JSON-LD)
3. `robots.txt`
4. `sitemap.xml`

See [`docs/SEO-REPORT.md`](docs/SEO-REPORT.md) and [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for step-by-step instructions.

## Asset Credits & Licences

- Academy photographs and the 15-second parade clip originate from the supplied media archive. Rights and participant consent must be confirmed prior to public launch (see [`docs/CONTENT-GUIDE.md`](docs/CONTENT-GUIDE.md)).
- Bundled local fonts (`DM Sans`, `Manrope`, `Playfair Display`, `Poppins`) include their respective SIL Open Font Licences in `assets/fonts/`.
- Closing 3D photo ring notice (preserved in `assets/js/animations.js`):

> © 2026 Andrii Boichuk · https://aboichuk.com · Code: MIT License, keep this notice
> (https://aboichuk.com/privacy/#license) · ref ab-fbf82ebd

## Maintenance Notes

- **Edit styles:** Modify the relevant file in `assets/css/` (`variables.css` for colours/fonts, `sections.css` for layout blocks, `responsive.css` for breakpoints). Run `npm run build` to regenerate the bundled `dist/assets/css/main.css`.
- **Edit scripts:** Modify the corresponding ES module in `assets/js/` and keep all DOM lookups null-safe so `404.html` continues to work cleanly.
- **Add images:** Store both full-size and `-sm` (`720w`) WebP variants in `assets/images/` with matching `width`/`height` attributes and descriptive `alt` text.

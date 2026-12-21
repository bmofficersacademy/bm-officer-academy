# BM Officers Academy — Complete Multi-Page Website

Production-ready multi-page website for **BM Officers Academy**, preserving the approved **Demo 03 (`demo-03-officer-experience.html`)** visual identity, editorial typography, colour system, hero orbit, morphing cards, winding journey SVG, expanding gallery rail, 15-second silent parade film, and closing 3D photo ring.

Built with **zero runtime dependencies** using semantic HTML5, modular CSS3, vanilla ES-module JavaScript, centralized JSON data files, and a lightweight Node.js static site generator (`scripts/build.mjs`).

## Technology Stack

- **Markup:** Semantic HTML5 (`lang="en-IN"`), 27 generated routes (23 indexable in `sitemap.xml`, 3 draft legal pages marked `noindex`, 1 custom `404.html`)
- **Styling:** Modular CSS3 bundled into a single minified stylesheet (`dist/assets/css/main.css`, ~49.8 KB)
- **Scripting:** Modular Vanilla ES JavaScript (~35.1 KB cleaned) with accessible dropdowns, lightbox, gallery/course/blog/FAQ filters, interactive Age Calculator, live Exam Notifications status engine, and WhatsApp enquiry validation
- **Media:** 12 curated supplied WebP photographs (`720w` and full-size variants), 4 local SIL-OFL WOFF fonts, SVG emblem, and 15-second silent H.264 MP4 clip
- **Hosting Target:** GitHub + Vercel (`vercel.json` with strict CSP, `trailingSlash: true`, caching headers, and custom 404 handling)

## Quick Start

Requires **Node.js 18+**. No external packages are required.

```bash
# Build all pages into root (dev) and dist/ (production)
npm run build

# Start local dev server (http://127.0.0.1:3000)
npm run dev

# Preview production dist/ bundle (http://127.0.0.1:4173)
npm run preview

# Run full static QA validation across all 27 pages
npm run validate
```

## Architecture Overview

```text
BM-Officers-Academy/
├── data/                     # Single source of truth JSON datasets
│   ├── academy.json          # Brand, contacts, session, highlights, portals, feature flags
│   ├── courses.json          # 5 verified programmes (NDA, CDS, RMS, Sainik, Schooling)
│   ├── gallery.json          # 12 curated photos + parade film metadata
│   ├── age-rules.json        # Configurable official DOB rules (UPSC, NTA, RMS)
│   ├── notifications.json    # 2027 official exam calendars with dynamic status dates
│   ├── blogs.json            # 6 original preparation guides
│   ├── faqs.json             # Categorised FAQs
│   └── faculty|batches|results|fees|testimonials.json  # Unpublished stubs (published: false)
├── config/site.config.js     # Runtime config (contacts, session, optional enquiryEndpoint)
├── templates/                # Shared HTML partials & route generators
│   └── unpublished/          # 10 ready-to-activate draft templates (excluded from dist/)
├── assets/                   # Modular CSS, ES JS, local fonts, icons, WebP images & MP4
├── scripts/                  # Zero-dependency build, dev server & validator
├── dist/                     # Generated production build (ignored by Git)
└── docs/                     # Content, missing-data, SEO, test & deployment docs
```

## Published Routes (27 HTML Pages)

- `/` — Home (approved Demo 03 design + highlights, approach, resources preview & multi-column footer)
- `/about/` — About Us
- `/courses/` — Courses Hub (filterable + comparison table)
- `/courses/nda-coaching/`, `/courses/cds-coaching/`, `/courses/rms-coaching/`, `/courses/sainik-school-coaching/`, `/courses/schooling-defence-coaching/`
- `/facilities/` — Training Environment (classroom, outdoor study, drill, briefings & sports)
- `/gallery/` — Filterable Photo & Video Gallery (12 photos + 15s silent film)
- `/admissions/` — Admissions & Validated WhatsApp Enquiry (`?program=...` pre-selection)
- `/contact/` — Contact Us
- `/faq/` — Searchable & Filterable FAQs
- `/resources/` — Resources Hub & Official Government Portals
- `/resources/age-calculator/` — Interactive Defence Exam Age Calculator & DOB Checker
- `/resources/defence-notifications/` — Official Exam Calendar with Live Dynamic Statuses
- `/blogs/` + 6 original article pages
- `/legal/privacy-policy/`, `/legal/terms/`, `/legal/refund-policy/` *(Drafts, `noindex` until legal approval)*
- `/404.html` — Custom branded 404 page

## Official Contacts

- **Brand:** BM Officers Academy
- **Call:** `+91 8679643130`
- **WhatsApp:** `+91 9458376581`
- **Email:** `bmofficersacademy@gmail.com`
- **Admissions Session:** `2027–2028`

## Before Production Launch

See [`docs/MISSING-CONTENT-REPORT.md`](docs/MISSING-CONTENT-REPORT.md) and [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md). Replace `https://bmofficersacademy.example` in **`data/academy.json`** and **`config/site.config.js`**, then run `npm run build` and `npm run validate`.

## Credits & Licences

- Local fonts (`DM Sans`, `Manrope`, `Playfair Display`, `Poppins`) carry SIL Open Font Licences in `assets/fonts/`.
- Closing 3D photo ring notice (preserved in `assets/js/animations.js`):
  > © 2026 Andrii Boichuk · https://aboichuk.com · Code: MIT License, keep this notice (https://aboichuk.com/privacy/#license) · ref ab-fbf82ebd

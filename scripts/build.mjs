/**
 * Zero-dependency multi-page static site generator & production build script
 * for BM Officers Academy.
 *
 * Reads single-source-of-truth JSON files in `data/`, renders all verified
 * routes using shared templates in `templates/` (keeping unpublished templates
 * strictly excluded), generates `sitemap.xml` and `robots.txt`, copies assets,
 * and outputs bundled/minified CSS + cleaned ES-module JS into `dist/`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildCourseDetailPage, buildCoursesHubPage } from '../templates/pages-courses.mjs';
import { buildHomePage } from '../templates/pages-home.mjs';
import {
  build404Page,
  buildAboutPage,
  buildAdmissionsPage,
  buildContactPage,
  buildFacilitiesPage,
  buildFaqPage,
  buildGalleryPage,
  buildLegalDraftPage,
} from '../templates/pages-info.mjs';
import {
  buildAgeCalculatorPage,
  buildBlogDetailPage,
  buildBlogsHubPage,
  buildNotificationsPage,
  buildResourcesHubPage,
} from '../templates/pages-resources.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(rootDir, rel), 'utf8'));
}

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};:,>~])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/\s*!\s*important/g, '!important')
    .trim();
}

function bundleCss(entryPath) {
  const dir = path.dirname(entryPath);
  const raw = fs.readFileSync(entryPath, 'utf8');
  const importRegex = /@import\s+url\(["']?(.+?)["']?\);/g;

  const combined = raw.replace(importRegex, (_match, relPath) => {
    const importedFile = path.resolve(dir, relPath);
    if (!fs.existsSync(importedFile)) {
      throw new Error(`Missing imported CSS file: ${importedFile}`);
    }
    return `\n/* ${relPath} */\n${fs.readFileSync(importedFile, 'utf8')}\n`;
  });

  return minifyCss(combined);
}

function cleanJs(code) {
  const preserved = [];
  const withPlaceholders = code.replace(/\/\*[\s\S]*?\*\//g, (comment) => {
    if (/©|license|copyright|mit/i.test(comment)) {
      const idx = preserved.push(comment) - 1;
      return `/*__PRESERVE_${idx}__*/`;
    }
    return '';
  });

  const compacted = withPlaceholders
    .replace(/^\s+/gm, '')
    .replace(/\n{2,}/g, '\n')
    .trim();

  return compacted.replace(/\/\*__PRESERVE_(\d+)__\*\//g, (_m, i) => preserved[Number(i)]);
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function writeRoute(outRelPath, html) {
  const rootFile = path.join(rootDir, outRelPath);
  const distFile = path.join(distDir, outRelPath);
  fs.mkdirSync(path.dirname(rootFile), { recursive: true });
  fs.mkdirSync(path.dirname(distFile), { recursive: true });
  fs.writeFileSync(rootFile, html, 'utf8');
  fs.writeFileSync(distFile, html, 'utf8');
}

function buildSitemap(academy, indexableRoutes) {
  const urls = indexableRoutes
    .map(
      (r) => `  <url>
    <loc>${academy.siteUrl}${r.url}</loc>
    <lastmod>${r.lastmod || academy.lastUpdated}</lastmod>
    <changefreq>${r.changefreq || 'monthly'}</changefreq>
    <priority>${r.priority || '0.7'}</priority>
  </url>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Update siteUrl in data/academy.json & config/site.config.js once the final domain is confirmed -->
${urls}
</urlset>
`;
}

function buildRobots(academy) {
  return `User-agent: *
Allow: /
Disallow: /legal/

# Update the sitemap URL once the final production domain is confirmed.
Sitemap: ${academy.siteUrl}/sitemap.xml
`;
}

function build() {
  const academy = readJson('data/academy.json');
  const courses = readJson('data/courses.json');
  const gallery = readJson('data/gallery.json');
  const ageRules = readJson('data/age-rules.json');
  const notifications = readJson('data/notifications.json');
  const blogs = readJson('data/blogs.json');
  const faqs = readJson('data/faqs.json');
  const team = readJson('data/team.json');

  // Clean dist/ fresh
  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(distDir, { recursive: true });

  // Clean previously generated route folders in root so stale pages never linger
  for (const folder of ['about', 'courses', 'admissions', 'facilities', 'gallery', 'contact', 'faq', 'resources', 'blogs', 'legal']) {
    const dir = path.join(rootDir, folder);
    if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
  }

  const routes = [
    { out: 'index.html', url: '/', priority: '1.0', changefreq: 'weekly', index: true, html: buildHomePage({ academy, courses, gallery, faqs, blogs, team }) },
    { out: 'about/index.html', url: '/about/', priority: '0.8', index: true, html: buildAboutPage({ academy, courses, gallery, team }) },
    { out: 'courses/index.html', url: '/courses/', priority: '0.9', changefreq: 'weekly', index: true, html: buildCoursesHubPage({ academy, courses, gallery }) },
    { out: 'facilities/index.html', url: '/facilities/', priority: '0.7', index: true, html: buildFacilitiesPage({ academy, courses, gallery }) },
    { out: 'gallery/index.html', url: '/gallery/', priority: '0.7', index: true, html: buildGalleryPage({ academy, courses, gallery }) },
    { out: 'admissions/index.html', url: '/admissions/', priority: '0.9', changefreq: 'weekly', index: true, html: buildAdmissionsPage({ academy, courses, gallery }) },
    { out: 'contact/index.html', url: '/contact/', priority: '0.8', index: true, html: buildContactPage({ academy, courses, gallery }) },
    { out: 'faq/index.html', url: '/faq/', priority: '0.7', index: true, html: buildFaqPage({ academy, courses, gallery, faqs }) },
    { out: 'resources/index.html', url: '/resources/', priority: '0.8', index: true, html: buildResourcesHubPage({ academy, courses, gallery }) },
    { out: 'resources/age-calculator/index.html', url: '/resources/age-calculator/', priority: '0.9', changefreq: 'monthly', index: true, html: buildAgeCalculatorPage({ academy, courses, gallery, ageRules }) },
    { out: 'resources/defence-notifications/index.html', url: '/resources/defence-notifications/', priority: '0.8', changefreq: 'weekly', index: true, html: buildNotificationsPage({ academy, courses, gallery, notifications }) },
    { out: 'blogs/index.html', url: '/blogs/', priority: '0.8', changefreq: 'weekly', index: true, html: buildBlogsHubPage({ academy, courses, gallery, blogs }) },
  ];

  // Dynamic verified individual course pages
  for (const course of courses) {
    routes.push({
      out: `courses/${course.slug}/index.html`,
      url: course.url,
      priority: '0.9',
      changefreq: 'monthly',
      index: true,
      html: buildCourseDetailPage({ course, academy, courses, gallery }),
    });
  }

  // Dynamic original blog article pages
  for (const post of blogs) {
    routes.push({
      out: `blogs/${post.slug}/index.html`,
      url: post.url,
      lastmod: post.updatedDate,
      priority: '0.7',
      changefreq: 'monthly',
      index: true,
      html: buildBlogDetailPage({ post, academy, courses, gallery, blogs }),
    });
  }

  // Draft Legal Pages (marked noindex until client legal approval)
  routes.push(
    {
      out: 'legal/privacy-policy/index.html',
      url: '/legal/privacy-policy/',
      index: false,
      html: buildLegalDraftPage({
        academy,
        courses,
        gallery,
        slug: 'privacy-policy',
        title: 'Privacy Policy',
        eyebrow: 'Legal Draft · Pending Approval',
        intro: 'Draft overview describing how BM Officers Academy handles website enquiries and visitor privacy.',
        sections: [
          {
            heading: '1. No Server-Side Collection on This Static Website',
            paragraphs: [
              'This website does not run advertising trackers, third-party analytics pixels, cookies for profiling or an active database storing enquiry form entries. All age-calculator inputs stay exclusively inside your browser memory.',
            ],
          },
          {
            heading: '2. WhatsApp Admission Enquiries',
            paragraphs: [
              'When you complete an admission enquiry form and click “Continue to WhatsApp”, your browser constructs a prefilled message addressed to +91 9458376581 on WhatsApp (operated by Meta). No message is sent automatically until you review and tap Send inside WhatsApp. Messages sent via WhatsApp are also subject to WhatsApp’s own privacy terms.',
            ],
          },
          {
            heading: '3. Sensitive Information Notice',
            paragraphs: [
              'Please do not share Aadhaar numbers, passport scans, bank details or sensitive identity documents through any public website enquiry form or unverified chat.',
            ],
          },
          {
            heading: '4. Minors & Guardian Consent',
            paragraphs: [
              'For students under 18 years of age (including school entrance and Classes 6–12 enquiries), parents or legal guardians should review and submit enquiry communications.',
            ],
          },
        ],
      }),
    },
    {
      out: 'legal/terms/index.html',
      url: '/legal/terms/',
      index: false,
      html: buildLegalDraftPage({
        academy,
        courses,
        gallery,
        slug: 'terms',
        title: 'Terms & Conditions',
        eyebrow: 'Legal Draft · Pending Approval',
        intro: 'Draft terms governing informational use of the BM Officers Academy website.',
        sections: [
          {
            heading: '1. Informational Purpose',
            paragraphs: [
              'Information on this website — including examination patterns, syllabus summaries, calendars and the interactive age calculator — is provided for educational guidance only. Final rules, dates, eligibility clauses and medical standards are governed exclusively by official notices published by UPSC, NTA, RMS and the Indian Armed Forces.',
            ],
          },
          {
            heading: '2. No Guarantee of Admission or Selection',
            paragraphs: [
              'Submitting an enquiry or opening a WhatsApp draft does not reserve a seat or constitute admission. No coaching website can guarantee written exam qualification, SSB recommendation or medical clearance.',
            ],
          },
          {
            heading: '3. Accuracy & Pending Approvals',
            paragraphs: [
              'Programme schedules, fee structures, physical branch addresses and policies are confirmed solely in writing directly by authorised BM Officers Academy staff.',
            ],
          },
        ],
      }),
    },
    {
      out: 'legal/refund-policy/index.html',
      url: '/legal/refund-policy/',
      index: false,
      html: buildLegalDraftPage({
        academy,
        courses,
        gallery,
        slug: 'refund-policy',
        title: 'Refund & Fee Policy',
        eyebrow: 'Legal Draft · Pending Approval',
        intro: 'Draft placeholder notice outlining fee confirmation and refund expectations prior to client approval.',
        sections: [
          {
            heading: '1. No Online Payments Collected',
            paragraphs: [
              'This website does not process online fee payments, deposits or registrations. All fee discussions take place directly with authorised admissions staff.',
            ],
          },
          {
            heading: '2. Written Fee & Refund Terms Prior to Enrolment',
            paragraphs: [
              'Before paying any tuition or registration fee directly to BM Officers Academy, families should request the officially approved fee receipt, instalment schedule, cancellation window and refund terms in writing.',
            ],
          },
          {
            heading: '3. Pending Formal Policy Text',
            paragraphs: [
              'Specific refund percentages, cooling-off periods and transfer conditions must be supplied and approved by BM Officers Academy management before publishing final terms here.',
            ],
          },
        ],
      }),
    },
    {
      out: '404.html',
      url: '/404.html',
      index: false,
      html: build404Page({ academy, courses, gallery }),
    },
  );

  // Write all generated HTML routes to both root (dev) and dist/ (production)
  for (const r of routes) {
    writeRoute(r.out, r.html);
  }

  // Generate sitemap.xml & robots.txt
  const sitemapXml = buildSitemap(
    academy,
    routes.filter((r) => r.index),
  );
  const robotsTxt = buildRobots(academy);
  writeRoute('sitemap.xml', sitemapXml);
  writeRoute('robots.txt', robotsTxt);

  // Copy manifest
  fs.copyFileSync(path.join(rootDir, 'site.webmanifest'), path.join(distDir, 'site.webmanifest'));

  // Copy immutable assets verbatim
  for (const folder of ['fonts', 'icons', 'images', 'people', 'videos']) {
    copyDir(path.join(rootDir, 'assets', folder), path.join(distDir, 'assets', folder));
  }

  // Copy config (ES module imported by forms.js)
  copyDir(path.join(rootDir, 'config'), path.join(distDir, 'config'));

  // Bundle and minify CSS into one zero-waterfall stylesheet
  const cssOutDir = path.join(distDir, 'assets', 'css');
  fs.mkdirSync(cssOutDir, { recursive: true });
  const bundledCss = bundleCss(path.join(rootDir, 'assets', 'css', 'main.css'));
  fs.writeFileSync(path.join(cssOutDir, 'main.css'), bundledCss, 'utf8');

  // Copy & clean JS ES modules
  const jsSrcDir = path.join(rootDir, 'assets', 'js');
  const jsOutDir = path.join(distDir, 'assets', 'js');
  fs.mkdirSync(jsOutDir, { recursive: true });
  let totalRawJs = 0;
  let totalMinJs = 0;

  for (const file of fs.readdirSync(jsSrcDir)) {
    if (!file.endsWith('.js')) continue;
    const raw = fs.readFileSync(path.join(jsSrcDir, file), 'utf8');
    const out = cleanJs(raw);
    totalRawJs += Buffer.byteLength(raw, 'utf8');
    totalMinJs += Buffer.byteLength(out, 'utf8');
    fs.writeFileSync(path.join(jsOutDir, file), out, 'utf8');
  }

  const rawCssTotal = fs
    .readdirSync(path.join(rootDir, 'assets', 'css'))
    .filter((f) => f.endsWith('.css') && f !== 'main.css')
    .reduce((sum, f) => sum + fs.statSync(path.join(rootDir, 'assets', 'css', f)).size, 0);

  const indexableCount = routes.filter((r) => r.index).length;
  console.log(`Build complete → ${routes.length} HTML pages (${indexableCount} indexable in sitemap.xml)`);
  console.log(
    `  CSS bundle: ${(rawCssTotal / 1024).toFixed(1)} KB → ${(Buffer.byteLength(bundledCss, 'utf8') / 1024).toFixed(1)} KB (single request)`,
  );
  console.log(
    `  JS modules: ${(totalRawJs / 1024).toFixed(1)} KB → ${(totalMinJs / 1024).toFixed(1)} KB`,
  );
}

build();

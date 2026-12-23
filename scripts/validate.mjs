/**
 * Comprehensive static QA & integrity validation across ALL generated pages
 * of the BM Officers Academy multi-page website.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const errors = [];
const warnings = [];
let checksPassed = 0;

const pass = () => {
  checksPassed += 1;
};
const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

function walkHtml(dir, base = dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out = out.concat(walkHtml(full, base));
    } else if (entry.name.endsWith('.html')) {
      out.push(path.relative(base, full).replace(/\\/g, '/'));
    }
  }
  return out;
}

// 1. Required root files & data JSON files
const requiredFiles = [
  'index.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'site.webmanifest',
  'vercel.json',
  'package.json',
  '.gitignore',
  'config/site.config.js',
  'assets/css/main.css',
  'assets/js/main.js',
  'dist/index.html',
  'dist/assets/css/main.css',
];

for (const rel of requiredFiles) {
  if (fs.existsSync(path.join(rootDir, rel))) pass();
  else fail(`Missing required file: ${rel}`);
}

const dataFiles = fs.readdirSync(path.join(rootDir, 'data')).filter((f) => f.endsWith('.json'));
for (const f of ['package.json', 'vercel.json', 'site.webmanifest', ...dataFiles.map((d) => `data/${d}`)]) {
  try {
    JSON.parse(fs.readFileSync(path.join(rootDir, f), 'utf8'));
    pass();
  } catch (err) {
    fail(`Invalid JSON in ${f}: ${err.message}`);
  }
}

// 2. JavaScript syntax checks (`node --check`)
const jsFiles = [
  ...fs.readdirSync(path.join(rootDir, 'assets/js')).filter((f) => f.endsWith('.js')).map((f) => `assets/js/${f}`),
  ...fs.readdirSync(path.join(rootDir, 'templates')).filter((f) => f.endsWith('.mjs')).map((f) => `templates/${f}`),
  'config/site.config.js',
  'scripts/build.mjs',
  'scripts/dev.mjs',
  'scripts/validate.mjs',
];
for (const rel of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', path.join(rootDir, rel)]);
    pass();
  } catch {
    fail(`JavaScript syntax error in ${rel}`);
  }
}

// 3. Validate every HTML page in dist/
const htmlPages = walkHtml(distDir);
if (htmlPages.length >= 20) pass();
else fail(`Expected >= 20 built HTML pages in dist/, found ${htmlPages.length}`);

const knownRoutes = new Set(
  htmlPages.map((p) => {
    if (p === 'index.html') return '/';
    if (p.endsWith('/index.html')) return `/${p.slice(0, -'index.html'.length)}`;
    return `/${p}`;
  }),
);

// Track unique titles & descriptions among indexable pages
const titles = new Map();
const descriptions = new Map();
let placeholderWarned = false;

for (const relPage of htmlPages) {
  const html = fs.readFileSync(path.join(distDir, relPage), 'utf8');
  const label = `[${relPage}]`;

  // Ensure no legacy/competitor leakage
  if (/Officer's\s*Academy|Dehradun Military Academy|DMSAT|dehradunmilitaryacademy/i.test(html)) {
    fail(`${label} Contains forbidden legacy or competitor brand text`);
  } else {
    pass();
  }

  // Ensure lang="en-IN"
  if (/<html\s+lang="en-IN">/i.test(html)) pass();
  else fail(`${label} Missing lang="en-IN"`);

  // Ensure single H1
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (h1Count === 1) pass();
  else fail(`${label} Expected exactly 1 <h1>, found ${h1Count}`);

  // Title & meta description
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const isNoindex = /<meta\s+name="robots"\s+content="noindex/i.test(html);

  if (titleMatch && titleMatch[1].trim().length > 5) {
    pass();
    if (!isNoindex) {
      if (titles.has(titleMatch[1])) fail(`${label} Duplicate <title> with ${titles.get(titleMatch[1])}`);
      else titles.set(titleMatch[1], relPage);
    }
  } else {
    fail(`${label} Missing or empty <title>`);
  }

  if (descMatch && descMatch[1].trim().length > 20) {
    pass();
    if (!isNoindex) {
      if (descriptions.has(descMatch[1])) fail(`${label} Duplicate meta description with ${descriptions.get(descMatch[1])}`);
      else descriptions.set(descMatch[1], relPage);
    }
  } else {
    fail(`${label} Missing or short meta description`);
  }

  // Canonical link
  if (/<link\s+rel="canonical"\s+href="https?:\/\/[^"]+"/i.test(html)) pass();
  else fail(`${label} Missing canonical URL`);

  // Duplicate IDs
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  const seen = new Set();
  const dups = new Set();
  for (const id of ids) {
    if (seen.has(id)) dups.add(id);
    seen.add(id);
  }
  if (dups.size === 0) pass();
  else fail(`${label} Duplicate IDs: ${[...dups].join(', ')}`);

  // Same-page fragment anchors (#foo)
  for (const m of html.matchAll(/href="#([^"]+)"/g)) {
    const ref = m[1];
    if (seen.has(ref)) pass();
    else fail(`${label} Broken same-page anchor #${ref}`);
  }

  // Internal route links (root-relative `/foo/` or `/foo`)
  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:\?[^"#]*)?(?:#[^"]*)?"/g)) {
    const target = m[1];
    if (target.startsWith('/assets/') || target === '/site.webmanifest') {
      if (fs.existsSync(path.join(distDir, target.slice(1)))) pass();
      else fail(`${label} Missing static file ${target}`);
    } else if (knownRoutes.has(target) || knownRoutes.has(`${target}/`)) {
      pass();
    } else {
      fail(`${label} Broken internal route link: ${target}`);
    }
  }

  // Image/asset src & srcset existence in dist/ (decode %20 etc. for filenames with spaces)
  for (const m of html.matchAll(/(?:src|poster|data-person-img)="(\/assets\/[^"]+)"/g)) {
    const diskPath = path.join(distDir, decodeURIComponent(m[1]).slice(1));
    if (fs.existsSync(diskPath)) pass();
    else fail(`${label} Missing asset ${m[1]} (${diskPath})`);
  }
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(',')) {
      const cand = part.trim().split(/\s+/)[0];
      if (cand.startsWith('/assets/') && fs.existsSync(path.join(distDir, cand.slice(1)))) pass();
      else fail(`${label} Missing srcset asset ${cand}`);
    }
  }

  // All <img> tags have alt attribute
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (/\balt="/i.test(m[0])) pass();
    else fail(`${label} <img> missing alt: ${m[0]}`);
  }

  // JSON-LD validity
  const jsonLdBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (jsonLdBlocks.length > 0) {
    for (const b of jsonLdBlocks) {
      try {
        JSON.parse(b[1]);
        pass();
      } catch (err) {
        fail(`${label} Invalid JSON-LD: ${err.message}`);
      }
    }
  } else {
    fail(`${label} Missing JSON-LD block`);
  }

  // Embedded JSON data blocks
  for (const b of html.matchAll(/<script\s+id="[^"]+"\s+type="application\/json">([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(b[1]);
      pass();
    } catch (err) {
      fail(`${label} Invalid embedded JSON data: ${err.message}`);
    }
  }

  if (!placeholderWarned && html.includes('bmofficersacademy.example')) {
    placeholderWarned = true;
    warn('Canonical URLs, Open Graph URLs, robots.txt & sitemap.xml currently use placeholder domain `bmofficersacademy.example`. Replace in data/academy.json & config/site.config.js once final domain is confirmed.');
  }

  // No localhost leaks
  if (/127\.0\.0\.1|localhost:\d+/i.test(html)) {
    fail(`${label} Contains localhost reference`);
  } else {
    pass();
  }
}

// 4. Verify sitemap.xml entries match real built routes and exclude /legal/ & 404
const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length === titles.size) pass();
else fail(`Sitemap URL count (${locs.length}) does not match indexable page count (${titles.size})`);

for (const loc of locs) {
  const pathname = new URL(loc).pathname;
  if (knownRoutes.has(pathname) && !pathname.startsWith('/legal/') && pathname !== '/404.html') pass();
  else fail(`Invalid sitemap URL: ${loc}`);
}

console.log(`\nValidation complete: ${htmlPages.length} pages, ${checksPassed} checks passed, ${errors.length} error(s), ${warnings.length} warning(s).`);
if (warnings.length) {
  console.log('\nWarnings:');
  warnings.forEach((w) => console.log(`  - ${w}`));
}
if (errors.length) {
  console.error('\nErrors:');
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

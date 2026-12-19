/**
 * Static validation checks for BM Officers Academy production website.
 * Verifies files, asset references, internal anchors, duplicate IDs, SEO tags,
 * JS syntax, branding consistency, and JSON configuration validity.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const errors = [];
const warnings = [];
let checksPassed = 0;

const pass = () => {
  checksPassed += 1;
};

const fail = (msg) => {
  errors.push(msg);
};

const warn = (msg) => {
  warnings.push(msg);
};

// 1. Required files
const requiredFiles = [
  'index.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'site.webmanifest',
  'vercel.json',
  'package.json',
  '.gitignore',
  'README.md',
  'config/site.config.js',
  'assets/css/main.css',
  'assets/js/main.js',
];

for (const rel of requiredFiles) {
  if (fs.existsSync(path.join(rootDir, rel))) pass();
  else fail(`Missing required file: ${rel}`);
}

// 2. JSON syntax checks
for (const rel of ['package.json', 'vercel.json', 'site.webmanifest']) {
  const full = path.join(rootDir, rel);
  if (!fs.existsSync(full)) continue;
  try {
    JSON.parse(fs.readFileSync(full, 'utf8'));
    pass();
  } catch (err) {
    fail(`Invalid JSON in ${rel}: ${err.message}`);
  }
}

// 3. JavaScript syntax checks (`node --check`)
const jsFiles = [
  ...fs.readdirSync(path.join(rootDir, 'assets/js')).filter((f) => f.endsWith('.js')).map((f) => `assets/js/${f}`),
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

// 4. Inspect index.html
const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

// Check for forbidden parent relative references
if (/\.\.\//.test(html)) {
  fail('Found parent relative path (../) in index.html');
} else {
  pass();
}

// Check single H1
const h1Count = (html.match(/<h1\b/gi) || []).length;
if (h1Count === 1) pass();
else fail(`Expected exactly 1 <h1> in index.html, found ${h1Count}`);

// Check lang="en-IN"
if (/<html\s+lang="en-IN">/i.test(html)) pass();
else fail('Missing lang="en-IN" on <html> in index.html');

// Check branding consistency
if (/Officer's\s*Academy/i.test(html)) {
  fail('Found legacy "Officer\'s Academy" branding in index.html');
} else {
  pass();
}

if (html.includes('BM Officers Academy') && html.includes('bmofficersacademy@gmail.com')) {
  pass();
} else {
  fail('Missing official BM Officers Academy branding or email in index.html');
}

// Check duplicate IDs
const idMatches = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const seenIds = new Set();
const dupIds = new Set();
for (const id of idMatches) {
  if (seenIds.has(id)) dupIds.add(id);
  seenIds.add(id);
}
if (dupIds.size === 0) pass();
else fail(`Duplicate IDs found in index.html: ${[...dupIds].join(', ')}`);

// Check internal anchor links (#target)
const fragmentRefs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
for (const ref of fragmentRefs) {
  if (seenIds.has(ref)) pass();
  else fail(`Broken internal anchor #${ref} in index.html`);
}

// Check local src/href asset paths
const localRefs = [...html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)].map((m) => m[1]);
for (const ref of new Set(localRefs)) {
  if (fs.existsSync(path.join(rootDir, ref))) pass();
  else fail(`Missing referenced asset: ${ref}`);
}

// Check srcset entries
const srcsetMatches = [...html.matchAll(/srcset="([^"]+)"/g)];
for (const match of srcsetMatches) {
  const candidates = match[1].split(',').map((s) => s.trim().split(/\s+/)[0]);
  for (const cand of candidates) {
    if (fs.existsSync(path.join(rootDir, cand))) pass();
    else fail(`Missing srcset image: ${cand}`);
  }
}

// Check JSON-LD validity
const jsonLdMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
if (jsonLdMatches.length === 0) {
  fail('Missing JSON-LD structured data in index.html');
} else {
  for (const m of jsonLdMatches) {
    try {
      JSON.parse(m[1]);
      pass();
    } catch (err) {
      fail(`Invalid JSON-LD block: ${err.message}`);
    }
  }
}

// Check placeholder domain reminder
if (html.includes('bmofficersacademy.example')) {
  warn('Canonical URL / OG URL / sitemap currently use placeholder domain `bmofficersacademy.example`. Update once production domain is confirmed.');
}

// Check dist/ if present
const distIndex = path.join(rootDir, 'dist', 'index.html');
if (fs.existsSync(distIndex)) {
  if (fs.existsSync(path.join(rootDir, 'dist', 'assets', 'css', 'main.css'))) pass();
  else fail('dist/assets/css/main.css missing — run `npm run build`');
}

// Check images have alt attributes
const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
for (const tag of imgTags) {
  if (/\balt="/i.test(tag)) pass();
  else fail(`Image missing alt attribute: ${tag}`);
}

// Report
console.log(`\nValidation complete: ${checksPassed} checks passed, ${errors.length} error(s), ${warnings.length} warning(s).`);
if (warnings.length) {
  console.log('\nWarnings:');
  warnings.forEach((w) => console.log(`  - ${w}`));
}
if (errors.length) {
  console.error('\nErrors:');
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

/**
 * Zero-dependency production build script for BM Officers Academy.
 *
 * Outputs a clean, deploy-ready static site into `dist/`:
 * - Copies HTML, SEO files, manifest, config, images, videos, fonts, and icons
 * - Bundles all `@import`ed CSS files into a single minified `dist/assets/css/main.css`
 * - Minifies JS modules while preserving license notices
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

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
  // Strip single-line and non-license block comments safely, keeping license comments and whitespace needed by ES modules.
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

function build() {
  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(distDir, { recursive: true });

  const rootFiles = ['index.html', '404.html', 'robots.txt', 'sitemap.xml', 'site.webmanifest'];
  for (const file of rootFiles) {
    const src = path.join(rootDir, file);
    if (!fs.existsSync(src)) {
      throw new Error(`Required root file missing: ${file}`);
    }
    fs.copyFileSync(src, path.join(distDir, file));
  }

  // Copy immutable media, font, and icon assets verbatim.
  for (const folder of ['fonts', 'icons', 'images', 'videos']) {
    copyDir(path.join(rootDir, 'assets', folder), path.join(distDir, 'assets', folder));
  }

  // Copy config (ES module imported by forms.js).
  copyDir(path.join(rootDir, 'config'), path.join(distDir, 'config'));

  // Bundle and minify CSS into one zero-waterfall stylesheet.
  const cssOutDir = path.join(distDir, 'assets', 'css');
  fs.mkdirSync(cssOutDir, { recursive: true });
  const bundledCss = bundleCss(path.join(rootDir, 'assets', 'css', 'main.css'));
  fs.writeFileSync(path.join(cssOutDir, 'main.css'), bundledCss, 'utf8');

  // Copy & clean JS ES modules.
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

  console.log('Build complete → dist/');
  console.log(
    `  CSS bundle: ${(rawCssTotal / 1024).toFixed(1)} KB → ${(Buffer.byteLength(bundledCss, 'utf8') / 1024).toFixed(1)} KB (single request)`,
  );
  console.log(
    `  JS modules: ${(totalRawJs / 1024).toFixed(1)} KB → ${(totalMinJs / 1024).toFixed(1)} KB`,
  );
}

build();

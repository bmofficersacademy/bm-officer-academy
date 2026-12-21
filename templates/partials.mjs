/**
 * Shared HTML partials for BM Officers Academy multi-page generation.
 * Ensures single source of truth for header, dropdown menus, footer,
 * metadata, structured data, forms, lightbox viewer, and mobile quick bar.
 */
import { ICONS, esc } from './icons.mjs';

export function renderHead({
  academy,
  title,
  description,
  canonicalPath,
  ogImage = academy.ogImagePath,
  ogImageAlt = academy.ogImageAlt,
  ogType = 'website',
  robots = 'index, follow',
  extraJsonLd = [],
  preloads = [],
  extraDataScripts = [],
}) {
  const fullUrl = `${academy.siteUrl}${canonicalPath}`;
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${academy.siteUrl}${ogImage}`;
  const graph = [
    {
      '@type': 'EducationalOrganization',
      '@id': `${academy.siteUrl}/#organization`,
      name: academy.brandName,
      url: `${academy.siteUrl}/`,
      logo: `${academy.siteUrl}${academy.logoPath}`,
      image: `${academy.siteUrl}${academy.ogImagePath}`,
      description: academy.seoDefaults.defaultDescription,
      email: academy.contact.email,
      telephone: `+91-${academy.contact.phoneDisplay.replace(/\D/g, '').slice(-10)}`,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: `+91-${academy.contact.phoneDisplay.replace(/\D/g, '').slice(-10)}`,
          contactType: 'admissions',
          availableLanguage: ['en', 'hi'],
        },
        {
          '@type': 'ContactPoint',
          telephone: `+91-${academy.contact.whatsappDisplay.replace(/\D/g, '').slice(-10)}`,
          contactType: 'admissions',
          contactOption: 'WhatsApp',
          availableLanguage: ['en', 'hi'],
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${academy.siteUrl}/#website`,
      url: `${academy.siteUrl}/`,
      name: academy.brandName,
      inLanguage: academy.language,
      publisher: { '@id': `${academy.siteUrl}/#organization` },
    },
    ...extraJsonLd,
  ];

  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);

  const preloadLinks = preloads
    .map(
      (p) =>
        `  <link rel="preload" href="${esc(p.href)}" as="${esc(p.as)}"${p.type ? ` type="${esc(p.type)}"` : ''}${p.crossorigin ? ' crossorigin' : ''}>`,
    )
    .join('\n');

  const dataScripts = extraDataScripts
    .map((s) => `  <script id="${esc(s.id)}" type="application/json">${JSON.stringify(s.data).replace(/</g, '\\u003c')}</script>`)
    .join('\n');

  return `<!doctype html>
<html lang="${esc(academy.language)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${esc(robots)}">
  <meta name="theme-color" content="${esc(academy.themeColor)}">
  <link rel="canonical" href="${esc(fullUrl)}">

  <!-- Open Graph / Social Sharing -->
  <meta property="og:site_name" content="${esc(academy.brandName)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:locale" content="en_IN">
  <meta property="og:url" content="${esc(fullUrl)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${esc(fullOgImage)}">
  <meta property="og:image:alt" content="${esc(ogImageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(fullOgImage)}">

  <!-- Icons & Web App Manifest -->
  <link rel="icon" href="/assets/icons/officer-experience.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/assets/icons/officer-experience.svg">
  <link rel="manifest" href="/site.webmanifest">

  <!-- Critical Font Preloads -->
  <link rel="preload" href="/assets/fonts/manrope.woff" as="font" type="font/woff" crossorigin>
  <link rel="preload" href="/assets/fonts/playfair.woff" as="font" type="font/woff" crossorigin>
  <link rel="preload" href="/assets/fonts/dm.woff" as="font" type="font/woff" crossorigin>
${preloadLinks ? `${preloadLinks}\n` : ''}
  <!-- Stylesheet & Application Entry -->
  <link rel="stylesheet" href="/assets/css/main.css">
  <script type="module" src="/assets/js/main.js"></script>
${dataScripts ? `${dataScripts}\n` : ''}
  <!-- Structured Data (Verified information only) -->
  <script type="application/ld+json">
${jsonLd}
  </script>
</head>`;
}

export function renderAnnouncementBar(academy) {
  if (!academy.announcement?.enabled) return '';
  return `<div class="announcement-bar" role="region" aria-label="Academy announcement">
    <div class="wrap announcement-inner">
      <p>
        <span class="badge-pill">${esc(academy.announcement.badge)}</span>
        <span>${esc(academy.announcement.text)}</span>
      </p>
      <a class="announcement-link" href="${esc(academy.announcement.ctaHref)}">${esc(academy.announcement.ctaLabel)} ${ICONS.arrowRight}</a>
    </div>
  </div>`;
}

export function renderHeader(academy, courses, activeSection = 'home', currentPath = '/') {
  const isCurrent = (href) => (currentPath === href ? ' aria-current="page" class="active"' : '');
  const groupActive = (id) => (activeSection === id ? ' is-active' : '');

  const courseLinks = courses
    .map(
      (c) =>
        `<li><a href="${esc(c.url)}"${isCurrent(c.url)}><strong>${esc(c.name)}</strong><span>${esc(c.shortSubtitle)}</span></a></li>`,
    )
    .join('\n              ');

  return `<header class="site-header">
    <div class="headbar wrap">
      <a class="brand" href="/" aria-label="${esc(academy.brandName)} — Home">
        <img width="43" height="43" alt="" src="${esc(academy.logoPath)}">
        <span>BM <b>Officers Academy</b></span>
      </a>

      <nav id="nav" class="primary-nav" aria-label="Main navigation">
        <a href="/"${currentPath === '/' ? ' aria-current="page" class="active"' : ''}>Home</a>

        <div class="nav-group${groupActive('about')}">
          <button type="button" class="nav-trigger" aria-expanded="false" aria-controls="dd-about">
            <span>About</span>${ICONS.chevronDown}
          </button>
          <div id="dd-about" class="nav-dropdown" hidden>
            <ul>
              <li><a href="/about/"${isCurrent('/about/')}><strong>About the Academy</strong><span>Philosophy, approach &amp; values</span></a></li>
              <li><a href="/facilities/"${isCurrent('/facilities/')}><strong>Training Environment</strong><span>Classroom, drill &amp; field photos</span></a></li>
              <li><a href="/faq/"${isCurrent('/faq/')}><strong>Frequently Asked Questions</strong><span>Admissions, exams &amp; schooling</span></a></li>
            </ul>
          </div>
        </div>

        <div class="nav-group${groupActive('courses')}">
          <button type="button" class="nav-trigger" aria-expanded="false" aria-controls="dd-courses">
            <span>Courses</span>${ICONS.chevronDown}
          </button>
          <div id="dd-courses" class="nav-dropdown nav-dropdown-wide" hidden>
            <div class="dd-head">
              <a href="/courses/"${isCurrent('/courses/')}>View all verified programs ${ICONS.arrowRight}</a>
            </div>
            <ul class="dd-grid">
              ${courseLinks}
            </ul>
          </div>
        </div>

        <a href="/admissions/"${isCurrent('/admissions/')}>Admissions</a>
        <a href="/gallery/"${isCurrent('/gallery/')}>Gallery</a>

        <div class="nav-group${groupActive('resources')}">
          <button type="button" class="nav-trigger" aria-expanded="false" aria-controls="dd-resources">
            <span>Resources</span>${ICONS.chevronDown}
          </button>
          <div id="dd-resources" class="nav-dropdown" hidden>
            <ul>
              <li><a href="/resources/"${isCurrent('/resources/')}><strong>Resources Hub</strong><span>Official portals &amp; tools overview</span></a></li>
              <li><a href="/resources/age-calculator/"${isCurrent('/resources/age-calculator/')}><strong>Age Calculator</strong><span>Check NDA, CDS, AISSEE &amp; RMS DOB</span></a></li>
              <li><a href="/resources/defence-notifications/"${isCurrent('/resources/defence-notifications/')}><strong>Exam Notifications</strong><span>Official 2027 exam calendars &amp; links</span></a></li>
              <li><a href="/blogs/"${isCurrent('/blogs/')}><strong>Preparation Guides &amp; Blog</strong><span>Original articles &amp; exam overviews</span></a></li>
            </ul>
          </div>
        </div>

        <a href="/contact/"${isCurrent('/contact/')}>Contact</a>

        <div class="mobile-contacts">
          <a href="${esc(academy.contact.phoneHref)}">${ICONS.phone}<span>${esc(academy.contact.phoneDisplay)}</span></a>
          <a href="${esc(academy.contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>WhatsApp</span></a>
          <a href="mailto:${esc(academy.contact.email)}">${ICONS.mail}<span>Email</span></a>
        </div>
      </nav>

      <a class="btn primary head-apply" href="/admissions/">Enquire Now</a>
      <button type="button" class="menu iconbtn" aria-expanded="false" aria-controls="nav" aria-label="Open menu">
        ${ICONS.menu}
        ${ICONS.close}
      </button>
    </div>
    <div class="scroll-progress" aria-hidden="true"></div>
  </header>`;
}

export function renderBreadcrumbs(items, academy) {
  const trailHtml = items
    .map((item, idx) => {
      const isLast = idx === items.length - 1;
      return isLast
        ? `<li aria-current="page">${esc(item.name)}</li>`
        : `<li><a href="${esc(item.url)}">${esc(item.name)}</a></li>`;
    })
    .join('');

  const jsonLd = {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${academy.siteUrl}${item.url}`,
    })),
  };

  return {
    html: `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${trailHtml}</ol></nav>`,
    jsonLd,
  };
}

export function renderPageHero({ eyebrow, titleHtml, description, breadcrumbsHtml = '', actionsHtml = '', image = null }) {
  const hasImage = Boolean(image);
  return `<section class="page-hero${hasImage ? ' has-media' : ''}" data-motion>
    <div class="wrap page-hero-inner">
      <div class="page-hero-copy">
        ${breadcrumbsHtml}
        <p class="eyebrow">${esc(eyebrow)}</p>
        <h1>${titleHtml}</h1>
        <p class="lead">${esc(description)}</p>
        ${actionsHtml ? `<div class="actions">${actionsHtml}</div>` : ''}
      </div>
      ${
        hasImage
          ? `<div class="page-hero-media">
        <button type="button" class="photo" data-image="${esc(image.id)}" data-caption="${esc(image.caption || image.alt)}" aria-label="Enlarge photo — ${esc(image.caption || image.alt)}">
          <img src="/assets/images/${esc(image.id)}.webp" srcset="/assets/images/${esc(image.id)}-sm.webp 720w, /assets/images/${esc(image.id)}.webp ${esc(image.width || 1600)}w" sizes="(max-width:900px) 92vw, 44vw" alt="${esc(image.alt)}" width="${esc(image.width || 1600)}" height="${esc(image.height || 1200)}" fetchpriority="high" decoding="async">
          <span class="zoom">${ICONS.expand}</span>
        </button>
      </div>`
          : ''
      }
    </div>
  </section>`;
}

export function renderEnquiryForm({ academy, courses, selectedProgram = '', heading = 'Admission enquiry', idPrefix = 'enquiry', showExtended = true }) {
  const options = courses
    .map((c) => {
      const sel = selectedProgram && (selectedProgram === c.slug || selectedProgram === c.enquiryOption) ? ' selected' : '';
      return `<option value="${esc(c.enquiryOption)}"${sel}>${esc(c.enquiryOption)}</option>`;
    })
    .join('\n              ');

  return `<form class="enquiry-form" novalidate aria-labelledby="${esc(idPrefix)}-title" data-enquiry-form>
          <h3 id="${esc(idPrefix)}-title">${esc(heading)}</h3>
          <p class="form-intro">Complete the details below to prepare a prefilled WhatsApp message to ${esc(academy.contact.whatsappDisplay)}. No details are stored on a server.</p>
          <div class="hp-field" aria-hidden="true">
            <label>Leave blank<input type="text" name="website" tabindex="-1" autocomplete="off"></label>
          </div>
          <div class="fields">
            <label>Student full name
              <input autocomplete="name" name="student" maxlength="90" required placeholder="Full name">
            </label>
            <label>Parent or guardian <small>(optional)</small>
              <input name="parent" maxlength="90" placeholder="Full name">
            </label>
            <label>Mobile number
              <input type="tel" autocomplete="tel" inputmode="tel" maxlength="18" required name="mobile" placeholder="10-digit Indian number">
            </label>
            <label>Email <small>(optional)</small>
              <input type="email" autocomplete="email" name="email" maxlength="120" placeholder="name@example.com">
            </label>
            ${
              showExtended
                ? `<label>City / town <small>(optional)</small>
              <input name="city" maxlength="60" placeholder="Your city">
            </label>
            <label>Current class / degree <small>(optional)</small>
              <input name="qualification" maxlength="80" placeholder="e.g. Class 10, Class 12, Graduate">
            </label>`
                : ''
            }
            <label class="wide">Interested program
              <select name="program" required>
                <option value="">Choose a program</option>
                ${options}
                <option value="General Enquiry"${selectedProgram === 'General Enquiry' ? ' selected' : ''}>General Enquiry</option>
              </select>
            </label>
            <label class="wide">Message <small>(optional)</small>
              <textarea name="message" rows="3" maxlength="500" placeholder="Share preferred route, questions about fees/dates, or exam targets"></textarea>
            </label>
            <label class="consent wide">
              <input type="checkbox" name="consent" required>
              <span>I agree to share these details with ${esc(academy.brandName)} via WhatsApp for this admission enquiry. (Please do not include Aadhaar or sensitive ID documents.)</span>
            </label>
          </div>
          <div class="status" role="status" aria-live="polite"></div>
          <button type="submit" class="btn primary">
            ${ICONS.whatsapp}
            <span>Continue to WhatsApp</span>
          </button>
          <small class="notice">Review your draft in WhatsApp and tap Send to complete your enquiry. Sending an enquiry does not reserve a seat.</small>
        </form>`;
}

export function renderFooter(academy, courses) {
  const courseList = courses
    .map((c) => `<li><a href="${esc(c.url)}">${esc(c.name)} Coaching</a></li>`)
    .join('\n          ');

  return `<footer class="site-footer" id="contact">
    <div class="wrap footer-grid">
      <div class="footer-brand-col">
        <a class="brand" href="/" aria-label="${esc(academy.brandName)} — Home">
          <img width="43" height="43" alt="" src="${esc(academy.logoPath)}">
          <span>BM <b>Officers Academy</b></span>
        </a>
        <p>Focused defence education and entrance exam preparation built on daily discipline, clear fundamentals and honest guidance.</p>
        <div class="footer-contact-links">
          <a href="${esc(academy.contact.phoneHref)}">${ICONS.phone}<span>${esc(academy.contact.phoneDisplay)}</span></a>
          <a href="${esc(academy.contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>${esc(academy.contact.whatsappDisplay)}</span></a>
          <a href="mailto:${esc(academy.contact.email)}">${ICONS.mail}<span>${esc(academy.contact.email)}</span></a>
        </div>
      </div>

      <div>
        <h3>Academy</h3>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/about/">About Us</a></li>
          <li><a href="/facilities/">Training Environment</a></li>
          <li><a href="/gallery/">Photo &amp; Video Gallery</a></li>
          <li><a href="/admissions/">Admissions Enquiry</a></li>
          <li><a href="/faq/">FAQs</a></li>
          <li><a href="/contact/">Contact Us</a></li>
        </ul>
      </div>

      <div>
        <h3>Programs</h3>
        <ul>
          <li><a href="/courses/">All Courses</a></li>
          ${courseList}
        </ul>
      </div>

      <div>
        <h3>Resources</h3>
        <ul>
          <li><a href="/resources/">Resources Hub</a></li>
          <li><a href="/resources/age-calculator/">Age Calculator</a></li>
          <li><a href="/resources/defence-notifications/">Exam Notifications</a></li>
          <li><a href="/blogs/">Preparation Guides</a></li>
          <li><a href="https://upsc.gov.in/" target="_blank" rel="noopener noreferrer">UPSC Official Portal</a></li>
        </ul>
      </div>
    </div>

    <div class="wrap footer-bottom">
      <p>&copy; ${esc(academy.copyrightYear)} ${esc(academy.brandName)}. All rights reserved. Session ${esc(academy.session)}.</p>
      <div class="footer-legal">
        <a href="/legal/privacy-policy/">Privacy Policy</a>
        <a href="/legal/terms/">Terms &amp; Conditions</a>
        <a href="/legal/refund-policy/">Refund Policy</a>
        <a class="top-link" href="#top">${ICONS.chevronUp}<span>Top</span></a>
      </div>
    </div>
  </footer>

  <!-- Mobile Sticky Quick Actions -->
  <div class="mobile-action-bar" aria-label="Quick contact actions">
    <a href="${esc(academy.contact.phoneHref)}" class="mab-call">${ICONS.phone}<span>Call</span></a>
    <a href="${esc(academy.contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="mab-wa">${ICONS.whatsapp}<span>WhatsApp</span></a>
    <a href="/admissions/" class="mab-enquire"><span>Enquire</span>${ICONS.arrowRight}</a>
  </div>`;
}

export function renderViewerAndFilm(gallery) {
  return `<!-- Lightbox Modal Viewer -->
  <dialog id="viewer" aria-labelledby="caption">
    <div class="viewer-frame">
      <button type="button" class="close iconbtn" aria-label="Close viewer" autofocus>
        ${ICONS.close}
      </button>
      <div class="stage"></div>
      <div class="view-foot">
        <p id="caption"></p>
        <div class="controls view-controls">
          <button type="button" aria-label="Previous image" class="prev iconbtn">
            ${ICONS.chevronLeft}
          </button>
          <button type="button" aria-label="Next image" class="next iconbtn">
            ${ICONS.chevronRight}
          </button>
        </div>
      </div>
    </div>
  </dialog>

  <template id="movie">
    <video controls playsinline preload="none" poster="${esc(gallery.video.poster)}" aria-label="${esc(gallery.video.alt)}" src="${esc(gallery.video.src)}"></video>
  </template>`;
}

export function wrapDocument({
  academy,
  courses,
  gallery,
  title,
  description,
  canonicalPath,
  bodyClass = 'officer-experience',
  activeSection = 'home',
  ogImage,
  ogImageAlt,
  ogType = 'website',
  robots = 'index, follow',
  extraJsonLd = [],
  preloads = [],
  extraDataScripts = [],
  includeAnnouncement = false,
  mainHtml,
}) {
  return `${renderHead({ academy, title, description, canonicalPath, ogImage, ogImageAlt, ogType, robots, extraJsonLd, preloads, extraDataScripts })}
<body class="${esc(bodyClass)}" id="top">
  <a href="#main" class="skip">Skip to content</a>
  ${includeAnnouncement ? renderAnnouncementBar(academy) : ''}
  ${renderHeader(academy, courses, activeSection, canonicalPath)}
  <main id="main">
${mainHtml}
  </main>
  ${renderFooter(academy, courses)}
  ${renderViewerAndFilm(gallery)}
</body>
</html>`;
}

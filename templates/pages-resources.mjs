/**
 * Resources hub, interactive Age Calculator, Defence Exam Notifications,
 * Blogs listing, and Individual Blog Article page generators.
 */
import { ICONS, esc } from './icons.mjs';
import { renderBreadcrumbs, renderPageHero, wrapDocument } from './partials.mjs';

export function buildResourcesHubPage({ academy, courses, gallery }) {
  const bc = renderBreadcrumbs(
    [
      { name: 'Home', url: '/' },
      { name: 'Resources', url: '/resources/' },
    ],
    academy,
  );

  const portalCards = academy.officialPortals
    .map(
      (p) => `        <a class="portal-card" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" data-reveal>
          <div class="portal-top">
            <h3>${esc(p.name)}</h3>
            ${ICONS.external}
          </div>
          <p>${esc(p.description)}</p>
        </a>`,
    )
    .join('\n');

  const mainHtml = `    ${renderPageHero({
    eyebrow: 'Educational Resources',
    titleHtml: 'Tools, calendars &amp; <em>official portals.</em>',
    description:
      'Original preparation guides, a configurable exam age calculator, verified 2027 examination dates and direct links to official Indian defence recruitment portals.',
    breadcrumbsHtml: bc.html,
  })}

    <section class="wrap pad">
      <div class="pillars-grid cols-3" data-reveal-group>
        <a class="tool-tile tall" href="/resources/age-calculator/">
          <span class="pillar-icon">${ICONS.calculator}</span>
          <h3>Age Calculator &amp; Eligibility Checker</h3>
          <p>Compute your exact age in years, months and days and test your date of birth against official NDA, CDS, AISSEE and RMS DOB windows.</p>
          <span class="text-link">Open calculator ${ICONS.arrowRight}</span>
        </a>
        <a class="tool-tile tall" href="/resources/defence-notifications/">
          <span class="pillar-icon">${ICONS.calendar}</span>
          <h3>Exam Calendar &amp; Notifications</h3>
          <p>View verified 2027 UPSC exam cycles and school entrance notices with dynamic live status indicators and official source links.</p>
          <span class="text-link">View notifications ${ICONS.arrowRight}</span>
        </a>
        <a class="tool-tile tall" href="/blogs/">
          <span class="pillar-icon">${ICONS.book}</span>
          <h3>Preparation Guides &amp; Blog</h3>
          <p>Read original, practical guides covering exam patterns, SSB interview stages, AISSEE vs RMS comparisons and balanced routines.</p>
          <span class="text-link">Read guides ${ICONS.arrowRight}</span>
        </a>
      </div>
    </section>

    <section class="tinted-band pad" id="portals">
      <div class="wrap">
        <div class="section-head" data-reveal>
          <p class="eyebrow">Official Sources Only</p>
          <h2>Verified defence <em>recruitment portals.</em></h2>
          <p>Always download notifications, application forms, admit cards and official syllabi directly from government portals below.</p>
        </div>
        <div class="portal-grid" data-reveal-group>
${portalCards}
        </div>
        <div class="callout-note mt-md">
          ${ICONS.info}
          <div>
            <strong>Study Materials &amp; Previous-Year Papers:</strong> BM Officers Academy does not host unverified PDFs or third-party material. Official previous-year papers can be downloaded directly from <a href="https://upsc.gov.in/" target="_blank" rel="noopener noreferrer">upsc.gov.in</a>.
          </div>
        </div>
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `Defence Exam Resources & Official Portals | ${academy.brandName}`,
    description:
      'Access the interactive Defence Age Calculator, official 2027 exam notifications, original NDA/CDS/SSB/AISSEE preparation guides and official government portals.',
    canonicalPath: '/resources/',
    activeSection: 'resources',
    extraJsonLd: [bc.jsonLd],
    mainHtml,
  });
}

export function buildAgeCalculatorPage({ academy, courses, gallery, ageRules }) {
  const bc = renderBreadcrumbs(
    [
      { name: 'Home', url: '/' },
      { name: 'Resources', url: '/resources/' },
      { name: 'Age Calculator', url: '/resources/age-calculator/' },
    ],
    academy,
  );

  const mainHtml = `    ${renderPageHero({
    eyebrow: 'Interactive Tool · Last verified ' + ageRules.lastVerified,
    titleHtml: 'Defence exam <em>age calculator.</em>',
    description:
      'Calculate your exact age in years, months and days on any date and check your date of birth against configured official DOB windows for NDA, CDS, AISSEE and RMS CET.',
    breadcrumbsHtml: bc.html,
  })}

    <section class="wrap pad">
      <div class="calc-layout">
        <div class="calc-card" data-age-calculator>
          <h2>Enter your details</h2>
          <p class="mt-xs">Calculations run privately inside your browser. Nothing you enter is uploaded or saved.</p>
          <form class="calc-form" id="age-calc-form" novalidate>
            <div class="fields">
              <label>Date of birth
                <input type="date" id="dob-input" name="dob" required min="1980-01-01" max="2026-12-31">
              </label>
              <label>Calculate age as on <small>(reference date)</small>
                <input type="date" id="ref-date-input" name="refDate" required min="2000-01-01" max="2035-12-31">
              </label>
              <label class="wide">Filter exam group
                <select id="exam-group-select" name="group">
                  <option value="all">All configured exams (Officer &amp; School Entrance)</option>
                  <option value="Officer Entry">Officer Entry (NDA &amp; CDS)</option>
                  <option value="School Entrance">School Entrance (Sainik School &amp; RMS)</option>
                </select>
              </label>
            </div>
            <div class="calc-error" id="calc-error" role="alert"></div>
            <div class="calc-btn-row">
              <button type="submit" class="btn primary">${ICONS.calculator}<span>Calculate age &amp; check DOB</span></button>
              <button type="button" class="btn secondary" id="calc-reset">Reset</button>
            </div>
          </form>

          <div class="calc-summary" id="calc-summary" aria-live="polite" hidden>
            <p class="eyebrow">Exact age on <span id="summary-ref-label"></span></p>
            <div class="age-readout">
              <div class="age-box"><strong id="age-years">0</strong><span>Years</span></div>
              <div class="age-box"><strong id="age-months">0</strong><span>Months</span></div>
              <div class="age-box"><strong id="age-days">0</strong><span>Days</span></div>
            </div>
            <p class="age-meta" id="age-extra"></p>
          </div>
        </div>

        <aside class="info-panel" data-reveal>
          <h3>Important eligibility disclaimer</h3>
          <p>${esc(ageRules.disclaimer)}</p>
          <ul class="clean-list mt-sm">
            <li><strong>Class 10 certificate rule:</strong> For UPSC exams (NDA &amp; CDS), only the DOB recorded on your Matriculation/Class 10 certificate is accepted.</li>
            <li><strong>Cycle updates:</strong> Projected future cycles are labelled clearly until the official notification releases.</li>
            <li><strong>Need guidance?</strong> Share your DOB and class with admissions staff to discuss the most suitable preparation timeline.</li>
          </ul>
          <div class="panel-links">
            <a class="btn primary full" href="/admissions/">Ask admissions desk</a>
            <a class="text-link" href="/resources/defence-notifications/">View official exam calendar ${ICONS.arrowRight}</a>
          </div>
        </aside>
      </div>

      <div class="calc-results-section mt-lg">
        <div class="section-head">
          <p class="eyebrow">DOB Rule Comparison</p>
          <h2>Configured exam <em>age windows.</em></h2>
          <p>Enter your date of birth above to highlight matching DOB windows, or browse official ranges below.</p>
        </div>
        <div class="exam-rules-grid" id="exam-rules-results" aria-live="polite"></div>
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `Defence Exam Age Calculator (NDA, CDS, AISSEE, RMS) | ${academy.brandName}`,
    description:
      'Calculate your exact age in years, months and days and check date-of-birth windows for UPSC NDA, CDS (IMA/INA/AFA/OTA), Sainik School AISSEE and RMS CET 2027.',
    canonicalPath: '/resources/age-calculator/',
    activeSection: 'resources',
    extraJsonLd: [bc.jsonLd],
    extraDataScripts: [{ id: 'age-rules-data', data: ageRules }],
    mainHtml,
  });
}

export function buildNotificationsPage({ academy, courses, gallery, notifications }) {
  const bc = renderBreadcrumbs(
    [
      { name: 'Home', url: '/' },
      { name: 'Resources', url: '/resources/' },
      { name: 'Exam Notifications', url: '/resources/defence-notifications/' },
    ],
    academy,
  );

  const mainHtml = `    ${renderPageHero({
    eyebrow: 'Official Calendars · Reviewed ' + notifications.lastReviewed,
    titleHtml: 'Defence exam <em>notifications &amp; calendar.</em>',
    description:
      'Track verified UPSC NDA, CDS and school entrance timelines. Live status labels update automatically based on your current date so expired deadlines are never presented as active.',
    breadcrumbsHtml: bc.html,
    actionsHtml: `<a class="btn primary" href="/resources/age-calculator/">Open age calculator</a><a class="btn secondary" href="https://upsc.gov.in/" target="_blank" rel="noopener noreferrer">UPSC official site ${ICONS.external}</a>`,
  })}

    <section class="wrap pad" data-notifications-board>
      <div class="filter-bar" role="group" aria-label="Filter notifications">
        <button type="button" class="filter-chip is-active" data-notif-filter="all" aria-pressed="true">All Cycles</button>
        <button type="button" class="filter-chip" data-notif-filter="officer" aria-pressed="false">Officer Entry (UPSC)</button>
        <button type="button" class="filter-chip" data-notif-filter="school" aria-pressed="false">School Entrance</button>
        <button type="button" class="filter-chip" data-notif-filter="open-upcoming" aria-pressed="false">Active &amp; Upcoming Only</button>
      </div>

      <div class="notif-list" id="notif-list" aria-live="polite"></div>

      <div class="callout-note mt-lg">
        ${ICONS.info}
        <div>
          <strong>Verification Reminder:</strong> ${esc(notifications.note)}
        </div>
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `Defence Exam Notifications & Calendar 2027 | ${academy.brandName}`,
    description:
      'Verified 2027 UPSC NDA, CDS, Sainik School AISSEE and RMS CET examination calendars with dynamic status labels and direct links to official recruitment portals.',
    canonicalPath: '/resources/defence-notifications/',
    activeSection: 'resources',
    extraJsonLd: [bc.jsonLd],
    extraDataScripts: [{ id: 'notifications-data', data: notifications }],
    mainHtml,
  });
}

export function buildBlogsHubPage({ academy, courses, gallery, blogs }) {
  const bc = renderBreadcrumbs(
    [
      { name: 'Home', url: '/' },
      { name: 'Blogs & Guides', url: '/blogs/' },
    ],
    academy,
  );

  const featured = blogs.find((b) => b.featured) || blogs[0];
  const categories = [...new Map(blogs.map((b) => [b.categorySlug, b.category])).entries()];

  const catButtons = [
    `<button type="button" class="filter-chip is-active" data-blog-cat="all" aria-pressed="true">All Guides</button>`,
    ...categories.map(
      ([slug, label]) =>
        `<button type="button" class="filter-chip" data-blog-cat="${esc(slug)}" aria-pressed="false">${esc(label)}</button>`,
    ),
  ].join('\n        ');

  const cards = blogs
    .map(
      (b) => `        <article class="guide-card" data-blog-card data-category="${esc(b.categorySlug)}" data-search="${esc(`${b.title} ${b.excerpt} ${b.category}`.toLowerCase())}">
          <a class="guide-thumb" href="${esc(b.url)}">
            <img src="/assets/images/${esc(b.image)}-sm.webp" srcset="/assets/images/${esc(b.image)}-sm.webp 720w, /assets/images/${esc(b.image)}.webp 1600w" sizes="(max-width:760px) 92vw, 31vw" alt="${esc(b.imageAlt)}" width="720" height="540" loading="lazy" decoding="async">
          </a>
          <div class="guide-body">
            <div class="meta-line">
              <span>${esc(b.category)}</span>
              <span>${esc(b.readTime)}</span>
            </div>
            <h3><a href="${esc(b.url)}">${esc(b.title)}</a></h3>
            <p>${esc(b.excerpt)}</p>
            <div class="guide-foot">
              <time datetime="${esc(b.publishedDate)}">${esc(b.publishedDate)}</time>
              <a class="text-link" href="${esc(b.url)}">Read ${ICONS.arrowRight}</a>
            </div>
          </div>
        </article>`,
    )
    .join('\n');

  const mainHtml = `    ${renderPageHero({
    eyebrow: 'Preparation Guides & Insights',
    titleHtml: 'Original defence <em>exam guides.</em>',
    description:
      'Clear, practical articles on NDA, CDS, SSB interview stages, Sainik School vs RMS comparisons and sustainable study-and-fitness routines.',
    breadcrumbsHtml: bc.html,
  })}

    <section class="wrap pad" data-blog-directory>
      <article class="featured-guide" data-reveal>
        <a class="featured-guide-media" href="${esc(featured.url)}">
          <img src="/assets/images/${esc(featured.image)}.webp" srcset="/assets/images/${esc(featured.image)}-sm.webp 720w, /assets/images/${esc(featured.image)}.webp 1600w" sizes="(max-width:900px) 92vw, 48vw" alt="${esc(featured.imageAlt)}" width="1600" height="1200" fetchpriority="high" decoding="async">
        </a>
        <div class="featured-guide-body">
          <p class="eyebrow">Featured Guide · ${esc(featured.category)}</p>
          <h2><a href="${esc(featured.url)}">${esc(featured.title)}</a></h2>
          <p>${esc(featured.excerpt)}</p>
          <div class="meta-line mt-sm">
            <span>${ICONS.clock} ${esc(featured.readTime)}</span>
            <time datetime="${esc(featured.publishedDate)}">Published ${esc(featured.publishedDate)}</time>
          </div>
          <div class="actions">
            <a class="btn primary" href="${esc(featured.url)}">Read full guide</a>
          </div>
        </div>
      </article>

      <div class="directory-controls mt-lg">
        <label class="search-field">
          <span class="sr-only">Search articles</span>
          ${ICONS.search}
          <input type="search" id="blog-search" placeholder="Search guides (e.g. NDA, SSB, AISSEE, routine)..." autocomplete="off">
        </label>
        <div class="filter-bar" role="group" aria-label="Filter articles by category">
          ${catButtons}
        </div>
      </div>

      <div class="guides-grid mt-md" id="blog-grid">
${cards}
      </div>
      <p class="empty-state" id="blog-empty" hidden>No guides match your search. Try clearing the search box or choosing “All Guides”.</p>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `Defence Preparation Guides & Blog | ${academy.brandName}`,
    description:
      'Read original preparation guides for UPSC NDA, CDS, SSB interviews, Sainik School AISSEE, RMS CET and daily fitness routines from BM Officers Academy.',
    canonicalPath: '/blogs/',
    activeSection: 'resources',
    extraJsonLd: [bc.jsonLd],
    mainHtml,
  });
}

export function buildBlogDetailPage({ post, academy, courses, gallery, blogs }) {
  const bc = renderBreadcrumbs(
    [
      { name: 'Home', url: '/' },
      { name: 'Blogs & Guides', url: '/blogs/' },
      { name: post.title, url: post.url },
    ],
    academy,
  );

  const articleJsonLd = {
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: `${academy.siteUrl}/assets/images/${post.image}.webp`,
    datePublished: post.publishedDate,
    dateModified: post.updatedDate,
    author: {
      '@type': 'Organization',
      name: academy.brandName,
    },
    publisher: { '@id': `${academy.siteUrl}/#organization` },
    mainEntityOfPage: `${academy.siteUrl}${post.url}`,
    inLanguage: academy.language,
  };

  const sectionsHtml = post.sections
    .map(
      (sec, idx) => `          <section id="sec-${idx + 1}" class="article-section">
            <h2>${esc(sec.heading)}</h2>
            ${sec.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n            ')}
            ${
              sec.bullets
                ? `<ul class="check-list mt-sm">${sec.bullets.map((b) => `<li>${ICONS.check}<span>${esc(b)}</span></li>`).join('')}</ul>`
                : ''
            }
          </section>`,
    )
    .join('\n');

  const tocHtml = post.sections
    .map((sec, idx) => `<li><a href="#sec-${idx + 1}">${esc(sec.heading)}</a></li>`)
    .join('\n              ');

  const sourcesHtml = post.sources
    .map((s) => {
      const ext = s.url.startsWith('http');
      return `<li><a href="${esc(s.url)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(s.label)} ${ext ? ICONS.external : ICONS.arrowRight}</a></li>`;
    })
    .join('');

  const relatedPosts = post.related
    .map((id) => blogs.find((b) => b.id === id))
    .filter(Boolean)
    .map(
      (rp) => `        <article class="guide-card" data-reveal>
          <a class="guide-thumb" href="${esc(rp.url)}">
            <img src="/assets/images/${esc(rp.image)}-sm.webp" srcset="/assets/images/${esc(rp.image)}-sm.webp 720w, /assets/images/${esc(rp.image)}.webp 1600w" sizes="(max-width:760px) 92vw, 31vw" alt="${esc(rp.imageAlt)}" width="720" height="540" loading="lazy" decoding="async">
          </a>
          <div class="guide-body">
            <div class="meta-line"><span>${esc(rp.category)}</span><span>${esc(rp.readTime)}</span></div>
            <h3><a href="${esc(rp.url)}">${esc(rp.title)}</a></h3>
            <a class="text-link" href="${esc(rp.url)}">Read guide ${ICONS.arrowRight}</a>
          </div>
        </article>`,
    )
    .join('\n');

  const waShare = encodeURIComponent(`${post.title} — ${academy.siteUrl}${post.url}`);

  const mainHtml = `    <article class="article-page">
      <header class="article-hero">
        <div class="wrap narrow-wrap">
          ${bc.html}
          <p class="eyebrow">${esc(post.category)} · ${esc(post.readTime)}</p>
          <h1>${esc(post.title)}</h1>
          <p class="lead">${esc(post.excerpt)}</p>
          <div class="article-byline">
            <span>By <strong>${esc(post.author)}</strong></span>
            <span>Published <time datetime="${esc(post.publishedDate)}">${esc(post.publishedDate)}</time></span>
            <span>Updated <time datetime="${esc(post.updatedDate)}">${esc(post.updatedDate)}</time></span>
          </div>
          <div class="share-bar">
            <button type="button" class="btn secondary share-copy" data-copy-url>${ICONS.share}<span>Copy link</span></button>
            <a class="btn secondary" href="https://wa.me/?text=${waShare}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>Share on WhatsApp</span></a>
            <span class="copy-feedback" role="status" aria-live="polite"></span>
          </div>
        </div>
      </header>

      <div class="wrap article-media-wrap">
        <img src="/assets/images/${esc(post.image)}.webp" srcset="/assets/images/${esc(post.image)}-sm.webp 720w, /assets/images/${esc(post.image)}.webp 1600w" sizes="(max-width:960px) 92vw, 960px" alt="${esc(post.imageAlt)}" width="1600" height="1200" fetchpriority="high" decoding="async">
      </div>

      <div class="wrap article-layout pad">
        <aside class="article-toc" aria-label="On this page">
          <h3>In this guide</h3>
          <ol>
              ${tocHtml}
          </ol>
          <div class="toc-cta">
            <p>Preparing for this entry?</p>
            <a class="btn primary full" href="${esc(post.relatedCourse)}">Explore program</a>
            <a class="text-link mt-xs" href="/resources/age-calculator/">Check age eligibility ${ICONS.arrowRight}</a>
          </div>
        </aside>

        <div class="article-content">
${sectionsHtml}

          <div class="sources-box">
            <h3>Official Sources &amp; Links</h3>
            <ul class="clean-list">${sourcesHtml}</ul>
          </div>
        </div>
      </div>
    </article>

    <section class="tinted-band pad">
      <div class="wrap">
        <div class="section-title">
          <div>
            <p class="eyebrow">Keep Reading</p>
            <h2>Related <em>guides.</em></h2>
          </div>
          <a class="text-link" href="/blogs/">All articles ${ICONS.arrowRight}</a>
        </div>
        <div class="guides-grid" data-reveal-group>
${relatedPosts}
        </div>
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `${post.title} | ${academy.brandName}`,
    description: post.excerpt,
    canonicalPath: post.url,
    activeSection: 'resources',
    ogImage: `/assets/images/${post.image}.webp`,
    ogImageAlt: post.imageAlt,
    ogType: 'article',
    extraJsonLd: [bc.jsonLd, articleJsonLd],
    mainHtml,
  });
}

/**
 * Courses hub page & reusable individual course detail page generator.
 */
import { ICONS, esc } from './icons.mjs';
import { renderBreadcrumbs, renderEnquiryForm, renderPageHero, wrapDocument } from './partials.mjs';

export function buildCoursesHubPage({ academy, courses, gallery }) {
  const bc = renderBreadcrumbs(
    [
      { name: 'Home', url: '/' },
      { name: 'Courses', url: '/courses/' },
    ],
    academy,
  );

  const filterBtns = [
    { id: 'all', label: 'All Programs (5)' },
    { id: 'school-entrance', label: 'School Entrance' },
    { id: 'schooling', label: 'Classes 6–12 Schooling' },
    { id: 'after-12', label: 'After Class 12' },
    { id: 'graduate', label: 'After Graduation' },
  ]
    .map(
      (f, idx) =>
        `<button type="button" class="filter-chip${idx === 0 ? ' is-active' : ''}" data-filter-btn="${esc(f.id)}" aria-pressed="${idx === 0}">${esc(f.label)}</button>`,
    )
    .join('\n          ');

  const cards = courses
    .map(
      (c) => `        <article class="course-hub-card" data-filter-item="${esc(c.category)}" data-reveal>
          <a href="${esc(c.url)}" class="course-hub-media">
            <img src="/assets/images/${esc(c.heroImage)}-sm.webp" srcset="/assets/images/${esc(c.heroImage)}-sm.webp 720w, /assets/images/${esc(c.heroImage)}.webp 1600w" sizes="(max-width:760px) 92vw, 31vw" alt="${esc(c.heroAlt)}" width="720" height="540" loading="lazy" decoding="async">
            <span class="cat-badge">${esc(c.categoryLabel)}</span>
          </a>
          <div class="course-hub-body">
            <h3><a href="${esc(c.url)}">${esc(c.fullName)}</a></h3>
            <p>${esc(c.cardSummary)}</p>
            <div class="course-meta-note">${ICONS.calendar}<span>${esc(c.eligibility.cycle)}</span></div>
            <div class="course-hub-actions">
              <a href="${esc(c.url)}" class="btn primary">View details</a>
              <a href="/admissions/?program=${encodeURIComponent(c.slug)}" class="btn secondary">Enquire</a>
            </div>
          </div>
        </article>`,
    )
    .join('\n');

  const tableRows = courses
    .map(
      (c) => `            <tr>
              <th scope="row"><a href="${esc(c.url)}">${esc(c.name)}</a></th>
              <td>${esc(c.categoryLabel)}</td>
              <td>${esc(c.eligibility.cycle)}</td>
              <td>${esc(c.eligibility.education)}</td>
              <td><a class="text-link" href="${esc(c.url)}">Details ${ICONS.arrowRight}</a></td>
            </tr>`,
    )
    .join('\n');

  const mainHtml = `    ${renderPageHero({
    eyebrow: 'Verified Programs · ' + academy.session,
    titleHtml: 'Defence courses for <em>every stage.</em>',
    description:
      'Explore all five programmes currently published by BM Officers Academy — from school-level entrance exams to NDA, CDS and integrated Schooling + Defence Coaching.',
    breadcrumbsHtml: bc.html,
    actionsHtml: `<a class="btn primary" href="/admissions/">Admission enquiry</a><a class="btn secondary" href="/resources/age-calculator/">Check age eligibility</a>`,
  })}

    <section class="wrap pad" data-filter-scope>
      <div class="filter-bar" role="group" aria-label="Filter courses by entry level">
        ${filterBtns}
      </div>
      <div class="course-hub-grid" data-reveal-group>
${cards}
      </div>
    </section>

    <section class="tinted-band pad">
      <div class="wrap">
        <div class="section-head" data-reveal>
          <p class="eyebrow">Quick Comparison</p>
          <h2>Compare entry routes <em>at a glance.</em></h2>
          <p>Always confirm current academic eligibility, age limits and batch schedules against official exam PDFs and our admissions desk.</p>
        </div>
        <div class="table-wrap" role="region" aria-label="Course comparison table" tabindex="0">
          <table class="data-table">
            <thead>
              <tr>
                <th scope="col">Program</th>
                <th scope="col">Entry Stage</th>
                <th scope="col">Reference Cycle</th>
                <th scope="col">Academic Requirement</th>
                <th scope="col">Guide</th>
              </tr>
            </thead>
            <tbody>
${tableRows}
            </tbody>
          </table>
        </div>
        <div class="callout-note mt-md">
          ${ICONS.info}
          <div>
            <strong>Note on SSB &amp; Other Courses:</strong> Written preparation, SSB interview readiness and medical exam guidance are covered within NDA and CDS enquiries. Additional programmes (such as standalone SSB batches, AFCAT, Agniveer or RIMC) are only published once formally confirmed by BM Officers Academy.
          </div>
        </div>
      </div>
    </section>

    <section class="apply pad">
      <div class="wrap apply-grid">
        <div data-reveal>
          <p class="eyebrow">Need Guidance?</p>
          <h2>Not sure which track fits best?</h2>
          <p>Share your current class or graduation status, preferred city and questions. Admissions staff can walk you through options for session ${esc(academy.session)}.</p>
          <div class="contact-box">
            <a href="${esc(academy.contact.phoneHref)}">${ICONS.phone}<span>${esc(academy.contact.phoneDisplay)}</span></a>
            <a href="${esc(academy.contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>${esc(academy.contact.whatsappDisplay)}</span></a>
          </div>
        </div>
        ${renderEnquiryForm({ academy, courses, idPrefix: 'courses-enquiry', showExtended: false })}
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `Defence Coaching Courses | ${academy.brandName}`,
    description:
      'Compare verified defence coaching programmes at BM Officers Academy: NDA, CDS, RMS, Sainik School (AISSEE) and Schooling + Defence Coaching for Classes 6–12.',
    canonicalPath: '/courses/',
    activeSection: 'courses',
    extraJsonLd: [bc.jsonLd],
    mainHtml,
  });
}

export function buildCourseDetailPage({ course, academy, courses, gallery }) {
  const bc = renderBreadcrumbs(
    [
      { name: 'Home', url: '/' },
      { name: 'Courses', url: '/courses/' },
      { name: course.name, url: course.url },
    ],
    academy,
  );

  const courseJsonLd = {
    '@type': 'Course',
    name: course.fullName,
    description: course.overview,
    provider: {
      '@id': `${academy.siteUrl}/#organization`,
    },
    url: `${academy.siteUrl}${course.url}`,
    educationalCredentialAwarded: course.categoryLabel,
    inLanguage: academy.language,
  };

  const objectivesHtml = course.objectives.map((o) => `<li>${ICONS.check}<span>${esc(o)}</span></li>`).join('\n            ');

  const patternRows = course.examPattern
    .map(
      (r) => `              <tr>
                <th scope="row">${esc(r.paper)}</th>
                <td>${esc(r.questions)}</td>
                <td>${esc(r.marks)}</td>
                <td>${esc(r.duration)}</td>
              </tr>`,
    )
    .join('\n');

  const syllabusBlocks = course.syllabus
    .map(
      (s) => `          <article class="syllabus-card" data-reveal>
            <h3>${esc(s.title)}</h3>
            <ul class="clean-list">
              ${s.topics.map((t) => `<li>${esc(t)}</li>`).join('\n              ')}
            </ul>
          </article>`,
    )
    .join('\n');

  const faqItems = course.faqs
    .map(
      (f) => `          <details>
            <summary>${esc(f.q)}${ICONS.plus}</summary>
            <p>${esc(f.a)}</p>
          </details>`,
    )
    .join('\n');

  const relatedCourses = course.related
    .map((id) => courses.find((c) => c.id === id))
    .filter(Boolean)
    .map(
      (rc) => `          <article class="related-card" data-reveal>
            <span class="cat-badge-static">${esc(rc.categoryLabel)}</span>
            <h3><a href="${esc(rc.url)}">${esc(rc.fullName)}</a></h3>
            <p>${esc(rc.cardSummary)}</p>
            <a class="text-link" href="${esc(rc.url)}">Explore ${esc(rc.name)} ${ICONS.arrowRight}</a>
          </article>`,
    )
    .join('\n');

  const heroWaText = encodeURIComponent(
    `Hello ${academy.brandName}, I would like to enquire about ${course.fullName} for session ${academy.session}.`,
  );

  const isExternalSource = course.eligibility.officialSourceUrl.startsWith('http');

  const mainHtml = `    ${renderPageHero({
    eyebrow: `${course.categoryLabel} · ${academy.session}`,
    titleHtml: `${esc(course.fullName)}`,
    description: course.overview,
    breadcrumbsHtml: bc.html,
    actionsHtml: `<a class="btn primary" href="#course-enquiry">Apply / Enquire now</a><a class="btn secondary" href="${esc(academy.contact.whatsappUrl)}?text=${heroWaText}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>WhatsApp enquiry</span></a>`,
    image: { id: course.heroImage, alt: course.heroAlt, caption: course.fullName, width: 1600, height: 1200 },
  })}

    <!-- Overview & Objectives -->
    <section class="wrap pad course-detail-grid">
      <div data-reveal>
        <p class="eyebrow">Course Objectives</p>
        <h2>What this programme <em>focuses on.</em></h2>
        <ul class="check-list mt-md">
            ${objectivesHtml}
        </ul>
      </div>

      <aside class="info-panel" data-reveal>
        <h3>Eligibility snapshot</h3>
        <p class="panel-cycle">${esc(course.eligibility.cycle)}</p>
        <dl class="meta-dl">
          <div><dt>Age limit</dt><dd>${esc(course.eligibility.age)}</dd></div>
          <div><dt>Education</dt><dd>${esc(course.eligibility.education)}</dd></div>
          <div><dt>Gender</dt><dd>${esc(course.eligibility.gender)}</dd></div>
          <div><dt>Notes</dt><dd>${esc(course.eligibility.maritalStatus)}</dd></div>
          <div><dt>Batch &amp; duration</dt><dd>${esc(course.durationNote)}</dd></div>
        </dl>
        <div class="panel-links">
          <a class="btn secondary full" href="/resources/age-calculator/">Check your DOB in Age Calculator</a>
          <a class="text-link" href="${esc(course.eligibility.officialSourceUrl)}"${isExternalSource ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(course.eligibility.officialSourceLabel)} ${isExternalSource ? ICONS.external : ICONS.arrowRight}</a>
        </div>
      </aside>
    </section>

    <!-- Exam Pattern -->
    <section class="tinted-band pad">
      <div class="wrap">
        <div class="section-head" data-reveal>
          <p class="eyebrow">Examination Overview</p>
          <h2>Official exam pattern &amp; <em>marking structure.</em></h2>
          <p>${esc(course.markingNote)}</p>
        </div>
        <div class="table-wrap" role="region" aria-label="${esc(course.name)} exam pattern table" tabindex="0">
          <table class="data-table">
            <thead>
              <tr>
                <th scope="col">Paper / Stage</th>
                <th scope="col">Questions / Type</th>
                <th scope="col">Maximum Marks</th>
                <th scope="col">Duration / Notes</th>
              </tr>
            </thead>
            <tbody>
${patternRows}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Syllabus Breakdown -->
    <section class="wrap pad">
      <div class="section-head" data-reveal>
        <p class="eyebrow">Syllabus Overview</p>
        <h2>Core subjects &amp; <em>topic areas.</em></h2>
        <p>Refer to the official examination PDF for any cycle-specific topic updates prior to sitting the test.</p>
      </div>
      <div class="syllabus-grid" data-reveal-group>
${syllabusBlocks}
      </div>
    </section>

    <!-- Training Methodology -->
    <section class="tinted-band pad">
      <div class="wrap">
        <div class="section-head" data-reveal>
          <p class="eyebrow">Training Methodology</p>
          <h2>Balanced written, field &amp; <em>interview preparation.</em></h2>
        </div>
        <div class="pillars-grid cols-2" data-reveal-group>
          <article class="pillar-card" data-reveal>
            <span class="pillar-icon">${ICONS.book}</span>
            <h3>Written Examination Preparation</h3>
            <p>${esc(course.trainingBreakdown.written)}</p>
          </article>
          <article class="pillar-card" data-reveal>
            <span class="pillar-icon">${ICONS.sunrise}</span>
            <h3>Physical &amp; Routine Habits</h3>
            <p>${esc(course.trainingBreakdown.physical)}</p>
          </article>
          <article class="pillar-card" data-reveal>
            <span class="pillar-icon">${ICONS.users}</span>
            <h3>SSB / Interview Preparation</h3>
            <p>${esc(course.trainingBreakdown.interview)}</p>
          </article>
          <article class="pillar-card" data-reveal>
            <span class="pillar-icon">${ICONS.shield}</span>
            <h3>Medical Exam Guidance Note</h3>
            <p>${esc(course.trainingBreakdown.medicalGuidance)}</p>
          </article>
        </div>
        <div class="callout-note mt-md">
          ${ICONS.info}
          <div>
            <strong>Fees, Batch Dates &amp; Brochure:</strong> Current fee schedules, upcoming batch start dates, faculty allocations and brochure PDFs are not published online until formally approved. Request written confirmation via the enquiry form below or call <strong>${esc(academy.contact.phoneDisplay)}</strong>.
          </div>
        </div>
      </div>
    </section>

    <!-- Course FAQs -->
    <section class="wrap pad questions">
      <div>
        <p class="eyebrow">${esc(course.name)} FAQs</p>
        <h2>Common questions</h2>
      </div>
      <div>
${faqItems}
      </div>
    </section>

    <!-- Enquiry Form -->
    <section class="apply pad" id="course-enquiry">
      <div class="wrap apply-grid">
        <div data-reveal>
          <p class="eyebrow">Enquire for ${esc(course.name)}</p>
          <h2>Ask about session ${esc(academy.session)}.</h2>
          <p>Pre-selected for <strong>${esc(course.enquiryOption)}</strong>. Review your draft message in WhatsApp to confirm batch availability, fees and next steps.</p>
          <div class="contact-box">
            <a href="${esc(academy.contact.phoneHref)}">${ICONS.phone}<span>${esc(academy.contact.phoneDisplay)}</span></a>
            <a href="${esc(academy.contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>${esc(academy.contact.whatsappDisplay)}</span></a>
            <a href="mailto:${esc(academy.contact.email)}">${ICONS.mail}<span>${esc(academy.contact.email)}</span></a>
          </div>
        </div>
        ${renderEnquiryForm({ academy, courses, selectedProgram: course.enquiryOption, heading: `${course.name} admission enquiry`, idPrefix: `enquiry-${course.slug}` })}
      </div>
    </section>

    <!-- Related Courses -->
    <section class="wrap pad">
      <div class="section-title">
        <div>
          <p class="eyebrow">Explore Further</p>
          <h2>Related <em>programs.</em></h2>
        </div>
        <a class="text-link" href="/courses/">All courses ${ICONS.arrowRight}</a>
      </div>
      <div class="related-grid" data-reveal-group>
${relatedCourses}
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `${course.fullName} | ${academy.brandName}`,
    description: `${course.fullName} at ${academy.brandName}. Review exam pattern, syllabus overview, official eligibility links and send a direct WhatsApp enquiry for ${academy.session}.`,
    canonicalPath: course.url,
    activeSection: 'courses',
    ogImage: `/assets/images/${course.heroImage}.webp`,
    ogImageAlt: course.heroAlt,
    extraJsonLd: [bc.jsonLd, courseJsonLd],
    mainHtml,
  });
}

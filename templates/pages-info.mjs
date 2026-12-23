/**
 * About, Facilities, Gallery, Admissions, Contact, FAQ, Legal Drafts, and 404 pages.
 */
import { ICONS, esc } from './icons.mjs';
import { renderBreadcrumbs, renderEnquiryForm, renderPageHero, wrapDocument } from './partials.mjs';

export function buildAboutPage({ academy, courses, gallery, team }) {
  const bc = renderBreadcrumbs(
    [
      { name: 'Home', url: '/' },
      { name: 'About Us', url: '/about/' },
    ],
    academy,
  );

  const members = [...(team?.members || [])].sort((a, b) => a.order - b.order);
  const executives = members.filter((m) => m.tier === 'executive');
  const directors = members.filter((m) => m.tier === 'director');
  const managers = members.filter((m) => m.tier === 'management');
  const faculty = members.filter((m) => m.tier === 'faculty');

  const execCardsHtml = executives
    .map((m) => {
      const imgUrl = encodeURI(`/assets/people/${m.primaryImage}`);
      const isChair = m.id === 'suman-chaudhary';
      const secondaryBlock = m.secondaryImage
        ? `<div class="exec-secondary-inset">
              <button type="button" class="exec-secondary-thumb team-portrait-btn" data-person-img="${esc(encodeURI(`/assets/people/${m.secondaryImage}`))}" data-person-name="${esc(m.name)}" data-person-role="${esc(m.secondaryCaption || m.designation)}" data-person-alt="${esc(m.secondaryAlt || m.alt)}" data-person-caption="${esc(m.name)} · ${esc(m.secondaryCaption || m.designation)}" aria-label="View ${esc(m.secondaryCaption || 'office photograph')} of ${esc(m.name)}">
                <img src="${esc(encodeURI(`/assets/people/${m.secondaryImage}`))}" alt="${esc(m.secondaryAlt || m.alt)}" width="${esc(m.secondaryWidth || 736)}" height="${esc(m.secondaryHeight || 981)}" loading="lazy" decoding="async">
              </button>
              <div class="exec-secondary-meta">
                <span>${esc(m.secondaryCaption || 'Office Photograph')}</span>
                <p>Secondary view of ${esc(m.name)} seated at the academy office desk.</p>
              </div>
            </div>`
        : '';

      return `          <article class="exec-card ${isChair ? 'is-chairperson' : 'is-dg'}" data-reveal>
            <div class="exec-media-wrap">
              <button type="button" class="team-portrait-btn" data-person-img="${esc(imgUrl)}" data-person-name="${esc(m.name)}" data-person-role="${esc(m.designation)}" data-person-alt="${esc(m.alt)}" aria-label="Enlarge portrait of ${esc(m.name)}, ${esc(m.designation)}">
                <span class="team-portrait-frame" data-mask-reveal style="--obj-pos: ${esc(m.aboutObjectPosition || m.objectPosition)}">
                  <img src="${esc(imgUrl)}" alt="${esc(m.alt)}" width="${esc(m.width)}" height="${esc(m.height)}" loading="lazy" decoding="async">
                </span>
              </button>
            </div>
            <div class="exec-card-body">
              <span class="team-role-tag">${esc(m.categoryLabel)}</span>
              <h4>${esc(m.name)}</h4>
              <p class="team-designation">${esc(m.designation)}</p>
              ${secondaryBlock}
            </div>
          </article>`;
    })
    .join('\n');

  const renderStandardCard = (m) => {
    const imgUrl = encodeURI(`/assets/people/${m.primaryImage}`);
    return `          <article class="team-card" data-reveal>
            <button type="button" class="team-portrait-btn" data-person-img="${esc(imgUrl)}" data-person-name="${esc(m.name)}" data-person-role="${esc(m.designation)}" data-person-alt="${esc(m.alt)}" aria-label="Enlarge portrait of ${esc(m.name)}, ${esc(m.designation)}">
              <span class="team-portrait-frame" data-mask-reveal style="--obj-pos: ${esc(m.objectPosition)}">
                <img src="${esc(imgUrl)}" alt="${esc(m.alt)}" width="${esc(m.width)}" height="${esc(m.height)}" loading="lazy" decoding="async">
              </span>
            </button>
            <div class="team-card-body">
              <span class="team-role-tag">${esc(m.categoryLabel)}</span>
              <h4>${esc(m.name)}</h4>
              <p class="team-designation">${esc(m.designation)}</p>
            </div>
          </article>`;
  };

  const directorsHtml = directors.map(renderStandardCard).join('\n');
  const facultyHtml = faculty.map(renderStandardCard).join('\n');
  const managementHtml = managers
    .map((m) => {
      const imgUrl = encodeURI(`/assets/people/${m.primaryImage}`);
      return `          <article class="management-card" data-reveal>
            <button type="button" class="team-portrait-btn" data-person-img="${esc(imgUrl)}" data-person-name="${esc(m.name)}" data-person-role="${esc(m.designation)}" data-person-alt="${esc(m.alt)}" aria-label="Enlarge portrait of ${esc(m.name)}, ${esc(m.designation)}">
              <span class="team-portrait-frame" data-mask-reveal style="--obj-pos: ${esc(m.objectPosition)}">
                <img src="${esc(imgUrl)}" alt="${esc(m.alt)}" width="${esc(m.width)}" height="${esc(m.height)}" loading="lazy" decoding="async">
              </span>
            </button>
            <div class="management-card-body">
              <span class="team-role-tag">${esc(m.categoryLabel)}</span>
              <h4>${esc(m.name)}</h4>
              <p class="team-designation">${esc(m.designation)}</p>
              <p class="mgmt-note">Part of the academy management team supporting day-to-day coordination and student enquiries.</p>
            </div>
          </article>`;
    })
    .join('\n');

  const pillars = academy.trainingPillars
    .map(
      (p) => `        <article class="step-card" data-reveal>
          <span class="step-num">${esc(p.step)}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
        </article>`,
    )
    .join('\n');

  const mainHtml = `    ${renderPageHero({
    eyebrow: 'About ' + academy.brandName,
    titleHtml: 'Built on discipline.<br><em>Driven by purpose.</em>',
    description:
      'BM Officers Academy prepares learners for defence entrance exams and officer-entry pathways through structured study habits, outdoor routine and honest guidance.',
    breadcrumbsHtml: bc.html,
    actionsHtml: `<a class="btn primary" href="/courses/">Explore programs</a><a class="btn secondary" href="/admissions/">Start an enquiry</a>`,
    image: { id: 'classroom-aisle', alt: 'An instructor in the centre aisle with students at their desks', caption: 'In the classroom', width: 1600, height: 1200 },
  })}

    <section class="wrap pad split-balanced">
      <div data-reveal>
        <p class="eyebrow">Our Philosophy</p>
        <h2>Habits that outlast <em>any single exam.</em></h2>
        <p>Before a student leads a group, they learn to listen. Before sitting a competitive test, they learn to turn up consistently, organise their notes and review mistakes without excuses.</p>
        <p>Whether a learner begins in Class 6 preparing for Rashtriya Military Schools or Sainik School, balances Classes 11–12 toward NDA, or prepares after graduation for CDS, the foundation stays the same: steady academics, respectful discipline and physical readiness.</p>
      </div>
      <div class="callout-stack" data-reveal>
        <div class="stat-panel">
          <h3>What we publish</h3>
          <ul class="check-list">
            <li>${ICONS.check}<span>Five verified preparation tracks: NDA, CDS, RMS, Sainik School and Schooling + Defence Coaching (Classes 6–12).</span></li>
            <li>${ICONS.check}<span>Direct official examination links from UPSC, NTA, RMS and armed forces recruitment portals.</span></li>
            <li>${ICONS.check}<span>Transparent admission enquiries handled directly via call, WhatsApp or email.</span></li>
          </ul>
        </div>
        <div class="callout-note">
          ${ICONS.info}
          <div>
            <strong>Pending Client Confirmation:</strong> Additional written biographies, founding year details, street addresses and verified past selections are intentionally omitted here until approved in writing by BM Officers Academy.
          </div>
        </div>
      </div>
    </section>

    <section class="tinted-band pad">
      <div class="wrap">
        <div class="section-head" data-reveal>
          <p class="eyebrow">Preparation Framework</p>
          <h2>Five stages of <em>daily readiness.</em></h2>
        </div>
        <div class="steps-grid" data-reveal-group>
${pillars}
        </div>
      </div>
    </section>

    <!-- Complete Leadership, Management & Faculty Showcase -->
    <section class="about-team-section pad" id="our-team" aria-labelledby="about-team-heading" data-motion>
      <div class="wrap">
        <div class="section-head" data-reveal>
          <p class="eyebrow">The Team</p>
          <h2 id="about-team-heading">${esc(team?.sectionTitleAbout || 'Our Leadership & Faculty')}</h2>
          <p>${esc(team?.sectionSubtitleAbout || '')}</p>
        </div>

        <div class="team-group-block">
          <div class="team-group-head" data-reveal>
            <h3>Senior Leadership</h3>
            <p>Guiding the academy’s vision, academic standards, administration and stewardship.</p>
          </div>
          <div class="exec-grid" data-reveal-group>
${execCardsHtml}
          </div>
          <div class="team-grid-3 mt-md" data-reveal-group>
${directorsHtml}
          </div>
        </div>

        <div class="team-group-block">
          <div class="team-group-head" data-reveal>
            <h3>Academy Management</h3>
            <p>Supporting smooth day-to-day operations and family coordination.</p>
          </div>
${managementHtml}
        </div>

        <div class="team-group-block">
          <div class="team-group-head" data-reveal>
            <h3>Academic Faculty</h3>
            <p>Educators focused on core mathematics, general studies and reasoning preparation.</p>
          </div>
          <div class="team-grid-3" data-reveal-group>
${facultyHtml}
          </div>
        </div>
      </div>
    </section>

    <section class="wrap pad">
      <div class="section-head" data-reveal>
        <p class="eyebrow">Explore More</p>
        <h2>Inside BM Officers Academy.</h2>
      </div>
      <div class="pillars-grid cols-3" data-reveal-group>
        <a class="tool-tile" href="/facilities/">
          <span class="pillar-icon">${ICONS.sunrise}</span>
          <div>
            <h3>Training Environment</h3>
            <p>See classroom study, drill formation, outdoor briefings and team sports scenes.</p>
            <span class="text-link">Explore facilities ${ICONS.arrowRight}</span>
          </div>
        </a>
        <a class="tool-tile" href="/gallery/">
          <span class="pillar-icon">${ICONS.compass}</span>
          <div>
            <h3>Photo &amp; Video Gallery</h3>
            <p>Browse all 12 curated photographs and the 15-second silent parade film.</p>
            <span class="text-link">Open gallery ${ICONS.arrowRight}</span>
          </div>
        </a>
        <a class="tool-tile" href="/faq/">
          <span class="pillar-icon">${ICONS.book}</span>
          <div>
            <h3>Frequently Asked Questions</h3>
            <p>Find clear answers on courses, schooling, age checks and admission enquiries.</p>
            <span class="text-link">Read FAQs ${ICONS.arrowRight}</span>
          </div>
        </a>
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `About Us | ${academy.brandName}`,
    description:
      'Learn about the educational philosophy, discipline-first preparation approach and verified defence coaching programmes at BM Officers Academy.',
    canonicalPath: '/about/',
    activeSection: 'about',
    extraJsonLd: [bc.jsonLd],
    mainHtml,
  });
}

export function buildFacilitiesPage({ academy, courses, gallery }) {
  const bc = renderBreadcrumbs(
    [
      { name: 'Home', url: '/' },
      { name: 'Training Environment', url: '/facilities/' },
    ],
    academy,
  );

  const zones = [
    {
      title: 'Classroom Learning',
      eyebrow: 'Written Preparation',
      image: 'classroom-lesson',
      alt: 'Cadets in green berets listening to an instructor in class',
      caption: 'Classroom session',
      text: 'Structured desk-based lessons supporting Mathematics, English, Reasoning, Science and General Awareness — encouraging attentive listening and clear personal note-taking.',
      bullets: ['Topic-wise concept teaching', 'Guided note-taking and revision', 'OMR-based practice orientation'],
    },
    {
      title: 'Outdoor Written Practice',
      eyebrow: 'Focus & Pacing',
      image: 'outdoor-study',
      alt: 'Students writing outdoors under the trees',
      caption: 'Outdoor written practice',
      text: 'Periodic outdoor practice tests under the trees give students variety while practising focus, posture and timed paper completion away from classroom walls.',
      bullets: ['Calm test-taking temperament', 'Timed practice discipline', 'Peer-focused environment'],
    },
    {
      title: 'Drill, Formation & Assembly',
      eyebrow: 'Physical Discipline',
      image: 'courtyard-salute',
      alt: 'Cadets salute in formation in a courtyard',
      caption: 'Courtyard drill',
      text: 'Morning assemblies and courtyard formation drills build coordination, mutual awareness, punctuality and composure as part of a balanced day.',
      bullets: ['Synchronised drill & salute practice', 'Student-led morning assembly habits', 'Outdoor posture & coordination'],
    },
    {
      title: 'Field Briefings & Team Sports',
      eyebrow: 'Communication & Fitness',
      image: 'field-briefing',
      alt: 'Students seated on the grass listen to an outdoor briefing',
      caption: 'Outdoor briefing',
      text: 'Outdoor briefings nurture active listening before group discussions, while field sports foster teamwork, stamina and sportsmanship off the desk.',
      bullets: ['Active listening & group briefings', 'Team sports camaraderie', 'Balanced study-and-movement routine'],
    },
  ];

  const zoneHtml = zones
    .map(
      (z, idx) => `    <section class="${idx % 2 === 1 ? 'tinted-band ' : ''}pad">
      <div class="wrap split${idx % 2 === 1 ? ' split-reverse' : ''}">
        <div data-reveal>
          <button type="button" class="photo facility-photo" data-image="${esc(z.image)}" data-caption="${esc(z.caption)}" aria-label="Enlarge photo — ${esc(z.caption)}">
            <img src="/assets/images/${esc(z.image)}.webp" srcset="/assets/images/${esc(z.image)}-sm.webp 720w, /assets/images/${esc(z.image)}.webp 1600w" sizes="(max-width:760px) 92vw, 46vw" alt="${esc(z.alt)}" width="1600" height="1200" loading="lazy" decoding="async">
            <span class="zoom">${ICONS.expand}</span>
          </button>
        </div>
        <div data-reveal>
          <p class="eyebrow">${esc(z.eyebrow)}</p>
          <h2>${esc(z.title)}</h2>
          <p>${esc(z.text)}</p>
          <ul class="check-list mt-sm">
            ${z.bullets.map((b) => `<li>${ICONS.check}<span>${esc(b)}</span></li>`).join('')}
          </ul>
        </div>
      </div>
    </section>`,
    )
    .join('\n');

  const mainHtml = `    ${renderPageHero({
    eyebrow: 'Training Environment',
    titleHtml: 'From focused desks to <em>the open field.</em>',
    description:
      'Explore the classroom, drill, assembly, outdoor briefing and sports scenes documented in the BM Officers Academy media archive.',
    breadcrumbsHtml: bc.html,
    actionsHtml: `<a class="btn primary" href="/gallery/">View full gallery</a><button type="button" class="play" data-film><span>${ICONS.play}</span>Watch 15s film</button>`,
  })}

${zoneHtml}

    <section class="wrap pad">
      <div class="callout-note">
        ${ICONS.info}
        <div>
          <strong>Residential &amp; Infrastructure Note:</strong> Hostel, mess, boarding, laboratory and campus-ownership claims are intentionally not advertised online unless confirmed in writing by BM Officers Academy. Educational visit photographs (such as the aviation visit in our gallery) depict student exposure only and do not imply institutional partnerships.
        </div>
      </div>
      <div class="actions mt-md">
        <a class="btn primary" href="/admissions/">Enquire about training</a>
        <a class="btn secondary" href="/courses/">Explore courses</a>
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `Training Environment & Facilities | ${academy.brandName}`,
    description:
      'See classroom lessons, outdoor written practice, drill formations, briefings and sports activities documented at BM Officers Academy.',
    canonicalPath: '/facilities/',
    activeSection: 'about',
    extraJsonLd: [bc.jsonLd],
    mainHtml,
  });
}

export function buildGalleryPage({ academy, courses, gallery }) {
  const bc = renderBreadcrumbs(
    [
      { name: 'Home', url: '/' },
      { name: 'Gallery', url: '/gallery/' },
    ],
    academy,
  );

  const filterBtns = gallery.categories
    .map((cat, idx) => {
      const count = cat.id === 'all' ? gallery.photos.length : gallery.photos.filter((p) => p.category === cat.id).length;
      return `<button type="button" class="filter-chip${idx === 0 ? ' is-active' : ''}" data-filter-btn="${esc(cat.id)}" aria-pressed="${idx === 0}">${esc(cat.label)} (${count})</button>`;
    })
    .join('\n        ');

  const photoItems = gallery.photos
    .map(
      (p) => `        <figure class="gallery-card" data-filter-item="${esc(p.category)}" data-reveal>
          <button type="button" class="photo gallery-thumb" data-image="${esc(p.id)}" data-caption="${esc(p.caption)} — ${esc(p.description)}" aria-label="Enlarge photo — ${esc(p.title)}">
            <img src="/assets/images/${esc(p.id)}-sm.webp" srcset="/assets/images/${esc(p.id)}-sm.webp 720w, /assets/images/${esc(p.id)}.webp ${esc(p.width)}w" sizes="(max-width:700px) 92vw, (max-width:1050px) 46vw, 31vw" alt="${esc(p.alt)}" width="${esc(p.width)}" height="${esc(p.height)}" loading="lazy" decoding="async">
            <span class="zoom">${ICONS.expand}</span>
          </button>
          <figcaption>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.description)}</p>
          </figcaption>
        </figure>`,
    )
    .join('\n');

  const mainHtml = `    ${renderPageHero({
    eyebrow: 'Curated Media Archive',
    titleHtml: 'Life in <em>focus.</em>',
    description:
      'Browse all 12 curated photographs across classroom study, drill, morning assemblies, outdoor briefings, team sports and educational visits, plus our 15-second silent parade film.',
    breadcrumbsHtml: bc.html,
  })}

    <section class="wrap pad" data-filter-scope>
      <div class="filter-bar" role="group" aria-label="Filter gallery by category">
        ${filterBtns}
      </div>

      <div class="gallery-grid" data-reveal-group>
${photoItems}
      </div>
    </section>

    <section class="tinted-band pad">
      <div class="wrap split">
        <div class="film" data-reveal>
          <img src="${esc(gallery.video.poster)}" srcset="/assets/images/courtyard-salute-sm.webp 720w, ${esc(gallery.video.poster)} 1600w" sizes="(max-width:760px) 94vw, 55vw" alt="Cadets salute in formation in a courtyard" width="1600" height="1200" loading="lazy" decoding="async">
          <div>
            <button type="button" class="play" data-film>
              <span>${ICONS.play}</span>
              Play film
            </button>
            <span>${esc(gallery.video.duration)}</span>
          </div>
        </div>
        <div data-reveal>
          <p class="eyebrow">Short Film · ${esc(gallery.video.duration)} · Silent</p>
          <h2>${esc(gallery.video.title)}</h2>
          <p>${esc(gallery.video.description)}</p>
          <p class="note-muted mt-sm">${esc(gallery.consentNote)}</p>
        </div>
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `Photo & Video Gallery | ${academy.brandName}`,
    description:
      'Browse curated classroom, physical drill, morning assembly, team sports and educational visit photographs plus the 15-second parade clip from BM Officers Academy.',
    canonicalPath: '/gallery/',
    activeSection: 'gallery',
    extraJsonLd: [bc.jsonLd],
    mainHtml,
  });
}

export function buildAdmissionsPage({ academy, courses, gallery }) {
  const bc = renderBreadcrumbs(
    [
      { name: 'Home', url: '/' },
      { name: 'Admissions', url: '/admissions/' },
    ],
    academy,
  );

  const mainHtml = `    ${renderPageHero({
    eyebrow: 'Admissions · Session ' + academy.session,
    titleHtml: 'Start your <em>admission enquiry.</em>',
    description:
      'Connect directly with the admissions desk via WhatsApp, phone or email to confirm course suitability, batch timings, written fee details and documentation requirements.',
    breadcrumbsHtml: bc.html,
    actionsHtml: `<a class="btn primary" href="#admissions-form">Fill enquiry form</a><a class="btn secondary" href="${esc(academy.contact.phoneHref)}">${ICONS.phone}<span>${esc(academy.contact.phoneDisplay)}</span></a>`,
  })}

    <section class="wrap pad">
      <div class="section-head" data-reveal>
        <p class="eyebrow">Simple 4-Step Process</p>
        <h2>How admission enquiries <em>work.</em></h2>
      </div>
      <div class="steps-grid cols-4" data-reveal-group>
        <article class="step-card" data-reveal>
          <span class="step-num">01</span>
          <h3>Check Eligibility</h3>
          <p>Review the course page and test your date of birth in our Age Calculator.</p>
        </article>
        <article class="step-card" data-reveal>
          <span class="step-num">02</span>
          <h3>Send Enquiry</h3>
          <p>Submit the form below to open a prefilled WhatsApp message to ${esc(academy.contact.whatsappDisplay)}.</p>
        </article>
        <article class="step-card" data-reveal>
          <span class="step-num">03</span>
          <h3>Verify Details</h3>
          <p>Receive current batch start dates, confirmed locations, timetable and written fee details directly.</p>
        </article>
        <article class="step-card" data-reveal>
          <span class="step-num">04</span>
          <h3>Confirm Enrolment</h3>
          <p>Complete formal admission only after reviewing the written terms and refund policy directly with staff.</p>
        </article>
      </div>
    </section>

    <section class="apply pad" id="admissions-form">
      <div class="wrap apply-grid">
        <div data-reveal>
          <p class="eyebrow">Direct Enquiry Channels</p>
          <h2>Speak with <em>admissions.</em></h2>
          <p>Please do not send sensitive identity documents (Aadhaar, passport or bank details) through the public enquiry form.</p>
          <div class="contact-box">
            <a href="${esc(academy.contact.phoneHref)}">${ICONS.phone}<span>${esc(academy.contact.phoneDisplay)} (Calls)</span></a>
            <a href="${esc(academy.contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>${esc(academy.contact.whatsappDisplay)} (WhatsApp)</span></a>
            <a href="mailto:${esc(academy.contact.email)}">${ICONS.mail}<span>${esc(academy.contact.email)}</span></a>
          </div>
          <div class="info-panel mt-md">
            <h3>Helpful details to keep handy</h3>
            <ul class="clean-list">
              <li>Student’s current class or degree stream</li>
              <li>Date of birth (to confirm exam cycle)</li>
              <li>Preferred programme (NDA / CDS / RMS / Sainik School / Schooling)</li>
              <li>Preferred city or timing questions</li>
            </ul>
          </div>
        </div>
        ${renderEnquiryForm({ academy, courses, idPrefix: 'admissions-enquiry', showExtended: true })}
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `Admissions & Enquiry (${academy.session}) | ${academy.brandName}`,
    description:
      'Submit a validated admission enquiry for NDA, CDS, RMS, Sainik School or Schooling + Defence Coaching (2027–2028) via WhatsApp draft, phone or email.',
    canonicalPath: '/admissions/',
    activeSection: 'admissions',
    extraJsonLd: [bc.jsonLd],
    mainHtml,
  });
}

export function buildContactPage({ academy, courses, gallery }) {
  const bc = renderBreadcrumbs(
    [
      { name: 'Home', url: '/' },
      { name: 'Contact Us', url: '/contact/' },
    ],
    academy,
  );

  const mainHtml = `    ${renderPageHero({
    eyebrow: 'Contact BM Officers Academy',
    titleHtml: 'Get in <em>touch.</em>',
    description:
      'Reach out using the verified telephone, WhatsApp or email channels below for programme guidance, eligibility queries and session 2027–2028 details.',
    breadcrumbsHtml: bc.html,
  })}

    <section class="wrap pad">
      <div class="pillars-grid cols-3" data-reveal-group>
        <a class="tool-tile" href="${esc(academy.contact.phoneHref)}">
          <span class="pillar-icon">${ICONS.phone}</span>
          <div>
            <h3>Telephone (Calls)</h3>
            <p class="contact-big">${esc(academy.contact.phoneDisplay)}</p>
            <span class="text-link">Call admissions ${ICONS.arrowRight}</span>
          </div>
        </a>
        <a class="tool-tile" href="${esc(academy.contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer">
          <span class="pillar-icon">${ICONS.whatsapp}</span>
          <div>
            <h3>WhatsApp Enquiries</h3>
            <p class="contact-big">${esc(academy.contact.whatsappDisplay)}</p>
            <span class="text-link">Open WhatsApp chat ${ICONS.arrowRight}</span>
          </div>
        </a>
        <a class="tool-tile" href="mailto:${esc(academy.contact.email)}">
          <span class="pillar-icon">${ICONS.mail}</span>
          <div>
            <h3>Official Email</h3>
            <p class="contact-big email-break">${esc(academy.contact.email)}</p>
            <span class="text-link">Send email ${ICONS.arrowRight}</span>
          </div>
        </a>
      </div>

      <div class="callout-note mt-md">
        ${ICONS.info}
        <div>
          <strong>Campus Address &amp; Visiting Hours:</strong> Street address(es), office hours and map directions are confirmed directly with families after verification by BM Officers Academy. Please call or message before planning a visit.
        </div>
      </div>
    </section>

    <section class="apply pad">
      <div class="wrap apply-grid">
        <div data-reveal>
          <p class="eyebrow">Quick Message</p>
          <h2>Send an enquiry draft.</h2>
          <p>Use the form to compose a structured WhatsApp enquiry directly to admissions staff — no fake server confirmation, no hidden tracking.</p>
          <div class="actions">
            <a class="btn secondary" href="/faq/">Browse FAQs</a>
            <a class="btn secondary" href="/courses/">View courses</a>
          </div>
        </div>
        ${renderEnquiryForm({ academy, courses, heading: 'Contact & enquiry form', idPrefix: 'contact-enquiry', showExtended: true })}
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `Contact Us | ${academy.brandName}`,
    description:
      'Contact BM Officers Academy directly by phone (+91 8679643130), WhatsApp (+91 9458376581) or email (bmofficersacademy@gmail.com) for session 2027–2028 admissions.',
    canonicalPath: '/contact/',
    activeSection: 'contact',
    extraJsonLd: [bc.jsonLd],
    mainHtml,
  });
}

export function buildFaqPage({ academy, courses, gallery, faqs }) {
  const bc = renderBreadcrumbs(
    [
      { name: 'Home', url: '/' },
      { name: 'FAQs', url: '/faq/' },
    ],
    academy,
  );

  const filterBtns = [
    `<button type="button" class="filter-chip is-active" data-faq-cat="all" aria-pressed="true">All Topics</button>`,
    ...faqs.map(
      (g) => `<button type="button" class="filter-chip" data-faq-cat="${esc(g.id)}" aria-pressed="false">${esc(g.label)}</button>`,
    ),
  ].join('\n        ');

  const groupsHtml = faqs
    .map(
      (g) => `        <section class="faq-group" data-faq-group="${esc(g.id)}">
          <h2>${esc(g.label)}</h2>
          <div class="questions-flat">
            ${g.items
              .map(
                (item) => `<details data-faq-item data-search="${esc(`${item.q} ${item.a}`.toLowerCase())}">
              <summary>${esc(item.q)}${ICONS.plus}</summary>
              <p>${esc(item.a)}</p>
            </details>`,
              )
              .join('\n            ')}
          </div>
        </section>`,
    )
    .join('\n');

  const mainHtml = `    ${renderPageHero({
    eyebrow: 'Help & Guidance',
    titleHtml: 'Frequently asked <em>questions.</em>',
    description:
      'Clear answers on BM Officers Academy programmes, schooling integration, official eligibility checks and WhatsApp enquiry steps.',
    breadcrumbsHtml: bc.html,
  })}

    <section class="wrap pad" data-faq-directory>
      <div class="directory-controls">
        <label class="search-field">
          <span class="sr-only">Search FAQs</span>
          ${ICONS.search}
          <input type="search" id="faq-search" placeholder="Search questions (e.g. NDA, fees, WhatsApp, girls)..." autocomplete="off">
        </label>
        <div class="filter-bar" role="group" aria-label="Filter FAQ categories">
          ${filterBtns}
        </div>
      </div>

      <div class="faq-stack mt-md">
${groupsHtml}
      </div>
      <p class="empty-state" id="faq-empty" hidden>No matching questions found. Try another keyword or contact us directly.</p>

      <div class="callout-note mt-lg">
        ${ICONS.info}
        <div>
          <strong>Still have a question?</strong> Call <a href="${esc(academy.contact.phoneHref)}">${esc(academy.contact.phoneDisplay)}</a>, message on <a href="${esc(academy.contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer">WhatsApp</a> or visit our <a href="/admissions/">Admissions Enquiry</a> page.
        </div>
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `Frequently Asked Questions | ${academy.brandName}`,
    description:
      'Answers to common questions about NDA, CDS, RMS, Sainik School, Schooling + Defence Coaching, official age eligibility and admission enquiries at BM Officers Academy.',
    canonicalPath: '/faq/',
    activeSection: 'about',
    extraJsonLd: [bc.jsonLd],
    mainHtml,
  });
}

export function buildLegalDraftPage({ academy, courses, gallery, slug, title, eyebrow, intro, sections }) {
  const bc = renderBreadcrumbs(
    [
      { name: 'Home', url: '/' },
      { name: title, url: `/legal/${slug}/` },
    ],
    academy,
  );

  const body = sections
    .map(
      (s) => `        <section class="article-section">
          <h2>${esc(s.heading)}</h2>
          ${s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n          ')}
        </section>`,
    )
    .join('\n');

  const mainHtml = `    ${renderPageHero({
    eyebrow,
    titleHtml: esc(title),
    description: intro,
    breadcrumbsHtml: bc.html,
  })}

    <section class="wrap narrow-wrap pad">
      <div class="callout-note draft-banner">
        ${ICONS.info}
        <div>
          <strong>Draft Policy Pending Client Approval:</strong> This page is a working draft prepared for review by BM Officers Academy management and legal counsel before public launch. It is marked <code>noindex</code> until formally approved.
        </div>
      </div>
      <div class="article-content mt-md">
${body}
        <p class="mt-md"><strong>Contact for policy enquiries:</strong> <a href="mailto:${esc(academy.contact.email)}">${esc(academy.contact.email)}</a> · ${esc(academy.contact.phoneDisplay)}</p>
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `${title} (Draft) | ${academy.brandName}`,
    description: `${title} draft for ${academy.brandName}, prepared for client legal review prior to public launch.`,
    canonicalPath: `/legal/${slug}/`,
    robots: 'noindex, follow',
    activeSection: 'home',
    extraJsonLd: [bc.jsonLd],
    mainHtml,
  });
}

export function build404Page({ academy, courses, gallery }) {
  const mainHtml = `    <section class="error-page">
      <div class="wrap">
        <p class="eyebrow">${esc(academy.brandName)}</p>
        <div class="error-code" aria-hidden="true">404</div>
        <h1>Page not found.</h1>
        <p>The link you followed may be outdated or the page may have moved. Choose a verified section below to continue.</p>
        <div class="actions">
          <a class="btn primary" href="/">Back to home</a>
          <a class="btn secondary" href="/courses/">Browse courses</a>
          <a class="btn secondary" href="/resources/age-calculator/">Age calculator</a>
          <a class="btn secondary" href="/admissions/">Contact admissions</a>
        </div>
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: `Page Not Found | ${academy.brandName}`,
    description: `The page you requested could not be found on the ${academy.brandName} website.`,
    canonicalPath: '/404.html',
    robots: 'noindex, follow',
    activeSection: 'home',
    mainHtml,
  });
}

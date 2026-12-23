/**
 * Approved Demo 03 Homepage generator — extended cohesively with verified
 * multi-page previews while preserving visual identity and hero motion.
 */
import { ICONS, esc } from './icons.mjs';
import { renderEnquiryForm, wrapDocument } from './partials.mjs';

export function buildHomePage({ academy, courses, gallery, faqs, blogs, team }) {
  const courseCards = courses
    .map(
      (c, i) => `        <article class="morph">
          <div class="cover">
            <img src="/assets/images/${esc(c.heroImage)}.webp" srcset="/assets/images/${esc(c.heroImage)}-sm.webp 720w, /assets/images/${esc(c.heroImage)}.webp 1600w" sizes="(max-width: 760px) 88vw, 32vw" alt="${esc(c.heroAlt)}" width="1600" height="1200" loading="lazy" decoding="async">
          </div>
          <div class="card-text">
            <h3>${esc(c.name)}</h3>
            <p>${esc(c.shortSubtitle)}</p>
            <button type="button" aria-expanded="false" aria-controls="more${i}" class="explore">Explore program ${ICONS.plus}</button>
            <div id="more${i}" class="more" inert>
              <p>${esc(c.cardSummary)}</p>
              <div class="card-cta-row">
                <a href="${esc(c.url)}" class="btn secondary">Program details</a>
                <a href="#admissions" data-program="${i}" class="btn primary">Enquire now</a>
              </div>
            </div>
          </div>
        </article>`,
    )
    .join('\n\n');

  const highlightsHtml = academy.highlights
    .map(
      (h) => `        <div class="highlight-item" data-reveal>
          <strong>${esc(h.value)}</strong>
          <span>${esc(h.label)}</span>
        </div>`,
    )
    .join('\n');

  const whyCards = academy.whyChoose
    .map(
      (item) => `        <article class="pillar-card" data-reveal>
          <span class="pillar-icon">${ICONS[item.icon] || ICONS.shield}</span>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.description)}</p>
        </article>`,
    )
    .join('\n');

  const homeFaqs = [
    faqs[0].items[0],
    faqs[1].items[0],
    faqs[1].items[1],
    faqs[3].items[2],
    faqs[3].items[0],
  ]
    .map(
      (item) => `        <details>
          <summary>${esc(item.q)}${ICONS.plus}</summary>
          <p>${esc(item.a)}</p>
        </details>`,
    )
    .join('\n');

  const featuredBlog = blogs.find((b) => b.featured) || blogs[0];
  const recentBlogs = blogs.filter((b) => b.id !== featuredBlog.id).slice(0, 2);
  const resourceCards = [featuredBlog, ...recentBlogs]
    .map(
      (b) => `        <article class="guide-card" data-reveal>
          <a class="guide-thumb" href="${esc(b.url)}">
            <img src="/assets/images/${esc(b.image)}-sm.webp" srcset="/assets/images/${esc(b.image)}-sm.webp 720w, /assets/images/${esc(b.image)}.webp 1600w" sizes="(max-width:760px) 92vw, 31vw" alt="${esc(b.imageAlt)}" width="720" height="540" loading="lazy" decoding="async">
          </a>
          <div class="guide-body">
            <div class="meta-line"><span>${esc(b.category)}</span><span>${esc(b.readTime)}</span></div>
            <h3><a href="${esc(b.url)}">${esc(b.title)}</a></h3>
            <p>${esc(b.excerpt)}</p>
            <a class="text-link" href="${esc(b.url)}">Read guide ${ICONS.arrowRight}</a>
          </div>
        </article>`,
    )
    .join('\n');

  const teamSlidesHtml = [...(team?.members || [])]
    .sort((a, b) => a.order - b.order)
    .map((m) => {
      const imgUrl = encodeURI(`/assets/people/${m.primaryImage}`);
      return `            <div class="team-slide" role="group" aria-roledescription="slide" aria-label="${esc(m.name)} — ${esc(m.designation)}">
              <article class="team-card">
                <button type="button" class="team-portrait-btn" data-person-img="${esc(imgUrl)}" data-person-name="${esc(m.name)}" data-person-role="${esc(m.designation)}" aria-label="View portrait of ${esc(m.name)}, ${esc(m.designation)}">
                  <span class="team-portrait-frame" style="--obj-pos: ${esc(m.objectPosition)}">
                    <img src="${esc(imgUrl)}" alt="${esc(m.alt)}" width="${esc(m.width)}" height="${esc(m.height)}" loading="lazy" decoding="async">
                  </span>
                </button>
                <div class="team-card-body">
                  <span class="team-role-tag">${esc(m.categoryLabel)}</span>
                  <h3>${esc(m.name)}</h3>
                  <p class="team-designation">${esc(m.designation)}</p>
                </div>
              </article>
            </div>`;
    })
    .join('\n');

  const mainHtml = `    <!-- Hero / Opening Orbit (Approved Demo 03) -->
    <section class="opening" data-motion>
      <div class="rings" aria-hidden="true">
        <div></div>
        <div></div>
        <div></div>
        ${ICONS.spark}
        ${ICONS.spark}
        ${ICONS.spark}
        ${ICONS.spark}
      </div>

      <div class="orbit">
        <button type="button" class="photo tile tile-0" data-image="assembly-leader" data-caption="Leading the assembly" aria-label="Enlarge photo — Leading the assembly">
          <img src="/assets/images/assembly-leader.webp" srcset="/assets/images/assembly-leader-sm.webp 720w, /assets/images/assembly-leader.webp 1600w" sizes="(max-width:760px) 45vw, 22vw" alt="A student leads a morning assembly from a raised platform" width="1600" height="1200" fetchpriority="high" decoding="async">
          <span></span>
        </button>
        <button type="button" class="photo tile tile-1" data-image="classroom-lesson" data-caption="A classroom lesson" aria-label="Enlarge photo — A classroom lesson">
          <img src="/assets/images/classroom-lesson.webp" srcset="/assets/images/classroom-lesson-sm.webp 720w, /assets/images/classroom-lesson.webp 1600w" sizes="(max-width:760px) 45vw, 22vw" alt="Cadets in green berets listening to an instructor in class" width="1600" height="1200" fetchpriority="high" decoding="async">
          <span></span>
        </button>
        <button type="button" class="photo tile tile-2" data-image="aviation-visit" data-caption="An aviation visit" aria-label="Enlarge photo — An aviation visit">
          <img src="/assets/images/aviation-visit.webp" srcset="/assets/images/aviation-visit-sm.webp 720w, /assets/images/aviation-visit.webp 1280w" sizes="(max-width:760px) 45vw, 22vw" alt="A student group beside a training aircraft on a visit" width="1280" height="960" decoding="async">
          <span></span>
        </button>
        <button type="button" class="photo tile tile-3" data-image="cadet-group" data-caption="Together after training" aria-label="Enlarge photo — Together after training">
          <img src="/assets/images/cadet-group.webp" srcset="/assets/images/cadet-group-sm.webp 720w, /assets/images/cadet-group.webp 1600w" sizes="(max-width:760px) 45vw, 22vw" alt="Cadets seated together on the steps outside a building" width="1600" height="739" decoding="async">
          <span></span>
        </button>
        <button type="button" class="photo tile tile-4" data-image="courtyard-salute" data-caption="Courtyard drill" aria-label="Enlarge photo — Courtyard drill">
          <img src="/assets/images/courtyard-salute.webp" srcset="/assets/images/courtyard-salute-sm.webp 720w, /assets/images/courtyard-salute.webp 1600w" sizes="(max-width:760px) 45vw, 22vw" alt="Cadets salute in formation in a courtyard" width="1600" height="1200" fetchpriority="high" decoding="async">
          <span></span>
        </button>
        <button type="button" class="photo tile tile-5" data-image="field-briefing" data-caption="A lesson on the field" aria-label="Enlarge photo — A lesson on the field">
          <img src="/assets/images/field-briefing.webp" srcset="/assets/images/field-briefing-sm.webp 720w, /assets/images/field-briefing.webp 1600w" sizes="(max-width:760px) 45vw, 22vw" alt="Students seated on the grass listen to an outdoor briefing" width="1600" height="1200" decoding="async">
          <span></span>
        </button>
      </div>

      <div class="opening-copy">
        <p class="ornament">
          ${ICONS.spark}
          Defence education
          ${ICONS.spark}
        </p>
        <h1><span>The making</span><span>of an</span><em>Officer.</em></h1>
        <p>From classroom study to the discipline of the field, discover what it takes to lead.</p>
        <div class="actions">
          <a class="btn primary" href="/courses/">Explore programs</a>
          <button type="button" class="play" data-film>
            <span>${ICONS.play}</span>
            Watch film
          </button>
        </div>
      </div>

      <a class="scroll" href="#about">
        ${ICONS.chevronDown}
        The academy
      </a>
      <button type="button" class="motion iconbtn" aria-pressed="false" aria-label="Pause motion">
        ${ICONS.pause}
        ${ICONS.play}
      </button>
    </section>

    <!-- Verified Highlights Strip -->
    <section class="highlights-strip" aria-label="Verified academy overview">
      <div class="wrap highlights-grid" data-reveal-group>
${highlightsHtml}
      </div>
    </section>

    <!-- Manifesto / About -->
    <section id="about" class="manifesto pad" data-motion>
      <div class="wrap split">
        <div class="editorial">
          <button type="button" class="photo" data-image="classroom-aisle" data-caption="In the classroom" aria-label="Enlarge photo — In the classroom">
            <img src="/assets/images/classroom-aisle.webp" srcset="/assets/images/classroom-aisle-sm.webp 720w, /assets/images/classroom-aisle.webp 1600w" sizes="(max-width: 760px) 90vw, 35vw" alt="An instructor in the centre aisle with students at their desks" width="1600" height="1200" loading="lazy" decoding="async">
            <span class="zoom">${ICONS.expand}</span>
          </button>
          <span aria-hidden="true">Purpose</span>
        </div>
        <div data-reveal>
          <p class="eyebrow">BM Officers Academy</p>
          <h2>Built on discipline.<br><em>Driven by purpose.</em></h2>
          <p>Before a student leads a group, they learn to listen. Before an exam, they learn to keep a promise to themselves and study each day.</p>
          <p>Our aim is to bring those habits together, from the first school entrance exam to the written paper and interview for a career in defence.</p>
          <div class="actions">
            <a class="btn primary" href="/about/">About the academy</a>
            <a class="btn secondary" href="/facilities/">Training environment</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Programs Shelf -->
    <section class="pathways wrap pad" id="programs">
      <div class="section-title">
        <div>
          <p class="eyebrow">Programs</p>
          <h2>Choose your <em>path.</em></h2>
        </div>
        <div class="section-title-right">
          <a class="text-link hide-mobile" href="/courses/">All courses ${ICONS.arrowRight}</a>
          <div class="controls path-controls">
            <button type="button" aria-label="Previous program" class="prev iconbtn">${ICONS.chevronLeft}</button>
            <button type="button" aria-label="Next program" class="next iconbtn">${ICONS.chevronRight}</button>
          </div>
        </div>
      </div>

      <div class="shelf">
${courseCards}
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="why-section pad" aria-labelledby="why-heading">
      <div class="wrap">
        <div class="section-head-center" data-reveal>
          <p class="eyebrow">Our Approach</p>
          <h2 id="why-heading">Structured habits for <em>every stage.</em></h2>
          <p>Preparation grounded in consistent study, respectful discipline and verified official exam guidance.</p>
        </div>
        <div class="pillars-grid" data-reveal-group>
${whyCards}
        </div>
      </div>
    </section>

    <!-- Leadership, Management & Faculty Carousel -->
    <section class="team-section pad" id="leaders" aria-labelledby="team-heading" data-motion>
      <div class="wrap">
        <div class="team-head" data-reveal>
          <div class="team-head-copy">
            <p class="eyebrow">Leadership &amp; Faculty</p>
            <h2 id="team-heading">${esc(team?.sectionTitleHome || 'Meet the Leaders Behind Your Journey')}</h2>
            <p>${esc(team?.sectionSubtitleHome || '')}</p>
          </div>
          <div class="team-head-actions">
            <a class="btn secondary" href="/about/#our-team">View Our Team ${ICONS.arrowRight}</a>
          </div>
        </div>

        <div class="team-carousel" data-team-carousel role="region" aria-roledescription="carousel" aria-label="Academy leadership, management and faculty">
          <div class="team-viewport">
            <div class="team-track">
${teamSlidesHtml}
            </div>
          </div>

          <div class="team-foot">
            <div class="team-dots" aria-label="Choose team member"></div>
            <div class="controls">
              <button type="button" class="team-autoplay-btn" aria-pressed="false" aria-label="Pause team carousel">
                <span class="ico-pause">${ICONS.pause}</span>
                <span class="ico-play">${ICONS.play}</span>
                <span class="autoplay-label">Pause</span>
              </button>
              <button type="button" class="iconbtn team-prev" aria-label="Previous team member">${ICONS.chevronLeft}</button>
              <button type="button" class="iconbtn team-next" aria-label="Next team member">${ICONS.chevronRight}</button>
            </div>
          </div>
          <p class="sr-only team-live-status" aria-live="polite"></p>
        </div>
      </div>
    </section>

    <!-- Preparation Journey -->
    <section id="journey" class="pad journey" data-motion>
      <div class="wrap">
        <p class="eyebrow">The journey</p>
        <h2>How preparation <em>takes shape.</em></h2>
        <div class="road">
          <svg aria-hidden="true" viewBox="0 0 1000 110" preserveAspectRatio="none">
            <path d="M100 80 Q200 -12 300 30 T500 80 T700 30 T900 80" fill="none" stroke="currentColor" stroke-width="2" pathLength="1"/>
          </svg>
          <div style="--order:0">
            <span>${ICONS.compass}</span>
            <h3>Aspiration</h3>
            <p>Decide what draws you to service.</p>
          </div>
          <div style="--order:1">
            <span>${ICONS.book}</span>
            <h3>Preparation</h3>
            <p>Give each subject time in your week.</p>
          </div>
          <div style="--order:2">
            <span>${ICONS.sunrise}</span>
            <h3>Discipline</h3>
            <p>Keep a regular study and fitness routine.</p>
          </div>
          <div style="--order:3">
            <span>${ICONS.users}</span>
            <h3>Confidence</h3>
            <p>Speak up, listen and lead a group.</p>
          </div>
          <div style="--order:4">
            <span>${ICONS.flag}</span>
            <h3>Readiness</h3>
            <p>Review your progress and plan your next exam.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Training Gallery Rail -->
    <section class="wrap pad life" id="campus">
      <div class="section-title">
        <div>
          <p class="eyebrow">Training gallery</p>
          <h2>A day <em>in focus.</em></h2>
        </div>
        <div class="section-title-right">
          <a class="text-link hide-mobile" href="/gallery/">Full gallery ${ICONS.arrowRight}</a>
          <div class="controls rail-controls">
            <button type="button" aria-label="Previous gallery photo" class="prev iconbtn">${ICONS.chevronLeft}</button>
            <button type="button" aria-label="Next gallery photo" class="next iconbtn">${ICONS.chevronRight}</button>
          </div>
        </div>
      </div>

      <div class="rail">
        <button type="button" aria-label="Classroom study" aria-pressed="true" data-text="Taking notes in your own words makes it easier to spot gaps when you revise.">
          <img src="/assets/images/note-taking.webp" srcset="/assets/images/note-taking-sm.webp 720w, /assets/images/note-taking.webp 1600w" sizes="(max-width:760px) 90vw, 50vw" alt="Students take notes during a classroom session" width="1600" height="901" loading="lazy" decoding="async">
          <span>Classroom study</span>
        </button>
        <button type="button" aria-label="Physical development" aria-pressed="false" data-text="Moving in formation takes coordination, concentration and an awareness of the group.">
          <img src="/assets/images/courtyard-salute.webp" srcset="/assets/images/courtyard-salute-sm.webp 720w, /assets/images/courtyard-salute.webp 1600w" sizes="(max-width:760px) 90vw, 50vw" alt="Cadets salute in formation in a courtyard" width="1600" height="1200" loading="lazy" decoding="async">
          <span>Physical development</span>
        </button>
        <button type="button" aria-label="Team activities" aria-pressed="false" data-text="In a team, every student has a part to play, both on and off the field.">
          <img src="/assets/images/team-sports.webp" srcset="/assets/images/team-sports-sm.webp 720w, /assets/images/team-sports.webp 1600w" sizes="(max-width:760px) 90vw, 50vw" alt="A sports team gathers on the playing field" width="1600" height="728" loading="lazy" decoding="async">
          <span>Team activities</span>
        </button>
        <button type="button" aria-label="SSB preparation" aria-pressed="false" data-text="An outdoor briefing illustrates the listening skills you can practise before a group discussion.">
          <img src="/assets/images/field-briefing.webp" srcset="/assets/images/field-briefing-sm.webp 720w, /assets/images/field-briefing.webp 1600w" sizes="(max-width:760px) 90vw, 50vw" alt="Students seated on the grass listen to an outdoor briefing" width="1600" height="1200" loading="lazy" decoding="async">
          <span>SSB preparation</span>
        </button>
        <button type="button" aria-label="Campus life" aria-pressed="false" data-text="Morning assembly brings a whole group together before lessons begin.">
          <img src="/assets/images/morning-formation.webp" srcset="/assets/images/morning-formation-sm.webp 720w, /assets/images/morning-formation.webp 1600w" sizes="(max-width:760px) 90vw, 50vw" alt="Wide view of a morning assembly on the school grounds" width="1600" height="1200" loading="lazy" decoding="async">
          <span>Campus life</span>
        </button>
      </div>

      <div class="rail-info">
        <div aria-live="polite">
          <h3>Classroom study</h3>
          <p>Taking notes in your own words makes it easier to spot gaps when you revise.</p>
        </div>
        <div class="actions">
          <button type="button" class="iconbtn enlarge" aria-label="Enlarge selected photograph">${ICONS.expand}</button>
          <a href="/gallery/" class="btn secondary">View all 12 photos</a>
        </div>
      </div>
    </section>

    <!-- Short Film -->
    <section class="cinema">
      <div class="wrap split">
        <div class="film" data-reveal>
          <img src="/assets/images/courtyard-salute.webp" srcset="/assets/images/courtyard-salute-sm.webp 720w, /assets/images/courtyard-salute.webp 1600w" sizes="(max-width:760px) 94vw, 55vw" alt="Cadets salute in formation in a courtyard" width="1600" height="1200" loading="lazy" decoding="async">
          <div>
            <button type="button" class="play" data-film>
              <span>${ICONS.play}</span>
              Play film
            </button>
            <span>00:15</span>
          </div>
        </div>
        <div data-reveal>
          <p class="eyebrow">Short film · 15 seconds</p>
          <h2>Marching <em>in step.</em></h2>
          <p>Watch the flag bearers lead an outdoor procession as students follow in formation.</p>
          <div class="actions">
            <a class="btn secondary" href="/facilities/">Explore training environment</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Resources & Tools Preview -->
    <section class="resources-preview pad">
      <div class="wrap">
        <div class="section-title">
          <div>
            <p class="eyebrow">Resources &amp; Tools</p>
            <h2>Plan your exam <em>with clarity.</em></h2>
          </div>
          <a class="text-link" href="/resources/">Resources hub ${ICONS.arrowRight}</a>
        </div>

        <div class="tool-banner-grid" data-reveal-group>
          <a class="tool-tile" href="/resources/age-calculator/">
            <span class="pillar-icon">${ICONS.calculator}</span>
            <div>
              <h3>Defence Age Calculator</h3>
              <p>Check your exact age and compare DOB eligibility windows for NDA, CDS, AISSEE and RMS CET.</p>
              <span class="text-link">Check eligibility ${ICONS.arrowRight}</span>
            </div>
          </a>
          <a class="tool-tile" href="/resources/defence-notifications/">
            <span class="pillar-icon">${ICONS.calendar}</span>
            <div>
              <h3>Exam Calendar &amp; Notifications</h3>
              <p>Track official 2027 UPSC, NTA and RMS schedules with direct links to official portals.</p>
              <span class="text-link">View notifications ${ICONS.arrowRight}</span>
            </div>
          </a>
        </div>

        <div class="guides-grid" data-reveal-group>
${resourceCards}
        </div>
      </div>
    </section>

    <!-- FAQs -->
    <section id="faq" class="wrap pad questions">
      <div>
        <p class="eyebrow">FAQs</p>
        <h2>Before you begin</h2>
        <p class="mt-sm">Quick answers about programmes, eligibility and WhatsApp enquiries.</p>
        <div class="actions">
          <a class="btn secondary" href="/faq/">Browse all FAQs</a>
        </div>
      </div>
      <div>
${homeFaqs}
      </div>
    </section>

    <!-- Admissions Enquiry -->
    <section class="apply pad" id="admissions">
      <div class="wrap apply-grid">
        <div data-reveal>
          <p class="eyebrow">Admissions · ${esc(academy.session)}</p>
          <h2>Start a conversation.</h2>
          <p>Share your goal, whether it’s an entrance exam, a first interview or a decision about school. We’ll help you work out where to begin.</p>
          <div class="contact-box">
            <a href="${esc(academy.contact.phoneHref)}">${ICONS.phone}<span>${esc(academy.contact.phoneDisplay)}</span></a>
            <a href="${esc(academy.contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>${esc(academy.contact.whatsappDisplay)}</span></a>
            <a href="mailto:${esc(academy.contact.email)}">${ICONS.mail}<span>${esc(academy.contact.email)}</span></a>
          </div>
          <div class="actions">
            <a class="btn secondary" href="/admissions/">Admissions overview</a>
          </div>
        </div>
        ${renderEnquiryForm({ academy, courses, idPrefix: 'home-enquiry', showExtended: false })}
      </div>
    </section>

    <!-- Closing 3D Photo Ring (Preserved Demo 03) -->
    <section class="closing pad" data-motion>
      <div class="tiles" aria-hidden="true">
        <div>
          <div style="--pos:0"><img src="/assets/images/school-grounds.webp" srcset="/assets/images/school-grounds-sm.webp 720w, /assets/images/school-grounds.webp 1600w" sizes="240px" alt="" width="1600" height="1200" loading="lazy" decoding="async"></div>
          <div style="--pos:1"><img src="/assets/images/classroom-lesson.webp" srcset="/assets/images/classroom-lesson-sm.webp 720w, /assets/images/classroom-lesson.webp 1600w" sizes="240px" alt="" width="1600" height="1200" loading="lazy" decoding="async"></div>
          <div style="--pos:2"><img src="/assets/images/cadet-group.webp" srcset="/assets/images/cadet-group-sm.webp 720w, /assets/images/cadet-group.webp 1600w" sizes="240px" alt="" width="1600" height="739" loading="lazy" decoding="async"></div>
          <div style="--pos:3"><img src="/assets/images/aviation-visit.webp" srcset="/assets/images/aviation-visit-sm.webp 720w, /assets/images/aviation-visit.webp 1280w" sizes="240px" alt="" width="1280" height="960" loading="lazy" decoding="async"></div>
          <div style="--pos:4"><img src="/assets/images/assembly-leader.webp" srcset="/assets/images/assembly-leader-sm.webp 720w, /assets/images/assembly-leader.webp 1600w" sizes="240px" alt="" width="1600" height="1200" loading="lazy" decoding="async"></div>
          <div style="--pos:5"><img src="/assets/images/outdoor-study.webp" srcset="/assets/images/outdoor-study-sm.webp 720w, /assets/images/outdoor-study.webp 1600w" sizes="240px" alt="" width="1600" height="720" loading="lazy" decoding="async"></div>
          <div style="--pos:6"><img src="/assets/images/field-briefing.webp" srcset="/assets/images/field-briefing-sm.webp 720w, /assets/images/field-briefing.webp 1600w" sizes="240px" alt="" width="1600" height="1200" loading="lazy" decoding="async"></div>
          <div style="--pos:7"><img src="/assets/images/courtyard-salute.webp" srcset="/assets/images/courtyard-salute-sm.webp 720w, /assets/images/courtyard-salute.webp 1600w" sizes="240px" alt="" width="1600" height="1200" loading="lazy" decoding="async"></div>
        </div>
      </div>
      <div class="ending">
        ${ICONS.spark}
        <h2>Your journey <em>begins here.</em></h2>
        <a href="/admissions/" class="btn primary">Enquire now</a>
      </div>
    </section>`;

  return wrapDocument({
    academy,
    courses,
    gallery,
    title: 'BM Officers Academy | Defence Training & Career Preparation',
    description:
      'Experience the journey from the classroom to the training field at BM Officers Academy. Explore NDA, CDS, RMS, Sainik School and Schooling + Defence Coaching for 2027–2028.',
    canonicalPath: '/',
    activeSection: 'home',
    includeAnnouncement: true,
    mainHtml,
  });
}

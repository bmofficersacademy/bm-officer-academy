/**
 * Interactive Defence Exam Age Calculator & Configurable DOB Eligibility Checker.
 * Computes exact calendar age (years, months, days) and checks configured official
 * DOB rules from embedded JSON (`#age-rules-data`). Uses safe DOM creation only.
 */
import { $ } from './accessibility.js';

function parseIsoDate(str) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) return null;
  const [y, m, d] = str.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    return null;
  }
  return dt;
}

function formatReadable(iso) {
  const dt = parseIsoDate(iso);
  if (!dt) return iso;
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

function calcExactAge(dob, ref) {
  let years = ref.getUTCFullYear() - dob.getUTCFullYear();
  let months = ref.getUTCMonth() - dob.getUTCMonth();
  let days = ref.getUTCDate() - dob.getUTCDate();

  if (days < 0) {
    const prevMonthEnd = new Date(Date.UTC(ref.getUTCFullYear(), ref.getUTCMonth(), 0));
    days += prevMonthEnd.getUTCDate();
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }
  const totalDays = Math.round((ref.getTime() - dob.getTime()) / 86400000);
  return { years, months, days, totalDays };
}

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

export function initAgeCalculator() {
  const root = $('[data-age-calculator]');
  const dataEl = $('#age-rules-data');
  const resultsEl = $('#exam-rules-results');
  if (!root || !dataEl || !resultsEl) return;

  let config;
  try {
    config = JSON.parse(dataEl.textContent);
  } catch {
    return;
  }

  const form = $('#age-calc-form');
  const dobInput = $('#dob-input');
  const refInput = $('#ref-date-input');
  const groupSelect = $('#exam-group-select');
  const errorEl = $('#calc-error');
  const summaryEl = $('#calc-summary');
  const resetBtn = $('#calc-reset');

  // Default reference date to today in local timezone
  const now = new Date();
  const todayIso = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');
  if (refInput && !refInput.value) refInput.value = todayIso;

  const renderRules = (dobDate = null) => {
    const groupFilter = groupSelect?.value || 'all';
    const exams = (config.exams || []).filter(
      (e) => groupFilter === 'all' || e.group === groupFilter,
    );

    const nodes = exams.map((exam) => {
      const minD = parseIsoDate(exam.minDob);
      const maxD = parseIsoDate(exam.maxDob);
      let badgeText = exam.isProvisional ? 'Projected Window' : 'Official Window';
      let badgeClass = 'status-pill is-check';
      let isMatch = false;

      if (dobDate && minD && maxD) {
        const within = dobDate.getTime() >= minD.getTime() && dobDate.getTime() <= maxD.getTime();
        if (within) {
          isMatch = true;
          badgeText = exam.isProvisional ? 'Matches Projected DOB' : 'DOB Within Official Window';
          badgeClass = exam.isProvisional ? 'status-pill is-upcoming' : 'status-pill is-active';
        } else {
          badgeText = 'Outside DOB Window';
          badgeClass = 'status-pill is-closed';
        }
      }

      const card = createEl('article', `rule-card${isMatch ? ' is-eligible' : ''}`);
      const head = createEl('div', 'rule-card-head');
      head.append(createEl('h3', '', exam.name));
      head.append(createEl('span', badgeClass, badgeText));
      card.append(head);

      const body = createEl('p', 'rule-meta');
      const strongAge = createEl('strong', '', 'Age rule: ');
      body.append(strongAge, `${exam.ageSummary} · DOB ${formatReadable(exam.minDob)} to ${formatReadable(exam.maxDob)}`);
      card.append(body);

      const meta = createEl('p', 'rule-meta');
      meta.append(
        createEl('strong', '', `${exam.body}. `),
        `${exam.genderNote}. ${exam.educationNote}`,
      );
      card.append(meta);

      if (exam.relaxationNote) {
        card.append(createEl('p', 'rule-meta', `Relaxation note: ${exam.relaxationNote}`));
      }

      const links = createEl('div', 'rule-links');
      const courseLink = createEl('a', 'text-link', 'Course guide →');
      courseLink.href = exam.courseUrl;
      links.append(courseLink);

      const officialLink = createEl('a', 'text-link', `${exam.sourceLabel} ↗`);
      officialLink.href = exam.sourceUrl;
      officialLink.target = '_blank';
      officialLink.rel = 'noopener noreferrer';
      links.append(officialLink);
      card.append(links);

      return card;
    });

    resultsEl.replaceChildren(...nodes);
  };

  renderRules(null);

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (errorEl) errorEl.textContent = '';

    const dob = parseIsoDate(dobInput?.value || '');
    const ref = parseIsoDate(refInput?.value || '');

    if (!dob || !ref) {
      if (errorEl) errorEl.textContent = 'Please select both a valid date of birth and reference date.';
      return;
    }

    if (dob.getTime() > ref.getTime()) {
      if (errorEl) errorEl.textContent = 'Date of birth cannot be after the reference date.';
      return;
    }

    const { years, months, days, totalDays } = calcExactAge(dob, ref);
    $('#summary-ref-label').textContent = formatReadable(refInput.value);
    $('#age-years').textContent = String(years);
    $('#age-months').textContent = String(months);
    $('#age-days').textContent = String(days);
    $('#age-extra').textContent = `Total: ${totalDays.toLocaleString('en-IN')} days. DOB matches below check against the exam’s official published window (independent of the reference date above).`;

    if (summaryEl) {
      summaryEl.hidden = false;
      summaryEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    renderRules(dob);
  });

  groupSelect?.addEventListener('change', () => {
    const dob = parseIsoDate(dobInput?.value || '');
    renderRules(dob && refInput && dob <= parseIsoDate(refInput.value) ? dob : null);
  });

  resetBtn?.addEventListener('click', () => {
    if (dobInput) dobInput.value = '';
    if (refInput) refInput.value = todayIso;
    if (groupSelect) groupSelect.value = 'all';
    if (errorEl) errorEl.textContent = '';
    if (summaryEl) summaryEl.hidden = true;
    renderRules(null);
    dobInput?.focus();
  });
}

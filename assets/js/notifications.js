/**
 * Dynamic Defence Exam Calendar & Notifications board.
 * Computes honest live status badges relative to the visitor's actual date
 * so expired application deadlines are never shown as active.
 */
import { $, $$ } from './accessibility.js';

function toUtcMidnight(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function fmtDate(iso) {
  const dt = toUtcMidnight(iso);
  if (!dt) return 'Check official portal';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function computeStatus(item, todayUtc) {
  const start = toUtcMidnight(item.applicationStart);
  const end = toUtcMidnight(item.applicationEnd);
  if (!start || !end) {
    return { key: 'check', label: 'Check Official Dates', css: 'status-pill is-check', openOrUpcoming: true };
  }
  const t = todayUtc.getTime();
  if (t < start.getTime()) {
    return { key: 'upcoming', label: 'Upcoming Cycle', css: 'status-pill is-upcoming', openOrUpcoming: true };
  }
  if (t <= end.getTime()) {
    const daysLeft = Math.round((end.getTime() - t) / 86400000);
    if (daysLeft <= 5) {
      return {
        key: 'soon',
        label: daysLeft === 0 ? 'Closes Today' : `Closing in ${daysLeft}d`,
        css: 'status-pill is-soon',
        openOrUpcoming: true,
      };
    }
    return { key: 'active', label: 'Applications Open', css: 'status-pill is-active', openOrUpcoming: true };
  }
  return { key: 'closed', label: 'Application Closed', css: 'status-pill is-closed', openOrUpcoming: false };
}

export function initNotifications() {
  const board = $('[data-notifications-board]');
  const dataEl = $('#notifications-data');
  const listEl = $('#notif-list');
  if (!board || !dataEl || !listEl) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent);
  } catch {
    return;
  }

  const now = new Date();
  const todayUtc = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const buttons = $$('[data-notif-filter]', board);
  let activeFilter = 'all';

  const render = () => {
    const items = (payload.items || []).map((item) => ({
      item,
      status: computeStatus(item, todayUtc),
    }));

    const filtered = items.filter(({ item, status }) => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'open-upcoming') return status.openOrUpcoming;
      return item.category === activeFilter;
    });

    if (!filtered.length) {
      listEl.replaceChildren(createEl('p', 'empty-state', 'No matching exam cycles for this filter.'));
      return;
    }

    const cards = filtered.map(({ item, status }) => {
      const card = createEl('article', 'notif-card');

      const head = createEl('div', 'notif-head');
      const badges = createEl('div', 'notif-badges');
      badges.append(createEl('span', 'cat-badge-static', item.categoryLabel));
      badges.append(createEl('span', status.css, status.label));
      head.append(badges);
      head.append(createEl('span', 'rule-meta', item.noticeRef));
      card.append(head);

      card.append(createEl('h3', '', item.title));
      card.append(createEl('p', '', item.summary));

      const dl = createEl('dl', 'notif-dates');
      const addDt = (label, value) => {
        const box = createEl('div');
        box.append(createEl('dt', '', label));
        box.append(createEl('dd', '', value));
        dl.append(box);
      };
      addDt('Application Window', item.applicationStart && item.applicationEnd ? `${fmtDate(item.applicationStart)} – ${fmtDate(item.applicationEnd)}` : 'Verify on portal');
      addDt('Exam Date', item.examDate ? fmtDate(item.examDate) : 'Verify on portal');
      addDt('Conducting Authority', item.authority);
      card.append(dl);

      const actions = createEl('div', 'notif-actions');
      const official = createEl('a', 'btn primary', `${item.officialLabel} ↗`);
      official.href = item.officialUrl;
      official.target = '_blank';
      official.rel = 'noopener noreferrer';
      actions.append(official);

      const guide = createEl('a', 'text-link', 'Course & syllabus guide →');
      guide.href = item.courseUrl;
      actions.append(guide);
      card.append(actions);

      return card;
    });

    listEl.replaceChildren(...cards);
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.notifFilter || 'all';
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      render();
    });
  });

  render();
}

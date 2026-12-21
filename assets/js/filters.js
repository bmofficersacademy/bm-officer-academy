/**
 * Reusable filters & search for Courses hub, Gallery, Blogs directory,
 * FAQ directory, and article share-link copy action.
 */
import { $, $$, isQuiet } from './accessibility.js';

function triggerEnter(el) {
  if (isQuiet()) return;
  el.classList.remove('is-entering');
  void el.offsetWidth;
  el.classList.add('is-entering');
}

export function initFilters() {
  initGenericFilters();
  initBlogDirectory();
  initFaqDirectory();
  initShareCopy();
}

function initGenericFilters() {
  $$('[data-filter-scope]').forEach((scope) => {
    const buttons = $$('[data-filter-btn]', scope);
    const items = $$('[data-filter-item]', scope);
    if (!buttons.length || !items.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.filterBtn;
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        items.forEach((item) => {
          const show = target === 'all' || item.dataset.filterItem === target;
          item.hidden = !show;
          if (show) triggerEnter(item);
        });
      });
    });
  });
}

function initBlogDirectory() {
  const dir = $('[data-blog-directory]');
  if (!dir) return;

  const searchInput = $('#blog-search', dir);
  const catButtons = $$('[data-blog-cat]', dir);
  const cards = $$('[data-blog-card]', dir);
  const emptyMsg = $('#blog-empty', dir);
  let activeCat = 'all';

  const applyFilter = () => {
    const query = (searchInput?.value || '').trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const catMatch = activeCat === 'all' || card.dataset.category === activeCat;
      const textMatch = !query || (card.dataset.search || '').includes(query);
      const show = catMatch && textMatch;
      card.hidden = !show;
      if (show) {
        visibleCount += 1;
        triggerEnter(card);
      }
    });

    if (emptyMsg) emptyMsg.hidden = visibleCount > 0;
  };

  catButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.blogCat || 'all';
      catButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      applyFilter();
    });
  });

  searchInput?.addEventListener('input', applyFilter);
}

function initFaqDirectory() {
  const dir = $('[data-faq-directory]');
  if (!dir) return;

  const searchInput = $('#faq-search', dir);
  const catButtons = $$('[data-faq-cat]', dir);
  const groups = $$('[data-faq-group]', dir);
  const emptyMsg = $('#faq-empty', dir);
  let activeCat = 'all';

  const applyFilter = () => {
    const query = (searchInput?.value || '').trim().toLowerCase();
    let totalVisible = 0;

    groups.forEach((group) => {
      const groupAllowed = activeCat === 'all' || group.dataset.faqGroup === activeCat;
      const items = $$('[data-faq-item]', group);
      let groupVisible = 0;

      items.forEach((item) => {
        const match = groupAllowed && (!query || (item.dataset.search || '').includes(query));
        item.hidden = !match;
        if (match) {
          groupVisible += 1;
          totalVisible += 1;
        }
      });

      group.hidden = groupVisible === 0;
    });

    if (emptyMsg) emptyMsg.hidden = totalVisible > 0;
  };

  catButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.faqCat || 'all';
      catButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      applyFilter();
    });
  });

  searchInput?.addEventListener('input', applyFilter);
}

function initShareCopy() {
  const btn = $('[data-copy-url]');
  const feedback = $('.copy-feedback');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      if (feedback) feedback.textContent = 'Link copied.';
    } catch {
      if (feedback) feedback.textContent = 'Copy manually from the address bar.';
    }
    setTimeout(() => {
      if (feedback) feedback.textContent = '';
    }, 3000);
  });
}

/**
 * Interactive sections: program morph cards, shelf scrolling, and gallery rail.
 */
import { $, $$, isQuiet, narrow } from './accessibility.js';

export function initInteractions(viewerApi) {
  initProgramCards();
  initGalleryRail(viewerApi);
}

function initProgramCards() {
  const shelf = $('.shelf');
  const cards = $$('.morph');
  if (!shelf || !cards.length) return;

  const toggleCard = (card, open) => {
    card.classList.toggle('is-open', open);
    const more = $('.more', card);
    if (more) more.inert = !open;
    const button = $('.explore', card);
    if (button) {
      button.setAttribute('aria-expanded', String(open));
      if (button.firstChild) {
        button.firstChild.nodeValue = open ? 'Close details ' : 'Explore program ';
      }
    }
  };

  let pinned = null;
  cards.forEach((card) => {
    const button = $('.explore', card);
    if (!button) return;

    card.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse' && window.matchMedia('(hover:hover)').matches) {
        toggleCard(card, true);
      }
    });

    card.addEventListener('pointerleave', () => {
      if (pinned !== card && !card.contains(document.activeElement)) {
        toggleCard(card, false);
      }
    });

    button.addEventListener('focus', () => {
      if (button.matches(':focus-visible') && !card.classList.contains('is-open')) {
        toggleCard(card, true);
      }
    });

    button.addEventListener('click', () => {
      if (pinned && pinned !== card) toggleCard(pinned, false);
      const nextOpen = !card.classList.contains('is-open');
      pinned = nextOpen ? card : null;
      toggleCard(card, nextOpen);
    });

    card.addEventListener('focusout', (event) => {
      if (!card.contains(event.relatedTarget) && card !== pinned) {
        toggleCard(card, false);
      }
    });

    card.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        button.focus();
        pinned = null;
        toggleCard(card, false);
      }
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.morph')) {
      cards.forEach((card) => toggleCard(card, false));
      pinned = null;
    }
  });

  const pathButtons = $$('.path-controls button');
  if (pathButtons.length === 2) {
    const updateEdges = () => {
      pathButtons[0].disabled = shelf.scrollLeft < 2;
      pathButtons[1].disabled =
        shelf.scrollLeft >= shelf.scrollWidth - shelf.clientWidth - 2;
    };

    pathButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 360;
        shelf.scrollBy({
          left: (index ? 1 : -1) * step,
          behavior: isQuiet() ? 'instant' : 'smooth',
        });
      });
    });

    shelf.addEventListener('scroll', updateEdges, { passive: true });
    window.addEventListener('resize', updateEdges);
    updateEdges();
  }
}

function initGalleryRail(viewerApi) {
  const rail = $('.rail');
  const panels = rail ? $$('button', rail) : [];
  if (!rail || !panels.length) return;

  const titleEl = $('.rail-info h3');
  const textEl = $('.rail-info p');
  let active = 0;

  const selectPanel = (index, move = true) => {
    active = (index + panels.length) % panels.length;
    const selected = panels[active];
    panels.forEach((btn, idx) => btn.setAttribute('aria-pressed', String(idx === active)));
    if (titleEl) titleEl.textContent = selected.getAttribute('aria-label') || '';
    if (textEl) textEl.textContent = selected.dataset.text || '';

    if (narrow.matches && move) {
      rail.scrollTo({
        left: selected.offsetLeft - panels[0].offsetLeft,
        behavior: isQuiet() ? 'instant' : 'smooth',
      });
    }
  };

  panels.forEach((button, index) => {
    button.addEventListener('click', () => selectPanel(index));
    button.addEventListener('keydown', (event) => {
      const targetIndex = {
        ArrowLeft: index - 1,
        ArrowRight: index + 1,
        Home: 0,
        End: panels.length - 1,
      }[event.key];

      if (targetIndex !== undefined) {
        event.preventDefault();
        selectPanel(targetIndex);
        panels[active].focus({ preventScroll: true });
      }
    });
  });

  $('.rail-controls .prev')?.addEventListener('click', () => selectPanel(active - 1));
  $('.rail-controls .next')?.addEventListener('click', () => selectPanel(active + 1));

  let debounce;
  rail.addEventListener(
    'scroll',
    () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        if (!narrow.matches || panels.length < 2) return;
        const step = panels[1].offsetLeft - panels[0].offsetLeft;
        if (step > 0) {
          selectPanel(Math.round(rail.scrollLeft / step), false);
        }
      }, 100);
    },
    { passive: true },
  );

  narrow.addEventListener('change', () => selectPanel(active));

  const enlargeBtn = $('.enlarge');
  if (enlargeBtn && viewerApi) {
    enlargeBtn.addEventListener('click', () => {
      const galleryItems = panels.map((btn) => {
        const img = $('img', btn);
        const filename = img?.getAttribute('src')?.split('/').pop()?.split('.')[0] || '';
        return {
          image: filename,
          caption: btn.getAttribute('aria-label') || '',
          alt: img?.alt || '',
        };
      });
      viewerApi.openItems(galleryItems, active, enlargeBtn);
    });
  }
}

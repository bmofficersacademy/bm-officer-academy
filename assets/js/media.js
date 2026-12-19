/**
 * Accessible modal viewer for photographs and the 15-second silent parade film.
 */
import { $, $$, addSwipe } from './accessibility.js';

export function initMediaViewer() {
  const viewer = $('#viewer');
  const stage = $('.stage');
  const caption = $('#caption');
  const viewControls = $('.view-controls');
  if (!viewer || !stage || !caption) return null;

  let items = [];
  let current = 0;
  let trigger = null;

  const setImage = (idx) => {
    if (!items.length) return;
    current = (idx + items.length) % items.length;
    const item = items[current];
    const picture = new Image();
    picture.alt = item.alt;
    picture.src = `assets/images/${item.image}.webp`;
    picture.decoding = 'async';
    stage.replaceChildren(picture);
    caption.textContent = item.caption;
  };

  const openItems = (nextItems, startIndex, sourceTrigger) => {
    trigger = sourceTrigger || null;
    items = nextItems;
    setImage(startIndex);
    if (viewControls) viewControls.hidden = items.length < 2;
    viewer.showModal();
  };

  const collectFromButton = (button) => {
    const scope = button.closest('section') || document;
    const unique = (root) =>
      Array.from(
        new Map(
          $$('[data-image]', root).map((btn) => [
            btn.dataset.image,
            {
              image: btn.dataset.image,
              caption: btn.dataset.caption || '',
              alt: $('img', btn)?.alt || '',
            },
          ]),
        ).values(),
      );

    let group = unique(scope);
    if (group.length < 2) group = unique(document);
    const index = Math.max(
      0,
      group.findIndex((item) => item.image === button.dataset.image),
    );
    openItems(group, index, button);
  };

  $$('[data-image]').forEach((button) => {
    button.addEventListener('click', () => collectFromButton(button));
  });

  const movieTemplate = $('#movie');
  if (movieTemplate) {
    $$('[data-film]').forEach((button) => {
      button.addEventListener('click', () => {
        trigger = button;
        stage.replaceChildren(movieTemplate.content.cloneNode(true));
        caption.textContent = 'Marching in step · Outdoor parade · 15 seconds · Silent';
        if (viewControls) viewControls.hidden = true;
        viewer.showModal();
        $('video', stage)?.play().catch(() => {
          /* Native playback controls remain available. */
        });
      });
    });
  }

  viewer.addEventListener('close', () => {
    $('video', stage)?.pause();
    stage.replaceChildren();
    trigger?.focus({ preventScroll: true });
  });

  $('.close', viewer)?.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });

  $('.view-controls .prev', viewer)?.addEventListener('click', () => setImage(current - 1));
  $('.view-controls .next', viewer)?.addEventListener('click', () => setImage(current + 1));

  viewer.addEventListener('keydown', (event) => {
    if ($('video', stage)) return;
    if (event.key === 'ArrowLeft') setImage(current - 1);
    if (event.key === 'ArrowRight') setImage(current + 1);
  });

  addSwipe(stage, (delta) => {
    if (!$('video', stage)) setImage(current + delta);
  });

  return { openItems };
}

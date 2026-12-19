/**
 * Shared DOM, media-query, and accessibility utilities.
 */
export const $ = (selector, parent = document) => parent.querySelector(selector);
export const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

export const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
export const narrow = window.matchMedia('(max-width: 760px)');
export const navBreakpoint = window.matchMedia('(max-width: 1000px)');

export const isQuiet = () =>
  lessMotion.matches || document.body.classList.contains('still');

export function addSwipe(element, onSwipe) {
  if (!element) return;
  let startX = 0;
  let startY = 0;

  element.addEventListener(
    'touchstart',
    (event) => {
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    },
    { passive: true },
  );

  element.addEventListener(
    'touchend',
    (event) => {
      const dx = event.changedTouches[0].clientX - startX;
      const dy = event.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
        onSwipe(dx > 0 ? -1 : 1);
      }
    },
    { passive: true },
  );
}

export function initVisibilityPause() {
  const syncPause = () => {
    document.body.classList.toggle('paused', document.hidden);
    if (document.hidden) {
      const video = $('dialog[open] video');
      video?.pause();
    }
  };

  document.addEventListener('visibilitychange', syncPause);
  syncPause();
}

/*
 * The closing ring is an original CSS interpretation of Closing Tiles Sphere.
 * © 2026 Andrii Boichuk · https://aboichuk.com · Code: MIT License, keep this notice
 * (https://aboichuk.com/privacy/#license) · ref ab-fbf82ebd
 */

import { $, $$, isQuiet, lessMotion, narrow } from './accessibility.js';

export function reveal(el, delay = 0) {
  if (!el || isQuiet() || !el.animate) return;
  el.animate(
    [
      { opacity: 0, transform: 'translateY(18px)' },
      { opacity: 1, transform: 'none' },
    ],
    {
      duration: 580,
      delay,
      easing: 'cubic-bezier(.22,.8,.28,1)',
      fill: 'backwards',
    },
  );
}

export function watch(el, onView, once = false) {
  if (!el) return;
  if (!('IntersectionObserver' in window)) {
    onView(true);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        onView(entry.isIntersecting);
        if (entry.isIntersecting && once) observer.unobserve(el);
      });
    },
    { threshold: 0.05 },
  );

  observer.observe(el);
}

export function initAnimations() {
  const motionBtn = $('.motion');
  if (motionBtn) {
    motionBtn.addEventListener('click', () => {
      const paused = document.body.classList.toggle('still');
      motionBtn.setAttribute('aria-pressed', String(paused));
      motionBtn.setAttribute('aria-label', paused ? 'Resume motion' : 'Pause motion');
      if (paused) {
        $$('.editorial, .editorial > span').forEach((el) => {
          el.style.transform = '';
        });
      }
    });
  }

  if (!isQuiet()) {
    $$('.opening h1 > *').forEach((line, index) => {
      if (!line.animate) return;
      line.animate(
        [
          { opacity: 0, translate: '0 18px', clipPath: 'inset(0 0 85% 0)' },
          { opacity: 1, translate: '0 0', clipPath: 'inset(-20%)' },
        ],
        {
          duration: 780,
          delay: 110 * index,
          fill: 'backwards',
          easing: 'cubic-bezier(.2,.8,.2,1)',
        },
      );
    });
  }

  const road = $('.road');
  if (road) {
    watch(
      road,
      (visible) => {
        if (!visible || isQuiet()) return;
        $$('.road > div').forEach((el, index) => reveal(el, 130 * index));
      },
      true,
    );
  }

  const manifesto = $('.manifesto');
  if (manifesto) {
    watch(
      manifesto,
      (visible) => {
        if (!visible || isQuiet()) return;
        const word = $('.editorial > span');
        if (word) {
          word.textContent = '';
          Array.from('Purpose').forEach((letter, index) => {
            const tag = document.createElement('b');
            tag.textContent = letter;
            word.append(tag);
            tag.animate?.([{ opacity: 0 }, { opacity: 1 }], {
              duration: 440,
              delay: index * 55,
              fill: 'backwards',
            });
          });
        }
        reveal($('.manifesto h2'), 180);
      },
      true,
    );

    let ticking = false;
    manifesto.addEventListener('pointermove', (event) => {
      if (ticking || isQuiet() || narrow.matches || event.pointerType !== 'mouse') return;
      ticking = true;
      requestAnimationFrame(() => {
        const editorial = $('.editorial');
        const word = $('.editorial > span');
        const delta = event.clientX / window.innerWidth - 0.5;
        if (editorial) editorial.style.transform = `translateX(${delta * 13}px)`;
        if (word) word.style.transform = `translateX(${delta * -25}px)`;
        ticking = false;
      });
    });
  }

  // Standalone reveal items (not inside a reveal group)
  $$('[data-reveal]').forEach((el) => {
    if (el.closest('[data-reveal-group]')) return;
    watch(
      el,
      (visible) => {
        if (visible) reveal(el);
      },
      true,
    );
  });

  // Staggered group reveals
  $$('[data-reveal-group]').forEach((group) => {
    watch(
      group,
      (visible) => {
        if (!visible || lessMotion.matches) return;
        Array.from(group.children).forEach((child, idx) => {
          if (!child.hidden) reveal(child, Math.min(idx * 65, 390));
        });
      },
      true,
    );
  });

  $$('[data-motion]').forEach((el) =>
    watch(el, (visible) => el.classList.toggle('in-view', visible)),
  );
}

/**
 * Accessible header navigation, desktop dropdowns, mobile drawer/accordions,
 * Escape/click-outside/focus handling, and top scroll progress indicator.
 */
import { $, $$, navBreakpoint } from './accessibility.js';

export function initNavigation() {
  const header = $('header.site-header') || $('header');
  const menu = $('.menu');
  const nav = $('#nav');
  if (!header || !nav) return;

  const groups = $$('.nav-group', nav);

  const closeAllDropdowns = (exceptGroup = null) => {
    groups.forEach((group) => {
      if (group === exceptGroup) return;
      const btn = $('.nav-trigger', group);
      const panel = $('.nav-dropdown', group);
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (panel) panel.hidden = true;
    });
  };

  const setMenu = (open) => {
    if (!menu) return;
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open', open);
    if (!open) closeAllDropdowns();
  };

  menu?.addEventListener('click', () => {
    const nextOpen = !nav.classList.contains('open');
    setMenu(nextOpen);
    if (nextOpen) {
      $('a, button', nav)?.focus({ preventScroll: true });
    }
  });

  groups.forEach((group) => {
    const btn = $('.nav-trigger', group);
    const panel = $('.nav-dropdown', group);
    if (!btn || !panel) return;

    const setOpen = (open) => {
      if (open) closeAllDropdowns(group);
      btn.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
    };

    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    btn.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          setOpen(true);
          $('a', panel)?.focus({ preventScroll: true });
        }
      } else if (event.key === 'Escape') {
        setOpen(false);
        btn.focus();
      }
    });

    panel.addEventListener('keydown', (event) => {
      const items = $$('a', panel);
      const idx = items.indexOf(document.activeElement);
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        btn.focus();
      } else if (event.key === 'ArrowDown' && items.length) {
        event.preventDefault();
        items[(idx + 1) % items.length].focus();
      } else if (event.key === 'ArrowUp' && items.length) {
        event.preventDefault();
        items[(idx - 1 + items.length) % items.length].focus();
      }
    });

    group.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse' && !navBreakpoint.matches && window.matchMedia('(hover: hover)').matches) {
        setOpen(true);
      }
    });

    group.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'mouse' && !navBreakpoint.matches && !group.contains(document.activeElement)) {
        setOpen(false);
      }
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('header')) {
      closeAllDropdowns();
      setMenu(false);
    } else if (event.target.closest('.primary-nav a')) {
      closeAllDropdowns();
      setMenu(false);
    }
  });

  document.addEventListener('focusin', (event) => {
    if (!event.target.closest('header')) {
      closeAllDropdowns();
      setMenu(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || $('dialog[open]')) return;
    const openTrigger = $('.nav-trigger[aria-expanded="true"]', nav);
    if (openTrigger) {
      closeAllDropdowns();
      openTrigger.focus();
      return;
    }
    if (nav.classList.contains('open')) {
      setMenu(false);
      menu?.focus();
    }
  });

  navBreakpoint.addEventListener('change', () => {
    closeAllDropdowns();
    setMenu(false);
  });

  // Scroll progress indicator bar
  const progressBar = $('.scroll-progress', header);
  if (progressBar) {
    let ticking = false;
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressBar.style.setProperty('--scroll-pct', pct.toFixed(4));
      ticking = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateProgress);
        }
      },
      { passive: true },
    );
    updateProgress();
  }
}

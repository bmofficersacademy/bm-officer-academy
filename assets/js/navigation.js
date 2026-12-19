/**
 * Accessible header navigation, mobile drawer, and Escape/focus handling.
 */
import { $, $$, navBreakpoint } from './accessibility.js';

export function initNavigation() {
  const menu = $('.menu');
  const nav = $('nav');
  if (!menu || !nav) return;

  const setMenu = (open) => {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open', open);
  };

  menu.addEventListener('click', () => {
    const nextOpen = !nav.classList.contains('open');
    setMenu(nextOpen);
    if (nextOpen) {
      $('a', nav)?.focus({ preventScroll: true });
    }
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('header') || event.target.closest('header a')) {
      setMenu(false);
    }
  });

  document.addEventListener('focusin', (event) => {
    if (!event.target.closest('header')) {
      setMenu(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || $('dialog[open]')) return;
    if (nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });

  navBreakpoint.addEventListener('change', () => setMenu(false));

  // Highlight active section link as the user scrolls.
  const navLinks = $$('nav > a[href^="#"]');
  const sections = navLinks
    .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const match = link.getAttribute('href') === `#${entry.target.id}`;
            link.classList.toggle('active', match);
            if (match) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
  }
}

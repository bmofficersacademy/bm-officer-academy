/**
 * Premium infinite-loop horizontal carousel for BM Officers Academy
 * Leadership & Faculty section.
 *
 * Features:
 * - Smooth spring-like horizontal movement with active card scale/depth & text lift
 * - Live gold autoplay progress indicator synced to the 4.0s interval
 * - Seamless infinite loop via cloned edge slides (zero visible jump)
 * - Touch swipe & mouse drag support
 * - Accessible Prev/Next buttons, pagination dots, Pause/Play toggle & keyboard arrows
 * - Autoplay pauses on card hover, keyboard focus, drag, off-screen, hidden tab, or reduced motion
 */
import { $, $$, isQuiet, lessMotion } from './accessibility.js';

const AUTOPLAY_MS = 4000;

export function initTeamCarousel() {
  const root = $('[data-team-carousel]');
  if (!root) return;

  const viewport = $('.team-viewport', root);
  const track = $('.team-track', root);
  const prevBtn = $('.team-prev', root);
  const nextBtn = $('.team-next', root);
  const dotsWrap = $('.team-dots', root);
  const autoplayBtn = $('.team-autoplay-btn', root);
  const statusEl = $('.team-live-status', root);

  if (!viewport || !track) return;

  const originals = $$('.team-slide', track);
  const total = originals.length;
  if (total < 2) return;

  let cloneCount = Math.min(total, 4);
  let current = 0; // logical index 0..total-1
  let trackIndex = cloneCount; // index including leading clones
  let isTransitioning = false;
  let userPaused = false;
  let isHovered = false;
  let isFocused = false;
  let isInView = true;
  let isDragging = false;
  let autoplayTimer = null;

  const buildClones = () => {
    $$('[data-clone]', track).forEach((el) => el.remove());
    cloneCount = Math.min(total, 4);

    const headClones = originals.slice(-cloneCount).map((node) => {
      const c = node.cloneNode(true);
      c.setAttribute('data-clone', 'true');
      c.setAttribute('aria-hidden', 'true');
      c.querySelectorAll('a, button').forEach((el) => el.setAttribute('tabindex', '-1'));
      return c;
    });

    const tailClones = originals.slice(0, cloneCount).map((node) => {
      const c = node.cloneNode(true);
      c.setAttribute('data-clone', 'true');
      c.setAttribute('aria-hidden', 'true');
      c.querySelectorAll('a, button').forEach((el) => el.setAttribute('tabindex', '-1'));
      return c;
    });

    headClones.reverse().forEach((c) => track.prepend(c));
    tailClones.forEach((c) => track.append(c));
  };

  const allSlides = () => $$('.team-slide', track);

  const getStepPx = () => {
    const slides = allSlides();
    if (slides.length < 2) return 300;
    const r0 = slides[0].getBoundingClientRect();
    const r1 = slides[1].getBoundingClientRect();
    return r1.left - r0.left;
  };

  const syncDots = () => {
    if (!dotsWrap) return;
    $$('.team-dot', dotsWrap).forEach((dot, idx) => {
      const active = idx === current;
      if (active) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });
  };

  const restartDotAnimation = () => {
    if (!dotsWrap) return;
    root.classList.remove('is-playing');
    if (!shouldPlay()) return;
    // Force reflow so CSS progress bar restarts cleanly from 0%
    void root.offsetWidth;
    root.classList.add('is-playing');
  };

  const syncActiveSlide = () => {
    const slides = allSlides();
    slides.forEach((s, i) => {
      s.classList.toggle('is-active', i === trackIndex);
    });
    syncDots();
    if (statusEl) {
      const activeName = originals[current]?.querySelector('h3')?.textContent || '';
      const activeRole = originals[current]?.querySelector('.team-designation')?.textContent || '';
      if (activeName) statusEl.textContent = `${activeName} — ${activeRole}`;
    }
  };

  const applyTransform = (instant = false, dragDeltaPx = 0) => {
    const step = getStepPx();
    if (instant || isQuiet()) {
      track.classList.add('no-transition');
    } else {
      track.classList.remove('no-transition');
    }
    const offset = -(trackIndex * step) + dragDeltaPx;
    track.style.transform = `translate3d(${offset}px, 0, 0)`;
    if (instant || isQuiet()) {
      void track.offsetWidth;
    }
  };

  let fallbackTimer = null;
  const normalizeIndex = () => {
    clearTimeout(fallbackTimer);
    if (trackIndex >= cloneCount + total) {
      trackIndex -= total;
      applyTransform(true);
      syncActiveSlide();
    } else if (trackIndex < cloneCount) {
      trackIndex += total;
      applyTransform(true);
      syncActiveSlide();
    }
    isTransitioning = false;
  };

  const goTo = (nextLogical, deltaHint = 0) => {
    if (isTransitioning && !isQuiet()) return;
    const wrapped = ((nextLogical % total) + total) % total;
    if (deltaHint !== 0) {
      trackIndex += deltaHint;
    } else {
      trackIndex = cloneCount + wrapped;
    }
    current = wrapped;
    syncActiveSlide();

    if (isQuiet()) {
      applyTransform(true);
      normalizeIndex();
      return;
    }

    isTransitioning = true;
    applyTransform(false);
    clearTimeout(fallbackTimer);
    fallbackTimer = setTimeout(() => {
      if (isTransitioning) normalizeIndex();
    }, 900);
  };

  const stepBy = (delta) => goTo(current + delta, delta);

  // Build pagination dots
  if (dotsWrap) {
    dotsWrap.replaceChildren();
    originals.forEach((slide, idx) => {
      const name = slide.querySelector('h3')?.textContent || `Member ${idx + 1}`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'team-dot';
      btn.setAttribute('aria-label', `Show ${name}`);
      btn.addEventListener('click', () => {
        goTo(idx);
        restartAutoplay();
      });
      dotsWrap.append(btn);
    });
  }

  root.style.setProperty('--autoplay-ms', `${AUTOPLAY_MS}ms`);

  // Initialize clones & starting position
  buildClones();
  trackIndex = cloneCount;
  applyTransform(true);
  syncActiveSlide();

  track.addEventListener('transitionend', (event) => {
    if (event.target === track && event.propertyName === 'transform') {
      normalizeIndex();
    }
  });

  // Buttons
  prevBtn?.addEventListener('click', () => {
    stepBy(-1);
    restartAutoplay();
  });
  nextBtn?.addEventListener('click', () => {
    stepBy(1);
    restartAutoplay();
  });

  // Keyboard navigation
  root.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepBy(-1);
      restartAutoplay();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepBy(1);
      restartAutoplay();
    }
  });

  // Touch swipe & mouse drag
  let dragStartX = 0;
  let dragStartY = 0;
  let dragLockedHorizontal = false;
  let lastDeltaX = 0;

  viewport.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    isDragging = true;
    dragLockedHorizontal = false;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    lastDeltaX = 0;
    stopAutoplay();
  });

  viewport.addEventListener('pointermove', (event) => {
    if (!isDragging) return;
    const dx = event.clientX - dragStartX;
    const dy = event.clientY - dragStartY;
    if (!dragLockedHorizontal) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        isDragging = false;
        restartAutoplay();
        return;
      }
      dragLockedHorizontal = true;
      viewport.classList.add('is-dragging');
      viewport.setPointerCapture?.(event.pointerId);
    }
    lastDeltaX = dx;
    applyTransform(true, dx);
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    viewport.classList.remove('is-dragging');
    if (dragLockedHorizontal) {
      if (Math.abs(lastDeltaX) > 48) {
        stepBy(lastDeltaX < 0 ? 1 : -1);
      } else {
        applyTransform(false);
      }
      if (Math.abs(lastDeltaX) > 12) {
        const suppress = (e) => {
          e.preventDefault();
          e.stopPropagation();
        };
        viewport.addEventListener('click', suppress, { capture: true, once: true });
        setTimeout(() => viewport.removeEventListener('click', suppress, { capture: true }), 90);
      }
    }
    dragLockedHorizontal = false;
    lastDeltaX = 0;
    restartAutoplay();
  };

  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);

  // Autoplay lifecycle
  const shouldPlay = () =>
    !userPaused &&
    !isHovered &&
    !isFocused &&
    !isDragging &&
    isInView &&
    !document.hidden &&
    !isQuiet() &&
    !lessMotion.matches;

  const stopAutoplay = () => {
    root.classList.remove('is-playing');
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  };

  const restartAutoplay = () => {
    stopAutoplay();
    if (!shouldPlay()) return;
    restartDotAnimation();
    autoplayTimer = setInterval(() => {
      if (!shouldPlay()) {
        stopAutoplay();
        return;
      }
      stepBy(1);
      restartDotAnimation();
    }, AUTOPLAY_MS);
  };

  autoplayBtn?.addEventListener('click', () => {
    userPaused = !userPaused;
    autoplayBtn.setAttribute('aria-pressed', String(userPaused));
    autoplayBtn.setAttribute('aria-label', userPaused ? 'Play team carousel' : 'Pause team carousel');
    const lbl = $('.autoplay-label', autoplayBtn);
    if (lbl) lbl.textContent = userPaused ? 'Play' : 'Pause';
    if (userPaused) stopAutoplay();
    else restartAutoplay();
  });

  // Pause only when hovering directly over a portrait card (not outer margins)
  viewport.addEventListener('pointerover', (event) => {
    if (event.pointerType === 'mouse' && event.target.closest('.team-card')) {
      if (!isHovered) {
        isHovered = true;
        stopAutoplay();
      }
    }
  });
  viewport.addEventListener('pointerout', (event) => {
    if (event.pointerType === 'mouse' && isHovered) {
      const next = event.relatedTarget;
      if (!next || !next.closest?.('.team-card')) {
        isHovered = false;
        restartAutoplay();
      }
    }
  });

  root.addEventListener('focusin', (event) => {
    if (event.target.matches(':focus-visible')) {
      isFocused = true;
      stopAutoplay();
    }
  });
  root.addEventListener('focusout', (event) => {
    if (!root.contains(event.relatedTarget)) {
      isFocused = false;
      restartAutoplay();
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoplay();
    else restartAutoplay();
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      applyTransform(true);
      syncActiveSlide();
    }, 100);
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isInView = entry.isIntersecting;
          if (isInView) {
            root.classList.add('in-view');
            restartAutoplay();
          } else {
            stopAutoplay();
          }
        });
      },
      { threshold: 0.08 },
    );
    observer.observe(root);
  } else {
    root.classList.add('in-view');
  }

  // Kick off autoplay immediately if already visible
  const rect = root.getBoundingClientRect();
  isInView = rect.top < window.innerHeight && rect.bottom > 0;
  if (isInView) {
    root.classList.add('in-view');
    restartAutoplay();
  }

  // Lightbox for portrait buttons inside both original & cloned slides
  const viewer = $('#viewer');
  const stage = $('#viewer .stage');
  const caption = $('#caption');
  const viewControls = $('#viewer .view-controls');
  if (viewer && stage && caption) {
    root.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-person-img]');
      if (!btn || isDragging) return;
      const src = btn.dataset.personImg;
      const name = btn.dataset.personName || '';
      const role = btn.dataset.personRole || '';
      const img = new Image();
      img.src = src;
      img.alt = `${name} — ${role}`;
      img.decoding = 'async';
      stage.replaceChildren(img);
      caption.textContent = `${name} · ${role}`;
      if (viewControls) viewControls.hidden = true;
      viewer.showModal();
    });
  }
}

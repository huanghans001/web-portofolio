import { initFoolUniverse, initMiniStudioViewport, ORBIT_SKILLS } from './fool-orrery.js';

const skillById = new Map(ORBIT_SKILLS.map((s) => [s.id, s]));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Sticky header scroll state + GPU-composited top scroll progress bar.
const siteHeader = document.querySelector('.site-header');
const scrollProgressBar = document.getElementById('scroll-progress-bar');
let scrollUiQueued = false;

function syncHeaderAndProgress() {
  scrollUiQueued = false;
  if (siteHeader) {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  if (scrollProgressBar) {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    scrollProgressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }
}

window.addEventListener(
  'scroll',
  () => {
    if (!scrollUiQueued) {
      scrollUiQueued = true;
      requestAnimationFrame(syncHeaderAndProgress);
    }
  },
  { passive: true }
);
syncHeaderAndProgress();

// 3D Fool Tarot Card Navigation Menu with focus trap, Escape close, and WebGL pause for 144fps smoothness.
const tarotMenuBtn = document.getElementById('tarot-menu-btn');
const tarotOverlay = document.getElementById('tarot-menu-overlay');
const tarotCloseBtn = document.getElementById('tarot-close-btn');
const tarotBackdrop = document.getElementById('tarot-backdrop');
const foolTarotCard = document.getElementById('fool-tarot-card');

let menuOpen = false;
let closeTimer = 0;
let cardAnim = null;
let lastOrigin = { dx: 360, dy: -320, scale: 0.08 };
let userPausedMotion = prefersReducedMotion;

function getFocusableInTarot() {
  if (!tarotOverlay) return [];
  return Array.from(tarotOverlay.querySelectorAll('a[href], button:not(:disabled)'));
}

// Measure exact vector from the Menu button text to the resting Tarot card (Web Animations FLIP).
function measureCardOrigin() {
  if (!tarotMenuBtn || !foolTarotCard) return lastOrigin;
  const fromRect = tarotMenuBtn.getBoundingClientRect();
  const toRect = foolTarotCard.getBoundingClientRect();
  const dx = (fromRect.left + fromRect.width * 0.5) - (toRect.left + toRect.width * 0.5);
  const dy = (fromRect.top + fromRect.height * 0.5) - (toRect.top + toRect.height * 0.5);
  const scale = Math.max(0.06, Math.min(0.18, (fromRect.height * 0.8) / Math.max(1, toRect.height)));
  lastOrigin = { dx, dy, scale };
  return lastOrigin;
}

function setTarotMenuOpen(open) {
  if (!tarotMenuBtn || !tarotOverlay) return;
  window.clearTimeout(closeTimer);
  if (cardAnim) {
    cardAnim.cancel();
    cardAnim = null;
  }

  menuOpen = Boolean(open);
  tarotMenuBtn.setAttribute('aria-expanded', String(menuOpen));

  if (menuOpen) {
    tarotOverlay.classList.remove('is-closing', 'is-open');
    tarotOverlay.hidden = false;
    document.body.style.overflow = 'hidden';
    if (foolTarotCard) {
      foolTarotCard.classList.remove('is-flipped');
      foolTarotCard.setAttribute('aria-pressed', 'false');
    }

    if (!prefersReducedMotion && foolTarotCard && typeof foolTarotCard.animate === 'function') {
      const { dx, dy, scale } = measureCardOrigin();
      // Fly smoothly in a single compositor-thread arc straight out of the MENU button while spinning 720deg.
      cardAnim = foolTarotCard.animate(
        [
          {
            opacity: 0.15,
            transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(-720deg) rotateZ(12deg)`,
          },
          {
            opacity: 1,
            offset: 0.14,
            transform: `translate3d(${(dx * 0.78).toFixed(1)}px, ${(dy * 0.65).toFixed(1)}px, 0) scale(${(scale * 2.4).toFixed(3)}) rotateY(-540deg) rotateZ(6deg)`,
          },
          {
            opacity: 1,
            offset: 0.65,
            transform: `translate3d(${(dx * 0.12).toFixed(1)}px, ${(dy * 0.08).toFixed(1)}px, 0) scale(0.92) rotateY(-120deg) rotateZ(-2deg)`,
          },
          {
            opacity: 1,
            transform: 'translate3d(0, 0, 0) scale(1) rotateY(0deg) rotateZ(0deg)',
          },
        ],
        {
          duration: 760,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        }
      );
    }

    requestAnimationFrame(() => {
      tarotOverlay.classList.add('is-open');
      if (tarotCloseBtn) tarotCloseBtn.focus();
    });
  } else {
    tarotOverlay.classList.remove('is-open');
    tarotOverlay.classList.add('is-closing');
    document.body.style.overflow = '';

    if (!prefersReducedMotion && foolTarotCard && typeof foolTarotCard.animate === 'function') {
      const { dx, dy, scale } = lastOrigin;
      cardAnim = foolTarotCard.animate(
        [
          {
            opacity: 1,
            transform: 'translate3d(0, 0, 0) scale(1) rotateY(0deg) rotateZ(0deg)',
          },
          {
            opacity: 0.9,
            offset: 0.75,
            transform: `translate3d(${(dx * 0.85).toFixed(1)}px, ${(dy * 0.85).toFixed(1)}px, 0) scale(${(scale * 1.8).toFixed(3)}) rotateY(320deg) rotateZ(8deg)`,
          },
          {
            opacity: 0,
            transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(420deg) rotateZ(12deg)`,
          },
        ],
        {
          duration: 420,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
          fill: 'forwards',
        }
      );
    }

    const hideDelay = prefersReducedMotion ? 0 : 430;
    closeTimer = window.setTimeout(() => {
      if (!menuOpen) {
        tarotOverlay.classList.remove('is-closing');
        tarotOverlay.hidden = true;
        if (cardAnim) {
          cardAnim.cancel();
          cardAnim = null;
        }
      }
    }, hideDelay);
    tarotMenuBtn.focus();
  }
}

if (tarotMenuBtn && tarotOverlay) {
  tarotMenuBtn.addEventListener('click', () => setTarotMenuOpen(!menuOpen));
  if (tarotCloseBtn) tarotCloseBtn.addEventListener('click', () => setTarotMenuOpen(false));
  if (tarotBackdrop) tarotBackdrop.addEventListener('click', () => setTarotMenuOpen(false));

  if (foolTarotCard) {
    foolTarotCard.addEventListener('click', () => {
      const flipped = foolTarotCard.classList.toggle('is-flipped');
      foolTarotCard.setAttribute('aria-pressed', String(flipped));
    });
  }

  tarotOverlay.querySelectorAll('.tarot-option').forEach((link) => {
    link.addEventListener('click', () => setTarotMenuOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (!menuOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      setTarotMenuOpen(false);
      return;
    }
    if (e.key === 'Tab') {
      const items = getFocusableInTarot();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

// Full-viewport Three.js Sefirah Castle 3D Fool Universe.
const universeCanvas = document.getElementById('fool-universe');
const interactionLayer = document.getElementById('orrery-interaction-layer');
const fallback = document.getElementById('orrery-fallback');
const orbitToggle = document.getElementById('orbit-toggle');
const orbitReset = document.getElementById('orbit-reset');
const readoutTag = document.getElementById('readout-tag');
const readoutDetail = document.getElementById('readout-detail');
const orbitChips = Array.from(document.querySelectorAll('.orbit-chip'));

let selectedSkillId = null;

function updateOrbitReadout(id) {
  selectedSkillId = id;
  orbitChips.forEach((chip) => {
    chip.setAttribute('aria-pressed', String(chip.dataset.skill === id));
  });

  if (!id || !skillById.has(id)) {
    readoutTag.textContent = 'SEFIRAH CENTER · FOOL EMBLEM';
    readoutDetail.textContent = 'Move cursor across the emblem, drag to rotate in 3D, or pick an orbiting planet.';
    return;
  }

  const skill = skillById.get(id);
  readoutTag.textContent = `${skill.name.toUpperCase()} · ${skill.tier.toUpperCase()}`;
  readoutDetail.textContent = skill.detail;
}

const universe = universeCanvas
  ? initFoolUniverse({
      canvas: universeCanvas,
      interactionLayer,
      reducedMotion: prefersReducedMotion,
      onSelectSkill: updateOrbitReadout,
    })
  : null;

if (!universe && fallback) {
  fallback.hidden = false;
}

// Mini interactive 3D studio viewport in the 3D Design Commissions card.
const studioCanvas = document.getElementById('mini-studio-canvas');
const studioViewport = studioCanvas
  ? initMiniStudioViewport({ canvas: studioCanvas, reducedMotion: prefersReducedMotion })
  : null;

const vpButtons = Array.from(document.querySelectorAll('.vp-btn'));
vpButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.vpMode;
    if (studioViewport) studioViewport.setMode(mode);
    vpButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  });
});

function syncPauseButton() {
  if (!orbitToggle || !universe) return;
  const paused = universe.isPaused();
  orbitToggle.setAttribute('aria-pressed', String(paused));
  orbitToggle.textContent = paused ? 'Resume motion' : 'Pause motion';
}

if (orbitToggle && universe) {
  syncPauseButton();
  orbitToggle.addEventListener('click', () => {
    const nextPaused = !universe.isPaused();
    userPausedMotion = nextPaused;
    universe.setPaused(nextPaused);
    if (studioViewport) studioViewport.setPaused(nextPaused);
    syncPauseButton();
  });
}

if (orbitReset && universe) {
  orbitReset.addEventListener('click', () => {
    universe.resetView();
    universe.selectSkill(null);
    updateOrbitReadout(null);
  });
}

orbitChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const id = chip.dataset.skill;
    const next = selectedSkillId === id ? null : id;
    updateOrbitReadout(next);
    if (universe) universe.selectSkill(next);
  });
});

// Sync Skills section hover/clicks directly with the live 3D orbiting planets.
document.querySelectorAll('[data-orbit-link]').forEach((el) => {
  const id = el.dataset.orbitLink;
  el.addEventListener('pointerenter', () => {
    if (universe) universe.highlightSkill(id);
  });
  el.addEventListener('pointerleave', () => {
    if (universe) universe.highlightSkill(null);
  });
});

document.querySelectorAll('[data-focus-orbit]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.focusOrbit;
    updateOrbitReadout(id);
    if (universe) universe.selectSkill(id);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
});

// RAF-throttled cursor spotlight and gentle 3D tilt (never stalls scroll frames).
if (!prefersReducedMotion) {
  document.querySelectorAll('.spotlight-surface').forEach((card) => {
    let moveRaf = 0;
    let lastEvent = null;

    const applyMove = () => {
      moveRaf = 0;
      if (!lastEvent) return;
      const r = card.getBoundingClientRect();
      const x = lastEvent.clientX - r.left;
      const y = lastEvent.clientY - r.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      if (card.classList.contains('tilt-card')) {
        const rx = ((y / r.height) - 0.5) * -4.0;
        const ry = ((x / r.width) - 0.5) * 4.0;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }
    };

    card.addEventListener('pointermove', (e) => {
      lastEvent = e;
      if (!moveRaf) moveRaf = requestAnimationFrame(applyMove);
    });

    card.addEventListener('pointerleave', () => {
      lastEvent = null;
      if (card.classList.contains('tilt-card')) {
        card.style.transform = '';
      }
    });
  });
}

// Staggered scroll-triggered editorial reveals + gentle parallax + section rail.
document.querySelectorAll('[data-stagger]').forEach((group) => {
  const items = group.querySelectorAll(':scope > .reveal');
  items.forEach((item, index) => {
    item.style.setProperty('--reveal-delay', `${Math.min(index * 95, 420)}ms`);
  });
});

const reveals = Array.from(document.querySelectorAll('.reveal'));
if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('is-visible'));
} else {
  // Show hero elements right away on load, then let the observer replay animations on scroll.
  requestAnimationFrame(() => {
    document.querySelectorAll('.hero .reveal').forEach((el, idx) => {
      el.style.setProperty('--reveal-delay', `${idx * 90}ms`);
      el.classList.add('is-visible');
    });
  });

  // Bi-directional observer: elements hide smoothly when leaving the viewport and re-animate on return.
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
  );
  reveals.forEach((el) => revealObserver.observe(el));
}

// Apply gentle scroll parallax to the inner portrait frame (never fighting .reveal on the outer column).
const portraitFrame = document.querySelector('.portrait-frame');
if (!prefersReducedMotion && portraitFrame) {
  let ticking = false;
  const updateParallax = () => {
    ticking = false;
    const vh = window.innerHeight;
    const rect = portraitFrame.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > vh) return;
    const offset = (rect.top + rect.height * 0.5 - vh * 0.5) * 0.06;
    const clamped = Math.max(-18, Math.min(18, offset));
    portraitFrame.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    },
    { passive: true }
  );
}

// Moving 3D reviews marquee pause/resume control (R-39).
const marqueeShell = document.getElementById('reviews-marquee');
const marqueeToggle = document.getElementById('marquee-toggle');
if (marqueeShell && marqueeToggle) {
  let marqueePaused = Boolean(prefersReducedMotion);
  const syncMarquee = () => {
    marqueeShell.classList.toggle('is-paused', marqueePaused);
    marqueeToggle.setAttribute('aria-pressed', String(marqueePaused));
    marqueeToggle.textContent = marqueePaused ? 'Resume reviews' : 'Pause reviews';
  };
  syncMarquee();
  marqueeToggle.addEventListener('click', () => {
    marqueePaused = !marqueePaused;
    syncMarquee();
  });
}

const railLinks = Array.from(document.querySelectorAll('.rail-link'));
const trackedSections = Array.from(document.querySelectorAll('main > section[id]'));
if (railLinks.length > 0 && 'IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        railLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.section === id));
      });
    },
    { threshold: 0.35 }
  );
  trackedSections.forEach((sec) => navObserver.observe(sec));
}

// Project category filter with live status and empty-state reset (R-26, R-27).
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const workItems = Array.from(document.querySelectorAll('.work-item'));
const filterStatus = document.getElementById('filter-status');
const workEmpty = document.getElementById('work-empty');
const resetFilterBtn = document.getElementById('reset-filter-btn');

function applyFilter(category) {
  let visible = 0;
  workItems.forEach((item) => {
    const matches = category === 'all' || item.dataset.category === category;
    item.hidden = !matches;
    if (matches) visible += 1;
  });

  filterButtons.forEach((btn) => {
    const active = btn.dataset.filter === category;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  if (workEmpty) workEmpty.hidden = visible > 0;
  if (filterStatus) {
    filterStatus.textContent = `Showing ${visible} ${visible === 1 ? 'item' : 'items'}`;
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
});

if (resetFilterBtn) {
  resetFilterBtn.addEventListener('click', () => applyFilter('all'));
}

// Copy-to-clipboard buttons with fallback and live status feedback.
const copyButtons = Array.from(document.querySelectorAll('.copy-btn'));
const copyFeedback = document.getElementById('copy-feedback');

async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value);
      return;
    } catch {
      // Fall through to selection-based copy when clipboard permissions are denied.
    }
  }
  const helper = document.createElement('textarea');
  helper.value = value;
  helper.setAttribute('readonly', '');
  helper.style.position = 'fixed';
  helper.style.opacity = '0';
  document.body.appendChild(helper);
  helper.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(helper);
  if (!ok) throw new Error('Clipboard copy failed');
}

copyButtons.forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    const label = btn.dataset.label || 'Value';
    try {
      await copyText(text);
      btn.textContent = 'Copied';
      if (copyFeedback) copyFeedback.textContent = `${label} copied: ${text}`;
      window.setTimeout(() => {
        btn.textContent = 'Copy';
      }, 2000);
    } catch {
      if (copyFeedback) {
        copyFeedback.textContent = `Could not copy automatically. ${label}: ${text}`;
      }
    }
  });
});

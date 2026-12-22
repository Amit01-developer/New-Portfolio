/* ═══════════════════════════════════════════
   Amit Chaurasiya Portfolio — script.js
═══════════════════════════════════════════ */

/* ── Custom cursor ── */
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;
let raf;

if (dot && ring) {
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left  = mouseX + 'px';
    dot.style.top   = mouseY + 'px';
  });

  // ring follows with smooth lag
  function animateRing() {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    raf = requestAnimationFrame(animateRing);
  }
  animateRing();

  // hover expand
  const hoverEls = 'a, button, .proj-card, .lt-link, .logo-chip, .skill-pills span, .reward-card, .stat-card, .tl-card, .btn-splat, .btn-ghost';
  document.querySelectorAll(hoverEls).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
  });

  // click shrink
  document.addEventListener('mousedown', () => ring.classList.add('clicking'));
  document.addEventListener('mouseup',   () => ring.classList.remove('clicking'));

  // hide when leaving window
  document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '1'; });
}

/* ── Theme toggle ── */
const THEMES = ['dusk', 'dark', 'light', 'haunt'];
const root = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');

function applyTheme(t) {
  root.dataset.theme = t;
  localStorage.setItem('portfolio_theme', t);
}

// restore saved theme
(function () {
  const saved = localStorage.getItem('portfolio_theme');
  if (saved && THEMES.includes(saved)) applyTheme(saved);
})();

themeBtn && themeBtn.addEventListener('click', () => {
  const cur = root.dataset.theme || 'dusk';
  const next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
  applyTheme(next);
});

/* ── Navbar scroll ── */
const nav = document.getElementById('site-nav');
window.addEventListener('scroll', () => {
  nav && nav.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* ── Active nav link ── */
const navAs = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('main section[id]');

function setActive() {
  let cur = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 160) cur = s.id;
  });
  navAs.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
}
window.addEventListener('scroll', setActive, { passive: true });
setActive();

/* ── Mobile menu ── */
const smToggle = document.getElementById('sm-toggle');
const smWrap = document.getElementById('sm-wrap');

function openMenu() {
  smWrap.classList.add('open');
  smToggle.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  smWrap.classList.remove('open');
  smToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
smToggle && smToggle.addEventListener('click', () => {
  smWrap.classList.contains('open') ? closeMenu() : openMenu();
});
document.querySelectorAll('.sm-item').forEach(a => a.addEventListener('click', closeMenu));

/* ── Smooth scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ── Scroll reveal (IntersectionObserver) ── */
const revealEls = document.querySelectorAll('[data-reveal]');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-vis');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px 0px 0px' });

revealEls.forEach(el => revealObs.observe(el));

/* ── Hero parallax chips ── */
const chips = document.querySelectorAll('.prlx-chip');
const heroEl = document.querySelector('.hero');

if (heroEl && chips.length) {
  heroEl.addEventListener('mousemove', e => {
    const rect = heroEl.getBoundingClientRect();
    const cx = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const cy = (e.clientY - rect.top - rect.height / 2) / rect.height;
    chips.forEach(chip => {
      const f = parseFloat(chip.dataset.prlx) || 0.2;
      chip.style.transform = `translate(${cx * f * 60}px, ${cy * f * 40}px)`;
    });
  });
  heroEl.addEventListener('mouseleave', () => {
    chips.forEach(chip => { chip.style.transform = ''; });
  });
  // scroll-based subtle parallax
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    chips.forEach(chip => {
      const f = parseFloat(chip.dataset.prlx) || 0.2;
      chip.style.transform = `translateY(${sy * f * 0.3}px)`;
    });
  }, { passive: true });
}

/* ── Pause marquee on hover ── */
document.querySelectorAll('.logo-track').forEach(track => {
  track.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
  track.addEventListener('mouseleave', () => track.style.animationPlayState = '');
});

console.log('%cAmit Chaurasiya Portfolio loaded', 'color:#ff9171;font-family:monospace;font-size:14px');

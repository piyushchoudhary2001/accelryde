'use strict';
/* ═══════════════════════════════════════════════
   AccelRyde — app.js
   Scroll reveals · Waitlist form · Parallax · Nav
   ═══════════════════════════════════════════════ */

// ── Scroll-triggered reveals ──────────────────────────────────────
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
  );

  els.forEach((el) => io.observe(el));
}

// ── Nav scroll style ──────────────────────────────────────────────
function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 72);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

// ── Parallax (hero route + orbs) ──────────────────────────────────
function initParallax() {
  // Skip if user prefers reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const routeCanvas = document.querySelector('.route-canvas');
  const orbs = document.querySelectorAll('.hero-orb');
  if (!routeCanvas && !orbs.length) return;

  let raf = null;

  const tick = () => {
    const sy = window.scrollY;
    if (routeCanvas) routeCanvas.style.transform = `translateY(${sy * 0.18}px)`;
    orbs.forEach((orb, i) => {
      orb.style.transform = `translateY(${sy * (0.04 + i * 0.03)}px)`;
    });
    raf = null;
  };

  window.addEventListener(
    'scroll',
    () => { if (!raf) raf = requestAnimationFrame(tick); },
    { passive: true }
  );
}

// ── Waitlist form ─────────────────────────────────────────────────
function initForm() {
  const form       = document.getElementById('waitlist-form');
  const successEl  = document.getElementById('form-success');
  const errorEl    = document.getElementById('form-global-error');
  const emailInput = document.getElementById('wl-email');
  const emailErr   = document.getElementById('wl-email-err');
  const submitBtn  = document.getElementById('submit-btn');
  if (!form) return;

  // ── Config ──
  // Set window.ACCELRYDE_API_URL before this script loads to hit a real endpoint.
  // e.g. <script>window.ACCELRYDE_API_URL = 'https://api.accelryde.com/waitlist';</script>
  // If unset, dev-mock mode: simulates success after a brief delay.
  const API_URL = window.ACCELRYDE_API_URL || null;

  // ── Helpers ──
  const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const setEmailError = (msg) => {
    emailInput.classList.add('is-error');
    emailInput.setAttribute('aria-invalid', 'true');
    emailErr.textContent = msg;
  };
  const clearEmailError = () => {
    emailInput.classList.remove('is-error');
    emailInput.removeAttribute('aria-invalid');
    emailErr.textContent = '';
  };

  const setLoading = (on) => {
    submitBtn.toggleAttribute('data-loading', on);
    submitBtn.disabled = on;
    submitBtn.setAttribute('aria-busy', String(on));
  };

  // Live validation
  emailInput.addEventListener('input', () => {
    if (emailInput.value && !isValidEmail(emailInput.value)) {
      setEmailError('Please enter a valid email address.');
    } else {
      clearEmailError();
    }
  });

  // ── Submit ──
  form.addEventListener('submit', async (evt) => {
    evt.preventDefault();
    clearEmailError();
    errorEl.hidden = true;

    const email = form.elements['email'].value.trim();
    const name  = form.elements['name'].value.trim();
    const role  = form.elements['role'].value;

    if (!email) {
      setEmailError('Email is required.');
      emailInput.focus();
      return;
    }
    if (!isValidEmail(email)) {
      setEmailError('Please enter a valid email address.');
      emailInput.focus();
      return;
    }

    setLoading(true);

    try {
      if (API_URL) {
        // Real API — replace endpoint shape as needed
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, role }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } else {
        // Dev mock: 1.3s fake network latency → always succeed
        await new Promise((r) => setTimeout(r, 1300));
      }

      // Show success
      form.hidden = true;
      successEl.hidden = false;
      successEl.focus();

    } catch (err) {
      console.error('[AccelRyde] Waitlist submission error:', err);
      errorEl.hidden = false;
      errorEl.focus();
    } finally {
      setLoading(false);
    }
  });
}

// ── Boot ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initNav();
  initParallax();
  initForm();
});

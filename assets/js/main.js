/**
 * Elektrostyk — Main JavaScript
 * Alpine.js handles navbar & forms; vanilla JS handles scroll animations
 */

// ── Current Year in Footer ──────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
});

// ── Scroll Animations (Intersection Observer) ───────────
const animObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  }
);

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-animate]').forEach(el => {
    animObserver.observe(el);
  });
});

// ── Smooth Active Nav State ─────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) {
      link.setAttribute('aria-current', 'page');
    }
  });
});

// ── Phone CTA pulse for urgency ─────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const floatCall = document.querySelector('.float-call');
  if (floatCall) {
    let pulseInterval = setInterval(() => {
      floatCall.style.transform = 'scale(1.08)';
      setTimeout(() => {
        floatCall.style.transform = '';
      }, 200);
    }, 4000);

    floatCall.addEventListener('click', () => {
      clearInterval(pulseInterval);
    });
  }
});

// ── Keyboard nav: close mobile menu on Escape ───────────
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // Alpine.js handles this via its x-data state,
    // but we can dispatch a custom event
    document.dispatchEvent(new CustomEvent('close-menu'));
  }
});
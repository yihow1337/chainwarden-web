// Loaded synchronously in <head> so the `js` class is set before first paint; the CSS only
// hides reveal targets / the menu when this class is present, so the page still works without JS.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile navigation
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Reveal sections as they scroll into view
  const targets = document.querySelectorAll('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    targets.forEach((el) => io.observe(el));
  }

  // Hero gauge: sweep the arc and count the score up together
  const card = document.querySelector('.risk-card');
  const score = card && card.querySelector('[data-count-to]');
  if (card && score) {
    const target = Number(score.dataset.countTo);
    if (reduceMotion) {
      card.classList.add('is-ready');
    } else {
      score.textContent = '0';
      requestAnimationFrame(() => {
        card.classList.add('is-ready');
        const delay = 200;
        const duration = 1400;
        const start = performance.now() + delay;
        const easeOut = (t) => 1 - Math.pow(1 - t, 4);
        const tick = (now) => {
          const t = Math.min(1, Math.max(0, (now - start) / duration));
          score.textContent = String(Math.round(target * easeOut(t)));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
});

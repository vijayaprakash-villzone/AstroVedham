(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initStatCounters();
  });

  /* --------------------------------------------------------
     COUNT-UP ANIMATION
  -------------------------------------------------------- */
  function initStatCounters() {
    const counters = document.querySelectorAll('[data-count-to]');
    if (counters.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const DURATION = 1800; // ms

    function animateCount(el) {
      const target = parseInt(el.getAttribute('data-count-to'), 10) || 0;

      if (prefersReducedMotion) {
        el.textContent = target.toLocaleString();
        return;
      }

      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / DURATION, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current = Math.round(eased * target);

        el.textContent = current.toLocaleString(); // adds thousands separators (e.g. 50,000)

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target.toLocaleString(); // guarantees an exact final value
        }
      }

      requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach(function (el) { observer.observe(el); });
  }

})();

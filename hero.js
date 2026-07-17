/* ============================================================
   HERO BEHAVIOR (Vanilla JS, no dependencies)
   ============================================================
   Two responsibilities:
   1. initScrollReveal() -> fades/slides [data-reveal] elements
                            in as they enter the viewport
   2. initScrollIndicator() -> smooth-scrolls to the next
                               section when clicked
   Same IIFE + DOMContentLoaded pattern as navbar.js, so both
   files can sit side by side without touching global scope.
============================================================ */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveal();
    initScrollIndicator();
  });

  /* --------------------------------------------------------
     1. SCROLL-REVEAL ANIMATION
     --------------------------------------------------------
     Any element with [data-reveal] starts hidden (via CSS) and
     gets .is-visible added the moment it enters the viewport.
     Uses IntersectionObserver — same reasoning as navbar.js's
     scroll-spy: the browser notifies us on enter/exit instead
     of us polling scroll position on every frame.

     unobserve() after revealing so the animation plays once
     per element and doesn't re-trigger every time the user
     scrolls back up past it (which would feel gimmicky).
  -------------------------------------------------------- */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (revealEls.length === 0) return;

    // Elements already in view on page load (e.g. the hero
    // heading) should appear immediately rather than waiting
    // for a scroll event that may never come on a short page.
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* --------------------------------------------------------
     2. SCROLL INDICATOR CLICK
     --------------------------------------------------------
     Clicking the bouncing indicator smooth-scrolls to the
     section right after the hero. We look this up dynamically
     (hero's own nextElementSibling) rather than hardcoding an
     id, so this file keeps working even if you rename the
     section that follows the hero.
  -------------------------------------------------------- */
  function initScrollIndicator() {
    const indicator = document.getElementById('heroScrollBtn');
    const hero = document.querySelector('.hero');
    if (!indicator || !hero) return;

    indicator.addEventListener('click', function () {
      const next = hero.nextElementSibling;
      if (next) {
        next.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

})();

/* ============================================================
   MAIN / GLOBAL BEHAVIOR (Vanilla JS, no dependencies)
   ============================================================
   Page-wide behaviors that don't belong to any single section:

   1. initPreloader()    -> hides the loading overlay once ready
   2. initScrollToTop()  -> shows/hides + wires the back-to-top button
   3. initFooterYear()   -> writes the current year into the footer

   Section-specific behavior (nav, hero, stats, testimonials, FAQ,
   contact form) stays in its own file — this file is intentionally
   only for things that apply to the whole page.
============================================================ */

(function () {
  'use strict';

  // The preloader needs to hide on 'load' (images/fonts settled),
  // not just DOMContentLoaded, so it's wired directly here rather
  // than inside the DOMContentLoaded handler below.
  window.addEventListener('load', initPreloader);

  document.addEventListener('DOMContentLoaded', function () {
    initScrollToTop();
    initFooterYear();
  });

  /* --------------------------------------------------------
     1. PAGE PRELOADER
     --------------------------------------------------------
     Waits for the 'load' event (fires once ALL page resources —
     images, fonts, stylesheets — have finished, unlike
     DOMContentLoaded which fires as soon as the HTML is parsed).
     A short setTimeout on top of that is purely cosmetic: it
     stops the spinner from flashing for an imperceptible instant
     on fast connections, which can look like a glitch rather
     than intentional loading feedback.
  -------------------------------------------------------- */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    setTimeout(function () {
      preloader.classList.add('is-hidden');
    }, 300);
  }

  /* --------------------------------------------------------
     2. SCROLL-TO-TOP BUTTON
     --------------------------------------------------------
     Shows the button once the user has scrolled past a
     threshold, hides it again near the top. Scroll listener
     uses { passive: true } for the same reason as navbar.js's
     sticky-header listener — it never calls preventDefault(),
     so the browser can optimize scroll performance around it.
  -------------------------------------------------------- */
  function initScrollToTop() {
    const btn = document.getElementById('scrollTopBtn');
    if (!btn) return;

    const SHOW_AFTER_PX = 400;

    function handleScroll() {
      if (window.scrollY > SHOW_AFTER_PX) {
        btn.classList.add('is-visible');
      } else {
        btn.classList.remove('is-visible');
      }
    }

    btn.addEventListener('click', function () {
      // scrollTo with behavior: 'smooth' respects the browser's
      // own prefers-reduced-motion handling for scrolling, same
      // as the CSS scroll-behavior: smooth rule in global.css.
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    handleScroll(); // run once in case the page loads already scrolled down
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  /* --------------------------------------------------------
     3. FOOTER YEAR
     --------------------------------------------------------
     Writes the current year into the footer's copyright line so
     it never goes stale — no need to remember to bump it every
     January.
  -------------------------------------------------------- */
  function initFooterYear() {
    const el = document.getElementById('footerYear');
    if (!el) return;
    el.textContent = new Date().getFullYear();
  }

})();

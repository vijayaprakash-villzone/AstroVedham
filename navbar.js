/* ============================================================
   NAVBAR BEHAVIOR (Vanilla JS, no dependencies)
   ============================================================
   Three independent features, each in its own function:

   1. initStickyScroll()   -> adds .is-scrolled to <header>
   2. initMobileMenu()     -> hamburger open/close + a11y
   3. initActiveLinkSpy()  -> highlights link for section in view

   Wrapped in an IIFE (function(){ ... })() so nothing here
   leaks into the global scope and clashes with other scripts
   already on the client's site.
============================================================ */

(function () {
  'use strict';

  // Run once the DOM is ready. Using DOMContentLoaded (not
  // window.onload) so we don't wait on images/fonts to finish
  // loading before the navbar becomes interactive.
  document.addEventListener('DOMContentLoaded', function () {
    initStickyScroll();
    initMobileMenu();
    initActiveLinkSpy();
  });

  /* --------------------------------------------------------
     1. STICKY SCROLL EFFECT
     --------------------------------------------------------
     Adds/removes a class instead of setting inline styles in
     JS. This keeps ALL visual decisions (colors, shadow,
     height) inside navbar.css where they belong — JS here only
     decides WHEN the state changes, never WHAT it looks like.

     Uses a scroll listener with { passive: true } so the
     browser knows this listener never calls
     preventDefault(), which lets it optimize scroll
     performance instead of waiting on our JS each frame.
  -------------------------------------------------------- */
  function initStickyScroll() {
    const header = document.getElementById('siteHeader');
    if (!header) return;

    const SCROLL_THRESHOLD = 10; // px scrolled before switching state

    function handleScroll() {
      if (window.scrollY > SCROLL_THRESHOLD) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    handleScroll(); // run once immediately in case page loads mid-scroll (e.g. anchor link)
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  /* --------------------------------------------------------
     2. MOBILE HAMBURGER MENU
     --------------------------------------------------------
     Responsibilities:
     - Toggle the menu open/closed on hamburger click
     - Keep aria-expanded in sync for screen readers
     - Close the menu when a link is clicked (so navigating
       doesn't leave the mobile menu awkwardly open)
     - Close the menu on outside click and on Escape key,
       which users expect from any overlay/panel
  -------------------------------------------------------- */
  function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    if (!toggle || !menu) return;

    function openMenu() {
      menu.classList.add('is-open');
      toggle.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
      menu.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    function isMenuOpen() {
      return menu.classList.contains('is-open');
    }

    toggle.addEventListener('click', function () {
      isMenuOpen() ? closeMenu() : openMenu();
    });

    // Close after clicking any nav link (mobile UX expectation)
    menu.querySelectorAll('.navbar__link').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Close when clicking outside the menu/toggle
    document.addEventListener('click', function (event) {
      const clickedInsideMenu = menu.contains(event.target);
      const clickedToggle = toggle.contains(event.target);
      if (isMenuOpen() && !clickedInsideMenu && !clickedToggle) {
        closeMenu();
      }
    });

    // Close on Escape key for keyboard users
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isMenuOpen()) {
        closeMenu();
        toggle.focus(); // return focus to the button that opened it
      }
    });

    // If the viewport is resized from mobile to desktop while
    // the menu is open, close it — prevents a stuck-open panel
    // hidden behind desktop layout.
    window.addEventListener('resize', function () {
      if (window.innerWidth > 768 && isMenuOpen()) {
        closeMenu();
      }
    });
  }

  /* --------------------------------------------------------
     3. ACTIVE LINK HIGHLIGHTING (scroll-spy)
     --------------------------------------------------------
     Uses IntersectionObserver instead of calculating scroll
     positions manually. This is the modern, performant
     approach: the browser tells us when a section enters/exits
     the viewport instead of us running math on every scroll
     event. Supported in all current browsers (Safari 12.1+,
     Chrome, Firefox, Edge).

     How it works:
     - We observe every <section> that has an id matching a
       nav link's href.
     - rootMargin shrinks the observed area to a horizontal
       strip near the top of the viewport, so a section is only
       considered "active" once it reaches roughly that band —
       this matches what users intuitively expect "currently
       viewing" to mean, rather than triggering the moment 1px
       of the next section appears at the bottom.
  -------------------------------------------------------- */
  function initActiveLinkSpy() {
    const links = Array.from(document.querySelectorAll('.navbar__link[data-link]'));
    if (links.length === 0) return;

    // Build a map of sectionId -> link element for O(1) lookup
    const linkMap = {};
    links.forEach(function (link) {
      const id = link.getAttribute('href').replace('#', '');
      linkMap[id] = link;
    });

    const sections = Object.keys(linkMap)
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean); // drop any ids that don't exist on the page

    if (sections.length === 0) return;

    function setActiveLink(id) {
      links.forEach(function (link) { link.classList.remove('is-active'); });
      const activeLink = linkMap[id];
      if (activeLink) activeLink.classList.add('is-active');
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        // Treat the "active" zone as a horizontal band roughly
        // in the upper third of the viewport, ignoring the rest.
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
      }
    );

    sections.forEach(function (section) { observer.observe(section); });
  }

})();

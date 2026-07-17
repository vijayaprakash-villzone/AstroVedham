/* ============================================================
   TESTIMONIALS AUTO SLIDER (Vanilla JS, no dependencies)
============================================================ */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initTestimonialSlider();
  });

  function initTestimonialSlider() {
    const root = document.getElementById('testimonialSlider');
    if (!root) return;

    const viewport = root.querySelector('.slider__viewport');
    const track = root.querySelector('.slider__track');
    const slides = Array.from(track.children);
    const prevBtn = root.querySelector('.slider__arrow--prev');
    const nextBtn = root.querySelector('.slider__arrow--next');
    const dotsContainer = root.querySelector('.slider__dots');
    const totalSlides = slides.length;

    if (totalSlides === 0) return;

    const AUTOPLAY_DELAY = 5000; // ms between automatic slide changes
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let slidesPerView = getSlidesPerView();
    let currentIndex = 0;
    let autoplayTimer = null;

    /* ----------------------------------------------------
       RESPONSIVE SLIDES-PER-VIEW
    ---------------------------------------------------- */
    function getSlidesPerView() {
      const width = window.innerWidth;
      if (width <= 640) return 1;
      if (width <= 1024) return 2;
      return 3;
    }

    /* ----------------------------------------------------
       LAYOUT: size each slide and rebuild dots
    ---------------------------------------------------- */
    function layout() {
      slidesPerView = getSlidesPerView();
      const widthPercent = 100 / slidesPerView;

      slides.forEach(function (slide) {
        slide.style.width = widthPercent + '%';
      });

      // Maximum valid index so the last group of slides never
      // scrolls past the end, leaving blank space in the viewport.
      const maxIndex = Math.max(0, totalSlides - slidesPerView);
      if (currentIndex > maxIndex) currentIndex = maxIndex;

      buildDots();
      goTo(currentIndex, false);
    }

    /* ----------------------------------------------------
       DOTS
    ---------------------------------------------------- */
    function buildDots() {
      dotsContainer.innerHTML = '';
      const maxIndex = Math.max(0, totalSlides - slidesPerView);

      for (let i = 0; i <= maxIndex; i++) {
        const dot = document.createElement('button');
        dot.className = 'slider__dot';
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        dot.addEventListener('click', function () {
          goTo(i);
          resetAutoplay();
        });
        dotsContainer.appendChild(dot);
      }
    }

    function updateDots() {
      Array.from(dotsContainer.children).forEach(function (dot, i) {
        dot.setAttribute('aria-current', i === currentIndex ? 'true' : 'false');
      });
    }

    /* ----------------------------------------------------
       MOVEMENT
    ---------------------------------------------------- */
    function goTo(index, animate) {
      const maxIndex = Math.max(0, totalSlides - slidesPerView);
      currentIndex = Math.min(Math.max(index, 0), maxIndex);

      const offsetPercent = currentIndex * (100 / slidesPerView);

      if (animate === false) {
        track.style.transition = 'none';
        track.style.transform = 'translateX(-' + offsetPercent + '%)';
        // Force reflow so the transition is re-enabled AFTER the
        // instant jump above, rather than animating the jump itself.
        void track.offsetHeight;
        track.style.transition = '';
      } else {
        track.style.transform = 'translateX(-' + offsetPercent + '%)';
      }

      updateDots();
    }

    function next() {
      const maxIndex = Math.max(0, totalSlides - slidesPerView);
      // Wrap back to the start once past the last valid position
      goTo(currentIndex >= maxIndex ? 0 : currentIndex + 1);
    }

    function prev() {
      const maxIndex = Math.max(0, totalSlides - slidesPerView);
      goTo(currentIndex <= 0 ? maxIndex : currentIndex - 1);
    }

    /* ----------------------------------------------------
       AUTOPLAY
    ---------------------------------------------------- */
    function startAutoplay() {
      if (prefersReducedMotion) return;
      stopAutoplay();
      autoplayTimer = setInterval(next, AUTOPLAY_DELAY);
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    function resetAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    /* ----------------------------------------------------
       EVENT WIRING
    ---------------------------------------------------- */
    nextBtn.addEventListener('click', function () {
      next();
      resetAutoplay();
    });

    prevBtn.addEventListener('click', function () {
      prev();
      resetAutoplay();
    });

    // Pause on hover and on keyboard focus (so a user tabbing
    // through the dots/arrows doesn't have the track slide out
    // from under them mid-interaction).
    root.addEventListener('mouseenter', stopAutoplay);
    root.addEventListener('mouseleave', startAutoplay);
    root.addEventListener('focusin', stopAutoplay);
    root.addEventListener('focusout', startAutoplay);

    // Left/Right arrow keys move the slider when it (or any
    // control inside it) has focus.
    root.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight') {
        next();
        resetAutoplay();
      } else if (event.key === 'ArrowLeft') {
        prev();
        resetAutoplay();
      }
    });

    // Recompute slides-per-view, slide widths, and dot count
    // whenever the viewport is resized (e.g. rotating a tablet).
    let resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layout, 150); // debounced so it doesn't run on every pixel of a drag-resize
    });

    /* ----------------------------------------------------
       INIT
    ---------------------------------------------------- */
    layout();
    startAutoplay();
  }

})();

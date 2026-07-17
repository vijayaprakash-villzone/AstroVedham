/* ============================================================
   FAQ ACCORDION BEHAVIOR (Vanilla JS, no dependencies)
   ============================================================
   Toggles one accordion item open/closed per click. The actual
   open/close ANIMATION is pure CSS (grid-template-rows — see
   faq.css section 5); this file only flips the state that CSS
   reacts to: aria-expanded on the button and .is-open on the
   item. JS never touches height, transform, or any visual
   property directly.
============================================================ */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initAccordion();
  });

  function initAccordion() {
    const accordion = document.getElementById('faqAccordion');
    if (!accordion) return;

    // Set to false if you want multiple FAQ answers open at once
    // instead of the classic "only one open at a time" behavior.
    const SINGLE_OPEN_MODE = true;

    const items = Array.from(accordion.querySelectorAll('.accordion-item'));

    function closeItem(item) {
      const trigger = item.querySelector('.accordion-trigger');
      item.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
    }

    function openItem(item) {
      const trigger = item.querySelector('.accordion-trigger');
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }

    items.forEach(function (item) {
      const trigger = item.querySelector('.accordion-trigger');

      trigger.addEventListener('click', function () {
        const isOpen = item.classList.contains('is-open');

        if (SINGLE_OPEN_MODE) {
          // Close every other item before opening this one, so
          // only one answer is ever visible at a time.
          items.forEach(function (other) {
            if (other !== item) closeItem(other);
          });
        }

        isOpen ? closeItem(item) : openItem(item);
      });
    });
  }

})();

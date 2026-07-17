/* ============================================================
   CONTACT FORM BEHAVIOR (Vanilla JS, no dependencies)
   ============================================================
   Handles client-side validation and submit feedback only.

   IMPORTANT: This does NOT send the form anywhere. There is no
   backend in a plain HTML/CSS/JS project by default, so this
   file simulates a successful submission after validation
   passes. Before going to production, replace the body of
   submitForm() (marked clearly below) with a real fetch() call
   to your backend endpoint, or point the <form> at a service
   like Formspree/Getform and remove the preventDefault() call
   so it posts normally.
============================================================ */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initContactForm();
  });

  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const statusEl = document.getElementById('contactFormStatus');
    const submitBtn = form.querySelector('.contact-form__submit');

    // Field name -> human-readable label, used in error messages
    const fields = {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      message: 'Message'
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault(); // remove this line once wired to a real backend that should handle the actual page submit

      const errors = validate();

      if (Object.keys(errors).length > 0) {
        showErrors(errors);
        showStatus('Please fix the highlighted fields and try again.', 'error');
        return;
      }

      clearErrors();
      submitForm();
    });

    /* ----------------------------------------------------
       VALIDATION
       ----------------------------------------------------
       Returns an object mapping field name -> error message
       for every field that fails, empty object if the form is
       valid. Kept intentionally simple (required + a basic
       email pattern) — extend per-field rules here as needed.
    ---------------------------------------------------- */
    function validate() {
      const errors = {};
      const data = new FormData(form);

      const name = (data.get('name') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const message = (data.get('message') || '').toString().trim();

      if (name.length < 2) {
        errors.name = 'Please enter your full name.';
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        errors.email = 'Please enter a valid email address.';
      }

      if (message.length < 10) {
        errors.message = 'Please enter a message of at least 10 characters.';
      }

      // Phone is optional in this form, so it's intentionally
      // not validated here — add a check if you make it required.

      return errors;
    }

    function showErrors(errors) {
      clearErrors();
      Object.keys(fields).forEach(function (name) {
        const fieldWrapper = form.querySelector('[data-field="' + name + '"]');
        if (!fieldWrapper) return;

        if (errors[name]) {
          fieldWrapper.classList.add('has-error');
          const errorEl = fieldWrapper.querySelector('.form-field__error');
          if (errorEl) errorEl.textContent = errors[name];
        }
      });

      // Move focus to the first invalid field so keyboard and
      // screen reader users land directly on what to fix.
      const firstErrorField = form.querySelector('.has-error input, .has-error textarea');
      if (firstErrorField) firstErrorField.focus();
    }

    function clearErrors() {
      form.querySelectorAll('.form-field.has-error').forEach(function (el) {
        el.classList.remove('has-error');
      });
    }

    function showStatus(message, type) {
      statusEl.textContent = message;
      statusEl.className = 'contact-form__status is-' + type; // 'success' or 'error'
    }

    /* ----------------------------------------------------
       SUBMIT
       ----------------------------------------------------
       *** REPLACE THIS BLOCK WITH YOUR REAL BACKEND CALL ***
       Example using fetch() against your own API:

         submitBtn.disabled = true;
         fetch('/api/contact', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify(Object.fromEntries(new FormData(form)))
         })
           .then(function (res) {
             if (!res.ok) throw new Error('Request failed');
             showStatus("Thanks! We'll be in touch shortly.", 'success');
             form.reset();
           })
           .catch(function () {
             showStatus('Something went wrong. Please try again.', 'error');
           })
           .finally(function () {
             submitBtn.disabled = false;
           });

       The setTimeout below is ONLY a placeholder so the demo has
       visible feedback — delete it once the real call above is
       in place.
    ---------------------------------------------------- */
    function submitForm() {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      setTimeout(function () {
        showStatus("Thanks! We've received your message and will be in touch shortly.", 'success');
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }, 900);
    }
  }

})();

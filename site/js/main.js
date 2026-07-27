/* ==========================================================================
   BIIM SITE — shared behavior. Vanilla JS, no dependencies, no storage.
   Progressive enhancement only: every page renders and reads correctly
   with this file absent.
   ========================================================================== */
(function () {
  "use strict";

  var CONFIG = window.BIIM_CONFIG || {};

  function isPlaceholder(value) {
    return !value || /^\[BRACKETED/i.test(value);
  }

  /* ---- Mobile nav toggle ---- */
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      siteNav.classList.toggle("is-open");
    });
  }

  /* ---- Hydrate contact-email placeholders once CONFIG is filled in ---- */
  document.querySelectorAll("[data-contact-email]").forEach(function (el) {
    if (!isPlaceholder(CONFIG.CONTACT_EMAIL)) {
      el.textContent = CONFIG.CONTACT_EMAIL;
      if (el.tagName === "A") {
        el.setAttribute("href", "mailto:" + CONFIG.CONTACT_EMAIL);
      }
    }
  });

  /* ---- Point "Enroll Now" CTAs at ENROLLMENT_URL if it's been changed ---- */
  if (!isPlaceholder(CONFIG.ENROLLMENT_URL)) {
    document.querySelectorAll("[data-enrollment-url]").forEach(function (el) {
      el.setAttribute("href", CONFIG.ENROLLMENT_URL);
    });
  }

  /* ---- Generic webhook-backed form handler ---- */
  function wireForm(formId, statusId, extraFields) {
    var form = document.getElementById(formId);
    var statusEl = document.getElementById(statusId);
    if (!form || !statusEl) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (isPlaceholder(CONFIG.WEBHOOK_URL)) {
        statusEl.textContent =
          "This form isn't connected yet — set WEBHOOK_URL in js/config.js.";
        statusEl.className = "form-status form-status--error";
        return;
      }

      var formData = new FormData(form);
      var payload = { formType: (extraFields && extraFields.formType) || "inquiry" };
      formData.forEach(function (value, key) {
        payload[key] = value;
      });

      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      statusEl.textContent = "Sending…";
      statusEl.className = "form-status";

      fetch(CONFIG.WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Request failed with status " + response.status);
          statusEl.textContent =
            "Thank you — we've received your submission and will be in touch soon.";
          statusEl.className = "form-status form-status--success";
          form.reset();
        })
        .catch(function () {
          statusEl.textContent =
            "Something went wrong sending this. Please try again, or email us directly.";
          statusEl.className = "form-status form-status--error";
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  }

  wireForm("enrollForm", "enrollStatus", { formType: "enrollment_inquiry" });
  wireForm("newsletterForm", "newsletterStatus", { formType: "newsletter_signup" });
  wireForm("newsletterFormFooter", "newsletterStatusFooter", { formType: "newsletter_signup" });
})();

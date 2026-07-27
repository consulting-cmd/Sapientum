/* ==========================================================================
   BIIM SITE CONFIGURATION
   Loaded before js/main.js on every page. Fill these three constants in
   with real values before launch — everything else on the site reads
   from here, so this is the only file you should need to touch.
   ========================================================================== */
window.BIIM_CONFIG = {
  // Endpoint the Enroll/Contact form and newsletter signup POST JSON to.
  // e.g. a Zapier/Make "Catch Hook" URL, a Formspree endpoint, or your
  // own serverless function. Each submission is sent as:
  //   { formType, name, email, program, message, ... }
  WEBHOOK_URL: "[BRACKETED: ENROLLMENT_WEBHOOK_URL — e.g. https://hooks.zapier.com/hooks/catch/XXXXXXX/XXXXXXX/]",

  // Where "Enroll Now" buttons ultimately send prospective students.
  // Defaults to this site's own Enroll/Contact page; point it at an
  // external registration system or LMS checkout if you use one instead.
  ENROLLMENT_URL: "/enroll/",

  // Primary admissions/contact email. Populates the footer, the About
  // page, and the Enroll page automatically once set.
  CONTACT_EMAIL: "[BRACKETED: CONTACT_EMAIL — e.g. admissions@biim.education]",
};

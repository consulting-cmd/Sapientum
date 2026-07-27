# BIIM Site — Placeholders to Fill In Before Launch

Every `[BRACKETED: ...]` string in `/site` marks something that needs a real
value before this goes live. This file is a consolidated checklist so
nothing gets missed. Search the codebase for `[BRACKETED` to find every
instance in context.

## 1. Configuration (`js/config.js`) — do this first

- `WEBHOOK_URL` — endpoint the Enroll form and newsletter signups POST to
  (Zapier/Make catch hook, Formspree, or your own function).
- `ENROLLMENT_URL` — where "Enroll Now" buttons should send students.
  Defaults to `/enroll/`; change only if you use an external registration
  system or LMS checkout.
- `CONTACT_EMAIL` — primary admissions email. Once set, it automatically
  populates the footer, About page, and Enroll page (via `js/main.js`).

## 2. Legal / Compliance

- New York State Education Department authorization statement and
  license/registration number (appears in the home hero, Why BIIM section,
  About page, and every page footer).
- Full mailing address (footer, About, Enroll).
- Phone number (footer, Enroll).
- Privacy Policy body copy (`privacy/index.html`) — reviewed by counsel.
- Terms of Use body copy (`terms/index.html`) — reviewed by counsel,
  including refund/cancellation policy and certificate-issuance terms.
- Social links: LinkedIn, Instagram, Facebook URLs (footer, every page).

## 3. Founder / About

- Founder headshot for Nakel Nikiema (`about/index.html`).
- Founder bio copy (background, motivation for founding BIIM, credentials).
- BIIM founding year, headquarters address.

## 4. Instructors (one per program detail page)

- Headshot, name, title/credentials, and 2–3 sentence bio for the
  instructor of each of the 4 programs:
  - `programs/decision-intelligence/index.html`
  - `programs/leadership-intelligence/index.html`
  - `programs/self-hypnosis-for-leaders/index.html`
  - `programs/nlp/index.html`

## 5. Pricing & Logistics (every program detail page + home)

- Price per program (or payment plan details).
- Recommended completion duration (e.g. "6–8 weeks") — draft estimates
  are noted in each program's "Program at a Glance" box based on total
  lesson hours; confirm or adjust.
- Access window (e.g. "12 months from enrollment").
- Any optional live/cohort component, if you add one to the self-paced core.

## 6. Testimonials (`index.html` home page)

- 3 testimonial quotes, names, titles/companies, and photos.

## 7. Images (see `assets/images/README.md` for the full shot list)

- Favicon (`assets/images/favicon.ico`), referenced by every page.
- Open Graph share images per page (`og-home.jpg`, `og-programs.jpg`,
  `og-about.jpg`, `og-enroll.jpg`, and one per program).
- Hero visual, certificate mockup, testimonial headshots, founder headshot,
  4 instructor headshots.

## 8. Canonical URLs & OG URLs

- Every page has `<link rel="canonical">` and `og:url` set to
  `[BRACKETED: https://www.biim.education/...]`. Replace with the real
  production domain across all pages once it's finalized.

## 9. Stats

- Home page stat strip: "`[BRACKETED]` Professionals Trained" — replace
  with a real (or reasonably conservative) number once available.

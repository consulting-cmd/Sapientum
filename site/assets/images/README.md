# Image Assets Needed

Drop real files into this folder using the filenames below — every page
already references these paths, so no HTML changes are needed once the
files exist.

| Filename | Used on | Notes |
|---|---|---|
| `favicon.ico` | every page | 32×32 or 48×48 |
| `og-home.jpg` | Home | 1200×630, Open Graph share image |
| `og-programs.jpg` | Programs catalog | 1200×630 |
| `og-about.jpg` | About | 1200×630 |
| `og-enroll.jpg` | Enroll/Contact | 1200×630 |
| `og-decision-intelligence.jpg` | Decision Intelligence detail | 1200×630 |
| `og-leadership-intelligence.jpg` | Leadership Intelligence detail | 1200×630 |
| `og-self-hypnosis.jpg` | Self-Hypnosis for Leaders detail | 1200×630 |
| `og-nlp.jpg` | NLP detail | 1200×630 |
| `hero-home.jpg` (optional) | Home hero visual | Professional reviewing certificate / studying online |
| `certificate-mockup.jpg` (optional) | Home "What You Earn" | Photo or mockup of the printed certificate |
| `founder-nakel-nikiema.jpg` | About page | Founder headshot, square crop |
| `instructor-decision-intelligence.jpg` | Decision Intelligence detail | Instructor headshot, square crop |
| `instructor-leadership-intelligence.jpg` | Leadership Intelligence detail | Instructor headshot, square crop |
| `instructor-self-hypnosis.jpg` | Self-Hypnosis for Leaders detail | Instructor headshot, square crop |
| `instructor-nlp.jpg` | NLP detail | Instructor headshot, square crop |
| `testimonial-1.jpg`, `testimonial-2.jpg`, `testimonial-3.jpg` | Home testimonials | Small square headshots, ~88×88 |

Currently, dashed placeholder boxes with descriptive text stand in for
all of these on every page (see `.hero-visual-figure`, `.headshot-placeholder`,
and `.avatar-placeholder` in `css/styles.css`) so the site renders cleanly
with correct layout and alt-text-equivalent labeling before real photography
is available. Once you add a real file, swap the corresponding placeholder
`<div>` for an `<img src="/assets/images/FILENAME.jpg" alt="...">` with
a descriptive `alt` attribute.

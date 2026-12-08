/**
 * The hero's copy, taken verbatim from the client's page content (section 1).
 *
 * NOTE ON NUMBERS — 4.8★, 15+ years and years of experience match the rest of the
 * site and the MedicalClinic structured data in index.html. Earlier design
 * briefs proposed different figures (4.9★, 5000+ clients, 12+ years); they
 * are not used, because a hero contradicting the page's own aggregateRating
 * is both a trust problem and an SEO one.
 */

export const EYEBROW = "Kovilambakkam's Hair & Scalp Specialists"

/* Headline split per line so each reveals on its own beat. */
export const HEADLINE = [
  [{ t: "Kovilambakkam's" }],
  [{ t: 'Trusted' }, { t: 'Hair Fall', accent: true }],
  [{ t: 'Treatment Clinic' }],
]

/* Pipe-separated credentials line under the headline. */
export const SUBHEAD = [
  'Expert Hair Specialists in Kovilambakkam',
  '4.8★ Google Rated',
  '15+ Years of Proven Results',
]

export const LEDE =
  'Hair fall or thinning hair? Get expert diagnosis and personalized treatment from Advanced hair specialists.'

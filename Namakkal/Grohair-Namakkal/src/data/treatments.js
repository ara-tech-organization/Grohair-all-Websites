// Dynamically pick up every image dropped into src/assets/treatments
// and match it to a treatment by slug. The metadata table below describes
// each known treatment; any unmatched image is automatically added to the
// list with a tasteful default so the UI always renders gracefully.
const localImages = import.meta.glob(
  '../assets/treatments/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, query: '?url', import: 'default' }
)

const localImageBySlug = Object.fromEntries(
  Object.entries(localImages).map(([path, url]) => {
    const file = path.split('/').pop() || ''
    const slug = file.replace(/\.[^.]+$/, '').toLowerCase()
    return [slug, url]
  })
)

const titleCase = (slug) =>
  slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

const treatmentMeta = {
  prp: {
    title: 'Hair PRP',
    category: 'Hair',
    icon: 'Droplets',
    short:
      'Platelet-rich plasma therapy that revives dormant follicles for visibly thicker hair.',
    benefits: ['Reduces shedding', 'Stimulates new growth', 'Strengthens roots'],
    sessions: '4–6 sessions',
  },
  'skin-rejuvenation': {
    title: 'Skin Rejuvenation Therapy',
    category: 'Skin',
    icon: 'Sparkles',
    short:
      'A natural skin rejuvenation therapy that restores glow, firmness and even tone.',
    benefits: ['Skin brightening', 'Plump texture', 'Reduces dullness'],
    sessions: '3–6 sessions',
  },
  hydrafacial: {
    title: 'HydraFacial',
    category: 'Skin',
    icon: 'Waves',
    short:
      'A signature multi-step facial that cleanses, exfoliates and infuses radiant skin.',
    benefits: ['Instant glow', 'Deep hydration', 'No downtime'],
    sessions: 'Single session',
  },
  'skin-peels': {
    title: 'Chemical Peels',
    category: 'Skin',
    icon: 'Leaf',
    short:
      'Refines tone and texture by gently resurfacing dull and pigmented skin layers.',
    benefits: ['Even skin tone', 'Reduces pigmentation', 'Smoother texture'],
    sessions: '3–6 sessions',
  },
  cosmelanpeel: {
    title: 'Cosmelan Peel',
    category: 'Skin',
    icon: 'Sun',
    short:
      'A premium depigmenting protocol designed for melasma and stubborn pigmentation.',
    benefits: ['Targets melasma', 'Visible brightening', 'Long-lasting'],
    sessions: '1 application + maintenance',
  },
  'lip-micropigmentation': {
    title: 'Lip Micropigmentation',
    category: 'Aesthetic',
    icon: 'Heart',
    short:
      'Semi-permanent pigment artistry that restores natural lip color and definition.',
    benefits: ['Natural-looking tint', 'Long-lasting', 'Defined lip line'],
    sessions: '1–2 sessions',
  },
  microblading: {
    title: 'Microblading',
    category: 'Aesthetic',
    icon: 'PenTool',
    short:
      'Hair-stroke brow artistry that creates beautifully defined, natural eyebrows.',
    benefits: ['Defined brows', 'Natural strokes', 'Semi-permanent'],
    sessions: '1–2 sessions',
  },
  'eyelash-extensions': {
    title: 'Eyelash Extensions',
    category: 'Aesthetic',
    icon: 'Eye',
    short:
      'Premium lash extensions for fuller, longer lashes with effortless elegance.',
    benefits: ['Fuller lashes', 'Lightweight', 'Customisable look'],
    sessions: 'Single session',
  },
  'facial-volume-restoration': {
    title: 'Facial Volume Restoration Consultation',
    category: 'Aesthetic',
    icon: 'Sparkle',
    short:
      'A doctor-led consultation on softly restoring facial volume and contour.',
    benefits: ['Subtle volume', 'Natural finish', 'Quick recovery'],
    sessions: 'Single session',
  },
  'wellness-iv': {
    title: 'Wellness IV Therapy',
    category: 'Wellness',
    icon: 'Sparkle',
    short:
      'An IV antioxidant and nutrient therapy that supports cellular health and overall vitality.',
    benefits: ['Antioxidant support', 'Detoxifying', 'Everyday vitality'],
    sessions: '6–10 sessions',
  },
  regenpro9: {
    title: 'Regen Pro 9',
    category: 'Hair',
    icon: 'Atom',
    short:
      'A next-generation regenerative hair therapy formulated with nine bio-actives.',
    benefits: ['Advanced bio-actives', 'Fortifies thinning hair', 'Visible density'],
    sessions: '6 sessions',
  },
  'stem-x-pro': {
    title: 'Stem-X Pro',
    category: 'Hair',
    icon: 'Atom',
    short:
      'A regenerative scalp protocol that nurtures follicles using stem-cell-derived actives.',
    benefits: ['Cellular renewal', 'Strengthens roots', 'Boosts density'],
    sessions: '4–6 sessions',
  },
  mesotherapy: {
    title: 'Mesotherapy',
    category: 'Hair',
    icon: 'Syringe',
    short:
      'Micro-injections of vitamins and bio-actives delivered straight to the scalp.',
    benefits: ['Targeted nutrition', 'Reduces hair fall', 'Promotes growth'],
    sessions: '6 sessions',
  },
  'diode-laser': {
    title: 'Diode Laser Hair Reduction',
    category: 'Skin',
    icon: 'Zap',
    short:
      'Gold-standard diode laser for safe, lasting reduction of unwanted hair.',
    benefits: ['Long-lasting smoothness', 'Safe for all skin', 'Minimal discomfort'],
    sessions: '6–8 sessions',
  },
  'nd-yag-laser': {
    title: 'Nd:YAG Laser',
    category: 'Skin',
    icon: 'Zap',
    short:
      'Specialised laser for pigmentation, tattoo removal and deeper skin concerns.',
    benefits: ['Pigment correction', 'Deep penetration', 'Safe for darker skin'],
    sessions: '4–8 sessions',
  },
  'q-switched-lasers': {
    title: 'Q-Switched Laser',
    category: 'Skin',
    icon: 'Zap',
    short:
      'Precision Q-switched laser for tattoo removal and stubborn pigmentation.',
    benefits: ['Tattoo removal', 'Pigment fading', 'Even tone'],
    sessions: 'Custom plan',
  },
  'rf-facials': {
    title: 'RF Facials',
    category: 'Skin',
    icon: 'Flower2',
    short:
      'Radiofrequency facials that gently lift, tighten and refresh tired skin.',
    benefits: ['Visible tightening', 'Boosts collagen', 'No downtime'],
    sessions: '4–6 sessions',
  },
  microdermabrasion: {
    title: 'Microdermabrasion',
    category: 'Skin',
    icon: 'CircleDot',
    short:
      'Mechanical exfoliation that polishes the skin and refines surface texture.',
    benefits: ['Smoother texture', 'Refines pores', 'Instant glow'],
    sessions: '3–6 sessions',
  },
  'wart-removal': {
    title: 'Wart Removal',
    category: 'Skin',
    icon: 'Sparkle',
    short:
      'Safe, in-clinic removal of warts and benign skin growths with minimal scarring.',
    benefits: ['Quick procedure', 'Minimal scarring', 'Permanent removal'],
    sessions: 'Single session',
  },
  smp: {
    title: 'Scalp Micropigmentation',
    category: 'Hair',
    icon: 'Hexagon',
    short:
      'A precision pigment technique that mimics hair follicles for a fuller scalp look.',
    benefits: ['Realistic finish', 'Long-lasting', 'No downtime'],
    sessions: '2–3 sessions',
  },
  olt: {
    title: 'Organic Light Therapy',
    category: 'Hair',
    icon: 'Sun',
    short:
      'Low-level light therapy that energises follicles and supports healthier hair growth.',
    benefits: ['Painless', 'Boosts circulation', 'Strengthens hair'],
    sessions: 'Custom plan',
  },
  'basic-hair-transplant-fue': {
    title: 'FUE Hair Transplant',
    category: 'Hair',
    icon: 'Scissors',
    short:
      'Follicular Unit Extraction performed with surgical precision for natural-looking results.',
    benefits: ['Permanent results', 'Natural hairline', 'Minimal scarring'],
    sessions: 'Single procedure',
  },
  'basic-thin-poly': {
    title: 'Thin-Poly Hair System',
    category: 'Hair',
    icon: 'Layers',
    short:
      'An ultra-thin polymer hair system that delivers a seamless, natural appearance.',
    benefits: ['Undetectable', 'Comfortable', 'Custom-fitted'],
    sessions: 'Custom fitting',
  },
  'beard-transplant': {
    title: 'Beard Transplant',
    category: 'Hair',
    icon: 'Scissors',
    short:
      'Sculpts a fuller, well-defined beard using precise follicle transplantation.',
    benefits: ['Natural density', 'Permanent', 'Customised design'],
    sessions: 'Single procedure',
  },
  'eyebrow-transplant': {
    title: 'Eyebrow Transplant',
    category: 'Hair',
    icon: 'Scissors',
    short:
      'Restores fuller, naturally shaped eyebrows using meticulous follicle transplantation.',
    benefits: ['Natural shape', 'Permanent', 'Sculpted look'],
    sessions: 'Single procedure',
  },
  'moustache-transplant': {
    title: 'Moustache Transplant',
    category: 'Hair',
    icon: 'Scissors',
    short:
      'A precision transplant that restores moustache density and definition.',
    benefits: ['Natural growth', 'Permanent', 'Sculpted style'],
    sessions: 'Single procedure',
  },
  'hair-extension': {
    title: 'Hair Extensions',
    category: 'Hair',
    icon: 'Waves',
    short:
      'Premium extensions to add length, volume and confidence — instantly.',
    benefits: ['Instant volume', 'Custom blend', 'Reusable'],
    sessions: 'Single fitting',
  },
  'full-lace': {
    title: 'Full Lace Hair System',
    category: 'Hair',
    icon: 'Layers',
    short:
      'A premium lace-base hair system designed for natural styling and comfort.',
    benefits: ['Natural hairline', 'Breathable', 'Versatile styling'],
    sessions: 'Custom fitting',
  },
  'men-full-cap': {
    title: 'Mens Full-Cap System',
    category: 'Hair',
    icon: 'Layers',
    short:
      'A complete, custom-crafted hair system for men seeking instant, premium coverage.',
    benefits: ['Full coverage', 'Custom-matched', 'Confidence boost'],
    sessions: 'Custom fitting',
  },
  'women-full-cap': {
    title: 'Womens Full-Cap System',
    category: 'Hair',
    icon: 'Layers',
    short:
      'A bespoke, premium hair system for women — soft, natural and beautifully styled.',
    benefits: ['Premium hair', 'Realistic look', 'Custom design'],
    sessions: 'Custom fitting',
  },
  'celebrity-choice': {
    title: 'Celebrity Choice System',
    category: 'Hair',
    icon: 'Crown',
    short:
      'Our most-loved premium system, designed for those who demand the very best.',
    benefits: ['Top-tier hair', 'Invisible base', 'Personalised'],
    sessions: 'Custom fitting',
  },
}

const fallbackForSlug = (slug) => ({
  title: titleCase(slug),
  category: 'Aesthetic',
  icon: 'Sparkles',
  short: 'A premium clinical treatment delivered with senior-doctor oversight.',
  benefits: ['Doctor-led', 'Premium care'],
  sessions: 'Custom plan',
})

const omitSlugs = new Set(['hero', 'philosophy'])

const slugs = Object.keys(localImageBySlug).filter((s) => !omitSlugs.has(s))

const orderedSlugs = [
  ...Object.keys(treatmentMeta).filter((s) => slugs.includes(s)),
  ...slugs.filter((s) => !treatmentMeta[s]),
]

export const treatments = orderedSlugs.map((slug) => {
  const meta = treatmentMeta[slug] || fallbackForSlug(slug)
  return {
    slug,
    image: localImageBySlug[slug],
    ...meta,
  }
})

export const treatmentCategories = ['All', 'Hair', 'Skin', 'Aesthetic', 'Wellness']

export const featuredTreatments = (() => {
  const preferred = [
    'prp',
    'hydrafacial',
    'regenpro9',
    'wellness-iv',
    'lip-micropigmentation',
    'diode-laser',
  ]
  const picks = preferred
    .map((s) => treatments.find((t) => t.slug === s))
    .filter(Boolean)
  if (picks.length >= 6) return picks.slice(0, 6)
  const extras = treatments.filter((t) => !picks.includes(t)).slice(0, 6 - picks.length)
  return [...picks, ...extras]
})()

export const heroLocalImage = localImageBySlug.hero
export const philosophyLocalImage = localImageBySlug.philosophy

export default treatments

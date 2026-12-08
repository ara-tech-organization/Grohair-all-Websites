import { treatments as allTreatments } from './treatments'

// All clinic contact details are real.
export const clinicInfo = {
  name: 'Advanced GroHair & GloSkin',
  fullName: 'Advanced GroHair & GloSkin — Nellore',
  tagline: 'Hair & Skin Clinic',
  address:
    '1st Floor, Kay Kay Square, Opposite iStation, Mini Bypass Road, Nellore, Andhra Pradesh 524003',
  addressShort: 'Mini Bypass Road, Nellore, AP 524003',
  phone: '+91 74472 56789',
  phoneTel: '+917447256789',
  email: 'nellore@adgrohair.com',
  mapsQuery:
    '1st Floor, Kay Kay Square, Mini Bypass Road, Nellore, Andhra Pradesh 524003',
  // Direct Google Maps embed of "Advanced GroHair & GloSkin - Nellore".
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3496.66111675758!2d79.97508247510291!3d14.430833786035643!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4cf320d5a6eecd%3A0x85dc3b2198e6b3e8!2sAdvanced%20GroHair%20%26%20GloSkin%20-Nellore!5e1!3m2!1sen!2sin!4v1778149399024!5m2!1sen!2sin',
  // Click-through to open the listing in Google Maps.
  mapsLinkUrl:
    'https://www.google.com/maps/place/Advanced+GroHair+%26+GloSkin+-Nellore/@14.4308338,79.9750825,17z/data=!4m6!3m5!1s0x3a4cf320d5a6eecd:0x85dc3b2198e6b3e8',
  hours: [
    { day: 'Monday – Saturday', time: '10:00 AM – 8:00 PM' },
    { day: 'Sunday', time: 'By appointment' },
  ],
  socials: [
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/adgrohairclinicnellore/',
      icon: 'Instagram',
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/p/Advanced-GroHair-Clinic-Nellore-61552540312852/',
      icon: 'Facebook',
    },
  ],
  // Sister clinic — Glo Skin Clinic Thrissur — kept here so the footer
  // can optionally link to it without cluttering the primary social row.
  sisterClinic: {
    name: 'Glo Skin Clinic Thrissur',
    instagram: 'https://www.instagram.com/adgloskinclinicthrissur/',
    facebook: 'https://www.facebook.com/profile.php?id=61553413855779',
  },
}

export const highlights = [
  {
    icon: 'Stethoscope',
    title: 'Doctor-Led Care',
    description: 'Consultations, plans and procedures are overseen by qualified specialists.',
  },
  {
    icon: 'Microscope',
    title: 'Modern Technology',
    description: 'Clinical-grade devices and protocols delivered in a calm, hygienic setting.',
  },
  {
    icon: 'Sparkles',
    title: 'Personalised Plans',
    description: 'Treatments designed around your skin, your hair and your lifestyle.',
  },
  {
    icon: 'HeartHandshake',
    title: 'Private & Considerate',
    description: 'A discreet clinic experience built around comfort and confidence.',
  },
]

export const whyChooseUs = [
  {
    icon: 'Stethoscope',
    title: 'Doctor-Led Consultations',
    description: 'Every plan is reviewed and supervised by qualified specialists — never delegated.',
  },
  {
    icon: 'Sparkles',
    title: 'Personalised Treatment Plans',
    description: 'Protocols are tailored to your concern, your skin and your goals.',
  },
  {
    icon: 'FlaskConical',
    title: 'Clinical-Grade Protocols',
    description: 'Procedures grounded in modern dermatology, not seasonal trends.',
  },
  {
    icon: 'Lock',
    title: 'Privacy First',
    description: 'Your visit, your data and your photos remain completely confidential.',
  },
  {
    icon: 'Clock',
    title: 'Designed Around You',
    description: 'Treatments and follow-ups planned to fit comfortably into your schedule.',
  },
  {
    icon: 'Gem',
    title: 'Considered Aftercare',
    description: 'Clear post-care guidance and dedicated support throughout your journey.',
  },
]

const findImage = (slug, fallback) =>
  allTreatments.find((t) => t.slug === slug)?.image || fallback

// Treatment spotlight gallery — names a category and a representative
// treatment, without making any specific outcome or duration claim.
export const treatmentSpotlight = [
  {
    title: 'Hair Restoration',
    treatment: 'Hair PRP · Regen Pro 9',
    image: findImage(
      'prp',
      'https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=900&q=80'
    ),
  },
  {
    title: 'Skin Refinement',
    treatment: 'Skin Peels · Microdermabrasion',
    image: findImage(
      'skin-peels',
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80'
    ),
  },
  {
    title: 'Skin Rejuvenation',
    treatment: 'HydraFacial · Glutathione',
    image: findImage(
      'hydrafacial',
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=80'
    ),
  },
  {
    title: 'Lash & Brow Artistry',
    treatment: 'Microblading · Eyelash Extensions',
    image: findImage(
      'microblading',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80'
    ),
  },
]

// Real Google reviews. Add more by copy-pasting from your Google Maps listing.
// `quote` is shown verbatim — keep it true to the review, you can trim with "…".
export const reviewsSummary = {
  rating: 4.8,
  count: 262,
  source: 'Google Reviews',
  url: 'https://www.google.com/search?q=Advanced+GroHair+%26+GloSkin+-Nellore+Reviews',
}

export const reviews = [
  {
    name: 'Prasanna Kumar Dhurjati',
    role: 'Local Guide · Hair Transplant',
    rating: 5,
    when: '9 months ago',
    quote:
      'I recently underwent a hair transplant procedure at Advance Gro Hair in Nellore, and I must say, the experience was truly excellent. From the initial consultation to the post-treatment follow-ups, the entire team was highly professional…',
  },
  {
    name: 'Dhanush Padarthi',
    role: 'OLT + PRP Hair Treatment',
    rating: 5,
    when: '6 months ago',
    quote:
      "I've started OLT and PRP treatment for my hair, and it's helping reduce hair fall and improve scalp health. The procedure is safe. Doctor have suggested good diet, supplements and exaplained how to maintain lifestyle.",
  },
  {
    name: 'Lalitha Aeturu',
    role: 'Under-Eye & Skin Brightening',
    rating: 5,
    when: '2 months ago',
    quote:
      'Im Lalitha I have dark circles I taken the treatment in advanced gro hair and glow skin clinic nellore I got good results in under eye dark circles and skin glowing treatment doctor and staff r very friendly with me I suggest every one go…',
  },
  // TODO: add more real reviews here from
  // https://www.google.com/maps/place/Advanced+GroHair+%26+GloSkin+-Nellore
  // Schema: { name, role, rating (1-5), when, quote }
]

// Generic, non-claim "promises" used in place of fabricated testimonials.
export const ourPromise = [
  {
    icon: 'ClipboardList',
    title: 'Honest Consultations',
    description:
      'We will only recommend a treatment if it is genuinely right for you.',
  },
  {
    icon: 'BadgeCheck',
    title: 'Transparent Pricing',
    description: 'Clear quotes upfront — no hidden fees, no pressure to upgrade.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Safe, Hygienic Setting',
    description: 'Single-use consumables and rigorous hygiene at every step.',
  },
  {
    icon: 'HeartHandshake',
    title: 'Long-Term Partnership',
    description: 'Care that continues with thoughtful follow-up between sessions.',
  },
]

// Specialties listed without naming individual practitioners.
export const specialties = [
  {
    icon: 'Scissors',
    title: 'Hair Restoration',
    description:
      'Advanced hair regrowth therapies, transplantation and premium hair systems.',
  },
  {
    icon: 'Sun',
    title: 'Skin & Pigmentation',
    description:
      'Peels, lasers and rejuvenation protocols for tone, texture and clarity.',
  },
  {
    icon: 'Sparkles',
    title: 'Aesthetic Care',
    description:
      'Subtle aesthetic enhancements crafted with a natural, restrained finish.',
  },
]

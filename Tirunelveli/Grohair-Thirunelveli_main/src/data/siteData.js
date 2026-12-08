import { treatments as allTreatments } from './treatments'

// All clinic contact details are real.
export const clinicInfo = {
  name: 'Advanced GroHair & GloSkin',
  fullName: 'Advanced GroHair & GloSkin — Tirunelveli',
  tagline: 'Hair & Skin Clinic',
  address:
    '2nd Floor, Asia Complex, Tiruchendur Main Rd, opp. District Court, Kamaraj Nagar, Tirunelveli, Tamil Nadu 627011',
  addressShort: 'Tiruchendur Main Rd, Tirunelveli, TN 627011',
  phone: '+91 96556 56789',
  phoneTel: '+919655656789',
  email: 'adgrohairtirunelveli@gmail.com',
  mapsQuery:
    '2nd Floor, Asia Complex, Tiruchendur Main Rd, Kamaraj Nagar, Tirunelveli, Tamil Nadu 627011',
  mapsEmbedUrl: null,
  mapsLinkUrl:
    'https://maps.app.goo.gl/QmSJLGsDScNcnUiC7',
  hours: [
    { day: 'Monday – Saturday', time: '10:00 AM – 8:00 PM' },
    { day: 'Sunday', time: 'By appointment' },
  ],
  socials: [
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/adgrogloclinic.tirunelveli',
      icon: 'Instagram',
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/adgrohairclinictirunelveli/',
      icon: 'Facebook',
    },
    {
      name: 'WhatsApp',
      href: 'https://wa.me/919655656789',
      icon: 'MessageCircle',
    },
  ],
  // Sister branch — Tiruvannamalai
  sisterClinic: {
    name: 'Advanced GroHair & GloSkin — Tiruvannamalai',
    address:
      'Second Floor, No.1551, Vellore - Thoothukudi Hwy, above Reliance Digital, Thendral Nagar, Vengikkal, Tiruvannamalai, Tamil Nadu 606604',
    phone: '+91 75990 56789',
    phoneTel: '+917599056789',
    mapsLinkUrl:
      'https://www.google.com/maps/search/?api=1&query=Second+Floor+No.1551+Vellore+Thoothukudi+Hwy+above+Reliance+Digital+Thendral+Nagar+Vengikkal+Tiruvannamalai+Tamil+Nadu+606604',
    instagram: 'https://www.instagram.com/adgrohairgloskintiruvannamalai/',
    facebook: 'https://www.facebook.com/AdGroHairClinicTiruvannamalai/',
    whatsapp: 'https://wa.me/917599056789',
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
    name: 'Bala Subramani',
    role: 'Hair Transplant',
    rating: 5,
    when: '6 months ago',
    quote:
      "It's been a year now since I underwent my hair transplant at Adgro Clinic, Tirunelveli. Today marks my post-HT PRP session review, and I am truly happy with how far the journey has progressed. When I first consulted with the doctor, I was thoroughly guided through the entire process…",
  },
  {
    name: 'Karthika Larshini',
    role: 'OLT & PRP — Dandruff & Hair Fall',
    rating: 5,
    when: '2 months ago',
    quote:
      'I visited this clinic for severe dandruff and hair fall issues. The doctor suggested a combination of OLT and PRP therapy. The whole process was very hygienic and well explained. After a few sessions, my dandruff has reduced a lot…',
  },
  {
    name: 'Ahamed Ashfaaq',
    role: 'Radiant & Carbon Facial',
    rating: 5,
    when: '4 months ago',
    quote:
      'I had a Radiant and carbon facial treatment at Advance GloSkin Tirunelveli — seriously the result is amazing. I saw the difference in the second session. The face tan has been reduced and the staff are very caring and take time to give a thorough treatment.',
  },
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

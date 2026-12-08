// Central content for the Advanced GloSkin — Madurai landing page.
// Business facts (phone, address, hours, socials, stats, testimonials) are sourced
// from the clinic's live site. Anything the clinic hasn't confirmed in writing
// (named doctor, exact fee, exact session counts) is phrased honestly rather than invented.

export const business = {
  brand: 'Advanced GloSkin',
  parentBrand: 'Advanced GroHair & GloSkin Madurai',
  tagline: 'Skin Glow Forever',
  city: 'Madurai',
  phoneDisplay: '+91 84079 56789',
  phoneTel: '+918407956789',
  whatsapp: '918407956789',
  email: 'info@adgrohairmadurai.in',
  address: {
    line1: '1st Floor, Plot 339',
    line2: '80 Feet Road',
    line3: 'Anna Nagar, Madurai, Tamil Nadu 625020',
    full: '1st Floor, Plot 339, 80 Feet Rd, Anna Nagar, Madurai, Tamil Nadu 625020',
  },
  mapsEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.104414998034!2d78.14886109999999!3d9.9201964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c57d37e6ebd7%3A0x6a4007dd531f1ab6!2sAdvanced%20GroHair%20%26%20GloSkin%20-%20Madurai!5e1!3m2!1sen!2sin!4v1787297536364!5m2!1sen!2sin',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent('1st Floor, Plot 339, 80 Feet Rd, Anna Nagar, Madurai, Tamil Nadu 625020'),
  hours: [
    { day: 'Monday – Saturday', time: '10:00 AM – 8:00 PM' },
    { day: 'Sunday', time: 'By appointment' },
  ],
  socials: {
    instagram: 'https://www.instagram.com/adgloskinclinictirupur',
    facebook: 'https://www.facebook.com/profile.php?id=61554045335997',
  },
  landmarks: ['80 Feet Road', 'Anna Nagar'],
  areasServed:
    'Patients regularly visit us from Anna Nagar and other parts of Madurai — all within easy reach of 80 Feet Road.',
}

export function waLink(message) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`
}

// Pushes a GTM dataLayer event on successful lead submission, so leads can be routed
// to the tracking sheet (or any other destination) entirely from the GTM container —
// no further code changes needed here. No PII is included, only the form's location
// and the selected concern category.
export function pushLeadEvent(formName, concern) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: 'generate_lead',
    form_name: formName,
    lead_concern: concern,
  })
}

// In-page sections are addressed by clean paths (/faq, /reviews, ...) instead of #hashes.
// import.meta.env.BASE_URL mirrors the Vite `base` config (e.g. "/skin/"), so these
// stay correct whether the site is deployed at the domain root or a subfolder.
export function sectionPath(id) {
  return id === 'top' ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}${id}`
}

export function sectionIdFromPath(pathname) {
  const withoutBase = pathname.startsWith(import.meta.env.BASE_URL)
    ? pathname.slice(import.meta.env.BASE_URL.length)
    : pathname
  const clean = withoutBase.replace(/^\/+|\/+$/g, '')
  return clean === '' ? 'top' : clean
}

// Smooth-scrolls to an in-page section and updates the URL to its clean path.
export function scrollToSection(id) {
  return (e) => {
    e.preventDefault()
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches
    // On phone/tablet the consultation section stacks steps above the form, so jumping to
    // the section top just shows the steps — jump straight to the form card itself instead.
    const targetId = !isDesktop && id === 'book' ? 'book-form' : id
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.pushState(null, '', sectionPath(id))
  }
}

export const stats = [
  { label: 'Happy clients', value: 283, suffix: '+' },
  { label: 'Experienced specialists', value: 25, suffix: '+' },
  { label: 'Advanced technologies', value: 30, suffix: '+' },
  { label: 'Client satisfaction', value: 99, suffix: '%' },
]

export const treatments = [
  {
    slug: 'hydrafacial',
    name: 'HydraFacial',
    image: 'hydrafacial',
    concern: 'Dullness, congestion and uneven texture',
    how: 'A medical-grade facial that cleanses, exfoliates and infuses the skin with hydrating serums in a single session, using a gentle vacuum-tip device.',
    suitability: 'Suitable for most skin types as a glow and maintenance treatment — confirmed at consultation.',
  },
  {
    slug: 'cosmelan-peel',
    name: 'Cosmelan Peel',
    image: 'cosmelan-peel',
    concern: 'Pigmentation and melasma',
    how: 'A targeted depigmentation peel applied in-clinic and followed by an at-home routine, aimed at breaking the pigmentation cycle at its source.',
    suitability: 'Typically suited to stubborn pigmentation and melasma — suitability confirmed at consultation.',
  },
  {
    slug: 'skin-peels',
    name: 'Chemical & Skin Peels',
    image: 'skin-peels',
    concern: 'Acne marks, uneven tone and texture',
    how: 'A controlled chemical exfoliation that lifts dull, damaged surface skin to reveal clearer, more even-toned skin underneath.',
    suitability: 'Peel strength is matched to your skin type and concern by the specialist.',
  },
  {
    slug: 'dermal-fillers',
    name: 'Dermal Fillers',
    image: 'dermal-fillers',
    concern: 'Volume loss and fine lines',
    how: 'Injectable fillers used to soften lines and restore volume and contour in specific areas of the face.',
    suitability: 'An in-person assessment determines the areas and quantity suited to you.',
  },
  {
    slug: 'glutathione-iv',
    name: 'Glutathione IV',
    image: 'glutathione-iv',
    concern: 'Overall skin brightening and glow',
    how: 'A supervised IV infusion used as part of a broader skin-brightening plan, administered in a dedicated, comfortable treatment chair.',
    suitability: 'Discussed as part of your overall skin plan — confirmed at consultation.',
  },
  {
    slug: 'diode-laser',
    name: 'Laser Hair Reduction',
    image: 'diode-laser',
    concern: 'Unwanted facial and body hair',
    how: 'Diode laser technology targets hair follicles to reduce regrowth over a course of sessions.',
    suitability: 'Suitability depends on skin and hair type, assessed at your first visit.',
  },
  {
    slug: 'q-switched-lasers',
    name: 'Q-Switched Laser',
    image: 'q-switched-lasers',
    concern: 'Pigmentation and tattoo removal',
    how: 'Focused laser pulses break down pigment and ink particles, which the body clears naturally over subsequent weeks.',
    suitability: 'Number of sessions depends on the size, colour and depth of pigment or ink.',
  },
  {
    slug: 'wart-removal',
    name: 'Wart Removal',
    image: 'wart-removal',
    concern: 'Skin growths and warts',
    how: 'A quick, in-clinic procedure to safely remove warts and similar skin growths under the specialist’s assessment.',
    suitability: 'Assessed individually — some growths may need a dermatology review first.',
  },
]

export const moreTreatments = [
  { slug: 'mesotherapy', name: 'Mesotherapy', image: 'mesotherapy' },
  { slug: 'regenpro9', name: 'Regen Pro 9', image: 'regenpro9' },
  { slug: 'rf-facials', name: 'RF Facials', image: 'rf-facials' },
  { slug: 'olt', name: 'Oxygen Laser Therapy', image: 'olt' },
  { slug: 'microblading', name: 'Microblading', image: 'microblading' },
  { slug: 'lip-micropigmentation', name: 'Lip Micropigmentation', image: 'lip-micropigmentation' },
  { slug: 'eyelash-extensions', name: 'Eyelash Extensions', image: 'eyelash-extensions' },
]

export const consultationSteps = [
  { title: 'Book', detail: 'Call, WhatsApp or the form below — we confirm your slot the same day.' },
  { title: 'Skin assessment', detail: 'A one-on-one assessment with your specialist to understand your concern and skin type.' },
  { title: 'Diagnosis & plan', detail: 'A personalised treatment plan, explained in plain language before you decide anything.' },
  { title: 'Treatment', detail: 'Your chosen treatment or prescription, delivered in our Madurai clinic.' },
  { title: 'Follow-up', detail: 'A check-in to track progress and adjust your plan if needed.' },
]

export const testimonials = [
  {
    name: 'Jaya',
    role: 'Google review',
    rating: 5,
    quote:
      'One of the best hair clinics in Madurai. Very clean, professional and well-managed. The staff is polite and makes you feel comfortable.',
  },
  {
    name: 'Omprakash T',
    role: 'Google review',
    rating: 5,
    quote:
      'Clinic very nice treatment is very satisfied. Dr consultation explanation very good. Thank you.',
  },
]

export const faqs = [
  {
    q: 'How do I book a skin consultation in Madurai?',
    a: 'Call or WhatsApp us on +91 84079 56789, or fill the short form on this page. Our team confirms your slot the same day.',
  },
  {
    q: 'What is the consultation fee, and what does it include?',
    a: 'It’s confirmed when you call or WhatsApp us, since it can vary by concern. Our team shares the exact amount and what it covers before your visit — nothing is left unclear.',
  },
  {
    q: 'Which skin concerns does the clinic treat?',
    a: 'Acne and acne scars, pigmentation and melasma, anti-ageing, uneven texture, unwanted hair, and skin growths such as warts — among other concerns confirmed at consultation.',
  },
  {
    q: 'Do I need an appointment, or are walk-ins accepted?',
    a: 'We recommend booking ahead to guarantee a slot with the right specialist. Planning to walk in? Call ahead and we’ll confirm current availability.',
  },
  {
    q: 'Which specialist will I see, and what are their qualifications?',
    a: 'Your consultation is led by a certified dermatologist or cosmetic specialist from our Madurai team. We confirm your specialist’s name and credentials when your appointment is booked.',
  },
  {
    q: 'Where exactly is the clinic located, and what are the timings?',
    a: `${business.address.full}. Open Monday – Saturday, 10:00 AM – 8:00 PM, and Sunday by appointment.`,
  },
  {
    q: 'How many sessions will a treatment usually take?',
    a: 'This varies by treatment and skin type. Your specialist confirms a realistic session plan once your skin has been assessed.',
  },
]

export const skinConcernOptions = [
  'Acne & acne scars',
  'Pigmentation & melasma',
  'Anti-ageing & fillers',
  'Unwanted hair removal',
  'Skin brightening / glow',
  'Warts or skin growths',
  'Something else',
]

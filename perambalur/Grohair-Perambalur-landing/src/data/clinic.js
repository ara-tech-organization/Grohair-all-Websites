// Central content for the Advanced GloSkin — Perambalur landing page.
// Business facts (phone, address, hours, socials, stats, testimonials) are sourced
// from the clinic's live site. Anything the clinic hasn't confirmed in writing
// (named doctor, exact fee, exact session counts) is phrased honestly rather than invented.

export const business = {
  brand: 'Advanced GloSkin',
  parentBrand: 'Advanced GroHair & GloSkin Perambalur',
  tagline: 'Skin Glow Forever',
  city: 'Perambalur',
  phoneDisplay: '+91 76393 56789',
  phoneTel: '+917639356789',
  whatsapp: '917639356789',
  email: 'adgrohairperambalur@gmail.com',
  address: {
    line1: '1st Floor, Amma Complex, 150B, Perambalur Collector Office Road',
    line2: 'Above Smoky Wheels',
    line3: 'Thuraimangalam, Perambalur, Tamil Nadu 621212',
    full: '1st Floor, Amma Complex, 150B, Perambalur Collector Office Road, above Smoky Wheels, Thuraimangalam, Perambalur, Tamil Nadu 621212',
  },
  mapsEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3954.189317486533!2d78.87574197509521!3d11.230152388947532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bab1deeb1a371a1%3A0x8c3174f538461121!2sAdvanced%20GroHair%20%26%20GloSkin%20-%20Perambalur!5e1!3m2!1sen!2sin!4v1787298931828!5m2!1sen!2sin',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent(
      '1st Floor, Amma Complex, 150B, Perambalur Collector Office Road, Thuraimangalam, Perambalur, Tamil Nadu 621212'
    ),
  hours: [
    { day: 'Monday – Saturday', time: '10:00 AM – 8:00 PM' },
    { day: 'Sunday', time: 'By appointment' },
  ],
  socials: {
    instagram: 'https://www.instagram.com/adgrohairgloskin.perambalur/',
    facebook: 'https://www.facebook.com/adgrohairgloskin.perambalur/',
  },
  landmarks: [
    'Perambalur Collector Office Road',
    'Smoky Wheels',
    'Thuraimangalam',
  ],
  areasServed:
    'Patients regularly visit us from Thuraimangalam and other parts of Perambalur — all within easy reach of Perambalur Collector Office Road.',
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
// Shared components like Header/Footer render on standalone pages too (e.g. privacy-policy.html),
// where these section ids don't exist — fall back to a normal navigation via the anchor's href.
export function scrollToSection(id) {
  return (e) => {
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches
    // On phone/tablet the consultation section stacks steps above the form, so jumping to
    // the section top just shows the steps — jump straight to the form card itself instead.
    const targetId = !isDesktop && id === 'book' ? 'book-form' : id
    const el = document.getElementById(targetId)
    if (!el) return
    e.preventDefault()
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
  { title: 'Treatment', detail: 'Your chosen treatment or prescription, delivered in our Perambalur clinic.' },
  { title: 'Follow-up', detail: 'A check-in to track progress and adjust your plan if needed.' },
]

export const testimonials = [
  {
    name: 'Krishna Kumar',
    role: 'PRP Treatment client',
    quote:
      'I had an excellent experience at Advance Grohair, Perambalur. I completed 8 PRP sessions here and I am very satisfied with the results. The doctor is highly professional, knowledgeable, and explains every step clearly before the treatment.',
  },
  {
    name: 'Madhan kumar R',
    role: 'Verified Google Review',
    quote:
      'They explained detailed and full clarification, they suggest a best solutions for our hair issues.',
  },
]

export const faqs = [
  {
    q: 'How do I book a skin consultation in Perambalur?',
    a: 'Call or WhatsApp us on +91 76393 56789, or fill the short form on this page. Our team confirms your slot the same day.',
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
    a: 'Your consultation is led by a certified dermatologist or cosmetic specialist from our Perambalur team. We confirm your specialist’s name and credentials when your appointment is booked.',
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

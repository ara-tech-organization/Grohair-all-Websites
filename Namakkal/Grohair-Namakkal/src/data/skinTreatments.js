import imgWellnessIv from '../assets/treatments/wellness-iv-therapy.jpg'
import imgChemicalPeel from '../assets/treatments/chemical-peel.jpg'
import imgPhotoCarbon from '../assets/treatments/photo-carbon.png'
import imgLaserHair from '../assets/treatments/laser-hair-reduction.jpg'
import imgHydraLift from '../assets/treatments/hydra-lift.jpg'
import imgLipMicro from '../assets/treatments/lip-micropigmentation-new.png'
import imgMnrf from '../assets/treatments/mnrf.jpg'
import imgTattoo from '../assets/treatments/tattoo-removal.jpg'

export const skinTreatments = [
  {
    slug: 'wellness-iv-therapy',
    image: imgWellnessIv,
    title: 'Wellness IV Therapy',
    subtitle: 'Replenish Your Body & Restore Your Natural Vitality',
    icon: 'Droplet',
    cardShort:
      'A nutrient-rich intravenous infusion of antioxidants, Vitamin C, and essential nutrients that supports hydration, cellular repair, and whole-body detoxification.',
    intro:
      'Wellness IV Therapy is a nutrient-rich intravenous infusion formulated with antioxidants, Vitamin C, and essential nutrients. This therapy helps combat oxidative stress, support whole-body detoxification, and replenish the nutrients your body needs to feel and function at its best.',
    process: null,
    why: null,
    benefits: [
      'Replenishes essential vitamins and nutrients',
      'Supports skin health and natural collagen production',
      'Combats oxidative stress and early signs of ageing',
      'Supports liver detoxification and cellular repair',
      'Improves hydration and everyday energy levels',
      'Enhances immunity and overall vitality',
    ],
    whyUs: {
      heading: 'Why Choose Advanced GroHair & GloSkin Clinic?',
      body: 'Revitalize your body from within with Wellness IV Therapy at Advanced GroHair & GloSkin Clinic. Our specialists will craft a personalized infusion plan around your wellness goals.',
      points: [
        'Expert-led IV Therapy Sessions',
        'Safe, Clinically Proven Formulations',
        'Personalized Treatment Plans',
        'Comfortable & Hygienic Environment',
        'Visible and Lasting Skin & Wellness Benefits',
      ],
    },
    cta: {
      heading: 'Book Your Consultation Today',
      body: 'Revitalize your body from within with Wellness IV Therapy at Advanced GroHair & GloSkin Clinic. Our specialists will craft a personalized infusion plan around your wellness goals.',
      btn: 'Book Your Consultation',
    },
  },
  {
    slug: 'chemical-peel',
    image: imgChemicalPeel,
    title: 'Chemical Peel',
    subtitle: 'Reveal Smoother, Brighter, and Healthier Skin',
    icon: 'Layers',
    cardShort:
      'Highly effective exfoliating treatment that improves skin texture, reduces pigmentation, minimizes acne scars, and restores a youthful glow.',
    intro:
      'Chemical Peels are highly effective for improving skin texture, reducing pigmentation, minimizing acne scars, and restoring a youthful glow. By gently exfoliating the outer layers of damaged skin, the treatment encourages natural skin renewal and reveals fresher, healthier-looking skin.',
    process: {
      heading: 'Chemical Peel Process',
      body: 'After a detailed skin analysis, our specialists select the most suitable peel formulation for your skin type and concerns. The chemical solution is applied carefully to exfoliate dead skin cells and stimulate new skin growth. The treatment is safe, quick, and supervised for optimal results.',
    },
    why: null,
    benefits: [
      'Improves skin texture and smoothness',
      'Reduces pigmentation, dark spots, and blemishes',
      'Minimizes acne scars',
      'Brightens dull, uneven skin tone',
      'Reduces fine lines and early aging signs',
      'Promotes healthy skin cell regeneration',
      'Safe, effective, and non-surgical',
    ],
    whyUs: {
      heading: 'Why Choose Advanced GroHair & GloSkin Clinic?',
      body: 'Achieve clearer, brighter, and rejuvenated skin with Advanced Chemical Peel treatments at our clinic.',
      points: [
        'Experienced Skin Specialists',
        'Personalized Skin Assessment',
        'Advanced Chemical Peel Solutions',
        'Safe & Professional Treatment Protocols',
        'Modern Clinical Environment',
        'Visible and Long-Lasting Results',
      ],
    },
    cta: {
      heading: 'Book Your Consultation Today',
      body: 'Achieve clearer, brighter, and rejuvenated skin with Advanced Chemical Peel treatments at Advanced GroHair & GloSkin Clinic.',
      btn: 'Book Your Consultation',
    },
  },
  {
    slug: 'photo-carbon-skin-polish',
    image: imgPhotoCarbon,
    title: 'Photo Carbon Skin Polish',
    subtitle: 'Achieve Brighter, Clearer, and Rejuvenated Skin',
    icon: 'SunMedium',
    cardShort:
      'Activated carbon and laser energy combine to deeply cleanse, exfoliate, reduce pigmentation, and restore a radiant complexion.',
    intro:
      'Photo Carbon Skin Polish combines activated carbon technology with laser energy to deeply cleanse, exfoliate, and revitalize the skin. This treatment reduces pigmentation, controls excess oil, minimizes enlarged pores, and restores a radiant complexion.',
    process: {
      heading: 'Photo Carbon Skin Polish Process',
      body: 'A thin layer of medical-grade carbon is applied to the skin. Laser energy targets the carbon particles to exfoliate dead cells, stimulate collagen production, and promote skin renewal. Comfortable, non-invasive, and requires minimal downtime.',
    },
    why: null,
    benefits: [
      'Deeply cleanses and detoxifies skin',
      'Reduces excess oil and acne-causing impurities',
      'Minimizes enlarged pores',
      'Improves skin tone and texture',
      'Reduces pigmentation and tanning',
      'Stimulates collagen production',
      'Enhances radiance and brightness',
    ],
    whyUs: {
      heading: 'Why Choose Advanced GroHair & GloSkin Clinic?',
      body: 'Restore your skin\'s natural glow and achieve smoother, brighter, and healthier skin with Photo Carbon Skin Polish.',
      points: [
        'Advanced Carbon Laser Technology',
        'Personalized Treatment Plans',
        'Experienced Skin Specialists',
        'Safe & Non-Invasive Procedures',
        'Modern Clinical Environment',
        'Visible and Lasting Skin Rejuvenation',
      ],
    },
    cta: {
      heading: 'Book Your Consultation Today',
      body: "Restore your skin's natural glow and achieve smoother, brighter, and healthier skin with Photo Carbon Skin Polish at Advanced GroHair & GloSkin Clinic.",
      btn: 'Book Your Consultation',
    },
  },
  {
    slug: 'laser-hair-reduction',
    image: imgLaserHair,
    title: 'Laser Hair Reduction',
    subtitle: 'Enjoy Smooth, Hair-Free Skin with Lasting Results',
    icon: 'Zap',
    cardShort:
      'Safe laser treatment that targets hair follicles to provide long-term reduction of unwanted hair on the face and body.',
    intro:
      'Laser Hair Reduction safely targets hair follicles to reduce unwanted hair growth on the face and body. Suitable for men and women, this long-term solution provides smoother skin while minimizing maintenance.',
    process: {
      heading: 'Laser Hair Reduction Process',
      body: 'Specialized laser energy is applied to the targeted area, weakening hair follicles and inhibiting future growth without affecting surrounding skin. The treatment is quick, comfortable, and requires minimal downtime.',
    },
    why: null,
    benefits: [
      'Long-term reduction of unwanted hair',
      'Smooth and soft skin texture',
      'Precise follicle targeting',
      'Reduces ingrown hairs',
      'Suitable for face and body',
      'Minimally invasive and safe',
      'Improves confidence and personal comfort',
    ],
    whyUs: {
      heading: 'Why Choose Advanced GroHair & GloSkin Clinic?',
      body: 'Achieve smooth, hair-free skin safely and effectively with Laser Hair Reduction at our clinic.',
      points: [
        'Advanced Laser Technology',
        'Experienced Skin & Laser Specialists',
        'Customized Treatment Plans',
        'Safe for All Skin Types',
        'Comfortable & Hygienic Environment',
        'Visible and Lasting Results',
      ],
    },
    cta: {
      heading: 'Book Your Consultation Today',
      body: 'Achieve smooth, hair-free skin safely and effectively with Laser Hair Reduction at Advanced GroHair & GloSkin Clinic.',
      btn: 'Book Your Consultation',
    },
  },
  {
    slug: 'hydra-lift-skin-booster',
    image: imgHydraLift,
    title: 'Hydra Lift Skin Booster',
    subtitle: 'Deep Hydration for Radiant, Youthful Skin',
    icon: 'Waves',
    cardShort:
      'Delivers powerful skin-enhancing nutrients deep into the skin to hydrate, boost collagen, improve elasticity, and restore a youthful glow.',
    intro:
      'Hydra Lift Skin Booster delivers powerful skin-enhancing nutrients deep into the skin to hydrate, boost collagen, improve elasticity, and restore a youthful glow. Suitable for all skin types, this treatment is ideal for dehydrated, dull, or aging skin.',
    process: {
      heading: 'Hydra Lift Skin Booster Process',
      body: 'Hydrating compounds are delivered to the deeper skin layers using advanced techniques, stimulating collagen production and improving overall skin quality. Treatment is minimally invasive and requires little to no downtime.',
    },
    why: null,
    benefits: [
      'Deeply hydrates and nourishes skin',
      'Improves texture and smoothness',
      'Enhances elasticity and firmness',
      'Reduces fine lines and early aging signs',
      'Restores natural radiance and glow',
      'Safe, effective, and minimally invasive',
    ],
    whyUs: {
      heading: 'Why Choose Advanced GroHair & GloSkin Clinic?',
      body: 'Revitalize your skin with Hydra Lift Skin Booster for deep hydration and a natural, youthful glow.',
      points: [
        'Advanced Skin Booster Technology',
        'Experienced Skin Specialists',
        'Personalized Treatment Plans',
        'Safe & Hygienic Environment',
        'Visible and Lasting Skin Rejuvenation',
      ],
    },
    cta: {
      heading: 'Book Your Consultation Today',
      body: 'Revitalize your skin with Hydra Lift Skin Booster for deep hydration and natural glow at Advanced GroHair & GloSkin Clinic.',
      btn: 'Book Your Consultation',
    },
  },
  {
    slug: 'lip-micropigmentation',
    image: imgLipMicro,
    title: 'Lip Micropigmentation',
    subtitle: 'Enhance Your Natural Beauty with Defined, Fuller Lips',
    icon: 'Smile',
    cardShort:
      'Semi-permanent cosmetic procedure that improves lip shape, color, and symmetry for naturally fuller and youthful-looking lips.',
    intro:
      'Lip Micropigmentation is a semi-permanent cosmetic procedure that improves lip shape, color, and symmetry, creating naturally fuller and youthful lips.',
    process: {
      heading: 'Lip Micropigmentation Process',
      body: 'After consultation, the specialist selects pigments to complement your skin tone. Precision micropigmentation techniques deposit pigment into lips for enhanced definition while maintaining a natural look. Comfortable, safe, and long-lasting.',
    },
    why: null,
    benefits: [
      'Enhances natural lip color',
      'Improves shape and symmetry',
      'Creates fuller-looking lips',
      'Defines borders and contours',
      'Reduces need for daily lipstick',
      'Restores pale or uneven lips',
      'Safe, minimally invasive, long-lasting',
    ],
    whyUs: {
      heading: 'Why Choose Advanced GroHair & GloSkin Clinic?',
      body: 'Enhance your lips naturally with Lip Micropigmentation at Advanced GroHair & GloSkin Clinic.',
      points: [
        'Experienced Micropigmentation Specialists',
        'Personalized Lip Design',
        'Premium Quality Pigments',
        'Safe & Hygienic Environment',
        'Natural, Long-Lasting Results',
      ],
    },
    cta: {
      heading: 'Book Your Consultation Today',
      body: 'Enhance your lips naturally with Lip Micropigmentation at Advanced GroHair & GloSkin Clinic. Our specialists will design the perfect look for you.',
      btn: 'Book Your Consultation',
    },
  },
  {
    slug: 'mnrf-treatment',
    image: imgMnrf,
    title: 'MNRF Treatment',
    subtitle: 'Renew, Repair, and Rejuvenate Your Skin Naturally',
    icon: 'Activity',
    cardShort:
      'Microneedling combined with radiofrequency to stimulate collagen, improve texture, tighten skin, and reduce acne scars and enlarged pores.',
    intro:
      'MNRF combines microneedling with radiofrequency to stimulate collagen, improve texture, tighten skin, and reduce acne scars and pores. Safe, minimally invasive, and effective for comprehensive skin rejuvenation.',
    process: {
      heading: 'MNRF Treatment Process',
      body: 'Fine microneedles create microchannels while RF energy stimulates collagen and elastin production, promoting skin repair. Precision treatment ensures maximum effectiveness with minimal discomfort.',
    },
    why: null,
    benefits: [
      'Reduces acne scars and blemishes',
      'Improves skin texture and tone',
      'Minimizes enlarged pores',
      'Tightens and firms loose skin',
      'Reduces fine lines and wrinkles',
      'Stimulates collagen and elastin',
      'Safe, minimally invasive, effective',
    ],
    whyUs: {
      heading: 'Why Choose Advanced GroHair & GloSkin Clinic?',
      body: 'Transform your skin with MNRF treatment at Advanced GroHair & GloSkin Clinic.',
      points: [
        'Advanced MNRF Technology',
        'Experienced Skin Specialists',
        'Personalized Treatment Plans',
        'Safe & Hygienic Environment',
        'Minimal Downtime',
        'Natural & Long-Lasting Results',
      ],
    },
    cta: {
      heading: 'Book Your Consultation Today',
      body: 'Transform your skin with MNRF treatment at Advanced GroHair & GloSkin Clinic. Our team will create a personalized plan for visible, lasting results.',
      btn: 'Book Your Consultation',
    },
  },
  {
    slug: 'tattoo-removal',
    image: imgTattoo,
    title: 'Tattoo Removal',
    subtitle: 'Remove Unwanted Tattoos Safely & Effectively',
    icon: 'Eraser',
    cardShort:
      'Advanced laser treatment that targets tattoo pigments beneath the skin for safe, effective removal or lightening without harming surrounding tissue.',
    intro:
      'Laser Tattoo Removal targets tattoo pigments beneath the skin without harming surrounding tissue. Perfect for complete removal or lightening for cover-ups.',
    process: {
      heading: 'Tattoo Removal Process',
      body: 'The tattoo is analyzed for size, color, depth, and age. Laser energy breaks down pigments, which are naturally removed by the body. Multiple sessions may be recommended for complete fading.',
    },
    why: null,
    benefits: [
      'Safe and effective tattoo reduction',
      'Works on multiple colors',
      'Minimal skin damage',
      'Suitable for small and large tattoos',
      'Gradual fading with natural healing',
      'Non-surgical and precise',
    ],
    whyUs: {
      heading: 'Why Choose Advanced GroHair & GloSkin Clinic?',
      body: 'Safely remove unwanted tattoos with Advanced GroHair & GloSkin Clinic\'s laser treatment.',
      points: [
        'Advanced Laser Technology',
        'Experienced Specialists',
        'Personalized Treatment Plans',
        'Safe & Hygienic Environment',
        'Suitable for Various Tattoo Types & Colors',
      ],
    },
    cta: {
      heading: 'Book Your Consultation Today',
      body: "Safely remove unwanted tattoos with Advanced GroHair & GloSkin Clinic's laser treatment. Our specialists will design a personalized removal plan for you.",
      btn: 'Book Your Consultation',
    },
  },
]

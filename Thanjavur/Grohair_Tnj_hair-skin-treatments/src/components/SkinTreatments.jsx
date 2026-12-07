import imgAcneScar from '../assets/skintreatments/acne & scar treatment.jpg'
import imgDarkCircle from '../assets/skintreatments/Dark circle treatment.jpg'
import imgDermalFillers from '../assets/skintreatments/Dermal Fillers.jpg'
import imgFacePRP from '../assets/skintreatments/Face PRP.jpg'
import imgGlutathione from '../assets/skintreatments/Glutathione IV Therapy.jpg'
import imgHydraFacial from '../assets/skintreatments/Hydra facial.jpg'
import imgLHR from '../assets/skintreatments/LHR Reduction.jpg'
import imgMicrodermabrasion from '../assets/skintreatments/Microdermabrasion.jpg'
import imgQSwitched from '../assets/skintreatments/Q-Switched Laser Pigmentation.jpg'
import imgRFFacial from '../assets/skintreatments/RF Radiofrequency Facial.jpg'
import imgSkinPeels from '../assets/skintreatments/Skin peels.jpg'
import imgSpotRemoval from '../assets/skintreatments/Spot Removal.jpg'

const skinTreatments = [
  {
    title: 'Acne & Scar Treatment',
    description: 'Advanced clinical treatments to clear active acne and reduce stubborn scars for smoother, clearer skin.',
    image: imgAcneScar,
  },
  {
    title: 'Dark Circle Treatment',
    description: 'Targeted under-eye therapies that reduce pigmentation and puffiness for a refreshed, youthful appearance.',
    image: imgDarkCircle,
  },
  {
    title: 'Dermal Fillers',
    description: 'Injectable treatments that restore volume, smooth wrinkles, and enhance facial contours for a naturally youthful look.',
    image: imgDermalFillers,
  },
  {
    title: 'Face PRP',
    description: 'A rejuvenating facial treatment using platelet-rich plasma from your own blood to boost collagen and improve skin texture.',
    image: imgFacePRP,
  },
  {
    title: 'Glutathione IV Therapy',
    description: 'An intravenous antioxidant therapy that brightens skin tone, detoxifies the body, and promotes an even complexion.',
    image: imgGlutathione,
  },
  {
    title: 'Hydra Facial',
    description: 'A multi-step facial treatment that cleanses, exfoliates, and hydrates the skin for an instant healthy glow.',
    image: imgHydraFacial,
  },
  {
    title: 'Laser Hair Reduction',
    description: 'A safe and effective laser procedure for long-lasting reduction of unwanted facial and body hair.',
    image: imgLHR,
  },
  {
    title: 'Microdermabrasion',
    description: 'A non-invasive exfoliation technique that removes dead skin cells and stimulates new cell growth for radiant skin.',
    image: imgMicrodermabrasion,
  },
  {
    title: 'Q-Switched Laser (Pigmentation)',
    description: 'A precision laser treatment that targets and breaks down excess melanin to reduce pigmentation, dark spots, and uneven skin tone.',
    image: imgQSwitched,
  },
  {
    title: 'RF (Radiofrequency) Facial',
    description: 'A non-invasive skin tightening treatment that uses radiofrequency energy to boost collagen production and firm sagging skin.',
    image: imgRFFacial,
  },
  {
    title: 'Skin Peels',
    description: 'Chemical exfoliation treatments that remove damaged outer layers of skin to reveal brighter, smoother skin underneath.',
    image: imgSkinPeels,
  },
  {
    title: 'Spot Removal',
    description: 'Targeted treatments to safely eliminate moles, skin tags, warts, and other unwanted spots with minimal scarring.',
    image: imgSpotRemoval,
  },
]

import { useRef } from 'react'

function SkinTreatments() {
  const trackRef = useRef(null)

  const scroll = (direction) => {
    if (!trackRef.current) return
    const card = trackRef.current.querySelector('.treatment-card')
    if (!card) return
    const amount = card.offsetWidth + 28
    trackRef.current.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <section className="treatments" id="skin-treatments">
      <div className="section-container">
        <div className="section-header">
          <h2>Our Skin Treatments</h2>
          <p>Advanced procedures tailored for effective skin care and rejuvenation.</p>
        </div>
        <div className="treatments-carousel">
          <button className="treatment-arrow treatment-arrow-left" onClick={() => scroll(-1)} aria-label="Previous">
            ‹
          </button>
          <div className="treatments-track" ref={trackRef}>
            {skinTreatments.map((t, i) => (
              <div className="treatment-card" key={i}>
                <div className="treatment-img">
                  <img src={t.image} alt={t.title} />
                </div>
                <div className="treatment-info">
                  <h3>{t.title}</h3>
                  <p>{t.description}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="treatment-arrow treatment-arrow-right" onClick={() => scroll(1)} aria-label="Next">
            ›
          </button>
        </div>
      </div>
    </section>
  )
}

export default SkinTreatments

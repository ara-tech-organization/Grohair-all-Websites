import imgStemXPro from '../assets/hairtreatments/stem x pro.jpg'
import imgMesotherapy from '../assets/hairtreatments/meshotheraphy.jpg'
import imgOxgenLaser from '../assets/hairtreatments/oxygen.jpg'
import imgScalp from '../assets/hairtreatments/scalp.png'
import imgPrpPro from '../assets/hairtreatments/prp pro.jpg'
import imgGFC from '../assets/hairtreatments/GFC.jpg'
import imgRegen from '../assets/hairtreatments/regen theraphy.jpg'
import imgGelPrp from '../assets/hairtreatments/advanced gel prp.jpg'
import imgDandruff from '../assets/hairtreatments/dandruff.jpg'

const hairTreatments = [
  {
    title: 'Stem X Pro',
    description: 'A cutting-edge hair restoration treatment that uses stem cell technology to rejuvenate dormant hair follicles.',
    image: imgStemXPro,
  },
  {
    title: 'Mesotherapy',
    description: 'A non-invasive procedure that delivers vitamins, minerals, and amino acids directly into the scalp for hair growth.',
    image: imgMesotherapy,
  },
  {
    title: 'Oxygen Laser Therapy',
    description: 'A skin rejuvenation treatment that enhances oxygen flow to the scalp, promoting healthier and stronger hair.',
    image: imgOxgenLaser,
  },
  {
    title: 'Scalp Micropigmentation',
    description: 'A cosmetic procedure that creates the illusion of thicker hair by applying natural pigments to the scalp.',
    image: imgScalp,
  },
  {
    title: 'PRP Pro+ (Platelet Rich Plasma)',
    description: 'An advanced PRP therapy that concentrates growth factors from your own blood to accelerate hair regrowth and follicle repair.',
    image: imgPrpPro,
  },
  {
    title: 'GFC Treatment (Growth Factor Concentrate)',
    description: 'A next-generation hair growth treatment that uses concentrated growth factors to stimulate dormant follicles and boost hair density.',
    image: imgGFC,
  },
  {
    title: 'Regen Pro 9 Therapy',
    description: 'A powerful regenerative therapy combining 9 essential bio-active compounds to nourish the scalp and promote natural hair restoration.',
    image: imgRegen,
  },
  {
    title: 'Advanced Gel PRP',
    description: 'An enhanced gel-based PRP treatment that provides sustained release of growth factors for prolonged scalp nourishment and hair growth.',
    image: imgGelPrp,
  },
  {
    title: 'Dandruff & Scalp Treatments',
    description: 'Specialized clinical treatments targeting persistent dandruff, scalp infections, and inflammation for a healthy, flake-free scalp.',
    image: imgDandruff,
  },
]

import { useRef } from 'react'

function HairTreatments() {
  const trackRef = useRef(null)

  const scroll = (direction) => {
    if (!trackRef.current) return
    const card = trackRef.current.querySelector('.treatment-card')
    if (!card) return
    const amount = card.offsetWidth + 28
    trackRef.current.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <section className="treatments" id="treatments">
      <div className="section-container">
        <div className="section-header">
          <h2>Our Hair Treatments</h2>
          <p>Advanced procedures tailored for effective hair restoration.</p>
        </div>
        <div className="treatments-carousel">
          <button className="treatment-arrow treatment-arrow-left" onClick={() => scroll(-1)} aria-label="Previous">
            ‹
          </button>
          <div className="treatments-track" ref={trackRef}>
            {hairTreatments.map((t, i) => (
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

export default HairTreatments

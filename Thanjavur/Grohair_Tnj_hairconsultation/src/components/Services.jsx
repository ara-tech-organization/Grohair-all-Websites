import { useRef } from 'react'
import img1 from '../assets/beforeafter/1.png'
import img2 from '../assets/beforeafter/2.png'
import img3 from '../assets/beforeafter/3.png'
import img4 from '../assets/beforeafter/4.png'
import img5 from '../assets/beforeafter/5.png'
import img6 from '../assets/beforeafter/6.png'

const images = [img1, img2, img3, img4, img5, img6]

function Services() {
  const trackRef = useRef(null)

  const scroll = (direction) => {
    if (!trackRef.current) return
    const slide = trackRef.current.querySelector('.ba-slide')
    if (!slide) return
    const amount = slide.offsetWidth + 24
    trackRef.current.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <section className="services" id="services">
      <div className="section-container">
        <div className="section-header">
          <h2 className="ba-heading">Revealing Our Remarkable Hair Transformations</h2>
        </div>
        <div className="ba-carousel">
          <button className="ba-arrow ba-arrow-left" onClick={() => scroll(-1)} aria-label="Previous">
            ‹
          </button>
          <div className="ba-track" ref={trackRef}>
            {images.map((src, i) => (
              <div className="ba-slide" key={i}>
                <img src={src} alt={`Hair transformation ${i + 1}`} />
                <span className="ba-slide-label ba-label-before">Before</span>
                <span className="ba-slide-label ba-label-after">After</span>
              </div>
            ))}
          </div>
          <button className="ba-arrow ba-arrow-right" onClick={() => scroll(1)} aria-label="Next">
            ›
          </button>
        </div>
      </div>
    </section>
  )
}

export default Services

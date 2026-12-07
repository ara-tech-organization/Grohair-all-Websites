import { useRef } from 'react'

const testimonials = [
  {
    name: 'Reginald Rooban P',
    initials: 'RR',
    stars: 4,
    text: "I've done 3 sessions of OLT treatment at Advance Grow Hair. The staff are friendly and explain everything clearly. The treatment is comfortable, and I've already noticed less hair fall and It's not a quick fix, but I can see good improvement so far.",
  },
  {
    name: 'Samsudheen J',
    initials: 'SJ',
    stars: 5,
    text: 'After struggling with dandruff and hair fall, I tried Advanced Grohair Kovilambakkam and I\'m impressed! GFC treatment is working wonders for my hair growth.',
  },
  {
    name: 'Padmapriya Sathyamoorthy',
    initials: 'PS',
    stars: 5,
    text: 'The doctors are very patient and explain all the things and clear our queries. The staffs are also very friendly. The environment is also very clean.',
  },
  {
    name: 'Gokul Swaminathan',
    initials: 'GS',
    stars: 4,
    text: 'I recently visited Advanced grow hair and Skin in Kovilambakkam for my hair treatment. The staff were very friendly, professional, and made me feel comfortable throughout the entire process. The doctor clearly explained every step of the treatment and suggested what would suit my hair condition best. The clinic is clean, well-maintained, and uses advanced equipment.',
  },
  {
    name: 'Sakthi',
    initials: 'S',
    stars: 5,
    text: 'I had a hair treatment and it was a wonderful experience. The staffs are very friendly and well knowledge. They explained me every step of my treatment clearly. You can visit once for the consultation professional team will guide you further.',
  },
]

function Testimonials() {
  const trackRef = useRef(null)

  const scroll = (direction) => {
    if (!trackRef.current) return
    const card = trackRef.current.querySelector('.testimonial-card')
    if (!card) return
    const amount = card.offsetWidth + 24
    trackRef.current.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <section className="testimonials" id="testimonials">
      <div className="section-container">
        <div className="section-header">
          <h2>What Our Clients Say</h2>
          <p>Real stories from real people who transformed their hair health with us.</p>
        </div>
        <div className="testimonials-carousel">
          <button className="testimonial-arrow testimonial-arrow-left" onClick={() => scroll(-1)} aria-label="Previous">
            ‹
          </button>
          <div className="testimonials-track" ref={trackRef}>
            {testimonials.map((t, index) => (
              <div className="testimonial-card" key={index}>
                <div className="testimonial-stars">{'★'.repeat(t.stars)}{'☆'.repeat(5 - t.stars)}</div>
                <blockquote>"{t.text}"</blockquote>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.initials}</div>
                  <div className="author-info">
                    <h4>{t.name}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="testimonial-arrow testimonial-arrow-right" onClick={() => scroll(1)} aria-label="Next">
            ›
          </button>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

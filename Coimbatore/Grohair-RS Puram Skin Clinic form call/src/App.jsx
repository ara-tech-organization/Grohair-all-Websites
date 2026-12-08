import { useState, useEffect, useCallback } from 'react'
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom'
import './App.css'
import logo from './assets/logo.jpg'
import heroBg from './assets/hero-bg.jpg'
import laserImg from './assets/skin-laser.png'
import microImg from './assets/skin-micro.png'
import peelImg from './assets/skin-hydra.png'
import prpImg from './assets/skin-prp.png'
import clinicVideo from './assets/video.mp4'
import skinFacialBg from './assets/skin-facial-bg.jpg'

// Inline SVG icons to avoid external dependencies
const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
)


const CheckCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill="#D42A2A" opacity="0.12"/>
    <path d="M9 12l2 2 4-4" stroke="#D42A2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FBBF24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
)

const LocationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
)

const PHONE_NUMBER = 'tel:+918601556789'

const reviews = [
  {
    name: 'Sharmil Kumar',
    time: '2 months ago',
    text: 'I had a really good experience at Advanced GroSkin, R.S. Puram, Coimbatore. The hospitality and behavior of the staff were truly commendable. I had an issue, and the way they handled it was very professional, calm, and supportive. They listened patiently, explained everything clearly, and made sure I felt comfortable and reassured throughout. It’s rare to see such genuine care and respectful treatment. Highly appreciate their approach and customer service.',
  },
  {
    name: 'Akash',
    time: '3 months ago',
    text: 'I visited this hair clinic and underwent OLT and PRP treatment. The treatment went well, and I can clearly see good hair growth now. The staff were very kind and treated me with care. The doctors were friendly, explained everything clearly, and made me feel comfortable throughout the process. Overall, I had a very good experience and I am happy with the results.',
  },
  {
    name: 'Mohana Selvaraj',
    time: '3 months ago',
    text: 'I came here for hair loss and hair growth treatment, and I’m seeing very good improvement. Thanks to Dr. Smrithi for the excellent care and guidance. She explained everything clearly and took great care of me throughout the treatment. The staff are very friendly and regularly follow up on the progress. Within just 3 sessions, I got really good results.',
  },
  {
    name: 'Moulishwari',
    time: '3 months ago',
    text: "I’ve been receiving skin treatments at Advanced Glow Clinic with Dr. Jasmine, and the experience has been absolutely wonderful! She is genuinely cares about my results. My skin has improved visibly, and I always feel confident after every session. Highly recommend her expertise to anyone looking for effective and personalized skincare! 💆♀️✨",
  },
  {
    name: 'Kavithalaya Kannan',
    time: 'a month ago',
    text: "I have been visiting adgrow hair clinic for OLT treatment .Treatment went well .Doctors and staffs are very polite and kind.They give good haircare tips.Now I'm satisfied with these results.Thank you.",
  },
]

const problems = [
  {
    title: 'Acne & Scars?',
    lines: [
      'Struggling with persistent breakouts?',
      "Don't let acne scars affect your confidence.",
      'Get expert care before it worsens.',
    ],
  },
  {
    title: 'Dull Skin?',
    lines: [
      'Is your skin losing its natural glow?',
      'Sun damage can make skin look tired.',
      'Restore your vibrancy with the right care.',
    ],
  },
  {
    title: 'Fine Lines?',
    lines: [
      'Noticing early signs of aging?',
      'Wrinkles and lines need proactive care.',
      'Rejuvenate your skin with us.',
    ],
  },
  {
    title: 'Pigmentation?',
    lines: [
      'Dealing with uneven skin tone or dark spots?',
      'Pigmentation can worsen without treatment.',
      'Get clear, even-toned skin now.',
    ],
  },
]

function ProblemsCarousel() {
  const [current, setCurrent] = useState(0)
  const total = problems.length

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total)
  }, [total])

  const prev = () => {
    setCurrent((p) => (p - 1 + total) % total)
  }

  useEffect(() => {
    const timer = setInterval(next, 3500)
    return () => clearInterval(timer)
  }, [next])

  const item = problems[current]

  return (
    <section className="problems-section">
      <p className="section-label">Are you facing Skin Problems?</p>
      <div className="problem-carousel">
        <button className="problem-arrow" onClick={prev} aria-label="Previous">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>

        <div className="problem-card">
          <h3 className="problem-card-title">{item.title}</h3>
          {item.lines.map((line, i) => (
            <p key={i} className="problem-card-line">{line}</p>
          ))}
        </div>

        <button className="problem-arrow" onClick={next} aria-label="Next">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>

      <div className="problem-dots">
        {problems.map((_, i) => (
          <button
            key={i}
            className={`problem-dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Card ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

function ThankYou() {
  const navigate = useNavigate()

  return (
    <div className="thankyou-page">
      <div className="thankyou-card">
        <div className="thankyou-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="12" fill="rgba(167,0,0,0.12)"/>
            <path d="M7 12.5l3.5 3.5 7-7" stroke="#A70000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h1 className="thankyou-title">Thank You!</h1>
        <p className="thankyou-subtitle">Your callback request has been received.</p>
        <p className="thankyou-body">
          Our team will reach out to you shortly to confirm your consultation. We look forward to helping you achieve your best skin.
        </p>
        <button
          className="thankyou-back-btn"
          onClick={() => navigate('/')}
        >
          ← Back to Home
        </button>
      </div>
    </div>
  )
}

function BookingForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    message: ''
  })
  const [status, setStatus] = useState({ type: '', msg: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: '', msg: '' })

    // Format Date: YYYY-MM-DD -> DD-MM-YYYY
    const [y, m, d] = formData.date.split('-')
    const formattedDate = `${d}-${m}-${y}`

    // Format Time: HH:MM -> HH:MM AM/PM
    let [hours, minutes] = formData.time.split(':')
    const ampm = hours >= 12 ? 'PM' : 'AM'
    hours = hours % 12 || 12
    const formattedTime = `${hours}:${minutes} ${ampm}`

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      date: formattedDate,
      time: formattedTime,
      message: formData.message
    }

    try {
      const response = await fetch('https://adgrocoimbatore.com/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const result = await response.json()

      if (result.success) {
        setFormData({ name: '', email: '', phone: '', date: '', time: '', message: '' })
        if (onSuccess) onSuccess()
      } else {
        setStatus({ type: 'error', msg: result.message || 'Something went wrong.' })
      }
    } catch (error) {
      console.error('Submission error:', error)
      setStatus({ type: 'error', msg: 'Network error. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="consultation-card">
      <h2 className="form-title">Book a Consultation</h2>
      <form className="booking-form" onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="name"
          placeholder="Your Name" 
          className="form-input" 
          value={formData.name}
          onChange={handleChange}
          required 
        />
        <input 
          type="email" 
          name="email"
          placeholder="Email Address" 
          className="form-input" 
          value={formData.email}
          onChange={handleChange}
          required 
        />
        <input 
          type="tel" 
          name="phone"
          placeholder="Phone Number" 
          className="form-input" 
          value={formData.phone}
          onChange={handleChange}
          required 
        />
        
        <div className="form-row">
          <input 
            type="date" 
            name="date"
            className="form-input" 
            value={formData.date}
            onChange={handleChange}
            required 
          />
          <input 
            type="time" 
            name="time"
            className="form-input" 
            value={formData.time}
            onChange={handleChange}
            required 
          />
        </div>
        
        <textarea 
          name="message"
          placeholder="Brief about your concern (optional)" 
          className="form-textarea"
          value={formData.message}
          onChange={handleChange}
        ></textarea>
        
        <button type="submit" className="form-submit-btn" disabled={loading}>
          {loading ? 'Submitting...' : 'Book Consultation'}
        </button>

        {status.msg && (
          <p className={`form-status ${status.type}`}>
            {status.msg}
          </p>
        )}
      </form>
    </div>
  )
}

function ReviewsSection() {
  const [isPaused, setIsPaused] = useState(false)

  return (
    <section className="reviews-section">
      <h2 className="section-title">
        Real Stories, <span className="text-red">Real Results</span>
      </h2>
      <div className="reviews-carousel-wrapper">
        <div 
          className={`reviews-track ${isPaused ? 'paused' : ''}`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Double the reviews for seamless loop */}
          {[...reviews, ...reviews].map((rev, i) => (
            <div key={i} className="review-card">
              <div className="review-header">
                <div className="review-avatar">
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <div className="review-name">{rev.name}</div>
                  <div className="review-meta">{rev.time}</div>
                </div>
              </div>
              <div className="review-stars">
                {[...Array(5)].map((_, j) => <StarIcon key={j} />)}
              </div>
              <p className="review-text">{rev.text}</p>
              <div className="review-google">
                <svg width="14" height="14" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span>Posted on Google</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function MainPage() {
  const navigate = useNavigate()

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <img src={logo} alt="GroSkin" className="header-logo" />
        <nav className="header-nav">
          <a href="#treatments" className="nav-link">Treatments</a>
          <a href={PHONE_NUMBER} className="header-phone" aria-label="Call us">
            <PhoneIcon />
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" style={{ backgroundImage: `url(${skinFacialBg})` }}>
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title-cyan">
              Advanced Hair Restoration & Skin Care
            </h1>
            <p className="hero-location-text">
              Solutions in <strong>R.S. Puram, Coimbatore.</strong>
            </p>
            
            <BookingForm onSuccess={() => navigate('/thank-you')} />
          </div>
        </div>
      </section>

      {/* Trust Badges - Google Rating + Guarantee Stamp */}
      <section className="badges-section">
        <div className="google-rating">
          <div className="g-icon">
            <svg width="28" height="28" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          </div>
          <div className="g-content">
            <p className="g-label">Google Rating <strong>4.8/5</strong></p>
            <div className="g-stars">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
          </div>
        </div>

        <div className="guarantee-stamp">
          <div className="stamp-ring">
            <svg className="stamp-text-svg" viewBox="0 0 200 200">
              <defs>
                <path id="topArc" d="M 30,100 a 70,70 0 0,1 140,0" />
                <path id="bottomArc" d="M 170,100 a 70,70 0 0,1 -140,0" />
              </defs>
              <text className="stamp-curved-text">
                <textPath href="#topArc" startOffset="50%" textAnchor="middle">QUICK RESULTS</textPath>
              </text>
              <text className="stamp-curved-text">
                <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">VISIBLE RESULTS</textPath>
              </text>
            </svg>
            <div className="stamp-center">
              <div className="stamp-stars-top">&#9733; &#9733; &#9733;</div>
              <div className="stamp-main-text">GUARANTEE</div>
              <div className="stamp-stars-bottom">&#9733; &#9733; &#9733;</div>
            </div>
          </div>
        </div>
      </section>

      {/* Are You Facing Section */}
      <ProblemsCarousel />

      {/* Treatments Section */}
      <section id="treatments" className="treatments-section">
        <h2 className="section-title">
          Our Advanced <span className="text-red">Skin Solutions</span>
        </h2>

        <div className="treatment-card">
          <div className="treatment-image-wrapper">
            <img src={laserImg} alt="Laser Skin Resurfacing" />
          </div>
          <div className="treatment-content">
            <h3><span className="treatment-emoji"></span> Laser Skin Resurfacing</h3>
            <p><strong>Solution:</strong> Uses laser technology to remove damaged skin layers and stimulate collagen production for smoother, more youthful skin.</p>
            <p><strong>Benefits:</strong> Reduces wrinkles, fine lines, sun spots, and acne scars while improving overall skin texture and tone.</p>
          </div>
        </div>

        <div className="treatment-card">
          <div className="treatment-image-wrapper">
            <img src={microImg} alt="Microneedling" />
          </div>
          <div className="treatment-content">
            <h3><span className="treatment-emoji"></span> Microneedling (Dermaroller Therapy)</h3>
            <p><strong>Solution:</strong> Tiny needles are used to create micro-injuries in the skin, which trigger the body’s healing process and boost collagen production.</p>
            <p><strong>Benefits:</strong> Reduces the appearance of fine lines, wrinkles, acne scars, and hyperpigmentation, leading to firmer, more even-toned skin.</p>
          </div>
        </div>

        <div className="treatment-card">
          <div className="treatment-image-wrapper">
            <img src={peelImg} alt="Chemical Peels" />
          </div>
          <div className="treatment-content">
            <h3><span className="treatment-emoji"></span> Chemical Peels</h3>
            <p><strong>Solution:</strong> A chemical solution is applied to exfoliate the outer layers of skin, revealing fresh, youthful skin underneath.</p>
            <p><strong>Benefits:</strong> Treats acne, dark spots, sun damage, and signs of aging while improving skin texture and brightness.</p>
          </div>
        </div>

        <div className="treatment-card">
          <div className="treatment-image-wrapper">
            <img src={prpImg} alt="PRP Skin Rejuvenation" />
          </div>
          <div className="treatment-content">
            <h3><span className="treatment-emoji"></span> PRP (Platelet-Rich Plasma) Skin Rejuvenation</h3>
            <p><strong>Solution:</strong> Uses your own blood’s platelets to promote cell regeneration and collagen production for skin rejuvenation.</p>
            <p><strong>Benefits:</strong> Reduces fine lines, enhances skin texture, and promotes natural healing and youthful skin.</p>
          </div>
        </div>
      </section>


      {/* Reviews Section */}
      <section className="standalone-reviews">
        <ReviewsSection />
      </section>

      {/* Video Section */}
      <section className="video-section" style={{ padding: '0 1.5rem 3rem', display: 'flex', justifyContent: 'center' }}>
        <video 
          src={clinicVideo} 
          controls 
          autoPlay 
          muted
          loop
          style={{ width: '100%', maxWidth: '900px', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }} 
        />
      </section>

      {/* Why Trust Us Section */}
      <section className="trust-section">
        <h2 className="section-title">
          Why <span className="text-red">Trust Us?</span>
        </h2>

        <div className="trust-items">
          <div className="trust-item">
            <div className="trust-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D42A2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <div>
              <h4>Doctor Experience</h4>
              <p>
                Over 15+ years of specialized experience in dermatology and
                advanced Skin restoration procedures.
              </p>
            </div>
          </div>

          <div className="trust-item">
            <div className="trust-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D42A2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="M9 12l2 2 4-4"/>
              </svg>
            </div>
            <div>
              <h4>Certifications</h4>
              <p>
                Certified by international Skin restoration boards and leading
                medical associations.
              </p>
            </div>
          </div>

          <div className="trust-item">
            <div className="trust-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D42A2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div>
              <h4>5000+ Happy Patients</h4>
              <p>
                Proven track record with thousands of successful transformations
                and patient satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-top">
          <img src={logo} alt="GroSkin" className="footer-logo-img" />
          <p className="footer-tagline">
            Restore your confidence today with our expert Skin restoration
            solutions.<br />Book your consultation now!
          </p>
        </div>

        <div className="footer-services">
          <h4>Our Services</h4>
          <ul>
            <li>Laser Skin Resurfacing</li>
            <li>Microneedling</li>
            <li>Chemical Peels  </li>
            <li>PRP (Platelet-Rich Plasma) Skin Rejuvenation</li>
          </ul>
        </div>

        <div className="footer-contact">
          <div className="contact-item">
            <LocationIcon />
            <span>138/C, Thiruvenkatasamy Rd W, R.S. Puram, Coimbatore, Tamil Nadu 641002</span>
          </div>
          <div className="contact-item">
            <MailIcon />
            <span>adgroSkincbe@gmail.com</span>
          </div>
          <div className="contact-item">
            <PhoneIcon />
            <span>8601556789</span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; GroSkin & GloSkin. All rights reserved.</p>
        </div>
      </footer>

      {/* Sticky Bottom CTA */}
      <div className="sticky-cta">
        <a href={PHONE_NUMBER} className="cta-button sticky">
          <PhoneIcon />
          BOOK INSTANT CONSULTATION
        </a>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/thank-you" element={<ThankYou />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App

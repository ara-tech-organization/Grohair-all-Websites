import { useState, useEffect, useCallback } from 'react'
import './App.css'
import logoHeader from './assets/logo-header.png'
import footerLogo from './assets/footer-logo.png'
import heroBg from './assets/bg-hero.jpg'
import laserImg from './assets/laser.jpg'
import microneedlingImg from './assets/microneedling.jpg'
import chemicalPeelsImg from './assets/chemical-peels.jpg'
import prpImg from './assets/prp.jpg'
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

const PHONE_NUMBER = 'tel:+919411656789'
const COOKIE_POLICY_URL = 'https://adgrohairgloskinchidambaram.in/cookie-policy.html'
const PRIVACY_POLICY_URL = 'https://adgrohairgloskinchidambaram.in/privacy-policy.html'
const TERMS_CONDITIONS_URL = 'https://adgrohairgloskinchidambaram.in/terms-and-conditions.html'
const REFUND_CANCELLATION_URL = 'https://adgrohairgloskinchidambaram.in/refund-cancellation-policy.html'
const COOKIE_CONSENT_KEY = 'grohair_cookie_consent'

const problems = [
  {
    emoji: '',
    title: 'Acne Breakouts?',
    lines: [
      'Struggling with stubborn pimples or acne?',
      "Don't let it affect your confidence.",
      'Get expert treatment to clear your skin and prevent scarring.',
    ],
  },
  {
    emoji: '',
    title: 'Dark Spots & Hyperpigmentation?',
    lines: [
      'Tired of uneven skin tone and dark spots?',
      'Sun damage or post-acne scars can worsen over time.',
      'Consult a specialist to brighten and even out your skin.',
    ],
  },
  {
    emoji: '',
    title: 'Fine Lines and Wrinkles?',
    lines: [
      'Noticing wrinkles or sagging skin?',
      'It could be a sign of skin aging or sun damage.',
      'Revitalize your skin with targeted anti-aging treatments.',
    ],
  },
  {
    emoji: '',
    title: 'Dry, Dehydrated Skin?',
    lines: [
      'Skin feeling tight, flaky, or rough?',
      'Environmental factors and lack of moisture can cause this.',
      'Restore hydration and smoothness with nourishing skin care treatments.',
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
      <p className="section-label">Are you facing skin problem?</p>
      <div className="problem-carousel">
        <button className="problem-arrow" onClick={prev} aria-label="Previous">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>

        <div className="problem-card">
          <h3 className="problem-card-title"><span className="problem-emoji">{item.emoji}</span> {item.title}</h3>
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

const reviews = [
  {
    name: 'Jeeva K',
    time: '16 weeks ago',
    text: 'I recently completed three skin rejuvenation sessions at Advanced GroHair & GloSkin, and the overall experience has been highly satisfying. The clinic maintains excellent hygiene standards, and the staff is well-trained, courteous, and professional. Each session was conducted efficiently, with the medical team explaining the procedure clearly and ensuring comfort throughout. I am excited to continue my sessions and see visible changes in my skin.',
  },
  {
    name: 'Raja D',
    time: '8 weeks ago',
    text: 'I recently completed a treatment for my skin at Advanced GroHair & GloSkin, and the overall experience has been highly satisfying. The clinic maintains excellent hygiene standards, and the staff is well-trained, courteous, and professional. Each session was handled well, especially therapist Mansoor who treated me with great care and professionalism.',
  },
  {
    name: 'Arjun Brintha',
    time: '5 weeks ago',
    text: 'I had a very good consultation experience. The consultant explained my problem clearly and suggested the right treatment. The staff were friendly and the clinic was clean and professional. I feel confident and satisfied after my visit.',
  },
  {
    name: 'Inba Sekar',
    time: '2 weeks ago',
    text: "I recently visited this clinic and I'm really satisfied with their consultation and the Doctor clearly explained the problem.",
  },
  {
    name: 'Raja Sree',
    time: '6 days ago',
    text: "I visited this clinic for a skin consultation and I'm very happy with the service. The consultation was very thorough, and the doctor Elakiya patiently answered all my questions. They suggested a customized treatment plan. The staff is supportive and the follow-ups are well organized.",
  },
]

function ReviewsCarousel() {
  const [paused, setPaused] = useState(false)
  // Duplicate reviews for seamless infinite scroll
  const doubledReviews = [...reviews, ...reviews]

  return (
    <div
      className="reviews-carousel-wrapper"
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className={`reviews-track ${paused ? 'paused' : ''}`}>
        {doubledReviews.map((review, i) => (
          <div className="review-card" key={i}>
            <div className="review-header">
              <div className="review-avatar">
                {review.name.charAt(0)}
              </div>
              <div className="review-info">
                <p className="review-name">{review.name}</p>
              </div>
            </div>
            <div className="review-stars">
              {[...Array(5)].map((_, j) => (
                <StarIcon key={j} />
              ))}
              <span className="review-time">{review.time}</span>
            </div>
            <p className="review-text">{review.text}</p>
            <div className="review-google">
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span>Google Review</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ReviewsSectionWrapper() {
  return (
    <section className="reviews-section">
      <h2 className="section-title">
        Real Stories, <span className="text-red">Real Results</span>
      </h2>
      <ReviewsCarousel />
    </section>
  )
}

function CookieConsentBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem(COOKIE_CONSENT_KEY)) {
        setVisible(true)
      }
    } catch {
      setVisible(true)
    }
  }, [])

  const handleReject = () => {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, 'rejected')
    } catch {
      // localStorage unavailable, just hide the banner
    }
    setVisible(false)
  }

  const goToCookiePolicy = () => {
    window.location.href = COOKIE_POLICY_URL
  }

  if (!visible) return null

  return (
    <div className="cookie-banner">
      <p className="cookie-banner-text">
        We use cookies to enhance your browsing experience, analyze site
        traffic and personalize content. Read our{' '}
        <a href={COOKIE_POLICY_URL} className="cookie-banner-link">
          Cookie Policy
        </a>{' '}
        to learn more about how we use cookies.
      </p>
      <div className="cookie-banner-actions">
        <button type="button" className="cookie-btn cookie-btn-reject" onClick={handleReject}>
          Reject
        </button>
        <button type="button" className="cookie-btn cookie-btn-customize" onClick={goToCookiePolicy}>
          Customize
        </button>
        <button type="button" className="cookie-btn cookie-btn-accept" onClick={goToCookiePolicy}>
          Accept
        </button>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <img src={logoHeader} alt="GloSkin" className="header-logo" />
        <nav className="header-nav">
          <a href="#treatments" className="nav-link">Treatments</a>
          <a href={PHONE_NUMBER} className="header-phone" aria-label="Call us">
            <PhoneIcon />
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>
              Consult Expert Skin<br />
              <span className="hero-highlight">Doctor in Chidambaram</span>
            </h1>
            <p className="hero-subtitle">Best Skin treatment in Chidambaram</p>
            <a href={PHONE_NUMBER} className="cta-button">
              <PhoneIcon />
              Speak to Skin Doctor Instantly
            </a>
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
            <img src={microneedlingImg} alt="Microneedling Dermaroller Therapy" />
          </div>
          <div className="treatment-content">
            <h3><span className="treatment-emoji"></span> Microneedling (Dermaroller Therapy)</h3>
            <p><strong>Solution:</strong> Tiny needles are used to create micro-injuries in the skin, which trigger the body's healing process and boost collagen production.</p>
            <p><strong>Benefits:</strong> Reduces the appearance of fine lines, wrinkles, acne scars, and hyperpigmentation, leading to firmer, more even-toned skin.</p>
          </div>
        </div>

        <div className="treatment-card">
          <div className="treatment-image-wrapper">
            <img src={chemicalPeelsImg} alt="Chemical Peels" />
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
            <p><strong>Solution:</strong> Uses your own blood's platelets to promote cell regeneration and collagen production for skin rejuvenation.</p>
            <p><strong>Benefits:</strong> Reduces fine lines, enhances skin texture, and promotes natural healing and youthful skin.</p>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <ReviewsSectionWrapper />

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
                advanced skin rejuvenation procedures.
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
                Certified by international dermatology boards and leading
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
          <img src={footerLogo} alt="GloSkin" className="footer-logo-img" />
          <p className="footer-tagline">
            Restore your confidence today with our expert skin care
            solutions.<br />Book your consultation now!
          </p>
        </div>

        <div className="footer-services">
          <h4>Our Services</h4>
          <ul>
            <li>Laser Skin Resurfacing</li>
            <li>Microneedling</li>
            <li>Chemical Peels</li>
            <li>PRP Skin Rejuvenation</li>
          </ul>
        </div>

        <div className="footer-contact">
          <div className="contact-item">
            <LocationIcon />
            <span>First Floor, 88, E Car St, above HDFC Bank, Chidambaram, Tamil Nadu 608001</span>
          </div>
          <div className="contact-item">
            <MailIcon />
            <span>chidambaram@adgrohair.com</span>
          </div>
          <div className="contact-item">
            <PhoneIcon />
            <span>9411656789</span>
          </div>
        </div>

        <div className="footer-legal">
          <h4>Legal</h4>
          <div className="footer-legal-grid">
            <a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer">Privacy Policy</a>
            <a href={REFUND_CANCELLATION_URL} target="_blank" rel="noopener noreferrer">Refund &amp; Cancellation Policy</a>
            <a href={TERMS_CONDITIONS_URL} target="_blank" rel="noopener noreferrer">Terms &amp; Conditions</a>
            <a href={COOKIE_POLICY_URL} target="_blank" rel="noopener noreferrer">Cookie Policy</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; GroHair & GloSkin. All rights reserved.</p>
        </div>
      </footer>

      {/* Cookie Consent Banner */}
      <CookieConsentBanner />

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

export default App

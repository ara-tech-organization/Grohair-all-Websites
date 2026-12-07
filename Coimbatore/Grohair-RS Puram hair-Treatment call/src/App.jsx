import { useState, useEffect, useCallback } from 'react'
import './App.css'
import logo from './assets/logo.jpg'
import heroBg from './assets/hero-bg.jpg'
import prpImg from './assets/prp.jpg'
import gfcImg from './assets/gfc.jpg'
import mesoImg from './assets/mesotheraphy.jpg'
import dandruffImg from './assets/dandruff.jpg'
import before1 from './assets/before&after/before1.png'
import after1 from './assets/before&after/after1.png'
import before2 from './assets/before&after/before2.png'
import after2 from './assets/before&after/after2.png'
import before3 from './assets/before&after/before3.png'
import after3 from './assets/before&after/after3.png'
import before4 from './assets/before&after/before4.png'
import after4 from './assets/before&after/after4.png'
import before5 from './assets/before&after/before5.png'
import after5 from './assets/before&after/after5.png'
import clinicVideo from './assets/video.mp4'

// Inline SVG icons to avoid external dependencies
const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)


const CheckCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill="#D42A2A" opacity="0.12" />
    <path d="M9 12l2 2 4-4" stroke="#D42A2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FBBF24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)

const LocationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)

const PHONE_NUMBER = 'tel:+918601556789'

const problems = [
  {
    title: 'Acne & Scars?',
    lines: [
      'Frequent breakouts or stubborn acne marks?',
      'Consult our skin experts for a clear glowing skin.',
      'Advanced clinical treatments for acne control.',
    ],
  },
  {
    title: 'Dull Skin?',
    lines: [
      'Skin losing its natural glow and radiance?',
      'Revitalize your skin with advanced facials.',
      'Restore your youthful brightness today.',
    ],
  },
  {
    title: 'Pigmentation?',
    lines: [
      'Uneven skin tone or dark patches?',
      'Effective treatments for tanning and melasma.',
      'Get even-toned, bright, and healthy skin.',
    ],
  },
  {
    title: 'Hair Fall?',
    lines: [
      'Losing more hair than usual?',
      "Don't ignore early signs of hair fall.",
      'Get expert care before it worsens.',
    ],
  },
  {
    title: 'Bald Patches?',
    lines: [
      'Noticing visible gaps or patchy hair loss?',
      'It could be a serious scalp condition.',
      'Consult a specialist before it spreads.',
    ],
  },
  {
    title: 'Slow Hair Growth?',
    lines: [
      'Hair not growing even after treatments?',
      'Weak roots and poor scalp health may be the reason.',
      'Restore natural growth with the right care.',
    ],
  },
  {
    title: 'Dandruff?',
    lines: [
      'Constant itching and flakes on your scalp?',
      'Dandruff can damage hair roots if untreated.',
      'Get proper scalp treatment for lasting relief.',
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
      <p className="section-label">Are you facing Skin or Hair Problems?</p>
      <div className="problem-carousel">
        <button className="problem-arrow" onClick={prev} aria-label="Previous">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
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
            <polyline points="9 18 15 12 9 6" />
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
    text: "I’ve been receiving skin treatments at Advanced Glow Clinic with Dr. Jasmine, and the experience has been absolutely wonderful! She is genuinely cares about my results. My skin has improved visibly, and I always feel confident after every session. Highly recommend her expertise to anyone looking for effective and personalized skincare! 💆‍♀️✨",
  },
  {
    name: 'Kavithalaya Kannan',
    time: 'a month ago',
    text: "I have been visiting adgrow hair clinic for OLT treatment .Treatment went well .Doctors and staffs are very polite and kind.They give good haircare tips.Now I'm satisfied with these results.Thank you.",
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
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              <span>Google Review</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const baSlides = [
  { before: before1, after: after1 },
  { before: before2, after: after2 },
  { before: before3, after: after3 },
  { before: before4, after: after4 },
  { before: before5, after: after5 },
]

function ResultsSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const totalSlides = baSlides.length

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }, [totalSlides])

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  // Auto-play carousel
  useEffect(() => {
    const timer = setInterval(nextSlide, 4000)
    return () => clearInterval(timer)
  }, [nextSlide])

  return (
    <section className="results-section">
      <h2 className="section-title">
        Success Stories <span className="text-red">from Patients </span>
      </h2>
      <p className="section-subtitle">
        Visible transformations of our patients
      </p>

      {/* Zigzag Before/After Carousel */}
      <div className="ba-carousel">
        <div className="ba-zigzag">
          {/* Before — top left */}
          <div className="ba-card ba-before">
            <span className="ba-tag before">Before</span>
            <img src={baSlides[currentSlide].before} alt="Before treatment" />
          </div>
          {/* After — bottom right */}
          <div className="ba-card ba-after">
            <span className="ba-tag after">After</span>
            <img src={baSlides[currentSlide].after} alt="After treatment" />
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="ba-controls">
          <button className="ba-arrow" onClick={prevSlide} aria-label="Previous">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <div className="ba-dots">
            {baSlides.map((_, i) => (
              <button
                key={i}
                className={`ba-dot ${i === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
          <button className="ba-arrow" onClick={nextSlide} aria-label="Next">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Reviews Section removed from here as it is now standalone */}
    </section>
  )
}

function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    timeSlot: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const apiData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      date: formData.date,
      time: formData.timeSlot,
      message: formData.message
    };

    try {
      const response = await fetch('https://adgrocoimbatore.com/api/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(apiData),
      });

      const result = await response.json();

      if (result.success) {
        alert('Booking submitted successfully! We will contact you shortly.');
        setFormData({ name: '', email: '', phone: '', date: '', timeSlot: '', message: '' });
      } else {
        alert('Submission failed: ' + (result.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h3>Book Your Consultation</h3>
      <div className="form-group">
        <input type="text" name="name" placeholder="Name" required value={formData.name} onChange={handleChange} />
      </div>
      <div className="form-group">
        <input type="email" name="email" placeholder="Email ID" required value={formData.email} onChange={handleChange} />
      </div>
      <div className="form-group">
        <input type="tel" name="phone" placeholder="Phone Number" required value={formData.phone} onChange={handleChange} />
      </div>
      <div className="form-row">
        <div className="form-group">
          <input type="date" name="date" required value={formData.date} onChange={handleChange} />
        </div>
        <div className="form-group">
          <select name="timeSlot" required value={formData.timeSlot} onChange={handleChange}>
            <option value="" disabled>Time Slot</option>
            <option value="Morning (9AM - 12PM)">Morning (9AM - 12PM)</option>
            <option value="Afternoon (12PM - 4PM)">Afternoon (12PM - 4PM)</option>
            <option value="Evening (4PM - 8PM)">Evening (4PM - 8PM)</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <textarea name="message" placeholder="Message/Symptoms (Optional)" rows="2" value={formData.message} onChange={handleChange}></textarea>
      </div>
      <button type="submit" className="submit-btn" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Request Callback'}
      </button>
    </form>
  )
}

function App() {
  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <img src={logo} alt="Grohair" className="header-logo" />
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
            <div className="hero-text">
              <h1>
                Consult Expert Hair Doctor <br />
                <span className="hero-highlight">in R.S. Puram</span>
              </h1>
              <p className="hero-subtitle">Best Hair treatment in R.S. Puram</p>

              <a href={PHONE_NUMBER} className="hero-cta-btn blink-button">
                <PhoneIcon />
                Speak to Hair Doctor Instantly
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges - Google Rating + Guarantee Stamp */}
      <section className="badges-section">
        <div className="google-rating">
          <div className="g-icon">
            <svg width="28" height="28" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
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
          Our Advanced <span className="text-red">Hair Solutions</span>
        </h2>

        <div className="treatment-card">
          <div className="treatment-image-wrapper">
            <img src={prpImg} alt="PRP Treatment" />
          </div>
          <div className="treatment-content">
            <h3><span className="treatment-emoji"></span> PRP Treatment</h3>
            <p>Boost natural hair growth using your own growth factors.</p>
            <p>Strengthens hair roots and reduces hair fall effectively.</p>
          </div>
        </div>

        <div className="treatment-card">
          <div className="treatment-image-wrapper">
            <img src={gfcImg} alt="GFC Treatment" />
          </div>
          <div className="treatment-content">
            <h3><span className="treatment-emoji"></span> GFC Treatment</h3>
            <p>Advanced growth factor therapy for faster and stronger results.</p>
            <p>Improves hair density and promotes healthy regrowth.</p>
          </div>
        </div>

        <div className="treatment-card">
          <div className="treatment-image-wrapper">
            <img src={mesoImg} alt="Mesotherapy" />
          </div>
          <div className="treatment-content">
            <h3><span className="treatment-emoji"></span> Mesotherapy</h3>
            <p>Nutrient-rich injections to nourish hair follicles.</p>
            <p>Helps improve hair thickness and overall scalp condition.</p>
          </div>
        </div>

        <div className="treatment-card">
          <div className="treatment-image-wrapper">
            <img src={dandruffImg} alt="Dandruff & Scalp Treatments" />
          </div>
          <div className="treatment-content">
            <h3><span className="treatment-emoji"></span> Dandruff &amp; Scalp Treatments</h3>
            <p>Target the root cause of dandruff and scalp issues.</p>
            <p>Reduces itching, flakes, and restores scalp health.</p>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="standalone-reviews">
        <h2 className="section-title">
          Real Stories, <span className="text-red">Real Results</span>
        </h2>
        <ReviewsCarousel />
      </section>

      {/* Real Results Section */}
      <ResultsSection />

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
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div>
              <h4>Doctor Experience</h4>
              <p>
                Over 15+ years of specialized experience in trichology and
                advanced hair restoration procedures.
              </p>
            </div>
          </div>

          <div className="trust-item">
            <div className="trust-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D42A2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <div>
              <h4>Certifications</h4>
              <p>
                Certified by international hair restoration boards and leading
                medical associations.
              </p>
            </div>
          </div>

          <div className="trust-item">
            <div className="trust-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D42A2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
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
          <img src={logo} alt="" className="footer-logo-img" />
          <p className="footer-tagline">
            Restore your confidence today with our expert skin & hair solutions.<br />Book your consultation now!
          </p>
        </div>

        <div className="footer-services">
          <h4>Our Services</h4>
          <ul>
            <li>PRP Therapy</li>
            <li>GFC Therapy</li>
            <li>Mesotherapy</li>
            <li>Dandruff & Scalp Treatment</li>
          </ul>
        </div>

        <div className="footer-contact">
          <div className="contact-item">
            <LocationIcon />
            <span>138/C, Thiruvenkatasamy Rd W, R.S. Puram, Coimbatore, Tamil Nadu 641002</span>
          </div>
          <div className="contact-item">
            <MailIcon />
            <span>adgrohaircbe@gmail.com</span>
          </div>
          <div className="contact-item">
            <PhoneIcon />
            <span>8601556789</span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; Grohair. All rights reserved.</p>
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

export default App

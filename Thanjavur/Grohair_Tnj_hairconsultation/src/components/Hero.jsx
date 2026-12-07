import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import beforeImg from '../assets/beforeafter/1.png'
import afterImg from '../assets/beforeafter/2.png'

function to24HourSlot(time) {
  const [, hourStr, minute, period] = time.match(/(\d+):(\d+)\s*(AM|PM)/i) || []
  if (!hourStr) return time
  let hour = parseInt(hourStr, 10)
  if (period.toUpperCase() === 'PM' && hour !== 12) hour += 12
  if (period.toUpperCase() === 'AM' && hour === 12) hour = 0
  return `${String(hour).padStart(2, '0')}:${minute}`
}

function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

function Hero() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    treatment: '',
    captchaInput: '',
  })
  const [captcha, setCaptcha] = useState(generateCaptcha)
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' })
    }
  }

  const refreshCaptcha = useCallback(() => {
    setCaptcha(generateCaptcha())
    setFormData((prev) => ({ ...prev, captchaInput: '' }))
  }, [])

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Please enter a valid name'
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    const phoneRegex = /^[6-9]\d{9}$/
    if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number'
    }

    if (!formData.date) {
      newErrors.date = 'Please select a date'
    } else {
      const selected = new Date(formData.date)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (selected < today) {
        newErrors.date = 'Date cannot be in the past'
      }
    }

    if (!formData.time) {
      newErrors.time = 'Please select a time'
    }

    if (!formData.treatment) {
      newErrors.treatment = 'Please select a treatment'
    }

    if (formData.captchaInput !== captcha) {
      newErrors.captchaInput = 'Captcha does not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      const response = await fetch(
        'https://adgrohairgloskinthanjavur.com/api/mail.php',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            date: formData.date,
            time: formData.time,
            treatment: formData.treatment,
            source: 'Website Form',
          }),
        }
      )
      const data = await response.json()
      if (data.success) {
        // CRM lead capture — disabled for now
        // try {
        //   await fetch('https://crm.discovertechnologies.co/api/v1/website/form', {
        //     method: 'POST',
        //     headers: {
        //       'Content-Type': 'application/json',
        //       'X-API-Key':
        //         'c8b148da9574c7de4f0aef024aadfa0948461314759ba0655f253671d9edc1d6',
        //     },
        //     body: JSON.stringify({
        //       name: formData.name.trim(),
        //       mobile: formData.phone.trim(),
        //       treatment: formData.treatment,
        //       date: formData.date,
        //       slot: to24HourSlot(formData.time),
        //     }),
        //   })
        // } catch {
        //   // CRM lead capture failed, but mail was already sent — continue
        // }
        navigate('/thank-you')
      } else {
        alert('Something went wrong. Please try again.')
        refreshCaptcha()
      }
    } catch {
      alert('Network error. Please check your connection and try again.')
      refreshCaptcha()
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="hero">
      <div className="hero-layout">
        {/* LEFT - Booking Form */}
        <div className="hero-form-card" id="hero-form">
              <h2 className="hero-form-title">
                Book An Appointment<br />Thanjavur
              </h2>
              <form className="hero-form" onSubmit={handleSubmit} noValidate>
                <div className="hero-form-row">
                  <div className="hero-field">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      className={errors.name ? 'input-error' : ''}
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>
                  <div className="hero-field">
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      className={errors.email ? 'input-error' : ''}
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>
                </div>
                <div className="hero-form-row">
                  <div className="hero-field">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Your Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className={errors.phone ? 'input-error' : ''}
                    />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>
                  <div className="hero-field">
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={errors.date ? 'input-error' : ''}
                    />
                    {errors.date && <span className="field-error">{errors.date}</span>}
                  </div>
                </div>
                <div className="hero-form-row">
                  <div className="hero-field">
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className={errors.time ? 'input-error' : ''}
                    >
                      <option value="">Select Time</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="10:30 AM">10:30 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="11:30 AM">11:30 AM</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="12:30 PM">12:30 PM</option>
                      <option value="1:00 PM">1:00 PM</option>
                      <option value="1:30 PM">1:30 PM</option>
                      <option value="2:00 PM">2:00 PM</option>
                      <option value="2:30 PM">2:30 PM</option>
                      <option value="3:00 PM">3:00 PM</option>
                      <option value="3:30 PM">3:30 PM</option>
                      <option value="4:00 PM">4:00 PM</option>
                      <option value="4:30 PM">4:30 PM</option>
                      <option value="5:00 PM">5:00 PM</option>
                      <option value="5:30 PM">5:30 PM</option>
                      <option value="6:00 PM">6:00 PM</option>
                      <option value="6:30 PM">6:30 PM</option>
                      <option value="7:00 PM">7:00 PM</option>
                      <option value="7:30 PM">7:30 PM</option>
                      <option value="8:00 PM">8:00 PM</option>
                    </select>
                    {errors.time && <span className="field-error">{errors.time}</span>}
                  </div>
                  <div className="hero-field">
                    <select
                      name="treatment"
                      value={formData.treatment}
                      onChange={handleChange}
                      className={errors.treatment ? 'input-error' : ''}
                    >
                      <option value="">Select Treatment</option>
                      <option value="Stem X Pro">Stem X Pro</option>
                      <option value="Mesotherapy">Mesotherapy</option>
                      <option value="Oxygen Laser Therapy">Oxygen Laser Therapy</option>
                      <option value="Scalp Micropigmentation">Scalp Micropigmentation</option>
                      <option value="PRP Pro+">PRP Pro+</option>
                      <option value="GFC Treatment">GFC Treatment</option>
                      <option value="Regen Pro 9 Therapy">Regen Pro 9 Therapy</option>
                      <option value="Advanced Gel PRP">Advanced Gel PRP</option>
                      <option value="Dandruff & Scalp Treatment">Dandruff & Scalp Treatment</option>
                    </select>
                    {errors.treatment && <span className="field-error">{errors.treatment}</span>}
                  </div>
                </div>
                <div className="hero-captcha-row">
                  <div className="hero-captcha-display">
                    <span className="hero-captcha-text">{captcha}</span>
                  </div>
                  <button
                    type="button"
                    className="hero-captcha-refresh"
                    onClick={refreshCaptcha}
                    aria-label="Refresh captcha"
                  >
                    ↻
                  </button>
                  <div className="hero-field hero-field-captcha">
                    <input
                      type="text"
                      name="captchaInput"
                      placeholder="Enter Captcha"
                      value={formData.captchaInput}
                      onChange={handleChange}
                      className={errors.captchaInput ? 'input-error' : ''}
                    />
                    {errors.captchaInput && <span className="field-error">{errors.captchaInput}</span>}
                  </div>
                </div>
                <button type="submit" className="hero-form-btn" disabled={loading}>
                  {loading ? 'Submitting...' : 'Book An Appointment'}
                </button>
              </form>
        </div>

        {/* CENTER - Heading & Trust */}
        <div className="hero-center">
          <h1>
            <span className="highlight">Flaunt</span> Your Hair<br />
            Like Never Before
          </h1>
          <div className="hero-tags">
            <span>Stunning Results</span>
            <span className="tag-divider">|</span>
            <span>Successful Treatments</span>
            <span className="tag-divider">|</span>
            <span>Painless Procedures</span>
          </div>
          <div className="hero-trust">
            <div className="hero-google-rating">
              <span className="google-g">G</span>
              <div className="rating-info">
                <span className="rating-label">Google Rating <strong>4.8/5</strong></span>
                <div className="rating-stars">★★★★<span className="star-half">★</span></div>
              </div>
            </div>
            <div className="hero-guarantee">
              <svg className="guarantee-seal" viewBox="0 0 200 200" width="180" height="180">
                <defs>
                  <path id="curveTop" d="M 35,100 A 65,65 0 0,1 165,100" fill="none" />
                  <path id="curveBottom" d="M 165,105 A 65,65 0 0,1 35,105" fill="none" />
                </defs>
                <circle cx="100" cy="100" r="94" fill="none" stroke="#d41920" strokeWidth="4" />
                <circle cx="100" cy="100" r="78" fill="none" stroke="#d41920" strokeWidth="2" />
                <text fill="#d41920" fontFamily="Poppins, sans-serif" fontSize="13" fontWeight="700" letterSpacing="3">
                  <textPath href="#curveTop" startOffset="50%" textAnchor="middle">QUICK RESULTS</textPath>
                </text>
                <text fill="#d41920" fontFamily="Poppins, sans-serif" fontSize="12" fontWeight="700" letterSpacing="2.5">
                  <textPath href="#curveBottom" startOffset="50%" textAnchor="middle">VISIBLE RESULTS</textPath>
                </text>
                <text x="100" y="88" textAnchor="middle" fill="#d41920" fontSize="12" letterSpacing="4">&#9733;&#9733;&#9733;</text>
                <line x1="30" y1="93" x2="78" y2="93" stroke="#d41920" strokeWidth="2" />
                <line x1="122" y1="93" x2="170" y2="93" stroke="#d41920" strokeWidth="2" />
                <text x="100" y="112" textAnchor="middle" fill="#d41920" fontFamily="Poppins, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">GUARANTEE</text>
                <line x1="30" y1="118" x2="78" y2="118" stroke="#d41920" strokeWidth="2" />
                <line x1="122" y1="118" x2="170" y2="118" stroke="#d41920" strokeWidth="2" />
                <text x="100" y="134" textAnchor="middle" fill="#d41920" fontSize="12" letterSpacing="4">&#9733;&#9733;&#9733;</text>
              </svg>
            </div>
          </div>
        </div>

        {/* RIGHT - Before/After */}
        <div className="hero-before-after">
          <div className="ba-image ba-before">
            <img src={beforeImg} alt="Before and After treatment" />
            <span className="ba-hero-label ba-hero-before">Before</span>
            <span className="ba-hero-label ba-hero-after">After</span>
            <div className="ba-dots ba-dots-top">
              <span></span><span></span><span></span><span></span>
            </div>
          </div>
          <div className="ba-image ba-after">
            <img src={afterImg} alt="Before and After treatment" />
            <span className="ba-hero-label ba-hero-before">Before</span>
            <span className="ba-hero-label ba-hero-after">After</span>
            <div className="ba-dots ba-dots-bottom">
              <span></span><span></span><span></span><span></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

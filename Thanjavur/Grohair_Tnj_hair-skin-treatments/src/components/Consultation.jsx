import { useState, useCallback } from 'react'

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

function Consultation() {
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
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const refreshCaptcha = useCallback(() => {
    setCaptcha(generateCaptcha())
    setFormData((prev) => ({ ...prev, captchaInput: '' }))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (formData.captchaInput !== captcha) {
      alert('Captcha does not match. Please try again.')
      refreshCaptcha()
      return
    }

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
        setSubmitted(true)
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
    <section className="consultation" id="consultation">
      <div className="consultation-container">
        {submitted ? (
          <div className="consultation-success">
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
            <h2>Thank You!</h2>
            <p>
              We've received your appointment request. Our team will contact you
              within 24 hours to confirm your booking.
            </p>
          </div>
        ) : (
          <>
            <h2 className="consultation-title">
              Book An Appointment<br />Thanjavur
            </h2>
            <form className="consultation-form" onSubmit={handleSubmit}>
              <div className="consult-row">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="consult-row">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
                <input
                  type="date"
                  name="date"
                  placeholder="Select Date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="consult-row">
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Time</option>
                  <option value="9:00 AM">9:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="2:00 PM">2:00 PM</option>
                  <option value="3:00 PM">3:00 PM</option>
                  <option value="4:00 PM">4:00 PM</option>
                  <option value="5:00 PM">5:00 PM</option>
                  <option value="6:00 PM">6:00 PM</option>
                  <option value="7:00 PM">7:00 PM</option>
                </select>
                <select
                  name="treatment"
                  value={formData.treatment}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Treatment</option>
                  <option value="hair-fall">Hair Fall Treatment</option>
                  <option value="prp">PRP Therapy</option>
                  <option value="scalp-analysis">Scalp Analysis</option>
                  <option value="dandruff">Dandruff Treatment</option>
                  <option value="hair-regrowth">Hair Regrowth Program</option>
                  <option value="herbal">Herbal Hair Therapy</option>
                </select>
              </div>
              <div className="captcha-row">
                <div className="captcha-display">
                  <span className="captcha-text">{captcha}</span>
                </div>
                <button
                  type="button"
                  className="captcha-refresh"
                  onClick={refreshCaptcha}
                  aria-label="Refresh captcha"
                >
                  ↻
                </button>
                <input
                  type="text"
                  name="captchaInput"
                  placeholder="Enter Captcha"
                  value={formData.captchaInput}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="consult-submit" disabled={loading}>
                {loading ? 'Booking...' : 'Book An Appointment'}
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  )
}

export default Consultation

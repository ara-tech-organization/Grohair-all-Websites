import { useState, useCallback, useRef } from 'react'

const WEBHOOK_URL =
  'https://kovilambakkam.discovertechnologies.co/api/v1/integrations/webhooks/website'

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
    _gotcha: '',
  })
  const submissionId = useRef(crypto.randomUUID()).current
  const [sending, setSending] = useState(false)
  const [captcha, setCaptcha] = useState(generateCaptcha)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const refreshCaptcha = useCallback(() => {
    setCaptcha(generateCaptcha())
    setFormData((prev) => ({ ...prev, captchaInput: '' }))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (sending) return
    if (formData.captchaInput !== captcha) {
      alert('Captcha does not match. Please try again.')
      refreshCaptcha()
      return
    }
    setSending(true)
    const payload = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      city: 'Kovilambakkam',
      treatment: formData.treatment,
      message: `Appointment request: ${formData.date} at ${formData.time}`,
      _gotcha: formData._gotcha,
      submission_id: submissionId,
      form_id: location.pathname,
    }
    try {
      const r = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!r.ok) throw new Error(String(r.status))
      setSubmitted(true)
    } catch (err) {
      setSending(false)
      alert(
        err.message === '429'
          ? 'Too many tries, please wait a few minutes.'
          : 'Could not send, please try again.'
      )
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
              Book An Appointment<br />Kovilambakkam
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
              <input
                type="text"
                name="_gotcha"
                value={formData._gotcha}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }}
              />
              <button type="submit" className="consult-submit" disabled={sending}>
                {sending ? 'Sending...' : 'Book An Appointment'}
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  )
}

export default Consultation

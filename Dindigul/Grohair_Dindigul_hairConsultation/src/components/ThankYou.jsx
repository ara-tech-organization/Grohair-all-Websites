import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import headerLogo from '../assets/logo.jpg'

function ThankYou() {
  useEffect(() => {
    window.scrollTo(0, 0)
    if (window.dataLayer) {
      window.dataLayer.push({
        event: 'form_submission',
        formType: 'appointment_booking',
        page: '/hairconsultation/thank-you',
      })
      window.dataLayer.push({
        event: 'thank_you_page_view',
        page: '/hairconsultation/thank-you',
      })
    }
  }, [])

  return (
    <section className="thankyou-page">
      <div className="thankyou-card">
        <img src={headerLogo} alt="GroHair" className="thankyou-logo" />
        <div className="thankyou-icon">✅</div>
        <h1>Thank You!</h1>
        <h3>Your Appointment Has Been Booked</h3>
        <p>
          Our team will contact you to confirm your appointment.
          We look forward to helping you on your hair regrowth journey.
        </p>
        <div className="thankyou-details">
          <div className="thankyou-detail-item">
            <span>📞</span>
            <span>For immediate assistance, call <a href="tel:+918270156789">+91 82701 56789</a></span>
          </div>
          <div className="thankyou-detail-item">
            <span>✉️</span>
            <span>adgrohairdgl@gmail.com</span>
          </div>
        </div>
        <Link to="/" className="thankyou-btn">Back to Home</Link>
      </div>
    </section>
  )
}

export default ThankYou

import { useState, useEffect } from 'react'

const COOKIE_POLICY_URL = 'https://adgrohairkaraikudi.in/cookie-policy.html'

function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent')
    if (!consent) setVisible(true)
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted')
    setVisible(false)
  }

  const handleReject = () => {
    localStorage.setItem('cookieConsent', 'rejected')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="cookie-consent" role="dialog" aria-label="Cookie consent">
      <div className="cookie-consent-content">
        <p>
          We use cookies to enhance your browsing experience and analyze our traffic. By clicking
          "Accept", you consent to our use of cookies.{' '}
          <a href={COOKIE_POLICY_URL} target="_blank" rel="noopener noreferrer">
            Learn more
          </a>
        </p>

        <div className="cookie-consent-actions">
          <a
            href={COOKIE_POLICY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cookie-btn-customize"
          >
            Customize
          </a>
          <button type="button" className="cookie-btn-reject" onClick={handleReject}>
            Reject
          </button>
          <button type="button" className="cookie-btn-accept" onClick={handleAccept}>
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}

export default CookieConsent

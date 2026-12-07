import { useEffect, useState } from 'react'

const CONSENT_KEY = 'grohair_cookie_consent'
const COOKIE_POLICY_URL = 'https://adgrohairgloskindindigul.in/cookie-policy'

function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const savedConsent = localStorage.getItem(CONSENT_KEY)
    if (!savedConsent) {
      setVisible(true)
    }
  }, [])

  const handleReject = () => {
    localStorage.setItem(CONSENT_KEY, 'rejected')
    setVisible(false)
  }

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, 'accepted')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="cookie-consent" role="dialog" aria-live="polite" aria-label="Cookie consent">
      <div className="cookie-consent-card">
        <p className="cookie-consent-text">
          We use cookies to enhance your browsing experience, analyze site traffic and
          personalize content. Read our{' '}
          <a href={COOKIE_POLICY_URL} target="_blank" rel="noopener noreferrer">
            Cookie Policy
          </a>{' '}
          to learn more about how we use cookies.
        </p>

        <div className="cookie-consent-actions">
          <button type="button" className="cookie-btn cookie-btn-reject" onClick={handleReject}>
            Reject
          </button>
          <a
            href={COOKIE_POLICY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cookie-btn cookie-btn-customize"
          >
            Customize
          </a>
          <button type="button" className="cookie-btn cookie-btn-accept" onClick={handleAccept}>
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}

export default CookieConsent

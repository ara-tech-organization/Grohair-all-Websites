import { useState } from 'react'

const COOKIE_POLICY_URL = 'https://adgrohairgloskinthanjavur.com/cookie-policy.html'
const CONSENT_KEY = 'grohair_cookie_consent'

function CookieConsent() {
  const [visible, setVisible] = useState(() => !localStorage.getItem(CONSENT_KEY))

  const openCookiePolicy = () => {
    window.open(COOKIE_POLICY_URL, '_blank', 'noopener,noreferrer')
  }

  const handleReject = () => {
    localStorage.setItem(CONSENT_KEY, 'rejected')
    setVisible(false)
  }

  const handleCustomize = () => {
    localStorage.setItem(CONSENT_KEY, 'customized')
    setVisible(false)
    openCookiePolicy()
  }

  const handleAcceptAll = () => {
    localStorage.setItem(CONSENT_KEY, 'accepted')
    setVisible(false)
    openCookiePolicy()
  }

  if (!visible) return null

  return (
    <div className="cookie-consent-banner">
      <p className="cookie-consent-text">
        We use cookies to run this website, understand how it is used, and show relevant offers.
        Read our{' '}
        <a
          href={COOKIE_POLICY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="cookie-consent-link"
        >
          Cookie Policy
        </a>
        . You can accept, reject, or customize your choice.
      </p>
      <div className="cookie-consent-actions">
        <button type="button" className="cookie-btn-reject" onClick={handleReject}>
          Reject
        </button>
        <button type="button" className="cookie-btn-customize" onClick={handleCustomize}>
          Customize
        </button>
        <button type="button" className="cookie-btn-accept" onClick={handleAcceptAll}>
          Accept All
        </button>
      </div>
    </div>
  )
}

export default CookieConsent

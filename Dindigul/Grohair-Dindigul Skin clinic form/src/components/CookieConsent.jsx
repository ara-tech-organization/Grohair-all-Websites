import { useEffect, useState } from 'react'

const COOKIE_POLICY_URL = 'https://adgrohairgloskindindigul.in/cookie-policy'
const CONSENT_KEY = 'cookieConsent'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem(CONSENT_KEY)) setVisible(true)
  }, [])

  const handleReject = () => {
    localStorage.setItem(CONSENT_KEY, 'rejected')
    setVisible(false)
  }

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, 'accepted')
    setVisible(false)
  }

  const handleCustomize = () => {
    window.location.href = COOKIE_POLICY_URL
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-[68px] left-1/2 -translate-x-1/2 w-full max-w-[425px] min-w-[320px] z-[60] px-4 py-4 bg-white border-t border-black/10 shadow-[0_-4px_16px_rgba(0,0,0,0.12)]">
      <p className="text-[12px] text-black/70 leading-relaxed mb-3">
        We use cookies to enhance your browsing experience, analyze site traffic and personalize content. Read our{' '}
        <a
          href={COOKIE_POLICY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-600 underline underline-offset-2 hover:text-red-700"
        >
          Cookie Policy
        </a>{' '}
        to learn more about how we use cookies.
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleReject}
          className="flex-1 text-[12px] font-bold text-black/70 border border-black/20 rounded-full py-2 active:scale-95 transition-all"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={handleCustomize}
          className="flex-1 text-[12px] font-bold text-red-600 border border-red-600 rounded-full py-2 active:scale-95 transition-all"
        >
          Customize
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="flex-1 text-[12px] font-bold text-white bg-red-600 rounded-full py-2 active:scale-95 transition-all"
        >
          Accept
        </button>
      </div>
    </div>
  )
}

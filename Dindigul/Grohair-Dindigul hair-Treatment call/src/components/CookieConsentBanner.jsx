import { useEffect, useState } from 'react'

const COOKIE_POLICY_URL = 'https://adgrohairgloskindindigul.in/cookie-policy'
const CONSENT_KEY = 'grohair_cookie_consent'

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONSENT_KEY)
      if (!stored) setVisible(true)
    } catch {
      setVisible(true)
    }
  }, [])

  const setConsent = (value) => {
    try {
      localStorage.setItem(CONSENT_KEY, value)
    } catch {}
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-[64px] left-1/2 -translate-x-1/2 w-full max-w-[425px] min-w-[320px] z-40 px-4 pt-4 pb-4 bg-white border-t border-black/10 shadow-[0_-2px_12px_rgba(0,0,0,0.15)]">
      <p className="text-[12.5px] text-gray-600 leading-relaxed mb-4">
        We use cookies to enhance your browsing experience, analyze site traffic and personalize content. Read our{' '}
        <a
          href={COOKIE_POLICY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-600 font-bold hover:underline"
        >
          Cookie Policy
        </a>{' '}
        to learn more about how we use cookies.
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setConsent('rejected')}
          className="flex-1 py-2.5 rounded-lg border border-gray-300 text-[13px] font-bold text-gray-900 bg-white active:bg-gray-50 transition-colors"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => { window.location.href = COOKIE_POLICY_URL }}
          className="flex-1 py-2.5 rounded-lg border border-red-500 text-[13px] font-bold text-red-600 bg-white active:bg-red-50 transition-colors"
        >
          Customize
        </button>
        <button
          type="button"
          onClick={() => setConsent('accepted')}
          className="flex-1 py-2.5 rounded-lg border border-red-600 text-[13px] font-bold text-white bg-red-600 active:bg-red-700 transition-colors"
        >
          Accept
        </button>
      </div>
    </div>
  )
}

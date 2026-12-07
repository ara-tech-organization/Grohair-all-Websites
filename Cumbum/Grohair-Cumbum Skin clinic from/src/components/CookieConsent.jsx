import { useEffect, useState } from 'react'

const COOKIE_POLICY_URL = 'https://adgrohairgloskincumbum.in/cookie-policy'
const CONSENT_KEY = 'grohair_cookie_consent'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let stored = null
    try {
      stored = localStorage.getItem(CONSENT_KEY)
    } catch {
      stored = null
    }
    if (!stored) setVisible(true)
  }, [])

  const handleChoice = (choice) => {
    try {
      localStorage.setItem(CONSENT_KEY, choice)
    } catch {
      // ignore storage errors (e.g. private browsing)
    }
    setVisible(false)
  }

  const handleCustomize = () => {
    window.location.href = COOKIE_POLICY_URL
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-[68px] left-1/2 -translate-x-1/2 w-full max-w-[425px] min-w-[320px] z-[60]">
      <div className="bg-white shadow-[0_-4px_24px_rgba(0,0,0,0.2)] border border-black/5 p-4">
        <p className="text-[12.5px] text-[#2b2b2b] leading-relaxed mb-3.5">
          We use cookies to enhance your browsing experience, analyze site traffic and personalize content. Read our{' '}
          <a
            href={COOKIE_POLICY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-600 font-bold underline"
          >
            Cookie Policy
          </a>{' '}
          to learn more about how we use cookies.
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleChoice('rejected')}
            className="flex-1 text-[12.5px] font-bold text-[#2b2b2b] border border-black/15 rounded-xl py-2.5 active:scale-95 transition-transform"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={handleCustomize}
            className="flex-1 text-[12.5px] font-bold text-red-600 border border-red-600 rounded-xl py-2.5 active:scale-95 transition-transform"
          >
            Customize
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="flex-1 text-[12.5px] font-bold text-white bg-red-600 rounded-xl py-2.5 active:scale-95 transition-transform"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}

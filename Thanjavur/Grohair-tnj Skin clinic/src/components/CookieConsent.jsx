import { useEffect, useState } from 'react'

const COOKIE_POLICY_URL = 'https://adgrohairgloskinthanjavur.com/cookie-policy.html'

export default function CookieConsent() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const choice = localStorage.getItem('cookieConsent')
    if (!choice) setShow(true)
  }, [])

  const handleReject = () => {
    localStorage.setItem('cookieConsent', 'rejected')
    setShow(false)
  }

  const handleAcceptOrCustomize = (choice) => {
    localStorage.setItem('cookieConsent', choice)
    setShow(false)
    window.open(COOKIE_POLICY_URL, '_blank', 'noopener,noreferrer')
  }

  if (!show) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="w-full bg-white border-t border-black/10 shadow-[0_-4px_20px_rgba(0,0,0,0.15)] px-4 py-4 flex flex-col gap-3"
    >
      <p className="text-[12px] leading-relaxed text-[#1a1a1a] text-center">
        We use cookies to run this website, understand how it is used, and show relevant offers. Read our{' '}
        <a
          href={COOKIE_POLICY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-600 font-semibold underline hover:text-red-700"
        >
          Cookie Policy
        </a>
        . You can accept, reject, or customize your choice.
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleReject}
          className="flex-1 min-w-0 rounded-full border border-black/20 bg-white text-[#1a1a1a] text-[12px] font-bold py-2.5 px-2 hover:bg-black/5 transition-colors"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => handleAcceptOrCustomize('customized')}
          className="flex-1 min-w-0 rounded-full border border-red-600 bg-white text-red-600 text-[12px] font-bold py-2.5 px-2 hover:bg-red-50 transition-colors"
        >
          Customize
        </button>
        <button
          type="button"
          onClick={() => handleAcceptOrCustomize('accepted')}
          className="flex-1 min-w-0 rounded-full border border-red-600 bg-red-600 text-white text-[12px] font-bold py-2.5 px-2 hover:bg-red-700 hover:border-red-700 transition-colors"
        >
          Accept All
        </button>
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'

const COOKIE_POLICY_URL = 'https://grohairgloskinthirumazhisai.com/cookie-policy.html'
const STORAGE_KEY = 'cookieConsent'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) setVisible(true)
  }, [])

  const handleReject = () => {
    localStorage.setItem(STORAGE_KEY, 'rejected')
    setVisible(false)
  }

  const handleAcceptAll = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted')
    setVisible(false)
  }

  const handleCustomize = () => {
    window.open(COOKIE_POLICY_URL, '_blank', 'noopener,noreferrer')
  }

  if (!visible) return null

  return (
    <div className="w-full bg-white border-t border-black/10 px-4 py-4">
      <p className="text-[12px] text-black/60 leading-relaxed mb-3">
        We use cookies to run this website, understand how it is used, and show relevant offers. Read our{' '}
        <a
          href={COOKIE_POLICY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-500 underline font-semibold"
        >
          Cookie Policy
        </a>. You can accept, reject, or customize your choice.
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleReject}
          className="flex-1 text-[12px] font-bold text-black/70 border border-black/20 rounded-full py-2 uppercase tracking-wide"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={handleCustomize}
          className="flex-1 text-[12px] font-bold text-red-500 border border-red-500 rounded-full py-2 uppercase tracking-wide"
        >
          Customize
        </button>
        <button
          type="button"
          onClick={handleAcceptAll}
          className="flex-1 text-[12px] font-bold text-white bg-red-500 rounded-full py-2 uppercase tracking-wide"
        >
          Accept All
        </button>
      </div>
    </div>
  )
}

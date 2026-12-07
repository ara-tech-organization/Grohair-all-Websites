import { useEffect, useState } from 'react'

const COOKIE_POLICY_URL = 'https://adgrohairgloskinthanjavur.com/cookie-policy.html'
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

  const handleAccept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted')
    window.location.href = COOKIE_POLICY_URL
  }

  const handleCustomize = () => {
    localStorage.setItem(STORAGE_KEY, 'customized')
    window.location.href = COOKIE_POLICY_URL
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-[62px] left-1/2 -translate-x-1/2 w-full max-w-[425px] min-w-[320px] z-[60] px-4 py-4 bg-white border-t border-black/10 shadow-[0_-2px_12px_rgba(0,0,0,0.15)]">
      <p className="text-[12px] text-black/65 leading-relaxed">
        We use cookies to run this website, understand how it is used, and show relevant offers. Read our{' '}
        <a
          href={COOKIE_POLICY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-600 underline underline-offset-2 font-medium"
        >
          Cookie Policy
        </a>
        . You can accept, reject, or customize your choice.
      </p>

      <div className="flex items-center gap-2 mt-3">
        <button
          type="button"
          onClick={handleReject}
          className="flex-1 text-[12px] font-bold text-black/80 border border-black/20 rounded-full py-2 active:bg-black/5 transition-colors"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={handleCustomize}
          className="flex-1 text-[12px] font-bold text-red-600 border border-red-500 rounded-full py-2 active:bg-red-50 transition-colors"
        >
          Customize
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="flex-1 text-[12px] font-bold text-white bg-red-600 rounded-full py-2 active:bg-red-700 transition-colors"
        >
          Accept All
        </button>
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'

const COOKIE_POLICY_URL = 'https://adgrohairgloskinthanjavur.com/cookie-policy.html'
const STORAGE_KEY = 'cookieConsentDismissed'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) setVisible(true)
  }, [])

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, '1')
    setVisible(false)
  }

  const goToPolicy = () => {
    dismiss()
    window.open(COOKIE_POLICY_URL, '_blank', 'noopener,noreferrer')
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-full max-w-[425px] min-w-[320px] z-40 bg-white border-t border-black/10 shadow-[0_-4px_20px_rgba(0,0,0,0.12)] px-4 py-4">
      <p className="text-[12px] leading-relaxed text-[#2b2b2b] mb-3">
        We use cookies to run this website, understand how it is used, and show relevant offers. Read our{' '}
        <a
          href={COOKIE_POLICY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-600 font-semibold underline"
        >
          Cookie Policy
        </a>
        . You can accept, reject, or customize your choice.
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={dismiss}
          className="flex-1 text-[13px] font-bold py-2.5 rounded-full border border-black/20 text-[#2b2b2b] bg-white active:bg-black/5 transition-colors"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={goToPolicy}
          className="flex-1 text-[13px] font-bold py-2.5 rounded-full border border-red-600 text-red-600 bg-white active:bg-red-50 transition-colors"
        >
          Customize
        </button>
        <button
          type="button"
          onClick={goToPolicy}
          className="flex-1 text-[13px] font-bold py-2.5 rounded-full border border-red-600 bg-red-600 text-white active:opacity-90 transition-opacity"
        >
          Accept All
        </button>
      </div>
    </div>
  )
}

const COOKIE_POLICY_URL = 'https://adgrohairgloskinthanjavur.com/cookie-policy.html'

export default function CookieConsent({ onDismiss }) {
  const remember = (choice) => {
    try {
      localStorage.setItem('cookieConsent', choice)
    } catch (e) {
      /* localStorage unavailable — proceed without persisting */
    }
  }

  const handleReject = () => {
    remember('rejected')
    onDismiss()
  }

  const handleCustomize = () => {
    remember('customized')
    window.open(COOKIE_POLICY_URL, '_blank', 'noopener,noreferrer')
    onDismiss()
  }

  const handleAcceptAll = () => {
    remember('accepted')
    window.open(COOKIE_POLICY_URL, '_blank', 'noopener,noreferrer')
    onDismiss()
  }

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[425px] min-w-[320px] z-[60] bg-white shadow-[0_-2px_16px_rgba(0,0,0,0.15)] px-4 py-4 flex flex-col gap-3">
      <p className="text-[12px] text-gray-600 leading-relaxed">
        We use cookies to run this website, understand how it is used, and show relevant offers. Read our{' '}
        <a
          href={COOKIE_POLICY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-600 underline underline-offset-2"
        >
          Cookie Policy
        </a>
        . You can accept, reject, or customize your choice.
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleReject}
          className="flex-1 border border-gray-300 text-gray-900 text-[12px] font-bold py-2 rounded-full active:scale-95 transition-transform"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={handleCustomize}
          className="flex-1 border border-red-600 text-red-600 text-[12px] font-bold py-2 rounded-full active:scale-95 transition-transform"
        >
          Customize
        </button>
        <button
          type="button"
          onClick={handleAcceptAll}
          className="flex-1 bg-red-600 text-white text-[12px] font-bold py-2 rounded-full active:scale-95 transition-transform"
        >
          Accept All
        </button>
      </div>
    </div>
  )
}

const COOKIE_POLICY_URL = 'https://adgrohairgloskincuddalore.in/cookie-policy.html'
const CUDDALORE_MAIN_SITE_URL = 'https://www.adgrohairgloskincuddalore.in/'

export default function CookieConsent({ visible, saveConsent }) {
  const redirectToMainSite = (status, preferences) => {
    saveConsent(status, preferences)
    window.location.assign(CUDDALORE_MAIN_SITE_URL)
  }

  const handleAcceptAll = () => redirectToMainSite('accepted', { necessary: true, analytics: true, marketing: true })
  const handleReject = () => saveConsent('rejected', { necessary: true, analytics: false, marketing: false })
  const handleCustomize = () => redirectToMainSite('customized', { necessary: true, analytics: true, marketing: true })

  if (!visible) return null

  return (
    <div className="fixed bottom-[62px] left-1/2 -translate-x-1/2 w-full max-w-[425px] min-w-[320px] z-[100] bg-white border-t border-black/10 shadow-[0_-4px_20px_rgba(0,0,0,0.15)]">
      <div className="px-4 pt-4 pb-3">
        <p className="text-[12px] leading-relaxed text-[#333]">
          We use cookies to run this website, understand how it is used, and show relevant offers. Read our{' '}
          <a
            href={COOKIE_POLICY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-600 underline underline-offset-2 font-semibold"
          >
            Cookie Policy
          </a>
          . You can accept, reject, or customize your choice.
        </p>
      </div>

      <div className="px-4 pb-4 flex items-center gap-2">
        <button
          type="button"
          onClick={handleReject}
          className="flex-1 text-[12px] font-bold text-[#333] border border-black/20 rounded-full py-2.5 active:scale-95 transition-transform"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={handleCustomize}
          className="flex-1 text-[12px] font-bold text-red-600 border border-red-500 rounded-full py-2.5 active:scale-95 transition-transform"
        >
          Customize
        </button>
        <button
          type="button"
          onClick={handleAcceptAll}
          className="btn-shimmer flex-1 text-[12px] font-bold text-white rounded-full py-2.5 active:scale-95 transition-transform shadow-[0_4px_15px_rgba(139,0,0,0.3)]"
        >
          Accept All
        </button>
      </div>
    </div>
  )
}

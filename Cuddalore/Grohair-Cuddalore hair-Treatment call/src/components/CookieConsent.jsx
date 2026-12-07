const COOKIE_POLICY_URL = 'https://adgrohairgloskincuddalore.in/cookie-policy.html'

export default function CookieConsent({ visible, dismiss }) {
  const goToCookiePolicy = (value) => {
    dismiss(value)
    window.open(COOKIE_POLICY_URL, '_blank', 'noopener,noreferrer')
  }

  if (!visible) return null

  return (
    <div className="bg-white shadow-[0_-2px_12px_rgba(0,0,0,0.15)] border-t border-black/10">
      <div className="px-5 py-3 flex flex-col gap-2.5">
        <p className="text-[11px] leading-snug text-black/70">
          We use cookies to run this website, understand how it is used, and show relevant offers. Read our{' '}
          <a
            href={COOKIE_POLICY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-500 underline underline-offset-2 hover:text-red-600"
          >
            Cookie Policy
          </a>
          . You can accept, reject, or customize your choice.
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => dismiss('rejected')}
            className="flex-1 text-[12px] font-bold text-black/70 border border-black/20 rounded-full py-2 hover:bg-black/5 transition-colors"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => goToCookiePolicy('customize')}
            className="flex-1 text-[12px] font-bold text-red-500 border border-red-500 rounded-full py-2 hover:bg-red-50 transition-colors"
          >
            Customize
          </button>
          <button
            type="button"
            onClick={() => dismiss('accepted')}
            className="flex-1 text-[12px] font-bold text-white bg-red-500 rounded-full py-2 hover:bg-red-600 transition-colors"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  )
}

const PHONE_TEL = 'tel:+919787756789'
const PHONE_DISPLAY = '97877 56789'

export default function CallCta({ className = '', label = 'Call Now' }) {
  return (
    <a
      href={PHONE_TEL}
      onClick={() => {
        window.dataLayer = window.dataLayer || []
        window.dataLayer.push({ event: 'contact_click', channel: 'phone', source: 'section_cta' })
      }}
      className={`flex w-full items-center justify-center gap-2 rounded-2xl bg-red-700 px-5 py-3.5 text-[14px] font-bold text-white shadow-[0_4px_15px_rgba(139,0,0,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-800 hover:shadow-lg active:scale-[0.98] ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-5 w-5 shrink-0">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.59 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
      {label}: {PHONE_DISPLAY}
    </a>
  )
}

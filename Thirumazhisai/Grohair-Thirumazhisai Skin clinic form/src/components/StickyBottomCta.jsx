export default function StickyBottomCta() {
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[425px] min-w-[320px] z-50 px-3 py-2 bg-white shadow-[0_-2px_12px_rgba(0,0,0,0.15)] flex items-center gap-2">
      {/* Call Now */}
      <a
        href="tel:+919787756789"
        aria-label="Call 97877 56789"
        className="shrink-0 w-[52px] h-[46px] flex items-center justify-center rounded-2xl border-2 border-red-700 text-red-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-700 hover:text-white hover:shadow-md active:scale-95"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.59 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      </a>

      {/* Book a Consultation */}
      <a
        href="tel:+919787756789"
        className="btn-shimmer flex items-center justify-center gap-2 flex-1 min-w-0 text-white text-[14px] font-bold py-[13px] rounded-2xl uppercase tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-lg active:scale-95 shadow-[0_4px_15px_rgba(139,0,0,0.3)]"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 shrink-0">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        Book a Consultation
      </a>
    </div>
  )
}

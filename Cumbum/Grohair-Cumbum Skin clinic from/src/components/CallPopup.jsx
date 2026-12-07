const PHONE_TEL = 'tel:+919962556789'
const PHONE_DISPLAY = '99625 56789'

export default function CallPopup({ open, onClose }) {
  const close = () => onClose()

  const handleCall = () => {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event: 'contact_click', channel: 'phone', source: 'call_popup' })
    onClose()
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 px-6"
      role="dialog"
      aria-modal="true"
      aria-label="Call us"
      onClick={close}
    >
      <div
        className="relative w-full max-w-[320px] rounded-3xl bg-white p-6 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-700 active:scale-95 transition-all"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="relative mx-auto mb-4 w-16 h-16 flex items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-red-600/20 ping-slow" />
          <span className="relative w-16 h-16 rounded-full bg-red-700 flex items-center justify-center text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.59 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </span>
        </div>

        <h3 className="text-[17px] font-bold text-gray-900 mb-1.5">Need Expert Skin Advice?</h3>
        <p className="text-[13px] text-gray-500 leading-relaxed mb-5">
          Talk to our specialists now for a free consultation at Grohair &amp; Gloskin, Cumbum.
        </p>

        <a
          href={PHONE_TEL}
          onClick={handleCall}
          className="btn-shimmer flex items-center justify-center gap-2 w-full text-white text-[14px] font-bold py-3.5 rounded-2xl uppercase tracking-wide active:scale-95 transition-all shadow-[0_4px_15px_rgba(139,0,0,0.3)]"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 shrink-0">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.59 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          Call {PHONE_DISPLAY}
        </a>

        <button
          type="button"
          onClick={close}
          className="mt-3 text-[12px] text-gray-400 hover:text-gray-600 transition-colors"
        >
          Maybe later
        </button>
      </div>
    </div>
  )
}

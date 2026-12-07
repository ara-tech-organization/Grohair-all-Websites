const PHONE_DISPLAY = '+91 80987 56789'
const PHONE_TEL = '+918098756789'

export default function CallPopup({ open, onClose }) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/50 px-6 py-8 animate-[fadeIn_.15s_ease-out]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[340px] max-h-full overflow-y-auto bg-white rounded-[24px] px-6 pt-8 pb-6 shadow-[0_10px_40px_rgba(0,0,0,0.25)] animate-[popIn_.2s_ease-out]"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center text-gray-400"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="flex flex-col items-center text-center gap-1 mb-6">
          <div className="w-14 h-14 bg-red-700 rounded-full flex items-center justify-center text-white mb-2">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.59 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </div>
          <h3 className="text-[17px] font-bold text-gray-900">Call Our Hair Clinic</h3>
          <p className="text-[14px] text-gray-500">We're happy to answer your questions</p>
          <p className="text-[18px] font-bold text-red-700 mt-1">{PHONE_DISPLAY}</p>
        </div>

        <a
          href={`tel:${PHONE_TEL}`}
          onClick={() => {
            window.dataLayer = window.dataLayer || []
            window.dataLayer.push({ event: 'contact_click', channel: 'phone', source: 'call_popup' })
          }}
          className="btn-shimmer flex items-center justify-center gap-2 w-full text-white text-[15px] font-bold py-[14px] rounded-2xl uppercase tracking-wide active:scale-95 transition-all shadow-[0_4px_15px_rgba(139,0,0,0.3)]"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 shrink-0">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.59 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          Call Now
        </a>
      </div>
    </div>
  )
}

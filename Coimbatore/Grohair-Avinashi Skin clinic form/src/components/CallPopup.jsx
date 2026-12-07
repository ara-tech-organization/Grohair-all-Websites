import { useEffect } from 'react'

const CLINIC_PHONE_DISPLAY = '90474 66900'
const CLINIC_PHONE_TEL = 'tel:+919047466900'

export default function CallPopup({ isOpen, onClose }) {
  // Auto-dial 2s after opening, unless the user closes it first
  useEffect(() => {
    if (!isOpen) return
    const timer = setTimeout(() => {
      window.location.href = CLINIC_PHONE_TEL
    }, 2000)
    return () => clearTimeout(timer)
  }, [isOpen])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="popup-overlay fixed inset-0 z-[200] flex items-center justify-center p-5 bg-black/60"
      onClick={onClose}
    >
      <div
        className="popup-modal relative w-full max-w-[340px] bg-white rounded-[20px] px-7 pt-9 pb-7 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-100 text-gray-700 flex items-center justify-center"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Icon ring */}
        <div
          className="w-[76px] h-[76px] mx-auto mb-4 rounded-full bg-red-700 text-white flex items-center justify-center"
          style={{ boxShadow: '0 0 0 6px rgba(212,42,42,0.12)' }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.59 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </div>

        <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-gray-400 mb-2">Call Us Now</p>
        <p className="text-[20px] font-extrabold text-gray-900 leading-snug mb-1">Advanced GroSkin &amp; GloSkin</p>
        <p className="text-[13px] font-semibold text-red-700 mb-3">Avinashi Road, Coimbatore</p>
        <p className="text-[17px] font-bold text-gray-900 mb-5">{CLINIC_PHONE_DISPLAY}</p>

        <a
          href={CLINIC_PHONE_TEL}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-red-700 text-white text-[15px] font-bold shadow-[0_4px_14px_rgba(212,42,42,0.4)]"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.59 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          Call Now
        </a>

        {/* 2s auto-dial progress */}
        <div className="mt-[18px] h-[3px] rounded-full bg-gray-200 overflow-hidden">
          <div className="call-popup-progress-bar h-full bg-red-700" />
        </div>
      </div>
    </div>
  )
}

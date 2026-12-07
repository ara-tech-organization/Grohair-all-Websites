import { useEffect, useState } from 'react'

const PHONE_DISPLAY = '75991 56789'
const PHONE_HREF = 'tel:+917599156789'

export default function CallPopup() {
  const [open, setOpen] = useState(false)

  // Intercept every tel: link on the page and show the popup instead
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest?.('a[href^="tel:"]')
      if (!link || link.dataset.direct === 'true') return
      e.preventDefault()
      setOpen(true)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-6"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Call Grohair"
        className="relative w-full max-w-[320px] rounded-2xl bg-white p-6 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          aria-label="Close"
          onClick={() => setOpen(false)}
          className="absolute right-3 top-3 h-8 w-8 text-xl leading-none text-gray-400"
        >
          ×
        </button>
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-red-700 text-white">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-7 w-7">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.59 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </div>
        <h3 className="text-[17px] font-extrabold text-gray-900">Talk to a Hair Expert</h3>
        <p className="mt-1 text-[12px] text-gray-500">Grohair Dharmapuri · Free consultation</p>
        <p className="mt-3 text-[22px] font-extrabold tracking-wide text-red-700">{PHONE_DISPLAY}</p>
        <a
          href={PHONE_HREF}
          data-direct="true"
          onClick={() => setOpen(false)}
          className="mt-4 block rounded-full bg-red-700 py-3 text-[14px] font-bold text-white active:scale-95"
        >
          Call Now
        </a>
        <button
          onClick={() => setOpen(false)}
          className="mt-2 w-full py-2 text-[12px] font-semibold text-gray-500"
        >
          Maybe later
        </button>
      </div>
    </div>
  )
}

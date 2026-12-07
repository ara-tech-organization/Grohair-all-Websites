import { useEffect, useState } from 'react'
import BookingForm from './BookingForm'

export default function AutoBookingPopup() {
  const [open, setOpen] = useState(false)

  // Show automatically 3s after the page loads
  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  return (
    <div
      className="popup-overlay fixed inset-0 z-[200] flex items-center justify-center p-5 bg-black/60"
      onClick={() => setOpen(false)}
    >
      <div
        className="popup-modal relative w-full max-w-[400px] max-h-[90vh] overflow-y-auto rounded-[20px] bg-white p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-gray-100 text-gray-700 flex items-center justify-center"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <BookingForm popup />
      </div>
    </div>
  )
}

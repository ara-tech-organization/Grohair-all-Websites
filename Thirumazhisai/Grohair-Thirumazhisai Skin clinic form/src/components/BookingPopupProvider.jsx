import { useState } from 'react'
import { BookingPopupContext } from '../hooks/useBookingPopup'
import BookingPopup from './BookingPopup'

export default function BookingPopupProvider({ children }) {
  const [open, setOpen] = useState(false)

  return (
    <BookingPopupContext.Provider value={() => setOpen(true)}>
      {children}
      <BookingPopup open={open} onClose={() => setOpen(false)} />
    </BookingPopupContext.Provider>
  )
}

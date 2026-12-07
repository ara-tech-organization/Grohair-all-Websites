import { createContext, useContext } from 'react'

export const BookingPopupContext = createContext(() => {})

export function useBookingPopup() {
  return useContext(BookingPopupContext)
}

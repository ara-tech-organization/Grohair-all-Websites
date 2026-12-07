import { useEffect, useState } from 'react'
import { CallPopupContext } from '../hooks/useCallPopup'
import CallPopup from './CallPopup'

export default function CallPopupProvider({ children }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 5000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <CallPopupContext.Provider value={() => setOpen(true)}>
      {children}
      <CallPopup open={open} onClose={() => setOpen(false)} />
    </CallPopupContext.Provider>
  )
}

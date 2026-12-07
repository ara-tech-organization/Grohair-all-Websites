import { useEffect, useState } from 'react'

const STORAGE_KEY = 'grohair_cookie_consent'

export function useCookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true)
    } catch {
      setVisible(true)
    }
  }, [])

  const dismiss = (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {
      // ignore storage errors (e.g. private browsing)
    }
    setVisible(false)
  }

  return { visible, dismiss }
}

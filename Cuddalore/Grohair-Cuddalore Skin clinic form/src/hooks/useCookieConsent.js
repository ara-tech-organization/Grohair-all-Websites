import { useState } from 'react'

const STORAGE_KEY = 'grohair_cookie_consent'

export function useCookieConsent() {
  // This campaign banner must be shown again whenever the page is opened or refreshed.
  const [visible, setVisible] = useState(true)

  const saveConsent = (status, preferences) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        status,
        preferences,
        timestamp: new Date().toISOString()
      }))
    } catch {
      // localStorage unavailable — banner will simply reappear next visit
    }
    setVisible(false)
  }

  return { visible, saveConsent }
}

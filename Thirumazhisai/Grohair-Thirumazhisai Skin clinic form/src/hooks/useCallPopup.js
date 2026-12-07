import { createContext, useContext } from 'react'

export const CallPopupContext = createContext(() => {})

export function useCallPopup() {
  return useContext(CallPopupContext)
}

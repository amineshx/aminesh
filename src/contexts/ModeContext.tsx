import { createContext, useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { modes, type Mode } from '../data/modes'

const key = 'amine-portfolio-mode'
export const ModeContext = createContext<{ activeMode?: Mode; lastMode?: Mode }>({})

export function ModeProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const activeMode = modes.find(({ route }) => route === pathname.replace(/\/$/, ''))
  const [lastMode, setLastMode] = useState(() => {
    try { return modes.find(({ id }) => id === localStorage.getItem(key)) } catch { return undefined }
  })

  useEffect(() => {
    if (!activeMode) return
    setLastMode(activeMode)
    try { localStorage.setItem(key, activeMode.id) } catch { /* Preferences may be blocked. */ }
  }, [activeMode])

  return <ModeContext.Provider value={{ activeMode, lastMode }}>{children}</ModeContext.Provider>
}

import { useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { modes } from '../data/modes'
import { ModeContext } from './mode'

const key = 'amine-portfolio-mode'

export function ModeProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const activeMode = modes.find(({ route }) => route === pathname.replace(/\/$/, ''))
  const [lastMode, setLastMode] = useState(() => {
    try { return modes.find(({ id }) => id === localStorage.getItem(key)) } catch { return undefined }
  })

  if (activeMode && activeMode !== lastMode) setLastMode(activeMode)

  useEffect(() => {
    if (!activeMode) return
    try { localStorage.setItem(key, activeMode.id) } catch { /* Preferences may be blocked. */ }
  }, [activeMode])

  return <ModeContext.Provider value={{ activeMode, lastMode }}>{children}</ModeContext.Provider>
}

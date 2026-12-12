import { createContext, type CSSProperties, type ReactNode } from 'react'
import type { Mode } from '../data/modes'

export const ThemeContext = createContext<Mode['theme'] | null>(null)

export function ThemeProvider({ mode, children }: { mode: Mode; children: ReactNode }) {
  return (
    <ThemeContext.Provider value={mode.theme}>
      <div style={mode.theme as CSSProperties} className="min-h-screen bg-[var(--page)] font-[family-name:var(--reading)] text-[var(--ink)] transition-colors duration-500">
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

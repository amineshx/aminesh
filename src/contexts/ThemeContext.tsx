import { type CSSProperties, type ReactNode } from 'react'
import type { Mode } from '../data/modes'

export function ThemeProvider({ mode, children }: { mode: Mode; children: ReactNode }) {
  return (
    <div style={mode.theme as CSSProperties} className="min-h-screen bg-[var(--page)] font-[family-name:var(--reading)] text-[var(--ink)] transition-colors duration-500">
      {children}
    </div>
  )
}

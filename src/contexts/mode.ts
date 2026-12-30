import { createContext } from 'react'
import type { Mode } from '../data/modes'

export const ModeContext = createContext<{ activeMode?: Mode; lastMode?: Mode }>({})

import { useContext } from 'react'
import { ModeContext } from '../contexts/mode'

export default function useMode() {
  return useContext(ModeContext)
}

import { Link } from 'react-router'
import en from '../../locales/en'

export default function Brand({ themed = false }: { themed?: boolean }) {
  return (
    <Link to="/" className="inline-flex min-h-11 items-center gap-3 rounded-md font-display font-bold tracking-[-.035em]" aria-label="Amine Charef, mode index">
      <span aria-hidden="true" className={`grid size-10 place-items-center rounded-[10px] text-sm leading-none ${themed ? 'bg-[var(--ink)] text-[var(--page)]' : 'bg-[#222027] text-white'}`}>AC<span className="sr-only">.</span></span>
      <span>{en.name}</span>
    </Link>
  )
}

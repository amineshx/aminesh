import { ArrowUpRight, Check, ChevronDown, Grid2X2 } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { modes, type Mode } from '../../data/modes'

export default function ModeSwitcher({ mode }: { mode: Mode }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const Icon = mode.icon

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  return (
    <div ref={root} className="relative" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }} onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        event.stopPropagation()
        setOpen(false)
        trigger.current?.focus()
      }
    }}>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--tint)] px-3 text-left text-sm font-bold text-[var(--ink)] hover:border-[var(--accent)] sm:px-4">
        <Icon size={16} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
        <span className="max-[370px]:sr-only">{mode.label}</span><span className="sr-only">: switch mode</span>
        <ChevronDown size={15} aria-hidden="true" className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <div hidden={!open} id={id} className="absolute top-full right-0 z-30 mt-2 w-60 rounded-[var(--radius)] border border-[var(--line)] bg-[var(--panel)] p-2 shadow-xl">
        <p className="px-3 py-2 text-xs tracking-[.12em] text-[var(--muted)]">SWITCH MODE</p>
        {modes.map((item) => (
          <Link key={item.id} to={item.route} aria-current={item.id === mode.id ? 'page' : undefined} onClick={() => {
            setOpen(false)
            if (item.id === mode.id) trigger.current?.focus()
          }} className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm hover:bg-[var(--tint)] aria-[current=page]:bg-[var(--tint)]">
            <item.icon size={16} aria-hidden="true" /><span>{item.label}</span>
            {item.id === mode.id ? <Check className="ml-auto" size={16} aria-hidden="true" /> : <ArrowUpRight className="ml-auto" size={16} aria-hidden="true" />}
          </Link>
        ))}
        <Link to="/" className="mt-1 flex min-h-11 items-center gap-2 rounded-lg border-t border-[var(--line)] px-3 text-sm hover:bg-[var(--tint)]"><Grid2X2 size={16} aria-hidden="true" /> Mode index</Link>
      </div>
    </div>
  )
}

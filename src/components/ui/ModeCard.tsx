import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import type { CSSProperties } from 'react'
import type { Mode } from '../../data/modes'
import ModeArtwork from './ModeArtwork'

export default function ModeCard({ mode, index }: { mode: Mode; index: number }) {
  const Icon = mode.icon
  return (
    <Link to={mode.route} style={mode.theme as CSSProperties} className="group relative isolate flex min-h-[302px] flex-col justify-between overflow-hidden rounded-[23px] border border-[color-mix(in_srgb,var(--card-ink)_15%,transparent)] bg-[var(--card)] p-5 text-[var(--card-ink)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-18px_#28203588] focus-visible:-translate-y-1 sm:min-h-[320px] sm:p-7">
      <ModeArtwork artwork={mode.artwork} />
      <div className="relative flex items-start justify-between">
        <div className="inline-flex items-center gap-2 rounded-full border border-current/20 bg-[var(--card)] px-3 py-1.5 font-mono text-xs font-bold tracking-[.035em] text-[var(--card-muted)]">
          <span>0{index + 1}</span><span aria-hidden="true">/</span><span>{mode.descriptor}</span>
        </div>
        <span className="grid size-11 place-items-center rounded-full border border-current/25 bg-[var(--card)] text-[var(--card-ink)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]"><ArrowUpRight size={20} aria-hidden="true" /></span>
      </div>
      <div className="relative mt-24 w-fit max-w-full rounded-xl bg-[var(--card)] pr-3 pb-0.5 shadow-[0_0_20px_12px_var(--card)]">
        <Icon size={24} strokeWidth={1.8} className="mb-2 text-[var(--accent)]" aria-hidden="true" />
        <h2 className="font-display text-[clamp(1.65rem,4vw,2.25rem)] leading-none font-bold tracking-[-.05em]">{mode.label}</h2>
        <p className="mt-2.5 text-sm font-medium text-[var(--card-muted)] sm:text-base">{mode.preview}</p>
      </div>
    </Link>
  )
}

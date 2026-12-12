export default function SectionHeader({ id, index, label }: { id: string; index: number; label: string }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <span aria-hidden="true" className="rounded-full border border-[var(--line)] bg-[var(--tint)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--accent)]">{String(index + 1).padStart(2, '0')}</span>
      <h2 id={`${id}-title`} className="font-[family-name:var(--display)] text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{label}</h2>
      <span aria-hidden="true" className="h-px flex-1 bg-[var(--line)]" />
    </div>
  )
}

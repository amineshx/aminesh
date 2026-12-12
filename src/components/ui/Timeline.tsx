import type { Mode } from '../../data/modes'

export default function Timeline({ entries }: { entries: Mode['experience'] }) {
  return (
    <ol className="ml-2 border-l border-[var(--line)]">
      {entries.map((entry) => (
        <li key={entry.role} className="relative grid gap-2 pb-7 pl-6 last:pb-1 sm:grid-cols-[205px_1fr]">
          <span aria-hidden="true" className="absolute top-2 -left-[5px] size-[9px] rounded-full bg-[var(--accent)] ring-4 ring-[var(--page)]" />
          <p className="text-sm font-bold text-[var(--accent)]">{entry.period}</p>
          <div>
            <h3 className="text-lg leading-tight font-bold">{entry.role}</h3>
            <p className="mt-1 text-sm text-[var(--accent)]">{entry.place}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[var(--muted)]">
              {entry.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  )
}

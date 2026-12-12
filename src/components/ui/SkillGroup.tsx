import { Layers3 } from 'lucide-react'
import type { Mode } from '../../data/modes'

export default function SkillGroup({ group }: { group: Mode['skills'][number] }) {
  return (
    <article className="rounded-[var(--radius)] border border-[var(--line)] bg-[var(--panel)] p-5 sm:p-6">
      <Layers3 size={20} aria-hidden="true" className="mb-4 text-[var(--accent)]" />
      <h3 className="mb-3 text-lg font-bold">{group.title}</h3>
      <ul className="flex flex-wrap gap-2">
        {group.items.map((item) => <li key={item} className="rounded-full border border-[var(--line)] bg-[var(--tint)] px-3 py-1 text-sm text-[var(--ink)]">{item}</li>)}
      </ul>
    </article>
  )
}

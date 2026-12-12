import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import type { Project } from '../../data/modes'

export default function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (project: Project) => void }) {
  return (
    <motion.article layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="group flex h-full flex-col overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--panel)]">
      <div className="relative flex min-h-32 items-end justify-between gap-3 overflow-hidden border-b border-[var(--line)] bg-[var(--tint)] p-5 text-[var(--accent)] [background-image:repeating-linear-gradient(135deg,transparent_0_13px,color-mix(in_srgb,var(--accent)_12%,transparent)_13px_14px)]">
        <div className="z-10 w-fit bg-[var(--tint)] p-1">
          <p className="font-[family-name:var(--display)] text-4xl leading-none font-bold tracking-tight">{project.metric?.value ?? String(index + 1).padStart(2, '0')}</p>
          <p className="mt-2 text-sm font-bold">{project.metric?.label ?? project.category}</p>
        </div>
        <ArrowUpRight aria-hidden="true" size={36} strokeWidth={1.3} className="absolute top-4 right-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-2 text-xs font-bold tracking-wider text-[var(--accent)] uppercase">{project.category}</p>
        <h3 className="text-xl font-bold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2 pb-4">
          {project.tags.map((tag) => <li key={tag} className="rounded-full border border-[var(--line)] px-2.5 py-1 text-xs text-[var(--muted)]">{tag}</li>)}
        </ul>
        <button type="button" onClick={() => onOpen(project)} aria-label={`View details: ${project.title}`} className="mt-auto flex min-h-11 w-fit items-center gap-2 rounded-lg text-sm font-bold text-[var(--accent)] hover:underline">View details <ArrowUpRight size={16} aria-hidden="true" /></button>
      </div>
    </motion.article>
  )
}

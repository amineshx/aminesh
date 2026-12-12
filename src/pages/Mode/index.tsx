import { ArrowDown, ArrowUpRight, Award, GraduationCap, MapPin, Terminal, X } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import Brand from '../../components/ui/Brand'
import ModeArtwork from '../../components/ui/ModeArtwork'
import ModeSwitcher from '../../components/ui/ModeSwitcher'
import ProjectCard from '../../components/ui/ProjectCard'
import SectionHeader from '../../components/ui/SectionHeader'
import SkillGroup from '../../components/ui/SkillGroup'
import Timeline from '../../components/ui/Timeline'
import { ThemeProvider } from '../../contexts/ThemeContext'
import type { Mode, Project } from '../../data/modes'
import { person } from '../../data/person'
import en from '../../locales/en'

function ProjectBrowser({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<string | null>(null)
  const [selected, setSelected] = useState<Project | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const restoreFocus = useRef<HTMLElement | null>(null)
  const filters = [null, ...new Set(projects.map((project) => project.category))]
  const visible = filter === null ? projects : projects.filter((project) => project.category === filter)

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal()
  }, [selected])

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((category) => <button key={category ?? 'all-projects'} type="button" aria-pressed={category === filter} onClick={() => setFilter(category)} className="min-h-11 rounded-full border border-[var(--line)] px-4 text-sm font-bold hover:border-[var(--accent)] aria-pressed:border-[var(--accent)] aria-pressed:bg-[var(--accent)] aria-pressed:text-[var(--accent-ink)]">{category ?? 'All projects'}</button>)}
      </div>
      <p role="status" className="sr-only">{visible.length} {visible.length === 1 ? 'project' : 'projects'} shown</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => <ProjectCard key={project.title} project={project} index={projects.indexOf(project)} onOpen={(item) => {
          restoreFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
          setSelected(item)
        }} />)}
      </div>
      <dialog ref={dialog} aria-labelledby="project-dialog-title" onClose={() => {
        setSelected(null)
        restoreFocus.current?.focus()
      }} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }} className="m-auto w-[min(32rem,calc(100%-2rem))] max-w-none rounded-[var(--radius)] border border-[var(--line)] bg-[var(--panel)] text-[var(--ink)] backdrop:bg-black/65">
        {selected && <div className="p-6 sm:p-8">
          <div className="mb-4 flex items-center justify-between gap-4"><p className="text-sm font-bold text-[var(--accent)]">{selected.category}</p><button type="button" onClick={() => dialog.current?.close()} aria-label="Close project details" className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--line)] hover:bg-[var(--tint)]"><X size={20} aria-hidden="true" /></button></div>
          <h3 id="project-dialog-title" className="font-[family-name:var(--display)] text-3xl font-bold tracking-tight">{selected.title}</h3>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">{selected.details ?? selected.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Project stack">
            {selected.tags.map((tag) => <li key={tag} className="rounded-full border border-[var(--line)] bg-[var(--tint)] px-3 py-1 text-sm">{tag}</li>)}
          </ul>
        </div>}
      </dialog>
    </>
  )
}

export default function ModePage({ mode }: { mode: Mode }) {
  const reducedMotion = useReducedMotion()
  const hero = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    document.title = `${mode.label} — ${en.name}`
    window.scrollTo(0, 0)
    hero.current?.focus({ preventScroll: true })
  }, [mode])

  const visibleSections = en.sections.filter(({ id }) => id !== 'education' || mode.education)
  const sections = {
    skills: <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{mode.skills.map((group) => <SkillGroup key={group.title} group={group} />)}</div>,
    projects: <ProjectBrowser key={mode.id} projects={mode.projects} />,
    experience: <Timeline entries={mode.experience} />,
    education: mode.education && <article className="flex items-start gap-4 rounded-[var(--radius)] border border-[var(--line)] bg-[var(--panel)] p-5 sm:p-6">
      <GraduationCap size={22} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
      <div>
        <p className="mb-1 text-sm font-bold text-[var(--accent)]">{mode.education.period}</p>
        <h3 className="text-lg font-bold">{mode.education.degree}</h3>
        <p className="mt-1 text-sm text-[var(--muted)]">{mode.education.school}</p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{mode.education.focus}</p>
      </div>
    </article>,
    awards: mode.awards.length ? <div className="grid gap-4 sm:grid-cols-2">{mode.awards.map((award) => <article key={award.title} className="flex items-start gap-4 rounded-[var(--radius)] border border-[var(--line)] bg-[var(--panel)] p-5"><Award size={21} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" /><div><p className="text-sm font-bold text-[var(--accent)]">{award.date}</p><h3 className="mt-1 text-lg font-bold">{award.title}</h3></div></article>)}</div> : <p className="text-sm text-[var(--muted)]">{en.noAwards}</p>,
    contact: <div className="rounded-[var(--radius)] border border-[var(--line)] bg-[var(--tint)] p-6 sm:p-9">
      <h3 className="font-[family-name:var(--display)] text-2xl font-bold tracking-tight sm:text-3xl">{mode.contact.heading}</h3>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">{mode.contact.copy}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={person.links.linkedin} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-4 text-sm font-bold text-[var(--accent-ink)] hover:underline"><FaLinkedin size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a href={person.links.github} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--panel)] px-4 text-sm font-bold hover:underline"><FaGithub size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </div>,
  }

  return (
    <ThemeProvider mode={mode}>
      <a href="#mode-main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--panel)] focus:p-3">Skip to content</a>
      <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--page)] transition-colors duration-500">
        <div className="mx-auto flex min-h-[72px] max-w-[1184px] items-center justify-between gap-3 px-5 sm:px-8">
          <Brand themed />
          <nav aria-label="Portfolio sections" className="hidden items-center gap-4 lg:flex">
            {visibleSections.map(({ id, label }) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center px-1.5 text-sm text-[var(--muted)] hover:text-[var(--accent)] hover:underline">{label}</a>)}
          </nav>
          <ModeSwitcher mode={mode} />
        </div>
      </header>
      <motion.main key={mode.id} id="mode-main" tabIndex={-1} initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.38 }} className="outline-none">
        <section aria-labelledby="mode-title" className="border-b border-[var(--line)] [background-image:var(--hero-bg)]">
          <div className="mx-auto grid max-w-[1184px] gap-6 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:py-20">
            <div className="min-w-0">
              <p className="mb-5 inline-flex rounded-full border border-[var(--line)] bg-[var(--tint)] px-3 py-1.5 font-mono text-xs font-bold tracking-[.11em] text-[var(--accent)]">{mode.hero.eyebrow}</p>
              <h1 id="mode-title" ref={hero} tabIndex={-1} className="font-[family-name:var(--display)] text-[clamp(2.45rem,6vw,5.15rem)] leading-[.99] font-bold tracking-[-.065em] outline-none">{mode.hero.heading}<br /><span className="text-[var(--accent)]">{mode.hero.highlight}</span></h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--muted)] sm:text-lg">{mode.hero.copy}</p>
              <a href="#projects" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-bold text-[var(--accent-ink)] hover:underline">Explore projects <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <div className="group relative isolate min-h-[245px] overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--card)] sm:min-h-[300px] lg:min-h-[340px]">
              <ModeArtwork artwork={mode.artwork} />
              {mode.hero.terminal ? <div className="absolute right-3 bottom-3 left-3 rounded-[var(--radius)] border border-[var(--line)] bg-[var(--page)] p-3 font-mono text-sm sm:right-5 sm:bottom-5 sm:left-5">
                <p className="mb-2 flex flex-wrap items-center gap-x-2 text-[var(--muted)]"><Terminal size={16} aria-hidden="true" /><span className="text-[var(--accent)]">{person.handle}@portfolio:~$</span> whoami</p>
                <p className="w-fit max-w-full text-[var(--ink)] [animation:terminal-reveal_1.2s_steps(29,end)_both]">{mode.hero.terminal}<span aria-hidden="true" className="ml-1 inline-block h-3 w-1.5 bg-[var(--accent)] [animation:cursor-blink_1s_step-end_4]" /></p>
              </div> : <span className="absolute bottom-5 left-5 rounded-full border border-[var(--line)] bg-[var(--panel)] px-3 py-1.5 font-mono text-xs font-bold text-[var(--accent)]">{mode.descriptor}</span>}
            </div>
          </div>
        </section>
        <nav aria-label="Portfolio sections" className="mx-auto flex max-w-[1184px] flex-wrap gap-x-4 border-b border-[var(--line)] px-5 py-2 sm:px-8 lg:hidden">
          {visibleSections.map(({ id, label }) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-sm text-[var(--muted)] hover:underline">{label}</a>)}
        </nav>
        <div className="mx-auto max-w-[1184px] space-y-12 px-5 py-10 sm:space-y-16 sm:px-8 sm:py-14">
          {visibleSections.map(({ id, label }, index) => <section id={id} key={id} aria-labelledby={`${id}-title`} className="scroll-mt-24"><SectionHeader id={id} label={label} index={index} />{sections[id]}</section>)}
        </div>
      </motion.main>
      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-[1184px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-5 text-sm text-[var(--muted)] sm:px-8"><span>© {new Date().getFullYear()} {en.name} · {mode.label}</span><span className="inline-flex items-center gap-2"><MapPin size={15} aria-hidden="true" /> {person.location} <span aria-hidden="true">·</span> @{person.handle}</span></div>
      </footer>
    </ThemeProvider>
  )
}

import { ArrowRight, Asterisk, Grid2X2, Mail, MapPin, Plus } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { useEffect } from 'react'
import { Link } from 'react-router'
import Brand from '../../components/ui/Brand'
import ModeCard from '../../components/ui/ModeCard'
import { modes } from '../../data/modes'
import { person } from '../../data/person'
import useMode from '../../hooks/useMode'
import en from '../../locales/en'

export default function Gateway() {
  const { lastMode } = useMode()
  useEffect(() => {
    document.title = `${person.name} — Mode Select`
    if (window.location.hash === '#contact') {
      document.getElementById('contact')?.scrollIntoView()
      document.getElementById('contact-title')?.focus({ preventScroll: true })
      return
    }
    window.scrollTo(0, 0)
    document.getElementById('gateway-title')?.focus({ preventScroll: true })
  }, [])
  return (
    <div className="flex min-h-svh flex-col bg-[#f7f6f2]">
      <header className="border-b border-[#dfddd6]">
        <div className="mx-auto flex min-h-[73px] max-w-[1184px] items-center justify-between gap-4 px-5 sm:px-8">
          <Brand />
          <div className="hidden font-mono text-xs tracking-[.16em] text-[#59555e] md:block">PERSONAL PORTFOLIO</div>
          <nav aria-label="Main page sections" className="flex items-center gap-2 sm:gap-4">
            <a href="#contact" className="inline-flex min-h-11 items-center px-1.5 text-sm font-bold hover:underline">{en.contact.label}</a>
            <a href="#modes" className="hidden sm:inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d8d5cd] px-3.5 font-mono text-xs font-bold tracking-[.07em] hover:bg-[#ebe8e0]"><Grid2X2 size={14} aria-hidden="true" /> MODE INDEX</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1184px] flex-1 px-5 pt-10 pb-8 sm:px-8 md:pt-12">
        <div className="mb-8 flex flex-col items-start gap-5 md:mb-9 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ded4ef] bg-[#eee7f8] px-3 py-1.5 font-mono text-xs font-bold tracking-[.13em] text-[#56318a]"><Asterisk size={15} aria-hidden="true" /> {en.gateway.label}</div>
            <h1 tabIndex={-1} id="gateway-title" className="font-display text-[clamp(3.15rem,7.05vw,6.4rem)] leading-[.86] font-bold tracking-[-.079em] outline-none">
              {en.gateway.lead}<br />
              <em className="font-editorial text-[1.085em] leading-[.88] font-normal tracking-[-.044em] text-[#653eb0]">{en.gateway.emphasis}</em>
            </h1>
          </div>
          <div className="max-w-[295px] border-l-2 border-[#d8c7ef] pl-5 text-[15px] leading-[1.65] text-[#514a59] md:mb-1">
            <p>{en.gateway.description}</p>
            {lastMode && <Link to={lastMode.route} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#56318a] hover:underline">Resume {lastMode.label} <ArrowRight size={15} aria-hidden="true" /></Link>}
          </div>
        </div>
        <section id="modes" aria-label="Choose a portfolio mode" className="scroll-mt-5">
          <div className="mb-3 flex items-center gap-3 font-mono text-xs font-bold tracking-[.13em] text-[#514a59]">
            <span>CHOOSE YOUR MODE</span><span aria-hidden="true" className="h-px flex-1 bg-[#dedbd4]" />
            <span>{String(modes.length).padStart(2, '0')} AVAILABLE</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {modes.map((mode, index) => <ModeCard key={mode.id} mode={mode} index={index} />)}
          </div>
          <div className="mt-4 flex min-h-[63px] items-center gap-3 rounded-[15px] border border-dashed border-[#cac4d0] bg-[#f2f0ed] px-4 text-[#595362] sm:px-5">
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#d6d0db]"><Plus size={16} aria-hidden="true" /></span>
            <span className="text-sm font-bold">{en.gateway.upcoming}</span>
            <span className="ml-auto hidden text-sm sm:block">{en.gateway.upcomingNote}</span>
          </div>
        </section>
        <section id="contact" aria-labelledby="contact-title" className="mt-10 scroll-mt-5 rounded-[23px] border border-[#ded4ef] bg-[#eee7f8] p-6 sm:p-9">
          <h2 id="contact-title" tabIndex={-1} className="font-display text-3xl font-bold tracking-[-.05em] outline-none sm:text-4xl">{en.contact.heading}</h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#514a59] sm:text-base">{en.contact.copy}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`mailto:${person.email}`} className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full bg-[#56318a] px-4 text-sm font-bold text-white hover:underline"><Mail size={16} className="shrink-0" aria-hidden="true" /> {person.email}</a>
            <a href={person.links.linkedin} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#cbbbe2] bg-white px-4 text-sm font-bold hover:underline"><FaLinkedin size={16} aria-hidden="true" /> LinkedIn</a>
            <a href={person.links.github} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#cbbbe2] bg-white px-4 text-sm font-bold hover:underline"><FaGithub size={16} aria-hidden="true" /> GitHub</a>
          </div>
        </section>
      </main>
      <footer className="border-t border-[#dfddd6]">
        <div className="mx-auto flex min-h-[65px] max-w-[1184px] flex-wrap items-center justify-between gap-2 px-5 py-3 sm:px-8">
          <span className="text-sm text-[#59555e]">© {new Date().getFullYear()} {en.name}</span>
          <span className="inline-flex items-center gap-2 text-sm text-[#59555e]"><MapPin size={15} aria-hidden="true" /> {person.location} <span aria-hidden="true">·</span> @{person.handle}</span>
          <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[.09em] text-[#59555e]"><span className="size-2 rounded-full bg-[#5e9b63]" /> ALL MODES OPERATIONAL</span>
        </div>
      </footer>
    </div>
  )
}

import { person } from '../data/person'

const en = {
  name: person.name,
  gateway: {
    label: 'MODE SELECT',
    lead: 'One person.',
    emphasis: 'Multiple modes.',
    description: 'Hey, I’m Amine. I build for the web and think about how to keep it safe. Pick a mode to explore my work.',
    upcoming: 'More modes soon',
    upcomingNote: 'Always learning, always building.',
  },
  sections: [
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'awards', label: 'Awards' },
  ],
  contact: {
    label: 'Contact',
    heading: 'Let’s talk.',
    copy: 'Have a web app in mind, a CTF to run, or a security workshop to plan? Send me an email or find me on LinkedIn and GitHub.',
  },
} as const

export default en

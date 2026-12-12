import { CodeXml, ShieldCheck, type LucideIcon } from 'lucide-react'

export type Project = {
  title: string
  category: string
  summary: string
  details?: string
  tags: string[]
  metric?: { value: string; label: string }
}

export type Mode = {
  id: string
  label: string
  route: `/${string}`
  icon: LucideIcon
  artwork: 'orbital' | 'radar'
  descriptor: string
  preview: string
  theme: Record<`--${string}`, string>
  hero: { eyebrow: string; heading: string; highlight: string; copy: string; terminal?: string }
  skills: { title: string; items: string[] }[]
  projects: Project[]
  experience: { period: string; role: string; place: string; points: string[] }[]
  awards: { date: string; title: string }[]
  education?: { degree: string; school: string; period: string; focus: string }
  contact: { heading: string; copy: string }
}

export const modes: readonly Mode[] = [
  {
    id: 'web',
    label: 'Web Developer',
    route: '/web',
    icon: CodeXml,
    artwork: 'orbital',
    descriptor: 'BUILD & CREATE',
    preview: 'I design and build fast, polished web apps.',
    theme: {
      '--page': '#f9f7ff', '--ink': '#211833', '--muted': '#5f5271', '--panel': '#fff',
      '--line': '#cec3e3', '--accent': '#5c35a8', '--accent-ink': '#fff', '--tint': '#ede4ff',
      '--display': 'var(--font-display)', '--reading': 'var(--font-sans)', '--radius': '1.5rem',
      '--hero-bg': 'radial-gradient(ellipse at 90% 20%, #e5d7ff, transparent 57%)',
      '--card': '#e8dfff', '--card-ink': '#221637', '--card-muted': '#483761',
    },
    hero: {
      eyebrow: '01 / WEB DEVELOPER',
      heading: 'I make things',
      highlight: 'for the web.',
      copy: 'Full-stack developer with hands-on experience in React, Node.js, Python, and PHP. I turn UI/UX concepts into responsive interfaces and scalable back ends.',
    },
    skills: [
      { title: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'PHP', 'Python', 'SQL', 'NoSQL'] },
      { title: 'Frameworks & libraries', items: ['React', 'React Native', 'Laravel', 'Express.js', 'Flask', 'MERN Stack', 'Three.js', 'Framer Motion'] },
      { title: 'Design', items: ['Figma', 'Illustrator'] },
    ],
    projects: [
      { title: 'DevFest 2024 Website', category: 'Websites', summary: 'Built the front end of the GDG Algiers DevFest 2024 site.', tags: ['React', 'TypeScript'] },
      { title: 'Organizers App', category: 'Web apps', summary: 'Designed and built a React dashboard for managing club events.', tags: ['React'] },
      { title: 'GHack Hackathon Landing Page', category: 'UI/UX', summary: 'Designed the landing page for the GHack Hackathon website.', tags: ['Figma', 'UI/UX'] },
      { title: 'Setram Subscription Platform', category: 'Web apps', summary: 'Digitizes tram and metro subscriptions, with QR-code verification for agents.', tags: ['PHP (MVC)'] },
      { title: 'Code in the Dark Platform', category: 'Web apps', summary: 'Developed the Code in the Dark web platform for Hackiwha 2.0.', tags: ['Web'] },
    ],
    experience: [
      {
        period: 'Aug 2025 – Present', role: 'Design Engineer, then Laravel Back-End Developer', place: 'Digital Plum (part-time)',
        points: [
          'Contributed to product design and front-end development of the main platform.',
          'Worked with the team to turn UI/UX concepts into responsive interfaces.',
          'Moved to back-end development with Laravel in Aug 2026.',
        ],
      },
      {
        period: 'Jan 2023 – Jan 2026', role: 'Front-End Developer & UI/UX', place: 'GDG Algiers & Micro Club',
        points: [
          'Built the DevFest 2024 website with React and TypeScript.',
          'Designed the landing page for the GHack Hackathon website.',
          'Designed and developed Organizers App, a React dashboard for managing club events.',
        ],
      },
    ],
    awards: [],
    contact: { heading: 'Let’s build something.', copy: 'Have a web app in mind? Reach out on LinkedIn or see what I’m building on GitHub.' },
  },
  {
    id: 'cyber',
    label: 'Cybersecurity',
    route: '/cyber',
    icon: ShieldCheck,
    artwork: 'radar',
    descriptor: 'DEFEND & ANALYZE',
    preview: 'CTF player and challenge author. I break things to secure them.',
    theme: {
      '--page': '#101411', '--ink': '#eef7ec', '--muted': '#b2c2ae', '--panel': '#171e18',
      '--line': '#415541', '--accent': '#b4fa77', '--accent-ink': '#10210b', '--tint': '#223124',
      '--display': 'var(--font-mono)', '--reading': 'var(--font-mono)', '--radius': '.375rem',
      '--hero-bg': 'repeating-linear-gradient(0deg,#a9ff7810 0 1px,transparent 1px 5px), radial-gradient(ellipse at 90% 25%, #243a27, transparent 60%)',
      '--card': '#151a17', '--card-ink': '#f4f9f0', '--card-muted': '#bac7ba',
    },
    hero: {
      eyebrow: '02 / CYBERSECURITY',
      heading: 'Read the signals.',
      highlight: 'Reduce the risk.',
      copy: 'Active CTF competitor and challenge author, passionate about networking, digital forensics, and red teaming.',
      terminal: 'focus: CTF / networks / forensics',
    },
    skills: [
      { title: 'Security', items: ['Penetration Testing', 'Digital Forensics', 'Packet Analysis'] },
      { title: 'Networking', items: ['TCP/UDP & ARP', 'Linux Administration'] },
      { title: 'Languages', items: ['Python', 'C', 'Bash'] },
    ],
    projects: [
      { title: 'Python Security Toolkit', category: 'Tooling', summary: 'A collection of Python scripts exploring network security and automation.', tags: ['Python', 'Networking'] },
      { title: 'CTF & Practice Platforms', category: 'CTF', summary: 'Ongoing CTF practice and competition, alongside hackathons.', tags: ['HTB', 'TryHackMe', 'PicoCTF', 'CTFlearn', 'PortSwigger', 'Hacker101', 'root-me'], metric: { value: '07', label: 'Practice platforms' } },
    ],
    experience: [
      {
        period: 'Aug 2024 – 2025', role: 'Head of IT Division & Cybersecurity Sub-section', place: 'Micro Club',
        points: [
          'Organized cybersecurity workshops and events.',
          'Developed network and security projects, including CTF challenges.',
          'Led the creation of internal CTF competitions, including GHCTF 2.0.',
        ],
      },
      {
        period: 'Jan 2024 – Jan 2025', role: 'CTF Challenge Author & Contributor', place: 'Hackini 2.0, GHCTF 2.0, MICROCTF 5.0, Hisne CTF',
        points: [
          'Created CTF challenges in digital forensics, web and network security, and binary exploitation.',
          'Authored competitive programming problems for Micro Code 2024 and GCPC 2.0.',
          'Taught cybersecurity at GDG School 2024.',
        ],
      },
    ],
    awards: [{ title: '1st place, ITC CTF', date: 'Jul 30 – Aug 1, 2026' }],
    education: {
      degree: "Bachelor's in Telecommunications and Networks",
      school: 'USTHB (University of Science and Technology Houari Boumediene)',
      period: 'Sep 2023 – Jun 2024',
      focus: 'Network and server administration, Linux, databases, defensive security, and web app development.',
    },
    contact: { heading: 'Let’s talk security.', copy: 'Reach out on LinkedIn about CTFs, cybersecurity workshops, or collaboration.' },
  },
]

import { useId } from 'react'
import type { Mode } from '../../data/modes'

export default function ModeArtwork({ artwork }: { artwork: Mode['artwork'] }) {
  const id = useId().replace(/:/g, '')
  const orbital = artwork === 'orbital'
  const points = [[474, 48], [369, 94], [536, 135], [411, 207], [510, 233], [460, 271]]
  return (
    <svg aria-hidden="true" viewBox="0 0 560 330" preserveAspectRatio="xMaxYMid slice" className="pointer-events-none absolute inset-0 h-full w-full">
      <defs>
        <pattern id={`${id}-grid`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke={orbital ? '#8e72c4' : '#8edc6d'} strokeWidth=".65" opacity={orbital ? '.29' : '.22'} />
        </pattern>
        <radialGradient id={`${id}-glow`} cx="80%" cy="39%" r="62%">
          <stop stopColor={orbital ? '#c6adff' : '#416635'} stopOpacity={orbital ? '.75' : '.57'} />
          <stop offset="1" stopColor={orbital ? '#efe8ff' : '#151a17'} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-fade`}>
          <stop offset="20%" stopColor="#000" />
          <stop offset="100%" stopColor="#fff" />
        </linearGradient>
        <mask id={`${id}-mask`}><rect width="560" height="330" fill={`url(#${id}-fade)`} /></mask>
        <linearGradient id={`${id}-surface`} x2="0" y2="1">
          <stop stopColor={orbital ? '#fcfaff' : '#263b26'} />
          <stop offset="1" stopColor={orbital ? '#e3d4ff' : '#151f17'} />
        </linearGradient>
      </defs>
      <rect width="560" height="330" fill={`url(#${id}-glow)`} />
      <rect width="560" height="330" fill={`url(#${id}-grid)`} mask={`url(#${id}-mask)`} />
      {orbital ? (
        <g className="transition-transform duration-500 group-hover:-translate-y-2 group-focus-visible:-translate-y-2">
          <g transform="translate(430 129)" fill="none" stroke="#9575cf" opacity=".7">
            <circle r="89" strokeDasharray="2 5" />
            <circle r="69" />
            <ellipse rx="38" ry="69" />
            <ellipse rx="69" ry="29" />
            <ellipse rx="105" ry="35" transform="rotate(-32)" />
            <path d="M-77 0H77M0-77V77" />
          </g>
          <path d="M325 64v15m-7-7h15m185 103v18m-9-9h18m-31-136v10m-5-5h10" stroke="#794ebc" fill="none" />
          <circle cx="504" cy="79" r="4" fill="#9561e3" />
          <circle cx="360" cy="186" r="4" fill="#9561e3" />
          <g transform="translate(364 87) rotate(-10 65 43)">
            <rect x="6" y="8" width="137" height="92" rx="10" fill="#9c79d8" opacity=".34" />
            <rect width="137" height="92" rx="10" fill={`url(#${id}-surface)`} stroke="#8055b9" />
            <path d="M0 23H137" stroke="#b29acd" />
            <g fill="#9e7cca"><circle cx="13" cy="12" r="2.5" /><circle cx="23" cy="12" r="2.5" /><circle cx="33" cy="12" r="2.5" /></g>
            <path d="m52 47-11 10 11 10m33-20 11 10-11 10m-11-24-9 28" fill="none" stroke="#6a42a6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g transform="translate(475 155) rotate(11)">
            <rect width="49" height="44" rx="9" fill="#b89aee" stroke="#8357c6" />
            <path d="M24 9q1 12 12 13-11 1-12 13-1-12-12-13 11-1 12-13Z" fill="#fff9ff" />
          </g>
        </g>
      ) : (
        <g className="origin-[77%_42%] transition-transform duration-500 group-hover:rotate-6 group-focus-visible:rotate-6">
          <g fill="none" stroke="#a3ed77" opacity=".54" transform="translate(432 137)">
            <circle r="110" strokeDasharray="2 7" /><circle r="93" /><circle r="69" /><circle r="44" />
            <path d="M-112 0H112M0-112V112M-66-66 66 66m0-132L-66 66" />
            <path d="M0 0 2-93A93 93 0 0 1 82-44Z" fill="#a5ff75" fillOpacity=".32" />
            <path d="M-107-84v-16h17m180 0h17v16m0 167v16H90m-180 0h-17V83" />
          </g>
          {points.map(([x, y], n) => <circle key={x} cx={x} cy={y} r={n % 2 ? '2.5' : '3.5'} fill="#b5fa83" opacity={n % 2 ? '.45' : '.9'} />)}
          <path d="M432 90 471 108V140C471 166 452 181 432 192 412 181 393 166 393 140V108Z" fill={`url(#${id}-surface)`} stroke="#a6ee75" strokeWidth="1.5" />
          <path d="M432 98 464 113V140C464 160 449 175 432 184 415 175 400 160 400 140V113Z" fill="none" stroke="#a6ee75" strokeOpacity=".28" />
          <rect x="417" y="133" width="30" height="23" rx="4" fill="#adf27f" />
          <path d="M423 133v-6a9 9 0 1 1 18 0v6m-9 10v6" stroke="#adf27f" strokeWidth="2" fill="none" />
          <circle cx="432" cy="144" r="2.4" fill="#213322" /><path d="M432 145v5" stroke="#213322" strokeWidth="2" />
        </g>
      )}
    </svg>
  )
}

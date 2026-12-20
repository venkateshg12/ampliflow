import logo from '../../assets/brand/logo.svg'
import { Bot, Code, LinkIcon, Message } from '../../components/Icons'
import type { LogoId } from './data'
import { MARKS } from './marks'

// Slack's mark: four arms of a pill and a dot. Order: red, blue, green, yellow.
const SLACK = [
  {
    fill: '#E01E5A',
    d: 'M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z',
  },
  {
    fill: '#36C5F0',
    d: 'M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z',
  },
  {
    fill: '#2EB67D',
    d: 'M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z',
  },
  {
    fill: '#ECB22E',
    d: 'M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z',
  },
]

function Download(p: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  )
}

/** A partner or feature mark. `mono` draws it in the current text color (for the blue hero). */
export default function Logo({ id, mono = false, className = 'size-5' }: { id: LogoId; mono?: boolean; className?: string }) {
  if (id === 'slack')
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        {SLACK.map((arm) => (
          <path key={arm.fill} d={arm.d} fill={mono ? 'currentColor' : arm.fill} />
        ))}
      </svg>
    )
  if (id === 'ampliflow')
    return <img src={logo} alt="" className={`${className} ${mono ? 'brightness-0 invert' : ''}`} />
  if (id === 'chat') return <Message className={`${className} ${mono ? '' : 'text-ink'}`} />
  if (id === 'code') return <Code className={`${className} ${mono ? '' : 'text-ink'}`} />
  if (id === 'csv') return <Download className={`${className} ${mono ? '' : 'text-ink'}`} />
  if (id === 'webhooks') return <LinkIcon className={`${className} ${mono ? '' : 'text-blue'}`} />
  if (id === 'bot') return <Bot className={`${className} ${mono ? '' : 'text-ink'}`} />

  const mark = MARKS[id]
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d={mark.path} fill={mono ? 'currentColor' : mark.hex} />
    </svg>
  )
}

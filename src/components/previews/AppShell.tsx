/** The Ampliflow app frame: icon rail, workspace sidebar and the white content card. */
import { useEffect, useState, type ReactNode, type SVGProps } from 'react'
import logo from '../../assets/brand/logo.svg'
import { usePrefersReducedMotion } from '../../lib/hooks'
import { Grid, Inbox, Layers, Message, Send, Users } from '../Icons'
import { useReady } from '../../lib/ready'

type IconProps = SVGProps<SVGSVGElement>
const Line = ({ children, ...p }: IconProps & { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    {children}
  </svg>
)
const Gear = (p: IconProps) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
  </Line>
)
const Buoy = (p: IconProps) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="3.5" />
    <path d="m5.6 5.6 3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9" />
  </Line>
)
const Moon = (p: IconProps) => (
  <Line {...p}>
    <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
  </Line>
)
const Bell = (p: IconProps) => (
  <Line {...p}>
    <path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9M10 20a2 2 0 0 0 4 0" />
  </Line>
)
const Sidebar = (p: IconProps) => (
  <Line {...p}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
    <path d="M9.5 4.5v15" />
  </Line>
)
const Updown = (p: IconProps) => (
  <Line {...p}>
    <path d="m8 9 4-4 4 4M8 15l4 4 4-4" />
  </Line>
)
const Pause = (p: IconProps) => (
  <Line {...p}>
    <path d="M9 6v12M15 6v12" />
  </Line>
)

export type NavId = 'Dashboard' | 'Campaigns' | 'Inbox'

const NAV = [
  { label: 'Dashboard', icon: Grid },
  { label: 'Campaigns', icon: Send },
  { label: 'Leads', icon: Users },
  { label: 'Inbox', icon: Inbox },
  { label: 'Templates', icon: Layers },
]
const NAV2 = [
  { label: 'Settings', icon: Gear },
  { label: 'Feedback', icon: Message },
  { label: 'Support', icon: Buoy },
]

/** Actions sent today tick up while the preview is open, like the live counter. */
function useActionsToday() {
  const reduced = usePrefersReducedMotion()
  const ready = useReady()
  const [n, setN] = useState(10)
  useEffect(() => {
    if (!ready || reduced) return
    const iv = setInterval(() => setN((v) => (v >= 24 ? 10 : v + 1)), 2600)
    return () => clearInterval(iv)
  }, [reduced, ready])
  return n
}

export default function AppShell({ nav, children }: { nav: NavId; children: ReactNode }) {
  const actions = useActionsToday()

  return (
    <div className="flex h-full bg-[color-mix(in_srgb,var(--color-ink)_3%,white)] text-ink" aria-hidden="true">
      {/* Icon rail */}
      <div className="hidden w-11 shrink-0 flex-col items-center py-3 md:flex">
        <img src={logo} alt="" className="size-5" />
        <div className="mt-auto flex flex-col items-center gap-3 text-ink/45">
          <Moon className="size-4" />
          <span className="relative">
            <Bell className="size-4" />
            <span className="absolute -right-1.5 -top-1.5 grid size-3.5 place-items-center rounded-full bg-ui-pink text-[8px] font-bold text-white">2</span>
          </span>
        </div>
      </div>

      {/* Workspace sidebar */}
      <div className="hidden w-[11.5rem] shrink-0 flex-col py-2 pr-2 md:flex lg:w-[12.5rem]">
        <div className="flex items-center gap-2 rounded-lg px-1.5 py-1.5">
          <span className="grid size-7 place-items-center rounded-lg bg-blue text-[10px] font-bold text-white">AM</span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-[12px] font-semibold">Personal</span>
            <span className="block text-[10px] text-ink/45">Your account</span>
          </span>
          <Updown className="size-3.5 text-ink/35" />
          <Sidebar className="size-3.5 text-ink/35" />
        </div>

        <div className="mt-1.5 flex items-center gap-2 rounded-lg bg-white px-2 py-1.5 ring-1 ring-ink/[0.18]">
          <span className="grid size-4 place-items-center rounded-[4px] bg-blue text-[8px] font-bold text-white">in</span>
          <span className="text-[11.5px] font-medium">LinkedIn</span>
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-ui-green/10 px-1.5 py-0.5 text-[9.5px] font-semibold text-ui-green ring-1 ring-ui-green/20">
            <span className="size-1 rounded-full bg-ui-green" />
            Connected
          </span>
        </div>

        <nav className="mt-3 space-y-0.5">
          {NAV.map((item) => {
            const on = item.label === nav
            return (
              <div
                key={item.label}
                className={`flex items-center gap-2 rounded-lg px-2 py-[7px] text-[12px] transition-colors duration-300 ${
                  on ? 'bg-tint font-medium text-blue ring-1 ring-blue/15' : 'text-ink/65'
                }`}
              >
                <item.icon className="size-3.5" />
                {item.label}
                {item.label === 'Inbox' && <span className="ml-auto rounded-full bg-blue px-1.5 text-[9px] font-semibold leading-4 text-white">3</span>}
              </div>
            )
          })}
        </nav>
        <div className="mx-2 my-2.5 h-px bg-ink/[0.18]" />
        <nav className="space-y-0.5">
          {NAV2.map((item) => (
            <div key={item.label} className="flex items-center gap-2 rounded-lg px-2 py-[7px] text-[12px] text-ink/65">
              <item.icon className="size-3.5" />
              {item.label}
            </div>
          ))}
        </nav>

        <div className="mt-auto rounded-xl bg-white p-2.5 ring-1 ring-ink/[0.18]">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold">
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-ui-green/70" />
              <span className="relative size-1.5 rounded-full bg-ui-green" />
            </span>
            Sending
            <Pause className="ml-auto size-3 text-ink/40" />
          </div>
          <div className="mt-2 flex items-center text-[10.5px] text-ink/55">
            Actions today
            <span className="ml-auto font-medium tabular-nums text-ink">
              {actions} <span className="text-ink/35">/ 120</span>
            </span>
          </div>
          <div className="mt-1 h-1 overflow-hidden rounded-full bg-ink/[0.06]">
            <div className="h-full rounded-full bg-blue transition-[width] duration-700" style={{ width: `${(actions / 120) * 100}%` }} />
          </div>
          <div className="mt-2 flex items-center text-[10.5px] text-ink/55">
            Active campaigns
            <span className="ml-auto font-medium text-ink">
              3 <span className="text-ink/35">/ ∞</span>
            </span>
          </div>
        </div>
      </div>

      {/* Content card */}
      <div className="min-w-0 flex-1 p-1.5 md:py-2 md:pl-0 md:pr-2">
        <div className="relative h-full overflow-hidden rounded-xl bg-white ring-1 ring-ink/[0.18] shadow-[0_1px_3px_rgb(23_23_23/0.05)]">
          {children}
        </div>
      </div>
    </div>
  )
}

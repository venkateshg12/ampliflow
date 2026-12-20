/** Sequence builder: "Heads of Sales, UK Fintech" running live on the canvas. */
import { useEffect, useRef, useState, type MouseEvent, type ReactNode, type SVGProps } from 'react'
import { usePrefersReducedMotion } from '../../lib/hooks'
import { Check, Clock, Eye, Message, Plus, UserPlus, Users } from '../Icons'
import AppShell from './AppShell'
import { Person, type Tone } from './kit'
import { ACTION } from './phases'
import { useReady } from '../../lib/ready'

type IconProps = SVGProps<SVGSVGElement>
const Line = ({ children, ...p }: IconProps & { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    {children}
  </svg>
)
const Bolt = (p: IconProps) => (
  <Line {...p}>
    <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" />
  </Line>
)
const Thumb = (p: IconProps) => (
  <Line {...p}>
    <path d="M7 10v10H4V10h3Zm0 0 4-7a2.5 2.5 0 0 1 2.5 2.8L13 9h5.3a2 2 0 0 1 2 2.4l-1.4 7A2 2 0 0 1 17 20H7" />
  </Line>
)
const Branch = (p: IconProps) => (
  <Line {...p}>
    <circle cx="9" cy="7" r="3.5" />
    <path d="M3 20a6 6 0 0 1 10-4.5M15.5 17.5l2 2 4-4" />
  </Line>
)
const ChevronLeft = (p: IconProps) => (
  <Line {...p}>
    <path d="m15 6-6 6 6 6" />
  </Line>
)
const PauseIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M9 6v12M15 6v12" />
  </Line>
)

const LEADS: { initials: string; tone: Tone }[] = [
  { initials: 'NR', tone: 'violet' },
  { initials: 'KS', tone: 'teal' },
  { initials: 'IS', tone: 'orange' },
  { initials: 'NA', tone: 'pink' },
]

/* ---------- canvas pieces ---------- */

function Connector({ flow = false, dashed = false, token }: { flow?: boolean; dashed?: boolean; token?: number }) {
  return (
    <div className="relative flex h-12 flex-col items-center">
      <span className={`absolute inset-y-0 left-1/2 w-px -translate-x-1/2 ${dashed ? 'border-l border-dashed border-blue/60' : 'bg-ink/15'}`} />
      <span className="relative z-10 my-auto grid size-[18px] place-items-center rounded-full bg-white text-ink/40 ring-1 ring-ink/[0.24] transition-colors hover:text-blue hover:ring-blue/40">
        <Plus className="size-2.5" />
      </span>
      {flow && token !== undefined && (
        <span className="animate-travel absolute left-1/2 z-20 -translate-x-1/2 -translate-y-1/2" style={{ animationDuration: '2.4s', animationDelay: `${token * -0.8}s` }}>
          <Person {...LEADS[token % LEADS.length]} className="size-4 text-[7px] ring-2 ring-white" />
        </span>
      )}
    </div>
  )
}

function Wait({ text, waiting }: { text: string; waiting?: number }) {
  return (
    <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10.5px] text-ink/55 ring-1 ring-ink/[0.2]">
      <Clock className="size-3" />
      Wait <b className="font-semibold text-ink">{text}</b>
      {waiting ? (
        <>
          <span className="h-3 w-px bg-ink/[0.2]" />
          <span className="font-medium text-ui-orange">{waiting} waiting</span>
        </>
      ) : null}
    </span>
  )
}

function Step({ icon: Icon, tone, title, sub, kind = 'Action', done, total = 8, extra, live = false }: {
  icon: (p: IconProps) => ReactNode
  tone: 'ink' | 'blue' | 'amber' | 'violet' | 'green'
  title: string
  sub: ReactNode
  kind?: string
  done?: number
  total?: number
  extra?: ReactNode
  live?: boolean
}) {
  const tile = {
    ink: 'bg-ink/[0.05] text-ink/70',
    blue: 'bg-tint text-blue',
    amber: 'bg-ui-amber/10 text-ui-amber',
    violet: 'bg-ui-violet/10 text-ui-violet',
    green: 'bg-ui-green/10 text-ui-green',
  }[tone]
  return (
    <div
      className={`relative z-10 w-[15rem] rounded-xl bg-white text-left ring-1 transition-shadow duration-300 hover:shadow-[0_12px_24px_-12px_rgb(23_23_23/0.3)] ${
        live ? 'ring-blue/35 shadow-[0_0_0_4px_rgb(47_55_217/0.08)]' : 'ring-ink/[0.18] shadow-[0_1px_2px_rgb(23_23_23/0.05)]'
      }`}
    >
      <div className="flex items-start gap-2.5 p-2.5">
        <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${tile}`}>
          <Icon className="size-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[12px] font-semibold leading-tight">{title}</span>
          <span className="mt-0.5 block truncate text-[10.5px] text-ink/50">{sub}</span>
        </span>
        <span className={ACTION}>{kind}</span>
      </div>
      {done !== undefined && (
        <div className="flex items-center gap-2 border-t border-ink/[0.18] px-2.5 py-1.5">
          <span className="text-[10px] tabular-nums text-ink/45">
            <b className="font-semibold text-ink">{done}</b> / {total}
          </span>
          <span className="h-1 flex-1 overflow-hidden rounded-full bg-ink/[0.06]">
            <span className="block h-full rounded-full bg-blue transition-[width] duration-700 ease-out-expo" style={{ width: `${(done / total) * 100}%` }} />
          </span>
          {extra}
        </div>
      )}
      {live && (
        <span className="absolute -right-1 -top-1 flex size-2.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-blue/60" />
          <span className="relative size-2.5 rounded-full bg-blue ring-2 ring-white" />
        </span>
      )}
    </div>
  )
}

const Var = ({ children }: { children: ReactNode }) => <span className="rounded bg-tint px-1 font-medium text-blue">{children}</span>

/* ---------- panel ---------- */

export default function SequencePanel() {
  const reduced = usePrefersReducedMotion()
  const ready = useReady()
  const canvas = useRef<HTMLDivElement>(null)
  const [liked, setLiked] = useState(0)
  const [saving, setSaving] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [view, setView] = useState({ top: 0, height: 1 })
  const manual = useRef(false)

  // Likes go out one by one; every change autosaves.
  useEffect(() => {
    if (!ready || reduced) return
    const iv = setInterval(() => setLiked((n) => (n >= 6 ? 0 : n + 1)), 1700)
    return () => clearInterval(iv)
  }, [reduced, ready])
  useEffect(() => {
    if (!ready || reduced || liked === 0) return
    const on = setTimeout(() => setSaving(true), 0)
    const off = setTimeout(() => setSaving(false), 650)
    return () => {
      clearTimeout(on)
      clearTimeout(off)
    }
  }, [liked, reduced, ready])

  // Pan slowly down the sequence until the visitor takes over.
  useEffect(() => {
    const el = canvas.current
    if (!el || !ready || reduced) return
    let raf = 0
    let t0 = 0
    const DELAY = 900
    const DURATION = 5200
    const tick = (t: number) => {
      if (manual.current) return
      if (!t0) t0 = t
      const p = Math.min(1, Math.max(0, (t - t0 - DELAY) / DURATION))
      const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2
      el.scrollTop = ease * (el.scrollHeight - el.clientHeight)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const stop = () => {
      manual.current = true
    }
    el.addEventListener('wheel', stop, { passive: true })
    el.addEventListener('pointerdown', stop)
    el.addEventListener('touchstart', stop, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('wheel', stop)
      el.removeEventListener('pointerdown', stop)
      el.removeEventListener('touchstart', stop)
    }
  }, [reduced, ready])

  const onScroll = () => {
    const el = canvas.current
    if (!el) return
    setView({ top: el.scrollTop / el.scrollHeight, height: el.clientHeight / el.scrollHeight })
  }

  const jump = (e: MouseEvent<HTMLDivElement>) => {
    const el = canvas.current
    if (!el) return
    manual.current = true
    const r = e.currentTarget.getBoundingClientRect()
    const at = (e.clientY - r.top) / r.height
    el.scrollTo({ top: at * el.scrollHeight - el.clientHeight / 2, behavior: 'smooth' })
  }

  return (
    <AppShell nav="Campaigns">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 border-b border-ink/[0.18] px-3 py-2.5">
          <ChevronLeft className="size-4 text-ink/45" />
          <p className="truncate text-[12.5px] font-semibold">Heads of Sales, UK Fintech</p>
          <span className="hidden items-center gap-1 rounded-md bg-ui-green/10 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-ui-green ring-1 ring-ui-green/20 sm:inline-flex">
            <span className="size-1 rounded-full bg-ui-green" />
            ACTIVE
          </span>
          <span className="hidden items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] text-ink/55 ring-1 ring-ink/[0.2] sm:inline-flex">
            <Users className="size-3" />
            <b className="font-semibold text-ink">8</b> leads
          </span>
          <span className="ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10.5px] font-medium ring-1 ring-ink/[0.2]">
            <PauseIcon className="size-3" />
            Pause
          </span>
          <span className="inline-flex w-[4.6rem] items-center justify-center gap-1 rounded-lg px-2 py-1 text-[10.5px] font-medium ring-1 ring-ink/[0.2]">
            {saving ? (
              <>
                <span className="size-2.5 animate-spin rounded-full border-[1.5px] border-ink/[0.28] border-t-blue" />
                Saving
              </>
            ) : (
              <>
                <Check className="size-3 text-ui-green" />
                Saved
              </>
            )}
          </span>
        </div>

        <div className="relative min-h-0 flex-1">
          <div
            ref={canvas}
            onScroll={onScroll}
            className="bg-dots h-full overflow-y-auto overflow-x-hidden bg-ink/[0.015] [scrollbar-width:none]"
          >
            <div className="flex flex-col items-center px-4 pb-24 pt-6" style={{ zoom }}>
              {/* Start */}
              <div className="relative z-10 flex w-[16rem] items-center gap-2.5 rounded-xl bg-white p-2.5 ring-1 ring-blue/30 shadow-[0_0_0_4px_rgb(47_55_217/0.06)]">
                <span className="grid size-8 place-items-center rounded-lg bg-tint text-blue">
                  <Bolt className="size-4" />
                </span>
                <span className="flex-1">
                  <span className="block text-[12px] font-semibold">Campaign start</span>
                  <span className="block text-[10.5px] text-ink/50">8 leads</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10.5px] font-medium ring-1 ring-ink/[0.2]">
                  <Plus className="size-3" />
                  Add leads
                </span>
              </div>

              <Connector dashed flow token={0} />
              <Step icon={Eye} tone="ink" title="Visit profile" sub="Visits the profile" done={8} />
              <Connector />
              <Wait text="1 day" />
              <Connector flow token={1} />
              <Step icon={Thumb} tone="amber" title="Like a post" sub="Likes the latest post" done={liked} live />
              <Connector />
              <Wait text="1 day" waiting={1} />
              <Connector flow token={2} />
              <Step
                icon={UserPlus}
                tone="blue"
                title="Send an invite"
                sub={
                  <>
                    Hi <Var>First name</Var>, we help UK fintech teams
                  </>
                }
                done={7}
              />
              <Connector />
              <Wait text="3 days" waiting={3} />
              <Connector flow token={3} />
              <Step
                icon={Branch}
                tone="violet"
                kind="Logic"
                title="If connected"
                sub="Checks connection status"
                done={4}
                extra={<span className="rounded bg-ui-green/10 px-1 text-[9px] font-semibold text-ui-green">3 yes</span>}
              />

              {/* Branches */}
              <div className="relative h-6 w-px bg-ink/[0.24]" />
              <div className="relative w-[31rem] max-w-none">
                <div className="mx-auto h-px w-[16rem] bg-ink/[0.24]" />
                <div className="grid grid-cols-2">
                  <div className="flex flex-col items-center">
                    <div className="h-4 w-px bg-ink/[0.24]" />
                    <span className="relative z-10 rounded-full bg-ui-green px-2 py-0.5 text-[9.5px] font-semibold text-white">Yes</span>
                    <div className="h-5 w-px bg-ink/[0.24]" />
                    <Step
                      icon={Message}
                      tone="green"
                      title="Send a message"
                      sub={
                        <>
                          Thanks for connecting, <Var>First name</Var>
                        </>
                      }
                      done={3}
                      total={3}
                    />
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="h-4 w-px bg-ink/[0.24]" />
                    <span className="relative z-10 rounded-full bg-ink px-2 py-0.5 text-[9.5px] font-semibold text-white">No</span>
                    <div className="h-5 w-px bg-ink/[0.24]" />
                    <Wait text="5 days" waiting={1} />
                    <div className="h-5 w-px bg-ink/[0.24]" />
                    <span className="relative z-10 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-medium text-ink/55 ring-1 ring-ink/[0.2]">End of sequence</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Zoom */}
          <div className="absolute bottom-3 left-3 flex items-center rounded-lg bg-white text-[10.5px] shadow-sm ring-1 ring-ink/[0.2]">
            <button type="button" tabIndex={-1} onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.1).toFixed(1)))} className="cursor-pointer px-2 py-1 text-ink/60 hover:text-ink">
              −
            </button>
            <span className="w-9 border-x border-ink/[0.2] py-1 text-center tabular-nums text-ink/60">{Math.round(zoom * 100)}%</span>
            <button type="button" tabIndex={-1} onClick={() => setZoom((z) => Math.min(1.2, +(z + 0.1).toFixed(1)))} className="cursor-pointer px-2 py-1 text-ink/60 hover:text-ink">
              +
            </button>
          </div>

          {/* Minimap */}
          <div
            onClick={jump}
            className="absolute bottom-3 right-3 hidden h-28 w-[4.5rem] cursor-pointer rounded-lg bg-white/90 p-1.5 shadow-sm ring-1 ring-ink/[0.2] backdrop-blur sm:block"
          >
            <div className="flex h-full flex-col items-center gap-[3px]">
              {[3, 4, 1, 4, 1, 4, 1, 4].map((h, i) => (
                <span key={i} className={`rounded-sm ${h === 1 ? 'h-1 w-4 bg-ink/15' : 'h-2.5 w-9 bg-ink/20'}`} />
              ))}
              <span className="flex gap-1">
                <span className="h-2.5 w-5 rounded-sm bg-ink/20" />
                <span className="h-1.5 w-4 rounded-sm bg-ink/15" />
              </span>
            </div>
            <span
              className="pointer-events-none absolute inset-x-1 rounded border border-blue/60 bg-blue/10 transition-[top] duration-100"
              style={{ top: `calc(${view.top * 100}% * 0.92 + 4px)`, height: `${Math.max(14, view.height * 100 * 0.92)}%` }}
            />
          </div>
        </div>
      </div>
    </AppShell>
  )
}

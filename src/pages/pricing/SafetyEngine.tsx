/**
 * "Every plan runs the same safety engine" band.
 * The illustration plays one working day: actions land at random gaps inside working hours,
 * invites stop at 25, and everything pauses when someone replies. Labels reuse the page's own words.
 */
import { useEffect, useRef, useState, type ComponentType, type SVGProps } from 'react'
import { Clock, Message, Refresh, Shield, UserPlus } from '../../components/Icons'
import { usePrefersReducedMotion } from '../../lib/hooks'
import { SAFETY } from './data'

const LOOP_MS = 12000
const RUN_END = 0.78 // share of the loop spent "working" before the reply arrives
const WIN_START = 0.18 // working hours as a share of the whole day
const WIN_END = 0.82
const REPLY_AT = 0.68

type Tick = { pos: number; kind: 'invite' | 'view' | 'message' }

// Deterministic "random" gaps so the picture is the same on every render.
const TICKS: Tick[] = (() => {
  let seed = 7
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
  const out: Tick[] = []
  let pos = WIN_START + 0.01
  let invites = 0
  while (pos < WIN_END - 0.01) {
    const r = rand()
    const kind: Tick['kind'] = invites < 25 && r < 0.62 ? 'invite' : r < 0.82 ? 'view' : 'message'
    if (kind === 'invite') invites++
    out.push({ pos, kind })
    pos += 0.006 + rand() * 0.016
  }
  return out
})()

const TICK_STYLE: Record<Tick['kind'], string> = {
  invite: 'h-9 bg-white',
  view: 'h-5 bg-white/55',
  message: 'h-7 bg-tint',
}

const PARTS: { icon: ComponentType<SVGProps<SVGSVGElement>> }[] = [{ icon: Clock }, { icon: Refresh }, { icon: UserPlus }, { icon: Message }]

function useLoopProgress(running: boolean) {
  const [t, setT] = useState(0)
  useEffect(() => {
    if (!running) return
    const start = performance.now()
    const iv = window.setInterval(() => setT(((performance.now() - start) % LOOP_MS) / LOOP_MS), 50)
    return () => clearInterval(iv)
  }, [running])
  return t
}

export default function SafetyEngine() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const loop = useLoopProgress(inView && !reduced)
  const t = reduced ? 1 : loop
  const run = Math.min(1, t / RUN_END)
  const playhead = WIN_START + (REPLY_AT - WIN_START) * run
  const replied = t >= RUN_END
  const invites = TICKS.filter((k) => k.kind === 'invite' && k.pos <= playhead).length
  const step = replied ? 3 : run < 0.2 ? 0 : run < 0.55 ? 1 : 2

  return (
    <section ref={ref} className="px-2 pt-24 sm:px-3 sm:pt-32">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-ink px-5 py-16 text-white sm:rounded-[2.25rem] sm:px-12 sm:py-24">
        {/* Atmosphere */}
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="animate-drift absolute -left-1/4 -top-1/3 size-[70%] rounded-full bg-blue/45 blur-[120px]" />
          <div className="absolute -bottom-1/2 right-[-10%] size-[60%] rounded-full bg-blue/30 blur-[120px]" />
          <div className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent_80%)]" />
          <div className="bg-grain absolute inset-0 opacity-20 mix-blend-overlay" />
        </div>

        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <div className="inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] py-2 pl-2 pr-4 backdrop-blur">
            <span className="grid size-9 place-items-center rounded-xl bg-white text-blue">
              <Shield className="size-5" />
            </span>
            <span className="text-left">
              <span className="block text-[14px] font-semibold">{SAFETY.label}</span>
              <span className="block text-[12px] text-white/60">{SAFETY.sub}</span>
            </span>
          </div>

          <p className="mt-8 text-balance text-2xl leading-snug text-white/65 sm:text-[2.1rem] sm:leading-[1.3]">
            {SAFETY.lead} <strong className="font-semibold text-white">{SAFETY.strong}</strong>
            {SAFETY.rest}
          </p>
        </div>

        {/* The day */}
        <div className="mx-auto mt-14 max-w-5xl rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4 backdrop-blur sm:p-6" aria-hidden="true">
          <div className="relative h-24">
            {/* Off hours, either side */}
            <div className="absolute inset-y-6 left-0 rounded-l-xl bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.05)_0_6px,transparent_6px_12px)]" style={{ width: `${WIN_START * 100}%` }} />
            <div className="absolute inset-y-6 right-0 rounded-r-xl bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.05)_0_6px,transparent_6px_12px)]" style={{ width: `${(1 - WIN_END) * 100}%` }} />

            {/* Working hours */}
            <div
              className={`absolute inset-y-2 rounded-xl border transition-all duration-500 ${
                step === 0 ? 'border-white/60 bg-blue/40 shadow-[0_0_40px_-5px_rgb(47_55_217/0.9)]' : 'border-white/15 bg-blue/20'
              }`}
              style={{ left: `${WIN_START * 100}%`, width: `${(WIN_END - WIN_START) * 100}%` }}
            />

            {/* Scheduled actions (ghost) and actions sent so far */}
            {TICKS.map((k, i) => {
              const sent = k.pos <= playhead
              const paused = replied && k.pos > REPLY_AT
              return (
                <span
                  key={i}
                  className={`absolute bottom-1/2 w-[3px] translate-y-1/2 rounded-full transition-all duration-300 ${TICK_STYLE[k.kind]} ${
                    sent ? 'opacity-100' : paused ? 'opacity-[0.12]' : 'opacity-[0.18]'
                  } ${sent && step === 1 ? 'shadow-[0_0_8px_rgb(255_255_255/0.8)]' : ''}`}
                  style={{ left: `${k.pos * 100}%` }}
                />
              )
            })}

            {/* Playhead */}
            <div className="absolute inset-y-0 w-px bg-white/80" style={{ left: `${playhead * 100}%` }}>
              <span
                className={`absolute -top-1 left-1/2 grid size-6 -translate-x-1/2 place-items-center rounded-full text-[10px] font-bold transition-colors duration-300 ${
                  replied ? 'bg-white text-ink' : 'bg-blue text-white ring-4 ring-blue/30'
                }`}
              >
                {replied && (
                  <svg viewBox="0 0 12 12" className="size-2.5">
                    <rect x="2" y="1.5" width="2.5" height="9" rx="1" fill="currentColor" />
                    <rect x="7.5" y="1.5" width="2.5" height="9" rx="1" fill="currentColor" />
                  </svg>
                )}
              </span>
            </div>

            {/* The reply */}
            <span
              className={`absolute -bottom-1 grid size-8 -translate-x-1/2 place-items-center rounded-full bg-tint text-blue shadow-[0_8px_24px_-6px_rgb(238_240_254/0.7)] transition-all duration-500 ${
                replied ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
              }`}
              style={{ left: `${REPLY_AT * 100}%` }}
            >
              <Message className="size-4" />
            </span>
          </div>

          {/* The four parts of the sentence, lit up as the day plays */}
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {SAFETY.parts.map((label, i) => {
              const Icon = PARTS[i].icon
              const on = step === i
              return (
                <li
                  key={label}
                  className={`flex items-center gap-3 rounded-2xl border p-3 transition-all duration-500 ${
                    on ? 'border-white/40 bg-white/[0.12]' : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  <span className={`grid size-9 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${on ? 'bg-white text-blue' : 'bg-white/10 text-white/70'}`}>
                    <Icon className="size-4" />
                  </span>
                  <span className={`min-w-0 flex-1 text-[13.5px] leading-snug transition-colors duration-500 ${on ? 'text-white' : 'text-white/55'}`}>
                    {label}
                  </span>
                  {i === 2 && <span className="shrink-0 font-mono text-[13px] tabular-nums text-white/80">{invites}/25</span>}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Dashboard: totals, the engagement funnel (7D / 14D / 30D), lead import and rates. */
import { useEffect, useState, type CSSProperties } from 'react'
import { usePrefersReducedMotion } from '../../lib/hooks'
import { ChevronRight, Plus } from '../Icons'
import AppShell from './AppShell'
import { Delta, Tween } from './kit'
import { useReady } from '../../lib/ready'

const STAGES = ['Total leads', 'Connections sent', 'Connections accepted', 'Messages sent', 'Replies received']

const RANGES = {
  '7D': { label: 'Last 7 days', values: [63, 16, 9, 9, 6], deltas: [189, 100, 29, -10, 50] },
  '14D': { label: 'Last 14 days', values: [118, 31, 17, 15, 10], deltas: [142, 82, 21, 6, 25] },
  '30D': { label: 'Last 30 days', values: [246, 64, 36, 30, 21], deltas: [96, 54, 18, 12, 31] },
} as const
type Range = keyof typeof RANGES
const RANGE_KEYS = Object.keys(RANGES) as Range[]

const IMPORTERS = ['Aisha Fournier', 'Marcus Lindqvist', 'Priya Nair', 'Tomás Ferreira', 'Hannah Okafor', 'Daniel Brandt']

/* ---------- funnel geometry ---------- */

const W = 1000
const H = 200
const CW = W / STAGES.length
const BEND = 46 // half-width of the curve between two stages

/** A band through the stage heights; the command list never changes, so CSS can morph `d`. */
function band(heights: number[], pad: number) {
  const top = heights.map((h) => H / 2 - h / 2 - pad)
  const bot = heights.map((h) => H / 2 + h / 2 + pad)
  let d = `M0 ${top[0]}`
  heights.forEach((_, i) => {
    const edge = (i + 1) * CW
    if (i < heights.length - 1) {
      d += ` L${edge - BEND} ${top[i]} C${edge} ${top[i]} ${edge} ${top[i + 1]} ${edge + BEND} ${top[i + 1]}`
    } else d += ` L${W} ${top[i]}`
  })
  d += ` L${W} ${bot[bot.length - 1]}`
  for (let i = heights.length - 1; i >= 0; i--) {
    const edge = i * CW
    if (i > 0) d += ` L${edge + BEND} ${bot[i]} C${edge} ${bot[i]} ${edge} ${bot[i - 1]} ${edge - BEND} ${bot[i - 1]}`
    else d += ` L0 ${bot[0]}`
  }
  return `${d} Z`
}

const pathStyle = (d: string) => ({ d: `path("${d}")` }) as CSSProperties

function Funnel({ values }: { values: readonly number[] }) {
  const [hover, setHover] = useState<number | null>(null)
  const share = values.map((v) => v / values[0])
  const heights = share.map((s) => H * 0.62 * (0.6 + 0.4 * Math.sqrt(s)))
  const inner = band(heights, 0)
  const outer = band(heights, 9)

  return (
    <div className="relative h-[8.5rem] sm:h-[9.5rem]" onMouseLeave={() => setHover(null)}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          <clipPath id="funnel-clip">
            <path className="transition-[d] duration-700 ease-out-expo" style={pathStyle(inner)} />
          </clipPath>
          <linearGradient id="funnel-sheen" x1="0" x2="1">
            <stop offset="0" stopColor="white" stopOpacity="0" />
            <stop offset="0.5" stopColor="white" stopOpacity="0.28" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="fill-blue/15 transition-[d] duration-700 ease-out-expo" style={pathStyle(outer)} />
        <path className="fill-blue transition-[d] duration-700 ease-out-expo" style={pathStyle(inner)} />
        <g clipPath="url(#funnel-clip)">
          <rect width="260" height={H} fill="url(#funnel-sheen)" className="animate-sweep" />
        </g>
      </svg>

      {/* Stage columns: dividers, hover and the share pills */}
      <div className="absolute inset-0 grid grid-cols-5">
        {share.map((s, i) => (
          <div
            key={STAGES[i]}
            onMouseEnter={() => setHover(i)}
            className={`relative grid place-items-center border-ink/[0.2] transition-colors ${i > 0 ? 'border-l border-dashed' : ''} ${
              hover === i ? 'bg-white/10' : ''
            }`}
          >
            <span
              className={`rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold tabular-nums text-ink shadow-[0_2px_8px_rgb(23_23_23/0.18)] transition-transform duration-300 sm:text-[11px] ${
                hover === i ? 'scale-110' : ''
              }`}
            >
              <Tween value={Math.round(s * 100)} format={(n) => `${n}%`} />
            </span>
            {hover === i && (
              <span className="animate-fade-in absolute bottom-2 z-10 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[10px] text-white shadow-lg">
                {values[i]} {STAGES[i].toLowerCase()}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- small cards ---------- */

function Spark({ d, delay }: { d: string; delay: number }) {
  return (
    <svg viewBox="0 0 120 34" className="mt-2 h-9 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`spark-${delay}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-blue)" stopOpacity="0.18" />
          <stop offset="1" stopColor="var(--color-blue)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L120 34 L0 34 Z`} fill={`url(#spark-${delay})`} className="animate-fade-in" style={{ animationDelay: `${delay + 500}ms` }} />
      <path
        d={d}
        fill="none"
        stroke="var(--color-blue)"
        strokeWidth="1.6"
        pathLength={1}
        strokeDasharray="1"
        className="animate-draw"
        style={{ animationDelay: `${delay}ms` }}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

function Metric({ title, value, sub, delta, spark, action, delay }: {
  title: string
  value: number
  sub: string
  delta?: number
  spark?: string
  action?: string
  delay: number
}) {
  return (
    <div className="flex flex-col rounded-xl p-3 ring-1 ring-ink/[0.18]">
      <p className="text-[9.5px] font-semibold uppercase tracking-[0.08em] text-ink/45">{title}</p>
      <p className="mt-1.5 flex items-baseline gap-1.5">
        <span className="font-display text-[22px] font-bold leading-none tracking-tight tabular-nums">
          <Tween value={value} format={(n) => (spark ? `${n}%` : String(n))} />
        </span>
        {delta !== undefined && <Delta value={delta} />}
      </p>
      <p className="mt-1 text-[10.5px] text-ink/45">{sub}</p>
      {spark && <Spark d={spark} delay={delay} />}
      {action && (
        <span className="mt-auto inline-flex w-fit items-center gap-0.5 rounded-md px-2 py-1 text-[10.5px] font-medium ring-1 ring-ink/[0.2]">
          {action}
          <ChevronRight className="size-3" />
        </span>
      )}
    </div>
  )
}

function greeting(now: Date) {
  const h = now.getHours()
  const part = h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'
  const date = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  return { line: `Good ${part}, Alex.`, date }
}

export default function AnalyticsPanel() {
  const reduced = usePrefersReducedMotion()
  const ready = useReady()
  const [range, setRange] = useState<Range>('7D')
  const [touched, setTouched] = useState(false)
  const [imported, setImported] = useState(7)
  const [now] = useState(() => new Date())
  const { line, date } = greeting(now)

  // Demo the range control once, until someone uses it themselves.
  useEffect(() => {
    if (!ready || reduced || touched) return
    const a = setTimeout(() => setRange('14D'), 2600)
    const b = setTimeout(() => setRange('30D'), 4600)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [reduced, touched, ready])

  // Leads keep arriving in the import.
  useEffect(() => {
    if (!ready || reduced) return
    const iv = setInterval(() => setImported((n) => (n >= 25 ? 7 : n + 1)), 900)
    return () => clearInterval(iv)
  }, [reduced, ready])

  const data = RANGES[range]
  const pct = Math.round((imported / 25) * 100)
  const pick = (r: Range) => {
    setTouched(true)
    setRange(r)
  }

  return (
    <AppShell nav="Dashboard">
      <div className="h-full overflow-hidden p-3 sm:p-4">
        <div className="flex items-start justify-between border-b border-ink/[0.18] pb-3">
          <div>
            <p className="font-display text-[17px] font-bold tracking-tight sm:text-[19px]">{line}</p>
            <p className="text-[10.5px] text-ink/45">{date}</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-lg bg-blue px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-[0_6px_14px_-6px_rgb(47_55_217/0.8)]">
            <Plus className="size-3" />
            New campaign
          </span>
        </div>

        {/* Totals */}
        <div className="mt-3 grid grid-cols-2 overflow-hidden rounded-xl ring-1 ring-ink/[0.18] sm:grid-cols-4">
          {[
            { label: 'Total leads', value: 63 },
            { label: 'Profile visits', value: 53 },
            { label: 'Active campaigns', value: 3 },
            { label: 'Total campaigns', value: 6 },
          ].map((k, i) => (
            <div key={k.label} className={`bg-ink/[0.015] px-3 py-2.5 ${i > 0 ? 'sm:border-l' : ''} ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t sm:border-t-0' : ''} border-ink/[0.18]`}>
              <p className="text-[10.5px] text-ink/50">{k.label}</p>
              <p className="mt-0.5 font-display text-[20px] font-bold leading-tight tabular-nums">
                <Tween value={k.value} />
              </p>
            </div>
          ))}
        </div>

        {/* Engagement */}
        <div className="mt-3 overflow-hidden rounded-xl ring-1 ring-ink/[0.18]">
          <div className="flex items-center gap-2 px-3 py-2.5">
            <p className="text-[12px] font-semibold">Engagement</p>
            <span className="hidden rounded-full px-2 py-0.5 text-[10px] text-ink/50 ring-1 ring-ink/[0.2] sm:inline">{data.label}</span>
            <div className="relative ml-auto flex rounded-lg bg-ink/[0.04] p-0.5">
              <span
                className="absolute inset-y-0.5 left-0.5 w-8 rounded-md bg-white shadow-[0_1px_3px_rgb(23_23_23/0.15)] transition-transform duration-300 ease-out-expo"
                style={{ transform: `translateX(${RANGE_KEYS.indexOf(range) * 2}rem)` }}
              />
              {RANGE_KEYS.map((r) => (
                <button
                  key={r}
                  type="button"
                  tabIndex={-1}
                  onClick={() => pick(r)}
                  className={`relative w-8 cursor-pointer py-0.5 text-[10px] font-semibold transition-colors ${r === range ? 'text-ink' : 'text-ink/45'}`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-5">
            {STAGES.map((s, i) => (
              <div key={s} className={`px-1 pb-2 text-center ${i > 0 ? 'border-l border-dashed border-ink/[0.2]' : ''}`}>
                <p className="truncate text-[9px] text-ink/50 sm:text-[10px]">{s}</p>
                <p className="mt-0.5 flex flex-wrap items-baseline justify-center gap-x-1">
                  <span className="font-display text-[15px] font-bold tabular-nums sm:text-[17px]">
                    <Tween value={data.values[i]} />
                  </span>
                  <span className="hidden sm:inline">
                    <Delta value={data.deltas[i]} />
                  </span>
                </p>
              </div>
            ))}
          </div>
          <div className="bg-tint/50">
            <Funnel values={data.values} />
          </div>
        </div>

        {/* Import */}
        <div className="mt-3 rounded-xl ring-1 ring-ink/[0.18]">
          <div className="flex items-center gap-2 border-b border-ink/[0.18] px-3 py-2">
            <span className="size-1.5 rounded-full bg-ui-green" />
            <p className="text-[12px] font-semibold">Importing leads</p>
            <span className="ml-auto text-[10px] text-ink/45">1 campaign</span>
          </div>
          <div className="px-3 py-2.5">
            <div className="flex items-center justify-between">
              <p className="text-[11.5px] font-semibold">Product Marketing Leaders, Fintech</p>
              <span className="inline-flex items-center gap-1 rounded-md bg-ui-green/10 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-ui-green ring-1 ring-ui-green/20">
                <span className="size-1 animate-pulse rounded-full bg-ui-green" />
                IMPORTING
              </span>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/[0.06]">
                <div className="h-full rounded-full bg-blue transition-[width] duration-700 ease-out-expo" style={{ width: `${pct}%` }} />
              </div>
              <span className="text-[10.5px] font-medium tabular-nums">
                {imported} / 25 · {pct}%
              </span>
            </div>
            <p key={imported} className="animate-fade-in mt-1 text-[10px] text-ink/45">
              Last added · {IMPORTERS[imported % IMPORTERS.length]}
            </p>
          </div>
        </div>

        {/* Rates */}
        <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          <Metric title="Acceptance rate" value={56} delta={67} sub="Last 7 days" spark="M0 30 C14 30 20 26 30 18 S44 4 54 10 S70 30 82 26 S100 12 120 20" delay={300} />
          <Metric title="Reply rate" value={56} delta={50} sub="Last 7 days" spark="M0 18 C10 26 18 30 30 30 S52 30 64 26 S80 4 92 6 S108 30 120 30" delay={500} />
          <Metric title="Pending invitations" value={20} sub="Sent, not yet accepted" action="View leads" delay={0} />
          <Metric title="Unread replies" value={4} sub="Conversations waiting" action="Open inbox" delay={0} />
        </div>
      </div>
    </AppShell>
  )
}

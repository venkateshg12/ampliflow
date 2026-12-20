import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import logo from '../../assets/brand/logo.svg'
import { Send } from '../../components/Icons'
import { Billboard, Block } from '../../components/Iso'
import { usePrefersReducedMotion, useSeen, useTypewriter } from '../../lib/hooks'
import { FEATURED, type LogoId } from './data'
import Logo from './Logo'

/* ---------- shared bits ---------- */

const S = 56 // one floor cell
const COLS = 6
const ROWS = 2
const H = 30 // block height
const LIFT = 14

/**
 * The two apps as blocks on a small isometric floor, joined by a track.
 * A pulse runs along the track whenever something is sent, and the receiving block rises.
 */
function IsoPair({
  face,
  label,
  dark = false,
  inbound = false,
  up,
  hit,
  pulse,
  tag,
  reduced,
}: {
  face: ReactNode
  label: string
  dark?: boolean
  /** true: partner → Ampliflow. false: Ampliflow → partner. */
  inbound?: boolean
  up: boolean
  hit: boolean
  /** Changes on every send; restarts the pulse. */
  pulse: number
  tag: ReactNode
  reduced: boolean
}) {
  const from = { x: 2 * S - 2, y: S }
  const to = { x: 4 * S + 2, y: S }
  const d = inbound ? `M${from.x} ${from.y} L${to.x} ${to.y}` : `M${to.x} ${to.y} L${from.x} ${from.y}`
  const target = inbound ? { x: 5 * S, y: S } : { x: S, y: S }
  const line = dark ? 'rgb(255 255 255 / 0.08)' : 'rgb(23 23 23 / 0.13)'
  const glow = dark ? '#ffffff' : 'var(--color-blue)'

  return (
    <div className="flex flex-col items-center">
      <div aria-hidden="true" className="relative h-[178px] w-full" style={{ '--rx': '56deg', '--rz': '-32deg' } as CSSProperties}>
        <div className="absolute left-1/2 top-[60%]">
          <div className="origin-top-left scale-[0.76] [perspective:1600px] sm:scale-[0.88]">
            <div
              className="relative [transform-style:preserve-3d]"
              style={{ width: COLS * S, height: ROWS * S, transform: 'translate(-50%, -50%) rotateX(var(--rx)) rotateZ(var(--rz))' }}
            >
              {/* Floor */}
              <div
                className={`absolute -inset-px rounded-2xl ${dark ? 'bg-white/[0.04] ring-1 ring-white/10' : 'bg-white ring-1 ring-ink/[0.18]'}`}
                style={{
                  backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
                  backgroundSize: `${S}px ${S}px`,
                }}
              />
              {/* Track */}
              <svg
                className="absolute inset-0 overflow-visible"
                width={COLS * S}
                height={ROWS * S}
                style={{ transform: 'translateZ(1.5px)' }}
              >
                <path d={d} fill="none" stroke={glow} strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="4 6" />
                {up && !reduced && (
                  <path
                    key={pulse}
                    d={d}
                    fill="none"
                    stroke={glow}
                    strokeWidth={6}
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray="14 100"
                    className="animate-flow"
                    style={{
                      animationDuration: '0.9s',
                      animationIterationCount: 1,
                      animationFillMode: 'both',
                      filter: `drop-shadow(0 0 6px ${dark ? 'rgb(255 255 255 / 0.8)' : 'rgb(47 55 217 / 0.8)'})`,
                    }}
                  />
                )}
              </svg>
              {/* Ring on the floor where the send lands */}
              {up && hit && !reduced && (
                <div
                  key={`r${pulse}`}
                  className={`animate-ripple absolute rounded-2xl border-2 ${dark ? 'border-white/40' : 'border-blue/45'}`}
                  style={{
                    left: target.x - S,
                    top: 0,
                    width: 2 * S,
                    height: 2 * S,
                    transform: 'translateZ(1px)',
                    animationDuration: '1.2s',
                  }}
                />
              )}

              <Block s={S} x={0} y={0} w={2} d={2} h={H} tone={dark ? 'dark' : 'white'} up={up} lift={up && hit && !inbound ? LIFT : 0} delay={0}>
                {face}
              </Block>
              <Block s={S} x={4} y={0} w={2} d={2} h={H} tone="blue" up={up} lift={up && hit && inbound ? LIFT : 0} delay={160}>
                <img src={logo} alt="" className="size-8 brightness-0 invert drop-shadow-[0_2px_0_rgb(23_23_23/0.25)]" />
              </Block>

              {up && hit && (
                <Billboard x={target.x} y={target.y} z={H + LIFT + 20}>
                  <span
                    key={pulse}
                    className={`animate-pop inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-medium ${
                      dark ? 'bg-white text-ink ring-4 ring-white/15' : 'bg-ink text-white ring-4 ring-white/70'
                    }`}
                  >
                    {tag}
                  </span>
                </Billboard>
              )}
            </div>
          </div>
        </div>
      </div>
      <p className={`text-[13px] font-medium ${dark ? 'text-white/70' : 'text-ink/60'}`}>
        {label} <span className={dark ? 'text-white/30' : 'text-ink/25'}>×</span> Ampliflow
      </p>
    </div>
  )
}

function Card({ tag, name, desc, logos, stage }: { tag: string; name: string; desc: string; logos: LogoId; stage: ReactNode }) {
  return (
    <article className="group flex flex-col rounded-[1.75rem] bg-white p-2 shadow-[0_30px_80px_-40px_rgb(23_23_23/0.45)] ring-1 ring-ink/[0.18] transition-transform duration-500 hover:-translate-y-1">
      <div className="relative h-[24rem] overflow-hidden rounded-[1.35rem] sm:h-[25.5rem]">
        {stage}
        <span className="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink shadow-sm ring-1 ring-ink/[0.18] backdrop-blur">
          {tag}
        </span>
      </div>
      <div className="flex items-start gap-4 p-5 sm:p-6">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white ring-1 ring-ink/[0.18]">
          <Logo id={logos} className="size-5" />
        </span>
        <div>
          <h3 className="text-[17px] font-semibold">{name}</h3>
          <p className="mt-1 text-[15px] leading-relaxed text-ink/60">{desc}</p>
        </div>
      </div>
    </article>
  )
}

/* ---------- Slack: alerts land in a channel ---------- */

// The two events Ampliflow posts to Slack, as the page names them.
const EVENTS = ['Reply received', 'Connection accepted']
const PEOPLE = [
  { initials: 'AK', tone: 'bg-ui-violet' },
  { initials: 'MR', tone: 'bg-ui-teal' },
  { initials: 'JS', tone: 'bg-ui-orange' },
  { initials: 'TL', tone: 'bg-ui-pink' },
]

function SlackStage() {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useSeen(ref, 0.3)
  const reduced = usePrefersReducedMotion()
  const [n, setN] = useState(3)
  const [hit, setHit] = useState(false)
  const [wave, setWave] = useState(0)

  useEffect(() => {
    if (!seen || reduced) return
    const timers: number[] = []
    const send = () => {
      setWave((w) => w + 1) // the pulse leaves Ampliflow
      timers.push(window.setTimeout(() => {
        setHit(true) // reaches Slack
        setN((c) => c + 1) // and the alert lands in the channel
      }, 750))
      timers.push(window.setTimeout(() => setHit(false), 2200))
    }
    const first = window.setTimeout(send, 600)
    const iv = setInterval(send, 2800)
    return () => {
      clearTimeout(first)
      clearInterval(iv)
      timers.forEach(clearTimeout)
    }
  }, [seen, reduced])

  const feed = [n, n - 1].map((k) => ({ k, event: EVENTS[k % 2], person: PEOPLE[k % PEOPLE.length] }))

  return (
    <div ref={ref} className="absolute inset-0 bg-linear-to-b from-tint via-tint/70 to-white">
      <div className="bg-dots absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      <div aria-hidden="true" className="absolute -top-16 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-blue/20 blur-3xl" />

      <div className="relative flex h-full flex-col items-center pt-9">
        <IsoPair
          face={<Logo id="slack" className="size-8" />}
          label={FEATURED.cards[0].pair}
          up={seen}
          hit={hit || reduced}
          pulse={wave}
          tag={EVENTS[n % 2]}
          reduced={reduced}
        />

        <ul aria-hidden="true" className="mt-5 w-[88%] max-w-sm space-y-2">
          {feed.map(({ k, event, person }, i) => (
            <li
              key={k}
              className={`flex items-center gap-3 rounded-xl bg-white px-3 py-2.5 shadow-[0_10px_30px_-18px_rgb(23_23_23/0.5)] ring-1 ring-ink/[0.18] transition-opacity duration-500 ${
                i === 0 && !reduced ? 'animate-fade-up' : ''
              }`}
              style={{ opacity: 1 - i * 0.45 }}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue">
                <img src={logo} alt="" className="size-4 brightness-0 invert" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-[12.5px] font-semibold">
                  Ampliflow
                  <span className="rounded bg-ink/[0.06] px-1 text-[9px] font-semibold uppercase tracking-wide text-ink/50">App</span>
                </span>
                <span className="block truncate text-[12.5px] text-ink/60">{event}</span>
              </span>
              <span className={`grid size-7 shrink-0 place-items-center rounded-full ${person.tone} text-[10px] font-semibold text-white`}>
                {person.initials}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ---------- AI assistants: ask in plain language ---------- */

// The three jobs the card names.
const ASKS = ['Check campaigns', 'Triage replies', 'Draft answers']

function Prompt({ text, onSent, onDone }: { text: string; onSent: () => void; onDone: () => void }) {
  const { typed, done } = useTypewriter(text, 55, 250)
  useEffect(() => {
    if (!done) return
    const a = setTimeout(onSent, 200)
    const b = setTimeout(onDone, 2000)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [done, onSent, onDone])
  return (
    <span className="flex-1 truncate text-[14px] text-white">
      {typed}
      <span className="animate-caret ml-px inline-block h-4 w-px translate-y-0.5 bg-white" />
    </span>
  )
}

function AiStage() {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useSeen(ref, 0.3)
  const reduced = usePrefersReducedMotion()
  const [ask, setAsk] = useState(0)
  const [sent, setSent] = useState(false)
  const onSent = useCallback(() => setSent(true), [])
  const next = useCallback(() => {
    setSent(false)
    setAsk((a) => (a + 1) % ASKS.length)
  }, [])

  return (
    <div ref={ref} className="absolute inset-0 bg-ink">
      <div aria-hidden="true" className="animate-drift absolute -top-24 left-1/4 h-64 w-80 rounded-full bg-blue/60 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-24 right-0 h-56 w-64 rounded-full bg-blue/30 blur-3xl" />
      <div className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div className="bg-grain absolute inset-0 opacity-20 mix-blend-overlay" />

      <div className="relative flex h-full flex-col items-center pt-9">
        <IsoPair
          face={<Logo id="bot" mono className="size-8 text-white" />}
          label={FEATURED.cards[1].pair}
          dark
          inbound
          up={seen}
          hit={sent || reduced}
          pulse={ask}
          tag={ASKS[ask]}
          reduced={reduced}
        />

        <div aria-hidden="true" className="mt-5 w-[88%] max-w-sm">
          <div className="flex items-center gap-2 rounded-2xl bg-white/[0.08] py-2 pl-4 pr-2 ring-1 ring-white/15 backdrop-blur-md">
            {seen && !reduced ? (
              <Prompt key={ask} text={ASKS[ask]} onSent={onSent} onDone={next} />
            ) : (
              <span className="flex-1 text-[14px] text-white">{ASKS[0]}</span>
            )}
            <span className="grid size-8 place-items-center rounded-xl bg-blue text-white">
              <Send className="size-4" />
            </span>
          </div>

          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            {ASKS.map((a, i) => (
              <span
                key={a}
                className={`rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-300 ${
                  i === ask ? 'bg-white text-ink' : 'bg-white/[0.06] text-white/55 ring-1 ring-white/10'
                }`}
              >
                {a}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2">
            {(['claude', 'chat', 'cursor'] as LogoId[]).map((id) => (
              <span key={id} className="grid size-8 place-items-center rounded-lg bg-white/10 text-white/80 ring-1 ring-white/10">
                <Logo id={id} mono className="size-4" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Featured() {
  const [slack, ai] = FEATURED.cards
  return (
    <section className="px-4 pt-24 sm:px-6 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold tracking-[-0.04em] sm:text-5xl">{FEATURED.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/60">{FEATURED.sub}</p>
        </div>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2">
          <Card tag={slack.tag} name={slack.name} desc={slack.desc} logos="slack" stage={<SlackStage />} />
          <Card tag={ai.tag} name={ai.name} desc={ai.desc} logos="bot" stage={<AiStage />} />
        </div>
      </div>
    </section>
  )
}

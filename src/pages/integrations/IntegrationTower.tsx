/**
 * Integrations hero: a vertical 3D tower. Ampliflow is the column in the middle; the
 * integrations ride a spiral around it, like a screw that never stops turning. Cards
 * climb (or sink) the spiral and wrap round at the ends. The reader steers it: arrow
 * up / down (while hovering or focused), the two buttons, or a vertical drag. A
 * sideways drag gives it a spin that settles back to the cruising speed.
 *
 * Sharpness: text inside 3D transforms is rasterised once and then scaled, which blurs
 * it. Every card is drawn at twice its size and scaled down by half, so the raster has
 * pixels to spare at any angle or zoom.
 */
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import logo from '../../assets/brand/logo.svg'
import { ChevronDown } from '../../components/Icons'
import { usePrefersReducedMotion, useSeen } from '../../lib/hooks'
import type { Category, LogoId } from './data'
import Logo from './Logo'

// Every label is a phrase from the page copy.
const NODES: { id: LogoId; label: string; event: string; category: Category; inbound?: boolean }[] = [
  { id: 'slack', label: 'Slack', category: 'Alerts', event: 'Reply received' },
  { id: 'claude', label: 'Claude', category: 'AI', event: 'Ask who replied', inbound: true },
  { id: 'cursor', label: 'Cursor', category: 'AI', event: 'All 24 Ampliflow tools', inbound: true },
  { id: 'zapier', label: 'Zapier', category: 'Automation', event: 'Connection accepted' },
  { id: 'ampliflow', label: 'API', category: 'Developer', event: 'POST /api/v1/leads', inbound: true },
  { id: 'make', label: 'Make', category: 'Automation', event: 'Reply received' },
  { id: 'csv', label: 'CSV', category: 'Export', event: 'CSV file' },
  { id: 'n8n', label: 'n8n', category: 'Automation', event: 'Connection accepted' },
]

const N = NODES.length
const STEP = 360 / N // degrees between neighbouring cards on the spiral
const R = 190 // card distance from the axis, px
const CORE = 84 // column width, px
const HEIGHT = 420 // column height, px
const SPAN = 340 // height of the spiral the cards ride, px
const CARD_W = 150
const CARD_H = 64
const SS = 2 // supersampling: cards are drawn this many times larger, then scaled down

const FLOW = 0.3 // cruising speed along the spiral, cards per second
const SPIN = 10 // cruising turn of the whole tower, degrees per second
const FADE = 0.8 // how far from the ends (in cards) a card fades in and out

const mod = (x: number, m: number) => ((x % m) + m) % m
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
/** Height of a point on the spiral; p runs 0 (bottom) → N (top). */
const yAt = (p: number) => SPAN / 2 - (p * SPAN) / N

/** The column: four blue faces and a lit top. */
function Column() {
  const faces = [0, 90, 180, 270]
  return (
    <div className="absolute left-0 top-0 [transform-style:preserve-3d]">
      {faces.map((deg, k) => (
        <div
          key={deg}
          className="absolute grid place-items-center overflow-hidden"
          style={{
            width: CORE,
            height: HEIGHT,
            left: -CORE / 2,
            top: -HEIGHT / 2,
            transform: `rotateY(${deg}deg) translateZ(${CORE / 2}px)`,
            background: k % 2 ? 'linear-gradient(180deg, #3a42e0, #1a2196)' : 'linear-gradient(180deg, #4a52ec, #2028b0)',
            boxShadow: 'inset 0 0 0 1px rgb(255 255 255 / 0.18)',
          }}
        >
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: 'repeating-linear-gradient(180deg, transparent 0 22px, rgb(255 255 255 / 0.12) 22px 23px)',
            }}
          />
          {/* Drawn at 2x and halved, so the mark stays crisp */}
          <img src={logo} alt="" className="relative size-[72px] max-w-none scale-50 brightness-0 invert" />
        </div>
      ))}
      <div
        className="absolute rounded-sm bg-[#5a62f0]"
        style={{
          width: CORE,
          height: CORE,
          left: -CORE / 2,
          top: -CORE / 2,
          transform: `translateY(${-HEIGHT / 2}px) rotateX(90deg)`,
          boxShadow: 'inset 0 0 0 1px rgb(255 255 255 / 0.35)',
        }}
      />
    </div>
  )
}

/** One card, drawn at SS times its size and scaled back down for a sharp raster. */
function Card({ node, on, back }: { node: (typeof NODES)[number]; on: boolean; back?: boolean }) {
  return (
    <div
      className="absolute left-0 top-0 origin-top-left"
      style={{ width: CARD_W * SS, height: CARD_H * SS, transform: `scale(${1 / SS})` }}
    >
      <div
        className={`flex size-full items-center gap-6 rounded-[32px] px-7 transition-[background-color,box-shadow,transform] duration-500 ${
          back
            ? 'bg-tint shadow-[inset_0_0_0_2px_rgb(255_255_255/0.7)]'
            : on
              ? 'bg-white shadow-[inset_0_0_0_3px_#2F37D9]'
              : 'bg-white shadow-[inset_0_0_0_2px_rgb(23_23_23/0.18)]'
        }`}
      >
        <span className="grid size-20 shrink-0 place-items-center rounded-3xl bg-white ring-2 ring-ink/[0.18]">
          <Logo id={node.id} className="size-10" />
        </span>
        <span className="min-w-0">
          <span className="block text-[28px] font-semibold leading-tight text-ink">{node.label}</span>
          <span className="block text-[22px] leading-tight text-ink/60">{node.category}</span>
        </span>
      </div>
    </div>
  )
}

const PILL_W = 220
const PILL_H = 30

/** The event over the card in front: its own plane, sized to hold it, drawn at 2x. */
function EventPill({ node }: { node: (typeof NODES)[number] }) {
  return (
    <div
      className="absolute left-0 top-0 flex origin-top-left items-end justify-center"
      style={{ width: PILL_W * SS, height: PILL_H * SS, transform: `scale(${1 / SS})` }}
    >
      <span
        className={`animate-pop inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-ink px-6 py-3 font-medium text-white shadow-[inset_0_0_0_2px_rgb(255_255_255/0.25)] ${
          node.event.startsWith('POST') ? 'font-mono text-[22px]' : 'text-[24px]'
        }`}
      >
        <span className="size-3 rounded-full bg-tint" />
        {node.event}
      </span>
    </div>
  )
}

export default function IntegrationTower() {
  const box = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const arms = useRef<(HTMLDivElement | null)[]>([])
  const seen = useSeen(box, 0.2)
  const reduced = usePrefersReducedMotion()
  const [active, setActive] = useState(0)
  const [dir, setDir] = useState<1 | -1>(1) // 1: cards climb, -1: cards sink
  const [tiltX, setTiltX] = useState(0)

  // Motion lives outside React state: it changes every frame.
  const flow = useRef(0) // position along the spiral, in cards
  const spin = useRef(0) // turn of the whole tower, degrees
  const flowV = useRef(FLOW) // cards per second
  const spinV = useRef(SPIN) // degrees per second
  const dirRef = useRef<1 | -1>(1)
  const ringY = useRef(0)
  const hover = useRef(false)
  const drag = useRef<{ x: number; y: number; t: number; vx: number; vy: number } | null>(null)

  /** Point the tower up or down; a press also gives it a push that settles back. */
  const steer = (d: 1 | -1, push = 1.4) => {
    dirRef.current = d
    setDir(d)
    const same = Math.sign(flowV.current) === d ? Math.abs(flowV.current) : 0
    flowV.current = d * Math.min(Math.max(same, FLOW) + push, 3)
    spinV.current = d * SPIN * 3
  }

  // The loop: cruise along the spiral, ease back to cruising speed after a push.
  useEffect(() => {
    if (!seen) return
    let raf = 0
    let last = performance.now()
    const goal = NODES.map(() => 0)
    const shown = NODES.map(() => 0)
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const d = dirRef.current
      if (!drag.current) {
        const k = 1 - Math.exp(-dt * 1.6)
        flowV.current += ((reduced ? 0 : d * FLOW) - flowV.current) * k
        spinV.current += ((reduced ? 0 : d * SPIN) - spinV.current) * k
        flow.current += flowV.current * dt
        spin.current += spinV.current * dt
      }
      if (stage.current) stage.current.style.setProperty('--spin', `${spin.current}deg`)

      // Place each card on the spiral; the one facing the viewer is the active one.
      let best = -1
      let bestScore = -Infinity
      arms.current.forEach((el, i) => {
        if (!el) return
        const p = mod(i + flow.current, N)
        const a = p * STEP
        const edge = clamp01(Math.min(p, N - p) / FADE)
        const facing = Math.cos(((a + spin.current) * Math.PI) / 180)
        el.style.transform = `rotateY(${a}deg) translateY(${yAt(p)}px)`
        const solid = clamp01((facing + 0.3) / 0.8) // full once it turns towards the viewer
        goal[i] = edge * (0.3 + 0.7 * solid * solid) // cards behind stay faintly readable
        const score = (edge > 0.6 ? facing : facing - 2) - (0.4 * Math.abs(p - N / 2)) / N
        if (score > bestScore) {
          bestScore = score
          best = i
        }
      })
      if (best >= 0) {
        goal[best] = 1 // the card in front reads fully solid
        const target = yAt(mod(best + flow.current, N))
        ringY.current += (target - ringY.current) * (1 - Math.exp(-dt * 9))
        if (ring.current) ring.current.style.transform = `translateY(${ringY.current}px) rotateX(90deg)`
        setActive((cur) => (cur === best ? cur : best))
      }
      // Ease every card to its opacity, so nothing pops when the front card changes.
      const k = 1 - Math.exp(-dt * 10)
      arms.current.forEach((el, i) => {
        if (!el) return
        const o = (shown[i] += (goal[i] - shown[i]) * k)
        el.style.setProperty('--o', o.toFixed(3))
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, reduced])

  // Arrow up / down steer it, while the pointer is over the tower or it has focus.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
      const focused = box.current?.contains(document.activeElement)
      if (!hover.current && !focused) return
      e.preventDefault()
      steer(e.key === 'ArrowUp' ? 1 : -1, e.repeat ? 0.5 : 1.4)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return
    drag.current = { x: e.clientX, y: e.clientY, t: performance.now(), vx: 0, vy: 0 }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setTiltX((e.clientY - r.top) / r.height - 0.5)
    const d = drag.current
    if (!d) return
    const now = performance.now()
    const dt = Math.max((now - d.t) / 1000, 0.001)
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    // Sideways turns the tower; up and down slide the cards along the spiral.
    spin.current += dx * 0.45
    flow.current -= dy / (SPAN / N)
    d.vx = (dx * 0.45) / dt
    d.vy = -dy / (SPAN / N) / dt
    d.x = e.clientX
    d.y = e.clientY
    d.t = now
  }
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    drag.current = null
    if (!d) return
    e.currentTarget.releasePointerCapture(e.pointerId)
    // Carry the flick on; a clear vertical flick also sets the direction.
    spinV.current = Math.max(-240, Math.min(240, d.vx))
    flowV.current = Math.max(-3, Math.min(3, d.vy))
    if (Math.abs(d.vy) > 0.6) {
      dirRef.current = d.vy > 0 ? 1 : -1
      setDir(dirRef.current)
    }
  }

  const node = NODES[active]
  const len = R - CORE / 2 - 8

  return (
    <div
      ref={box}
      tabIndex={0}
      role="group"
      aria-label="Integrations tower. Use the arrow keys or the buttons to change its direction."
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onMouseEnter={() => (hover.current = true)}
      onMouseLeave={() => {
        hover.current = false
        setTiltX(0)
      }}
      className="relative mx-auto h-[460px] w-full max-w-[32rem] cursor-grab touch-pan-y select-none rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-white/60 active:cursor-grabbing sm:h-[560px]"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[47%] origin-top-left scale-[0.68] [perspective:1400px] sm:scale-100"
      >
        <div
          ref={stage}
          className="[transform-style:preserve-3d]"
          style={{ transform: `rotateX(${-9 - tiltX * 8}deg) rotateY(var(--spin, 0deg))` }}
        >
          {/* Glow pooling under the tower */}
          <div
            className="absolute rounded-full"
            style={{
              width: R * 2.4,
              height: R * 2.4,
              left: -R * 1.2,
              top: -R * 1.2,
              transform: `translateY(${HEIGHT / 2 + 10}px) rotateX(90deg)`,
              background: 'radial-gradient(circle, rgb(255 255 255 / 0.22), rgb(255 255 255 / 0.06) 45%, transparent 70%)',
            }}
          />
          <div
            className="absolute rounded-full border border-dashed border-white/30"
            style={{
              width: R * 2,
              height: R * 2,
              left: -R,
              top: -R,
              transform: `translateY(${HEIGHT / 2 + 10}px) rotateX(90deg)`,
            }}
          />

          <Column />

          {/* The ring that rides the column to the card in front */}
          <div
            ref={ring}
            className="absolute rounded-full border-2 border-white shadow-[0_0_24px_4px_rgb(255_255_255/0.55)]"
            style={{ width: CORE * 1.7, height: CORE * 1.7, left: -CORE * 0.85, top: -CORE * 0.85 }}
          />

          {NODES.map((n, i) => {
            const on = i === active
            return (
              <div
                key={n.label}
                ref={(el) => {
                  arms.current[i] = el
                }}
                className="absolute left-0 top-0 [transform-style:preserve-3d]"
              >
                {/* Beam from the column out to the card */}
                <div
                  className={`absolute h-[3px] rounded-full ${on ? 'animate-shimmer' : ''}`}
                  style={{
                    width: len,
                    left: -len / 2,
                    top: -1.5,
                    opacity: 'var(--o, 1)',
                    transform: `translateZ(${CORE / 2 + len / 2}px) rotateY(90deg)`,
                    background: on
                      ? 'linear-gradient(90deg, rgb(255 255 255 / 0.25) 20%, white 50%, rgb(255 255 255 / 0.25) 80%) 0 0 / 300% 100%'
                      : 'rgb(255 255 255 / 0.22)',
                    animationDirection: n.inbound ? 'normal' : 'reverse',
                    animationDuration: '1.1s',
                    boxShadow: on ? '0 0 12px rgb(255 255 255 / 0.8)' : undefined,
                  }}
                />
                {/* The card, facing out */}
                <div
                  className="absolute [backface-visibility:hidden]"
                  style={{
                    width: CARD_W,
                    height: CARD_H,
                    left: -CARD_W / 2,
                    top: -CARD_H / 2,
                    opacity: 'var(--o, 1)',
                    transform: `translateZ(${R}px)`,
                  }}
                >
                  <Card node={n} on={on} />
                </div>
                {on && seen && (
                  <div
                    key={active}
                    className="absolute [backface-visibility:hidden]"
                    style={{
                      width: PILL_W,
                      height: PILL_H,
                      left: -PILL_W / 2,
                      top: -CARD_H / 2 - PILL_H - 8,
                      opacity: 'var(--o, 1)',
                      transform: `translateZ(${R}px)`,
                    }}
                  >
                    <EventPill node={n} />
                  </div>
                )}
                {/* Seen from behind: the same card, softer, so the far side still reads */}
                <div
                  className="absolute [backface-visibility:hidden]"
                  style={{
                    width: CARD_W,
                    height: CARD_H,
                    left: -CARD_W / 2,
                    top: -CARD_H / 2,
                    opacity: 'var(--o, 1)',
                    transform: `translateZ(${R}px) rotateY(180deg)`,
                  }}
                >
                  <Card node={n} on={false} back />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Steering: up and down, stacked like the tower */}
      <div className="absolute right-1 top-1/2 flex -translate-y-1/2 flex-col items-center gap-2 rounded-full bg-white/10 p-1.5 ring-1 ring-white/25 backdrop-blur sm:right-2">
        {([1, -1] as const).map((d) => (
          <button
            key={d}
            type="button"
            tabIndex={-1}
            aria-label={d === 1 ? 'Move up' : 'Move down'}
            onClick={() => steer(d)}
            className={`grid size-9 cursor-pointer place-items-center rounded-full transition duration-200 hover:scale-110 active:scale-95 ${
              dir === d ? 'bg-white text-blue shadow-[0_0_20px_rgb(255_255_255/0.5)]' : 'text-white/80 hover:bg-white/15'
            }`}
          >
            <ChevronDown className={`size-4 ${d === 1 ? 'rotate-180' : ''}`} />
          </button>
        ))}
      </div>

      {/* The card in front, said in words, for a quick read */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-medium text-white/80 ring-1 ring-white/20 backdrop-blur">
          <span className="tabular-nums text-white">
            {String(active + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
          </span>
          <span className="text-white/40">·</span>
          {node.label}
          <span className="text-white/40">·</span>
          <span className="text-white/60">↑ ↓ to steer</span>
        </span>
      </div>
    </div>
  )
}

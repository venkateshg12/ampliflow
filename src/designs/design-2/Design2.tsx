/**
 * design-2: "Plugs into the stack you already run on" (copy from ampliflow.in).
 * An isometric floor built in CSS 3D. Ampliflow stands in the middle; every integration
 * the copy names is a block that rises out of the floor. Events travel along the floor
 * tracks, the receiving block lifts, and a label stands up above it facing the viewer.
 */
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import logo from '../../assets/brand/logo.svg'
import { ArrowRight, Code, LinkIcon } from '../../components/Icons'
import { usePrefersReducedMotion, useSeen } from '../../lib/hooks'
import { Billboard, Block } from '../../components/Iso'
import Logo from '../../pages/integrations/Logo'

const S = 68 // one floor cell, px
const COLS = 8
const ROWS = 6
const RX = 56 // camera tilt
const RZ = -40 // camera turn

type Node = { id: string; x: number; y: number; face: ReactNode; label: string; inbound?: boolean }

// Only what the section's copy names: Slack, Claude, ChatGPT, Zapier, n8n, webhooks, the API.
const NODES: Node[] = [
  { id: 'slack', x: 1, y: 1, face: <Logo id="slack" className="size-10" />, label: 'New reply → Slack' },
  { id: 'chatgpt', x: 5, y: 0, face: <Logo id="chat" className="size-10" />, label: 'ChatGPT through MCP', inbound: true },
  { id: 'claude', x: 7, y: 2, face: <Logo id="claude" className="size-10" />, label: 'Claude through MCP', inbound: true },
  { id: 'webhooks', x: 6, y: 5, face: <LinkIcon className="size-10 text-blue" />, label: 'Webhook: Reply received' },
  { id: 'n8n', x: 2, y: 5, face: <Logo id="n8n" className="size-10" />, label: 'Replies → n8n' },
  { id: 'zapier', x: 0, y: 3, face: <Logo id="zapier" className="size-10" />, label: 'Replies → Zapier' },
  { id: 'api', x: 4, y: 5, face: <Code className="size-10 text-ink" />, label: 'POST /api/v1/leads', inbound: true },
]

// Empty plinths, as on the original grid.
const PLINTHS = [
  [0, 0],
  [3, 0],
  [7, 0],
  [2, 1],
  [6, 1],
  [0, 5],
  [7, 4],
  [5, 3],
  [1, 4],
]

const CORE = { x: 3, y: 2, w: 2, d: 2 }
const coreCenter = { x: (CORE.x + CORE.w / 2) * S, y: (CORE.y + CORE.d / 2) * S }

/** A floor route from the core to a block: along the row, then the column. */
function route(n: Node) {
  const cx = (n.x + 0.5) * S
  const cy = (n.y + 0.5) * S
  const pts = [coreCenter, { x: cx, y: coreCenter.y }, { x: cx, y: cy }]
  const ordered = n.inbound ? [...pts].reverse() : pts
  return ordered.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ')
}

/* ---------- scene ---------- */

function Scene() {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useSeen(ref, 0.25)
  const reduced = usePrefersReducedMotion()
  const [active, setActive] = useState(0)
  const [hover, setHover] = useState<number | null>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const up = seen || reduced
  const current = hover ?? active

  useEffect(() => {
    if (!up || reduced || hover !== null) return
    const iv = setInterval(() => setActive((a) => (a + 1) % NODES.length), 2200)
    return () => clearInterval(iv)
  }, [up, reduced, hover])

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced) return
    const r = e.currentTarget.getBoundingClientRect()
    setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 })
  }

  const vars = {
    '--rx': `${RX - tilt.y * 8}deg`,
    '--rz': `${RZ + tilt.x * 10}deg`,
  } as CSSProperties

  const node = NODES[current]

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => {
        setTilt({ x: 0, y: 0 })
        setHover(null)
      }}
      className="relative h-[300px] sm:h-[520px] lg:h-[560px]"
    >
      <div className="absolute left-1/2 top-1/2" style={vars}>
        <div className="origin-top-left scale-[0.46] [perspective:2200px] sm:scale-[0.8] lg:scale-100">
          {/* The floor */}
          <div
            className="relative [transform-style:preserve-3d] transition-transform duration-700 ease-out"
            style={{ width: COLS * S, height: ROWS * S, transform: 'translate(-50%, -50%) rotateX(var(--rx)) rotateZ(var(--rz))' }}
          >
            <div
              className="absolute -inset-px rounded-2xl bg-white ring-1 ring-ink/[0.18]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgb(23 23 23 / 0.13) 1px, transparent 1px), linear-gradient(to bottom, rgb(23 23 23 / 0.13) 1px, transparent 1px)',
                backgroundSize: `${S}px ${S}px`,
              }}
            />
            {/* Light pooling under Ampliflow */}
            <div
              className="absolute rounded-full bg-blue/25 blur-2xl"
              style={{ left: coreCenter.x - 120, top: coreCenter.y - 120, width: 240, height: 240, transform: 'translateZ(1px)' }}
            />

            {/* Tracks */}
            <svg
              className="absolute inset-0 overflow-visible"
              width={COLS * S}
              height={ROWS * S}
              style={{ transform: 'translateZ(1.5px)' }}
              aria-hidden="true"
            >
              {NODES.map((n, i) => {
                const d = route(n)
                const on = i === current
                return (
                  <g key={n.id}>
                    <path
                      d={d}
                      fill="none"
                      stroke={on ? 'var(--color-blue)' : 'rgb(23 23 23 / 0.24)'}
                      strokeWidth={on ? 2 : 1.5}
                      strokeDasharray={on ? undefined : '4 6'}
                      className="transition-[stroke] duration-500"
                    />
                    {on && !reduced && (
                      <path
                        key={current}
                        d={d}
                        fill="none"
                        stroke="var(--color-blue)"
                        strokeWidth={6}
                        strokeLinecap="round"
                        pathLength={100}
                        strokeDasharray="10 100"
                        className="animate-flow"
                        style={{ animationDuration: '1.2s', filter: 'drop-shadow(0 0 6px rgb(47 55 217 / 0.8))' }}
                      />
                    )}
                  </g>
                )
              })}
            </svg>

            {up && !reduced && (
              <div
                key={`ripple-${current}`}
                aria-hidden="true"
                className="animate-ripple absolute rounded-2xl border-2 border-blue/50"
                style={{
                  left: CORE.x * S,
                  top: CORE.y * S,
                  width: CORE.w * S,
                  height: CORE.d * S,
                  transform: 'translateZ(1px)',
                  animationDuration: '1.4s',
                }}
              />
            )}

            {PLINTHS.map(([x, y], i) => (
              <Block key={`p${i}`} x={x} y={y} h={8} tone="ghost" up={up} delay={200 + i * 60} />
            ))}

            <Block x={CORE.x} y={CORE.y} w={CORE.w} d={CORE.d} h={64} tone="blue" up={up} delay={0}>
              <img src={logo} alt="" className="size-[4.5rem] brightness-0 invert drop-shadow-[0_2px_0_rgb(23_23_23/0.25)]" />
            </Block>

            {NODES.map((n, i) => (
              <div key={n.id} onMouseEnter={() => setHover(i)} className="[transform-style:preserve-3d]">
                <Block x={n.x} y={n.y} h={32} tone="white" up={up} lift={up && i === current ? 18 : 0} delay={420 + i * 110}>
                  <span className={`transition-transform duration-500 ${i === current ? 'scale-110' : ''}`}>{n.face}</span>
                </Block>
              </div>
            ))}

            {/* Label above the active block */}
            {up && (
              <Billboard x={(node.x + 0.5) * S} y={(node.y + 0.5) * S} z={32 + 18 + 38}>
                <span
                  key={current}
                  className={`animate-pop inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[13px] font-medium text-white ring-4 ring-white/70 ${
                    node.label.startsWith('POST') ? 'font-mono text-[12px]' : ''
                  }`}
                >
                  <span className="size-1.5 rounded-full bg-tint" />
                  {node.label}
                </span>
              </Billboard>
            )}
          </div>
        </div>
      </div>

      {/* Soft edges so the floor dissolves into the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,white_88%)]"
      />
    </div>
  )
}

export default function Design2() {
  return (
    <section className="overflow-x-clip px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-4">
        <div className="relative z-10">
          <h2 className="text-4xl font-bold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[3.6rem]">
            Plugs into the stack you already run on
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/60">
            Slack alerts for new replies on any plan. On Pro and Agency, connect Claude or ChatGPT through MCP, send replies to Zapier or
            n8n with webhooks, and add leads with the API.
          </p>
          <a
            href="/integrations"
            className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[15px] font-semibold ring-1 ring-ink/[0.2] transition-all hover:shadow-[0_10px_24px_-14px_rgb(23_23_23/0.4)] hover:ring-ink/[0.32]"
          >
            Explore integrations
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
        <Scene />
      </div>
    </section>
  )
}

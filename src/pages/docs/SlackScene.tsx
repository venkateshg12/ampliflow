/**
 * Docs header: Ampliflow and Slack as blocks on a small isometric floor.
 * Every few seconds (or when you press "Send test event", or click a block) a delivery
 * runs down the track, the Slack block rises and the message pops up above it.
 * The floor tilts toward the pointer.
 */
import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import logo from '../../assets/brand/logo.svg'
import { Send } from '../../components/Icons'
import { Billboard, Block } from '../../components/Iso'
import { usePrefersReducedMotion, useSeen } from '../../lib/hooks'
import Logo from '../integrations/Logo'

const S = 58
const COLS = 6
const ROWS = 3
const H_CORE = 50
const H_SLACK = 32
const LIFT = 16
// The three events in "Events and payload".
const EVENTS = ['reply_received', 'connection_accepted', 'test']

export default function SlackScene() {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useSeen(ref, 0.2)
  const reduced = usePrefersReducedMotion()
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [sent, setSent] = useState(0)
  const [hit, setHit] = useState(false)
  const [kick, setKick] = useState(0) // a manual send restarts the auto-play clock
  const timers = useRef<number[]>([])

  const send = useCallback(() => {
    timers.current.forEach(clearTimeout)
    setHit(false)
    setSent((c) => c + 1)
    timers.current = [window.setTimeout(() => setHit(true), 650), window.setTimeout(() => setHit(false), 2600)]
  }, [])

  useEffect(() => {
    if (!seen || reduced) return
    const first = window.setTimeout(send, kick ? 3600 : 900)
    const iv = window.setInterval(send, 3600)
    const pending = timers.current
    return () => {
      clearTimeout(first)
      clearInterval(iv)
      pending.forEach(clearTimeout)
    }
  }, [seen, reduced, send, kick])

  const fire = () => {
    send()
    setKick((k) => k + 1)
  }

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setTilt({
      x: (e.clientX - r.left) / r.width - 0.5,
      y: (e.clientY - r.top) / r.height - 0.5,
    })
  }

  const vars = {
    '--rx': `${54 - tilt.y * 10}deg`,
    '--rz': `${-34 + tilt.x * 16}deg`,
  } as CSSProperties
  const event = EVENTS[(sent + EVENTS.length - 1) % EVENTS.length]
  const from = { x: 2 * S + 2, y: 1.5 * S }
  const to = { x: 4 * S - 2, y: 1.5 * S }
  const d = `M${from.x} ${from.y} L${to.x} ${to.y}`
  const lit = seen && hit

  return (
    <div className="flex flex-col items-center">
      <div
        ref={ref}
        aria-hidden="true"
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className="relative h-[300px] w-full"
      >
        <div className="absolute left-1/2 top-[58%]" style={vars}>
          <div className="origin-top-left [perspective:1800px]">
            <div
              className="relative [transform-style:preserve-3d] transition-transform duration-700 ease-out"
              style={{
                width: COLS * S,
                height: ROWS * S,
                transform: 'translate(-50%, -50%) rotateX(var(--rx)) rotateZ(var(--rz))',
              }}
            >
              {/* Floor */}
              <div
                className="absolute -inset-px rounded-2xl bg-white ring-1 ring-ink/[0.2]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgb(23 23 23 / 0.13) 1px, transparent 1px), linear-gradient(to bottom, rgb(23 23 23 / 0.13) 1px, transparent 1px)',
                  backgroundSize: `${S}px ${S}px`,
                }}
              />
              <div
                className="absolute rounded-full bg-blue/20 blur-2xl"
                style={{
                  left: S - 70,
                  top: 1.5 * S - 70,
                  width: 140,
                  height: 140,
                  transform: 'translateZ(1px)',
                }}
              />

              {/* Track */}
              <svg
                className="absolute inset-0 overflow-visible"
                width={COLS * S}
                height={ROWS * S}
                style={{ transform: 'translateZ(1.5px)' }}
              >
                <path d={d} fill="none" stroke="var(--color-blue)" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 6" />
                {seen && !reduced && sent > 0 && (
                  <path
                    key={sent}
                    d={d}
                    fill="none"
                    stroke="var(--color-blue)"
                    strokeWidth={6}
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray="16 100"
                    className="animate-flow"
                    style={{
                      animationDuration: '0.8s',
                      animationIterationCount: 1,
                      animationFillMode: 'both',
                      filter: 'drop-shadow(0 0 6px rgb(47 55 217 / 0.8))',
                    }}
                  />
                )}
              </svg>
              {lit && !reduced && (
                <div
                  key={`r${sent}`}
                  className="animate-ripple absolute rounded-2xl border-2 border-blue/45"
                  style={{
                    left: 4 * S,
                    top: 0.5 * S,
                    width: 2 * S,
                    height: 2 * S,
                    transform: 'translateZ(1px)',
                    animationDuration: '1.2s',
                  }}
                />
              )}

              <div onClick={fire} className="cursor-pointer [transform-style:preserve-3d]">
                <Block s={S} x={0} y={0.5} w={2} d={2} h={H_CORE} tone="blue" up={seen} delay={0}>
                  <img src={logo} alt="" className="size-9 brightness-0 invert drop-shadow-[0_2px_0_rgb(23_23_23/0.25)]" />
                </Block>
              </div>
              <div onClick={fire} className="cursor-pointer [transform-style:preserve-3d]">
                <Block s={S} x={4} y={0.5} w={2} d={2} h={H_SLACK} tone="white" up={seen} lift={lit ? LIFT : 0} delay={180}>
                  <Logo id="slack" className="size-9" />
                </Block>
              </div>

              {/* The message as it lands in the channel */}
              {lit && (
                <Billboard x={5 * S} y={1.5 * S} z={H_SLACK + LIFT + 8}>
                  <div
                    key={sent}
                    className="animate-pop flex items-center gap-2.5 rounded-2xl bg-white py-2 pl-2 pr-3.5 ring-1 ring-ink/[0.2]"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue">
                      <img src={logo} alt="" className="size-4 brightness-0 invert" />
                    </span>
                    <span className="leading-tight">
                      <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink">
                        Ampliflow
                        <span className="rounded bg-ink/[0.06] px-1 text-[9px] font-semibold uppercase tracking-wide text-ink/50">
                          App
                        </span>
                      </span>
                      <span className="mt-0.5 block whitespace-nowrap font-mono text-[11.5px] text-blue">{event}</span>
                    </span>
                  </div>
                </Billboard>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-2 flex items-center gap-3">
        <span className="text-[13px] font-medium text-ink/55">
          Slack <span className="text-ink/25">×</span> Ampliflow
        </span>
        <button
          type="button"
          onClick={fire}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-medium text-white transition-transform duration-200 hover:-translate-y-px active:scale-[0.97]"
        >
          <Send className="size-3.5" />
          Send test event
        </button>
      </div>
    </div>
  )
}

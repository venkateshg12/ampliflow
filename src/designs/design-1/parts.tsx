import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react'
import { Check } from '../../components/Icons'

export function Avatar({
  initials,
  color,
  size = 'size-6',
  ring = 'ring-white',
}: {
  initials: string
  color: string
  size?: string
  ring?: string
}) {
  return (
    <span className={`grid ${size} shrink-0 place-items-center rounded-full ${color} text-[9px] font-semibold text-white ring-2 ${ring}`}>
      {initials}
    </span>
  )
}

/** Dusk sky in Ink, Blue and Tint, with soft out-of-focus lights and grain. */
const BOKEH = [
  { x: 8, y: 18, s: 90, d: 0 },
  { x: 22, y: 70, s: 140, d: -2 },
  { x: 46, y: 12, s: 60, d: -4 },
  { x: 64, y: 82, s: 120, d: -1 },
  { x: 82, y: 22, s: 100, d: -3 },
  { x: 92, y: 64, s: 70, d: -5 },
]

export function Backdrop() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden rounded-[inherit]">
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #171717 0%, color-mix(in srgb, #2f37d9 55%, #171717) 32%, #2f37d9 62%, color-mix(in srgb, #2f37d9 45%, #eef0fe) 88%, #eef0fe 100%)',
        }}
      />
      <div className="absolute -bottom-1/3 left-1/2 h-2/3 w-[90%] -translate-x-1/2 rounded-full bg-tint/70 blur-[90px]" />
      <div className="animate-drift absolute -top-1/4 right-[-10%] size-[55%] rounded-full bg-blue/60 blur-[100px]" />
      <div className="absolute -left-[15%] top-[20%] size-[45%] rounded-full bg-ink/60 blur-[110px]" />
      {BOKEH.map((b, i) => (
        <span
          key={i}
          className="animate-float absolute rounded-full bg-white/10 blur-xl"
          style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.s, height: b.s, animationDelay: `${b.d}s` }}
        />
      ))}
      <div className="bg-grain absolute inset-0 opacity-25 mix-blend-overlay" />
      <div className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10" />
    </div>
  )
}

/** A pointer that glides to `targetRef` inside `containerRef`, and taps when `clicking`. */
export function DemoCursor({
  containerRef,
  targetRef,
  phase,
  visible,
  clicking,
}: {
  containerRef: RefObject<HTMLElement | null>
  targetRef: RefObject<HTMLElement | null> | null
  phase: number
  visible: boolean
  clicking: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const container = containerRef.current
    const cursor = ref.current
    if (!container || !cursor) return
    const place = () => {
      const c = container.getBoundingClientRect()
      let x = c.width * 0.5
      let y = c.height * 0.95
      const target = targetRef?.current
      if (target) {
        const r = target.getBoundingClientRect()
        x = r.left - c.left + r.width * 0.6
        y = r.top - c.top + r.height * 0.55
      }
      cursor.style.transform = `translate(${x}px, ${y}px)`
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [containerRef, targetRef, phase])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 top-0 z-30 hidden transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] md:block ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {clicking && <span key={phase} className="animate-ripple absolute -left-3 -top-3 size-6 rounded-full bg-white/70" />}
      <svg
        key={`c${phase}`}
        width="22"
        height="22"
        viewBox="0 0 24 24"
        className={`drop-shadow-[0_4px_6px_rgb(23_23_23/0.45)] ${clicking ? 'animate-press' : ''}`}
      >
        <path d="M4 2.5 19.5 12l-6.8 1.6L9.6 20z" fill="#171717" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

/** Dark confirmation toast that rises into place. */
export function Toast({ show, title, detail, className = '' }: { show: boolean; title: string; detail: string; className?: string }) {
  return (
    <div
      className={`absolute z-20 transition-all duration-500 ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'} ${className}`}
      style={{ transitionDelay: show ? '350ms' : '0ms' }}
    >
      <div className="flex items-center gap-3 rounded-2xl bg-ink p-3 pr-4 text-white shadow-[0_24px_50px_-15px_rgb(23_23_23/0.8)] ring-1 ring-white/10">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ui-green">
          <Check className="size-4" strokeWidth={3} />
        </span>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold">{title}</p>
          <p className="truncate text-[11px] text-white/60">{detail}</p>
        </div>
      </div>
    </div>
  )
}

/** A small card floating over the scene for depth (wide screens only). */
export function FloatCard({ show, className, delay = 0, children }: { show: boolean; className: string; delay?: number; children: ReactNode }) {
  return (
    <div
      className={`absolute z-20 hidden transition-all duration-700 xl:block ${show ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'} ${className}`}
    >
      <div className="animate-float" style={{ animationDelay: `${delay}s` }}>
        {children}
      </div>
    </div>
  )
}

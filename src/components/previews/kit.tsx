/** Small building blocks shared by the product previews. */
import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../lib/hooks'

/** A number that glides from its previous value to the new one. */
export function Tween({ value, format = (n) => String(n), ms = 700 }: { value: number; format?: (n: number) => string; ms?: number }) {
  const reduced = usePrefersReducedMotion()
  const [shown, setShown] = useState(reduced ? value : 0)
  const from = useRef(shown)

  useEffect(() => {
    if (reduced) return
    const start = from.current
    let raf = 0
    let t0 = 0
    const tick = (t: number) => {
      if (!t0) t0 = t
      const p = Math.min(1, (t - t0) / ms)
      const v = start + (value - start) * (1 - Math.pow(1 - p, 3))
      from.current = v
      setShown(v)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, ms, reduced])

  return <>{format(Math.round(reduced ? value : shown))}</>
}

const TONE = {
  blue: 'bg-blue',
  violet: 'bg-ui-violet',
  teal: 'bg-ui-teal',
  orange: 'bg-ui-orange',
  pink: 'bg-ui-pink',
  amber: 'bg-ui-amber',
  green: 'bg-ui-green',
  ink: 'bg-ink',
} as const
export type Tone = keyof typeof TONE

export function Person({ initials, tone, className = 'size-7 text-[10px]' }: { initials: string; tone: Tone; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full font-semibold text-white ${TONE[tone]} ${className}`}>{initials}</span>
  )
}

/** Up/down change, as the dashboard shows it. */
export function Delta({ value }: { value: number }) {
  const up = value >= 0
  return (
    <span className={`inline-flex items-center gap-0.5 text-[10.5px] font-semibold ${up ? 'text-ui-green' : 'text-ui-pink'}`}>
      <svg viewBox="0 0 12 12" className={`size-2.5 ${up ? '' : 'rotate-90'}`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M3 9 9 3M4.5 3H9v4.5" />
      </svg>
      {Math.abs(value)}%
    </span>
  )
}


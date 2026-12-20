import { useEffect, useState, type RefObject } from 'react'
import { usePrefersReducedMotion } from '../../lib/hooks'

export type SceneProps = { running: boolean }

export const eyebrow = 'text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink/45'

export const cardShell =
  'rounded-[1.4rem] bg-white/95 p-2.5 shadow-[0_40px_90px_-25px_rgb(23_23_23/0.7)] ring-1 ring-white/70 backdrop-blur'

/** Product-palette tints for icon tiles. Full class names so Tailwind can see them. */
export const TONES = {
  blue: 'bg-tint text-blue',
  green: 'bg-ui-green/10 text-ui-green',
  amber: 'bg-ui-amber/10 text-ui-amber',
  violet: 'bg-ui-violet/10 text-ui-violet',
  pink: 'bg-ui-pink/10 text-ui-pink',
  teal: 'bg-ui-teal/10 text-ui-teal',
  orange: 'bg-ui-orange/10 text-ui-orange',
} as const

export type Tone = keyof typeof TONES

export function useInView(ref: RefObject<HTMLElement | null>, threshold = 0.3) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, threshold])
  return inView
}

/**
 * Steps through phases at the given times (ms) while `running`.
 * Restarts from phase 0 whenever `running` turns on. Without motion it jumps to `finalPhase`.
 */
export function useSceneTimeline(times: readonly number[], running: boolean, finalPhase: number) {
  const reduced = usePrefersReducedMotion()
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    if (!running || reduced) return
    const timers = times.map((at, i) => window.setTimeout(() => setPhase(i), at))
    return () => timers.forEach(clearTimeout)
  }, [times, running, reduced])

  return { phase: reduced ? finalPhase : phase, reduced }
}

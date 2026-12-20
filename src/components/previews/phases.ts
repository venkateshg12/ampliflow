import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../lib/hooks'
import { useReady } from '../../lib/ready'

/** Steps through phases at the given times (ms) after the page is ready. Without motion it jumps to the last phase. */
export function usePhases(times: readonly number[]) {
  const reduced = usePrefersReducedMotion()
  const ready = useReady()
  const [phase, setPhase] = useState(0)
  useEffect(() => {
    if (reduced || !ready) return
    const timers = times.map((at, i) => window.setTimeout(() => setPhase(i), at))
    return () => timers.forEach(clearTimeout)
  }, [times, reduced, ready])
  return reduced ? times.length - 1 : phase
}

/** The small uppercase step label on canvas nodes (ACTION, LOGIC). */
export const ACTION = 'text-[9.5px] font-semibold uppercase tracking-[0.08em] text-ink/35'

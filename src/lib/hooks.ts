import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react'
import { useReady } from './ready'

const REDUCED = '(prefers-reduced-motion: reduce)'

function subscribeReduced(cb: () => void) {
  const m = window.matchMedia(REDUCED)
  m.addEventListener('change', cb)
  return () => m.removeEventListener('change', cb)
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  )
}

/** Counts from 0 to `target` with an ease-out curve. Remount to replay. */
export function useCountUp(target: number, duration = 1400, delay = 0) {
  const reduced = usePrefersReducedMotion()
  const ready = useReady()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (reduced || !ready) return
    let raf = 0
    let start = 0
    const tick = (t: number) => {
      if (!start) start = t
      const p = Math.min(1, (t - start) / duration)
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    const timer = window.setTimeout(() => (raf = requestAnimationFrame(tick)), delay)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [target, duration, delay, reduced, ready])

  return reduced ? target : value
}

/** Types `text` out one character at a time. Remount to replay. */
export function useTypewriter(text: string, speed = 22, delay = 0) {
  const reduced = usePrefersReducedMotion()
  const ready = useReady()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (reduced || !ready) return
    let interval = 0
    const timer = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setCount((c) => {
          if (c + 1 >= text.length) clearInterval(interval)
          return Math.min(c + 1, text.length)
        })
      }, speed)
    }, delay)
    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [text, speed, delay, reduced, ready])

  const shown = reduced ? text.length : count
  return { typed: text.slice(0, shown), done: shown >= text.length }
}

/** Live "6d 15h 25m 30s" countdown to `deadline` (ms since epoch). */
export function useCountdown(deadline: number) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const iv = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(iv)
  }, [])
  const total = Math.max(0, Math.floor((deadline - now) / 1000))
  const d = Math.floor(total / 86400)
  const h = Math.floor((total % 86400) / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  return `${d}d ${h}h ${m}m ${s}s`
}

/** True once the element has scrolled into view (and stays true). Waits for the page to be ready. */
export function useSeen<T extends HTMLElement>(ref: RefObject<T | null>, threshold = 0.3) {
  const ready = useReady()
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen || !ready) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, threshold, seen, ready])
  return seen
}

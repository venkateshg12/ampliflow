/**
 * "On this page".
 * Desktop: a thread runs down the side of the headings and fills with blue as you read,
 * continuously, not section by section. A bead rides its tip and lights each heading's
 * node as it passes. A floating lens sits on the current heading with a short pointer
 * from the thread. Clicking glides the page there quickly, and the heading you land on
 * is marked for a moment.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronDown } from '../../components/Icons'
import { usePrefersReducedMotion } from '../../lib/hooks'

export type TocItem = { id: string; label: string; level: 2 | 3 }

const NAV_OFFSET = 96 // the floating navbar
const X = { 2: 7, 3: 19 } as const // thread x for each level
const LENS_LEFT = { 2: 28, 3: 40 } as const

/* ---------- reading position ---------- */

type Reading = { index: number; frac: number; started: boolean; progress: number }

/** Which section the reader is in, how far through it, and how far through the article. */
function useReading(items: TocItem[]) {
  const [reading, setReading] = useState<Reading>({ index: 0, frac: 0, started: false, progress: 0 })

  const measure = useCallback(() => {
    const heads = items.map((i) => document.getElementById(i.id))
    const article = document.getElementById('article')
    if (!article || heads.some((h) => !h)) return
    const a = article.getBoundingClientRect()
    // Below lg the sticky section bar sits under the navbar too.
    const top = window.innerWidth < 1024 ? NAV_OFFSET + 56 : NAV_OFFSET
    const line = top + 24
    const tops = heads.map((h) => h!.getBoundingClientRect().top)

    let index = -1
    tops.forEach((t, k) => {
      if (t <= line) index = k
    })
    const progress = Math.min(1, Math.max(0, (top - a.top) / Math.max(1, a.height - (window.innerHeight - top))))
    if (index < 0) {
      setReading({ index: 0, frac: 0, started: false, progress })
      return
    }
    const next = index + 1 < tops.length ? tops[index + 1] : a.bottom
    const frac = Math.min(1, Math.max(0, (line - tops[index]) / Math.max(1, next - tops[index])))
    setReading({ index, frac, started: true, progress })
  }, [items])

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    frame = requestAnimationFrame(measure) // first reading, once the page has laid out
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [measure])

  return reading
}

/* ---------- a quick, eased scroll ---------- */

let glideFrame = 0
let glideStop: (() => void) | null = null

/** Scroll to y in 0.3–0.7s depending on distance; the reader's own wheel or touch cancels it. */
function glide(y: number, reduced: boolean, done: () => void) {
  glideStop?.()
  const start = window.scrollY
  const dist = y - start
  if (reduced || Math.abs(dist) < 2) {
    window.scrollTo(0, y)
    done()
    return
  }
  const duration = Math.min(700, Math.max(320, 260 + Math.abs(dist) * 0.16))
  const t0 = performance.now()
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  const events = ['wheel', 'touchstart', 'keydown'] as const
  const stop = () => {
    cancelAnimationFrame(glideFrame)
    events.forEach((e) => window.removeEventListener(e, stop))
    glideStop = null
    done()
  }
  events.forEach((e) => window.addEventListener(e, stop, { passive: true }))
  glideStop = stop
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / duration)
    window.scrollTo(0, start + dist * ease(t))
    if (t < 1) glideFrame = requestAnimationFrame(step)
    else stop()
  }
  glideFrame = requestAnimationFrame(step)
}

/** Go to a heading: glide there, then mark it so the eye finds it. */
function useGoTo(items: TocItem[]) {
  const reduced = usePrefersReducedMotion()
  const [pinned, setPinned] = useState<number | null>(null)
  const goTo = useCallback(
    (index: number) => {
      const el = document.getElementById(items[index].id)
      if (!el) return
      setPinned(index)
      history.replaceState(null, '', `#${items[index].id}`)
      const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const y = Math.min(max, Math.max(0, el.getBoundingClientRect().top + window.scrollY - margin))
      glide(y, reduced, () => {
        setPinned(null)
        el.dataset.arrived = 'true'
        window.setTimeout(() => delete el.dataset.arrived, 1300)
      })
    },
    [items, reduced],
  )
  return { goTo, pinned }
}

/* ---------- bits ---------- */

function ProgressRing({ value }: { value: number }) {
  const c = 2 * Math.PI * 7
  return (
    <svg viewBox="0 0 18 18" className="size-[18px] -rotate-90" aria-hidden="true">
      <circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
      <circle
        cx="9"
        cy="9"
        r="7"
        fill="none"
        stroke="var(--color-blue)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - value)}
        className="transition-[stroke-dashoffset] duration-300"
      />
    </svg>
  )
}

/** Two-digit counter whose digits roll like an odometer. */
function Rolling({ value }: { value: number }) {
  const digits = String(value).padStart(2, '0').split('')
  return (
    <span className="inline-flex h-[1.2em] overflow-hidden leading-[1.2em]">
      {digits.map((d, i) => (
        <span
          key={i}
          className="flex flex-col transition-transform duration-500 ease-out-expo motion-reduce:transition-none"
          style={{ transform: `translateY(${-Number(d) * 1.2}em)` }}
        >
          {Array.from({ length: 10 }, (_, n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
      ))}
    </span>
  )
}

type Box = { top: number; bottom: number }

/** x of the thread at height y: it runs straight beside each link and slants where the level changes. */
function xAt(points: [number, number][], y: number) {
  if (!points.length) return 0
  if (y <= points[0][1]) return points[0][0]
  for (let k = 1; k < points.length; k++) {
    const [x1, y1] = points[k]
    const [x0, y0] = points[k - 1]
    if (y <= y1) return y1 === y0 ? x1 : x0 + ((y - y0) / (y1 - y0)) * (x1 - x0)
  }
  return points[points.length - 1][0]
}

/* ---------- desktop ---------- */

export function TocRail({ items }: { items: TocItem[] }) {
  const reading = useReading(items)
  const { goTo, pinned } = useGoTo(items)
  const list = useRef<HTMLOListElement>(null)
  const [boxes, setBoxes] = useState<Box[]>([])
  const [hover, setHover] = useState<number | null>(null)

  // Measure each link so the thread follows the list exactly, at any text size.
  useLayoutEffect(() => {
    const el = list.current
    if (!el) return
    const read = () =>
      setBoxes(Array.from(el.querySelectorAll('a')).map((a) => ({ top: a.offsetTop, bottom: a.offsetTop + a.offsetHeight })))
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [items])

  const ready = boxes.length === items.length && boxes.length > 0
  const height = ready ? boxes[boxes.length - 1].bottom : 0
  const mids = boxes.map((b) => (b.top + b.bottom) / 2)
  const points: [number, number][] = boxes.flatMap((b, i) => [
    [X[items[i].level], b.top + 6] as [number, number],
    [X[items[i].level], b.bottom - 6] as [number, number],
  ])
  const d = points.map(([x, y], k) => `${k ? 'L' : 'M'}${x} ${y}`).join(' ')

  // The bead: between this heading's node and the next one, as far as the reader is through the section.
  const { index, frac, started } = reading
  const from = mids[index] ?? 0
  const to = index + 1 < mids.length ? mids[index + 1] : height
  const beadY = started ? from + frac * (to - from) : (points[0]?.[1] ?? 0)
  const beadX = xAt(points, beadY)

  const active = pinned ?? index
  const box = boxes[active]
  const level = items[active]?.level ?? 2

  return (
    <nav aria-label="On this page" className="text-[14px]">
      <p className="flex items-center gap-2 font-medium text-ink">
        <ProgressRing value={reading.progress} />
        On this page
        <span className="ml-auto inline-flex items-center gap-1 font-mono text-[11px] tabular-nums text-ink/35">
          <span className="text-ink/70">
            <Rolling value={active + 1} />
          </span>
          / {String(items.length).padStart(2, '0')}
        </span>
      </p>

      <div className="relative mt-4">
        {/* The lens over the current heading, with its pointer from the thread */}
        {ready && box && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 rounded-[10px] bg-white shadow-[0_6px_18px_-8px_rgb(23_23_23/0.25)] ring-1 ring-ink/[0.2] transition-[transform,height,left] duration-500 ease-out-expo motion-reduce:transition-none"
            style={{ left: LENS_LEFT[level] - 8, height: box.bottom - box.top, transform: `translateY(${box.top}px)` }}
          >
            <span className="absolute right-full top-1/2 mr-px h-px w-[13px] -translate-y-1/2 bg-blue/50" />
            <span className="absolute left-0 top-1/2 h-3.5 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue" />
          </div>
        )}

        {ready && (
          <svg className="pointer-events-none absolute left-0 top-0 overflow-visible" width="28" height={height} aria-hidden="true">
            <defs>
              <linearGradient id="toc-tail" gradientUnits="userSpaceOnUse" x1="0" y1={Math.max(0, beadY - 140)} x2="0" y2={beadY}>
                <stop offset="0" stopColor="var(--color-blue)" stopOpacity="0.28" />
                <stop offset="1" stopColor="var(--color-blue)" stopOpacity="1" />
              </linearGradient>
              <clipPath id="toc-read">
                <rect x="-10" y="-10" width="48" height={Math.max(0, beadY + 10)} />
              </clipPath>
            </defs>
            {/* Unread thread */}
            <path d={d} fill="none" stroke="var(--color-ink)" strokeOpacity="0.26" strokeWidth="1.5" strokeLinejoin="round" />
            {/* Read thread, brightest at the tip */}
            {started && (
              <path
                d={d}
                fill="none"
                stroke="url(#toc-tail)"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
                clipPath="url(#toc-read)"
              />
            )}
            {/* A node per heading: hollow ahead of you, filled once the bead has passed */}
            {mids.map((y, i) => {
              const passed = started && y <= beadY + 0.5
              const x = X[items[i].level]
              return (
                <g key={items[i].id}>
                  <circle
                    cx={x}
                    cy={y}
                    r={hover === i && !passed ? 7 : 0}
                    fill="none"
                    stroke="var(--color-blue)"
                    strokeOpacity="0.35"
                    className="transition-[r] duration-300 ease-out-expo"
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r={i === active ? 4 : 3}
                    fill={passed ? 'var(--color-blue)' : 'white'}
                    stroke={passed ? 'var(--color-blue)' : 'var(--color-ink)'}
                    strokeOpacity={passed ? 1 : 0.4}
                    strokeWidth="1.5"
                    className="transition-[fill,stroke,r] duration-300"
                  />
                </g>
              )
            })}
            {/* The bead */}
            {started && (
              <g transform={`translate(${beadX} ${beadY})`}>
                <circle r="10" fill="var(--color-blue)" fillOpacity="0.14" />
                <circle r="5" fill="white" stroke="var(--color-blue)" strokeWidth="2.5" />
              </g>
            )}
          </svg>
        )}

        <ol ref={list} className="relative" onMouseLeave={() => setHover(null)}>
          {items.map((item, i) => {
            const on = i === active
            const read = reading.started && i < index
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={on ? 'location' : undefined}
                  onMouseEnter={() => setHover(i)}
                  onClick={(e) => {
                    e.preventDefault()
                    goTo(i)
                  }}
                  className={`block py-2 pr-3 leading-snug transition-[color,transform] duration-300 ease-out-expo ${
                    item.level === 3 ? 'pl-10' : 'pl-7'
                  } ${on ? 'translate-x-1 font-medium text-ink' : read ? 'text-ink/60 hover:text-ink' : 'text-ink/40 hover:text-ink/75'}`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ol>
      </div>

      <button
        type="button"
        onClick={() => glide(0, false, () => {})}
        className={`mt-5 inline-flex cursor-pointer items-center gap-1.5 text-[13px] text-ink/45 transition-all duration-300 hover:text-ink ${
          reading.progress > 0.05 ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <ChevronDown className="size-3.5 rotate-180" />
        Back to top
      </button>
    </nav>
  )
}

/* ---------- phones and tablets ---------- */

/** A sticky bar with the current section, a counter and a reading bar. */
export function TocBar({ items }: { items: TocItem[] }) {
  const reading = useReading(items)
  const { goTo, pinned } = useGoTo(items)
  const [open, setOpen] = useState(false)
  const active = pinned ?? reading.index
  const current = items[active]

  return (
    <div className="sticky top-[84px] z-30 lg:hidden">
      {/* The list floats over the article, so opening it never moves the page under the reader. */}
      <div className="relative rounded-2xl bg-white ring-1 ring-ink/[0.2] shadow-[0_12px_30px_-18px_rgb(23_23_23/0.35)]">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="toc-list"
          onClick={() => setOpen((o) => !o)}
          className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-3 text-left text-[14px]"
        >
          <ProgressRing value={reading.progress} />
          <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink/40">
            <Rolling value={active + 1} />
          </span>
          <span key={current?.id} className="animate-fade-in truncate font-medium">
            {current?.label}
          </span>
          <ChevronDown className={`ml-auto size-4 shrink-0 text-ink/45 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
        <div className="mx-3 h-0.5 overflow-hidden rounded-full bg-ink/[0.08]">
          <div className="h-full origin-left bg-blue transition-transform duration-200" style={{ transform: `scaleX(${reading.progress})` }} />
        </div>
        <div className="h-2" />

        <ol
          id="toc-list"
          className={`absolute inset-x-0 top-full mt-2 origin-top overflow-hidden rounded-2xl bg-white py-1.5 ring-1 ring-ink/[0.2] shadow-[0_24px_50px_-20px_rgb(23_23_23/0.45)] transition-all duration-200 ${
            open ? 'visible scale-100 opacity-100' : 'invisible scale-[0.98] opacity-0'
          }`}
        >
          {items.map((item, i) => {
            const passed = reading.started && i < active
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    setOpen(false)
                    goTo(i)
                  }}
                  className={`flex items-center gap-2.5 py-2.5 pr-4 text-[14px] ${item.level === 3 ? 'pl-9' : 'pl-4'} ${
                    i === active ? 'font-medium text-ink' : 'text-ink/60'
                  }`}
                >
                  <span
                    className={`size-2 shrink-0 rounded-full ring-[1.5px] ${
                      i === active ? 'bg-blue ring-blue/25' : passed ? 'bg-blue ring-blue' : 'bg-white ring-ink/[0.28]'
                    }`}
                  />
                  {item.label}
                </a>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}

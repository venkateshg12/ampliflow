import { useEffect, useRef, useState, type ComponentType, type KeyboardEvent, type SVGProps } from 'react'
import { usePrefersReducedMotion } from '../lib/hooks'
import { Chart, Flow, Inbox } from './Icons'
import AnalyticsPanel from './previews/AnalyticsPanel'
import InboxPanel from './previews/InboxPanel'
import SequencePanel from './previews/SequencePanel'

type Tab = {
  id: string
  label: string
  short: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  Panel: ComponentType
}

const TABS: Tab[] = [
  { id: 'analytics', label: 'Campaign analytics', short: 'Analytics', icon: Chart, Panel: AnalyticsPanel },
  { id: 'sequence', label: 'Sequence builder', short: 'Sequences', icon: Flow, Panel: SequencePanel },
  { id: 'inbox', label: 'Unified inbox', short: 'Inbox', icon: Inbox, Panel: InboxPanel },
]

const SLIDE_MS = 7000

export default function ProductShowcase() {
  const reduced = usePrefersReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  // The frame starts tilted back and straightens as the page scrolls.
  useEffect(() => {
    const el = frameRef.current
    if (reduced || !el) return
    let raf = 0
    const update = () => {
      const p = Math.min(1, window.scrollY / 420)
      el.style.setProperty('--tilt', `${(1 - p) * 14}deg`)
      el.style.setProperty('--lift', `${0.94 + p * 0.06}`)
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  const select = (i: number) => {
    setActive(i)
    tabRefs.current[i]?.focus()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') select((active + 1) % TABS.length)
    if (e.key === 'ArrowLeft') select((active - 1 + TABS.length) % TABS.length)
  }

  const { Panel } = TABS[active]

  return (
    <div
      className="animate-fade-up relative mx-auto mt-14 max-w-6xl px-4 sm:mt-16 sm:px-6"
      style={{ animationDelay: '900ms' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        role="tablist"
        aria-label="Ampliflow features"
        onKeyDown={onKeyDown}
        className="relative z-10 mx-auto flex w-fit gap-1 rounded-2xl border border-white/20 bg-white/10 p-1.5 backdrop-blur-md"
      >
        {TABS.map((tab, i) => {
          const on = i === active
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              id={`tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls="showcase-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative flex items-center gap-2 overflow-hidden rounded-xl px-3 py-2 text-sm font-medium transition-colors sm:px-4 ${
                on ? 'bg-white text-blue shadow-[0_6px_20px_-8px_rgb(23_23_23/0.4)]' : 'text-white/75 hover:bg-white/10 hover:text-white'
              }`}
            >
              <tab.icon className="size-4" />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.short}</span>
              {on && !reduced && (
                <span
                  key={active}
                  aria-hidden="true"
                  className="animate-progress absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-blue/60"
                  style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                  onAnimationEnd={() => setActive((a) => (a + 1) % TABS.length)}
                />
              )}
            </button>
          )
        })}
      </div>

      <div className="relative mt-6">
        <div aria-hidden="true" className="absolute inset-x-[10%] -top-8 bottom-1/2 -z-10 rounded-[3rem] bg-tint/30 blur-3xl" />

        <div
          ref={frameRef}
          className="rounded-[1.5rem] border border-white/25 bg-white/15 p-2 shadow-[0_-24px_80px_-30px_rgb(23_23_23/0.45)] backdrop-blur-md will-change-transform"
          style={{
            transform: 'perspective(1800px) rotateX(var(--tilt, 0deg)) scale(var(--lift, 1))',
            transformOrigin: '50% 0%',
          }}
        >
          <div className="flex h-[500px] overflow-hidden rounded-2xl border border-ink/[0.18] bg-white sm:h-[600px]">
            <div
              id="showcase-panel"
              role="tabpanel"
              aria-labelledby={`tab-${TABS[active].id}`}
              key={active}
              className="animate-fade-in min-w-0 flex-1"
            >
              <Panel />
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute -inset-x-24 -bottom-px h-24 bg-linear-to-t from-white via-white/60 to-transparent" />
      </div>

      <p className="relative -mt-6 pb-16 text-center text-xs text-ink/40">
        Illustrative preview. Names and numbers are examples.
      </p>
    </div>
  )
}

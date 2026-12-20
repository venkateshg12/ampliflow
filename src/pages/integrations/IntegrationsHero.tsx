import { useRef, type MouseEvent } from 'react'
import BrandBackground from '../../components/BrandBackground'
import { ArrowRight } from '../../components/Icons'
import { HERO } from './data'
import IntegrationTower from './IntegrationTower'

export default function IntegrationsHero() {
  const panel = useRef<HTMLDivElement>(null)

  const track = (e: MouseEvent<HTMLDivElement>) => {
    const el = panel.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  const viewAll = () => document.getElementById('all')?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <section className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div
        ref={panel}
        onMouseMove={track}
        className="relative isolate overflow-hidden rounded-[1.75rem] text-white sm:rounded-[2.25rem]"
      >
        <BrandBackground bars={false} />

        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 pb-20 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:grid-cols-[1.15fr_1fr] lg:gap-6 lg:pb-24">
          <div>
            <h1 className="font-display text-[2.9rem] font-bold leading-[1.02] tracking-[-0.045em] sm:text-6xl xl:text-[4.1rem]">
              {HERO.title.map((line, i) => (
                <span
                  key={line}
                  className="animate-fade-up block lg:whitespace-nowrap"
                  style={{ animationDelay: `${i * 110}ms` }}
                >
                  {line}
                </span>
              ))}
            </h1>
            <p
              className="animate-fade-up mt-6 max-w-lg text-lg leading-relaxed text-white/80"
              style={{ animationDelay: '260ms' }}
            >
              {HERO.body}
            </p>
            <button
              type="button"
              onClick={viewAll}
              className="animate-fade-up group mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[15px] font-semibold text-ink shadow-[0_16px_40px_-12px_rgb(23_23_23/0.6)] transition-colors hover:bg-tint"
              style={{ animationDelay: '380ms' }}
            >
              {HERO.cta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: '300ms' }}>
            <IntegrationTower />
          </div>
        </div>
      </div>
    </section>
  )
}

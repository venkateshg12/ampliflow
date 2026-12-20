import { useRef, type MouseEvent } from 'react'
import BrandBackground from '../../components/BrandBackground'
import { ArrowRight, Clock } from '../../components/Icons'
import { useCountdown } from '../../lib/hooks'
import { HERO, PLANS, type Plan } from './data'

// The live site counts down to the end of the founding offer; the prototype starts from the same reading.
const FOUNDING_DEADLINE = Date.now() + ((6 * 24 + 15) * 3600 + 25 * 60 + 30) * 1000

const delay = (ms: number) => ({ animationDelay: `${ms}ms` })

function PlanCard({ plan, countdown, index }: { plan: Plan; countdown: string; index: number }) {
  const dark = plan.id === 'pro'

  return (
    <article
      className={`animate-fade-up group relative flex flex-col rounded-[1.75rem] transition-transform duration-500 hover:-translate-y-1 ${
        dark ? 'lg:-mt-6' : ''
      }`}
      style={delay(450 + index * 120)}
    >
      {/* Pro gets a glowing gradient edge */}
      {dark && (
        <div
          aria-hidden="true"
          className="absolute -inset-px rounded-[1.8rem] opacity-90"
          style={{
            background: 'linear-gradient(160deg, #eef0fe 0%, #2f37d9 35%, #171717 70%, #2f37d9 100%)',
          }}
        />
      )}

      <div
        className={`relative flex flex-1 flex-col overflow-hidden rounded-[1.75rem] p-2 ${
          dark
            ? 'bg-ink text-white shadow-[0_40px_100px_-30px_rgb(47_55_217/0.8)]'
            : 'bg-white shadow-[0_30px_80px_-35px_rgb(23_23_23/0.45)] ring-1 ring-ink/[0.18]'
        }`}
      >
        {dark && (
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[120%] -translate-x-1/2 rounded-full bg-blue/50 blur-3xl" />
        )}

        {/* Price block */}
        <div className={`relative rounded-[1.35rem] p-5 sm:p-6 ${dark ? 'bg-white/[0.06] ring-1 ring-white/10' : 'bg-tint/60'}`}>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold tracking-tight">{plan.name}</h2>
            {plan.badge && (
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                  dark ? 'bg-white text-blue' : 'bg-blue text-white'
                }`}
              >
                {plan.badge}
              </span>
            )}
          </div>

          <div className="mt-5 flex items-end gap-2">
            {plan.was && (
              <span className={`mb-2 font-display text-xl font-medium line-through ${dark ? 'text-white/40' : 'text-ink/35'}`}>
                {plan.was}
              </span>
            )}
            <span className="font-display text-6xl font-bold leading-none tracking-[-0.04em] tabular-nums">{plan.price}</span>
            <span className={`mb-1.5 text-[15px] ${dark ? 'text-white/60' : 'text-ink/50'}`}>per month</span>
          </div>

          <div className="mt-4 h-8">
            {plan.founding && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[13px] font-medium tabular-nums ${
                  dark ? 'bg-white/10 text-white' : 'bg-white text-blue ring-1 ring-blue/15'
                }`}
              >
                <Clock className="size-4" />
                {countdown}
              </span>
            )}
          </div>

          <p className={`mt-4 min-h-[3rem] text-[15px] leading-relaxed ${dark ? 'text-white/70' : 'text-ink/60'}`}>{plan.desc}</p>

          <a
            href="#"
            className={`group/cta mt-5 flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-[15px] font-semibold transition-all ${
              dark
                ? 'bg-white text-ink hover:bg-tint'
                : 'bg-ink text-white hover:bg-blue'
            }`}
          >
            {plan.cta}
            <ArrowRight className="size-4 transition-transform group-hover/cta:translate-x-0.5" />
          </a>
        </div>

        {/* Features */}
        <div className="relative flex-1 px-4 pb-4 pt-6 sm:px-5">
          <p className={`text-[14px] font-semibold ${dark ? 'text-white' : 'text-ink'}`}>{plan.listTitle}</p>
          <ul className="mt-4 space-y-3">
            {plan.features.map((f) => (
              <li key={f.text} className="flex items-start gap-3 text-[14.5px]">
                <span
                  className={`mt-px grid size-6 shrink-0 place-items-center rounded-md ${
                    f.highlight
                      ? dark
                        ? 'bg-blue text-white'
                        : 'bg-blue text-white'
                      : dark
                        ? 'bg-white/10 text-white/70'
                        : 'bg-tint text-blue'
                  }`}
                >
                  <f.icon className="size-3.5" />
                </span>
                <a
                  href="#"
                  className={`underline decoration-dotted decoration-1 underline-offset-4 transition-colors ${
                    f.highlight
                      ? dark
                        ? 'font-medium text-white decoration-white/40'
                        : 'font-medium text-blue decoration-blue/40'
                      : dark
                        ? 'text-white/75 decoration-white/25 hover:text-white'
                        : 'text-ink/70 decoration-ink/25 hover:text-ink'
                  }`}
                >
                  {f.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p
          className={`relative rounded-[1.2rem] px-4 py-3 text-center text-[14px] ${
            dark ? 'bg-white/[0.06] text-white/60' : 'bg-ink/[0.03] text-ink/55'
          }`}
        >
          {plan.footer[0]} <span className={`font-semibold ${dark ? 'text-white' : 'text-ink'}`}>{plan.footer[1]}</span>
        </p>
      </div>
    </article>
  )
}

export default function PricingHero() {
  const panelRef = useRef<HTMLDivElement>(null)
  const countdown = useCountdown(FOUNDING_DEADLINE)

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = panelRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <section className="relative isolate overflow-x-clip px-2 pt-2 sm:px-3 sm:pt-3">
      <div
        ref={panelRef}
        onMouseMove={onMouseMove}
        className="relative overflow-hidden rounded-[1.75rem] px-4 pb-56 pt-32 text-center sm:rounded-[2.25rem] sm:px-6 sm:pb-64 sm:pt-40"
      >
        <BrandBackground />

        <div className="relative mx-auto max-w-4xl">
          <h1 className="text-[2.6rem] font-bold leading-[1.04] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.5rem]">
            {HERO.title.map((line, i) => (
              <span key={line} className="animate-fade-up block" style={delay(80 + i * 120)}>
                {line}
              </span>
            ))}
          </h1>

          <div className="animate-fade-up mx-auto mt-7 max-w-2xl space-y-3 text-lg leading-relaxed text-white/80" style={delay(300)}>
            {HERO.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="animate-fade-up mt-9 flex flex-wrap justify-center gap-2.5" style={delay(420)}>
            {HERO.chips.map((c) => (
              <li
                key={c.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-2 pl-2 pr-4 text-[14px] font-medium text-white backdrop-blur-md"
              >
                <span className="grid size-7 place-items-center rounded-full bg-white text-blue">
                  <c.icon className="size-4" />
                </span>
                {c.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-40 grid max-w-6xl gap-5 px-2 sm:-mt-48 sm:px-4 lg:grid-cols-3 lg:items-start">
        {PLANS.map((plan, i) => (
          <PlanCard key={plan.id} plan={plan} index={i} countdown={countdown} />
        ))}
      </div>
    </section>
  )
}

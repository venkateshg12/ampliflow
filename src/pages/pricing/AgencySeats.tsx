/** "Agency starts with two seats" — seats fill in one by one; each has its own LinkedIn, limits and inbox. */
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, FileText, Inbox, LinkIcon, Lock, Plus, Users } from '../../components/Icons'
import { usePrefersReducedMotion } from '../../lib/hooks'
import { AGENCY } from './data'

const SEAT_COLORS = ['bg-blue', 'bg-ink', 'bg-ui-violet', 'bg-ui-teal', 'bg-ui-orange', 'bg-ui-pink']
const INITIALS = ['AK', 'MR', 'JS', 'TL', 'NP', 'DV']
const MAX = 6

function Seat({ i, added }: { i: number; added: boolean }) {
  return (
    <div
      className={`relative rounded-2xl border bg-white p-3.5 shadow-[0_16px_40px_-24px_rgb(23_23_23/0.5)] ${
        added ? 'animate-pop border-blue/30' : 'border-ink/[0.18]'
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span className={`grid size-9 place-items-center rounded-full ${SEAT_COLORS[i]} text-[11px] font-semibold text-white ring-4 ring-tint`}>
          {INITIALS[i]}
        </span>
        <span className="ml-auto grid size-7 place-items-center rounded-lg bg-ink/[0.04] text-ink/50" title="Private account">
          <Lock className="size-3.5" />
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1">
        {[
          { icon: LinkIcon, label: 'LinkedIn' },
          { icon: FileText, label: 'limits' },
          { icon: Inbox, label: 'inbox' },
        ].map(({ icon: Icon, label }) => (
          <span key={label} className="inline-flex items-center gap-1 rounded-md bg-tint px-1.5 py-0.5 text-[11px] font-medium text-blue">
            <Icon className="size-3" />
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function AgencySeats() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const [inView, setInView] = useState(false)
  const [seats, setSeats] = useState(2)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!inView || reduced) return
    const iv = setInterval(() => setSeats((s) => (s >= MAX ? 2 : s + 1)), 1800)
    return () => clearInterval(iv)
  }, [inView, reduced])

  const shown = reduced ? 4 : seats

  return (
    <section ref={ref} className="px-2 pt-24 sm:px-3 sm:pt-32">
      <div className="relative isolate mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[1.75rem] bg-tint px-5 py-14 sm:rounded-[2.25rem] sm:px-12 sm:py-20 lg:grid-cols-[1.05fr_1fr]">
        <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-blue/15 blur-3xl" />

        <div>
          <div className="inline-flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-blue text-white shadow-[0_12px_30px_-10px_rgb(47_55_217/0.8)]">
              <Users className="size-5" />
            </span>
            <span>
              <span className="block text-[15px] font-semibold">{AGENCY.label}</span>
              <span className="block text-[14px] text-ink/55">{AGENCY.price}</span>
            </span>
          </div>

          <p className="mt-7 text-balance text-2xl leading-snug text-ink/60 sm:text-[2rem] sm:leading-[1.3]">
            {AGENCY.lead} <strong className="font-semibold text-ink">{AGENCY.strong}</strong>
            {AGENCY.rest}
          </p>

          <a
            href="#"
            className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-blue"
          >
            <FileText className="size-4" />
            {AGENCY.link}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <div aria-hidden="true" className="rounded-[1.75rem] bg-white/60 p-3 ring-1 ring-white backdrop-blur sm:p-4">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {Array.from({ length: MAX }, (_, i) =>
              i < shown ? (
                <Seat key={`${i}-${i < 2 ? 'base' : shown}`} i={i} added={!reduced && i >= 2 && i === shown - 1} />
              ) : (
                <div
                  key={`empty-${i}`}
                  className={`grid min-h-[104px] place-items-center rounded-2xl border border-dashed border-blue/25 text-blue/50 transition-colors ${
                    i === shown ? 'bg-white/70' : 'bg-transparent'
                  }`}
                >
                  <Plus className="size-5" />
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

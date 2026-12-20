/** "LinkedIn outreach that respects your account." Closing call to action, copy from ampliflow.in. */
import { REVIEW_MARKS } from '../pages/integrations/marks'

const BADGES = [
  { id: 'g2', ring: 'AMPLIFLOW ON G2 · WRITE A REVIEW · ', path: REVIEW_MARKS.g2 },
  { id: 'ph', ring: 'AMPLIFLOW ON PRODUCT HUNT · UPVOTE · ', path: REVIEW_MARKS.producthunt },
  { id: 'tp', ring: 'AMPLIFLOW ON TRUSTPILOT · REVIEW US · ', path: REVIEW_MARKS.trustpilot },
]

function Badge({ id, ring, path, index }: { id: string; ring: string; path: string; index: number }) {
  return (
    <a href="#" aria-label={ring.split(' · ')[0]} className="group relative grid size-28 place-items-center">
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 animate-orbit text-white/55 transition-colors group-hover:text-white motion-reduce:animate-none"
        style={{ animationDuration: '24s', animationDelay: `${index * -6}s` }}
        aria-hidden="true"
      >
        <defs>
          <path id={`ring-${id}`} d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text className="fill-current text-[9.4px] font-semibold tracking-[0.16em]">
          <textPath href={`#ring-${id}`} textLength="236" lengthAdjust="spacing">
            {ring}
          </textPath>
        </text>
      </svg>
      <span className="grid size-12 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-ink">
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
          <path d={path} />
        </svg>
      </span>
    </a>
  )
}

export default function ClosingCta() {
  return (
    <section className="px-2 pt-24 sm:px-3 sm:pt-32">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-ink px-5 py-20 text-center text-white sm:rounded-[2.25rem] sm:py-28">
        <div aria-hidden="true" className="animate-drift absolute -top-40 left-1/2 -z-10 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-blue/45 blur-[110px]" />
        <div aria-hidden="true" className="bg-grid-light absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div aria-hidden="true" className="bg-grain absolute inset-0 -z-10 opacity-20 mix-blend-overlay" />

        <h2 className="mx-auto max-w-3xl text-balance font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-6xl">
          LinkedIn outreach that respects your account.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/60">
          Ampliflow runs your outreach in the cloud, at a human pace, inside safe daily limits, and brings every reply into one inbox.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#" className="rounded-xl bg-white px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-tint">
            Start free trial
          </a>
          <a href="#" className="rounded-xl bg-white/10 px-5 py-3 text-[15px] font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-white/15">
            Book a demo
          </a>
        </div>
        <div className="mt-14 flex flex-wrap justify-center gap-6 sm:gap-10">
          {BADGES.map((b, i) => (
            <Badge key={b.id} {...b} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

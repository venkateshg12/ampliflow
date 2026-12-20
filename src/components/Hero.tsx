import { Fragment, useRef, type MouseEvent } from 'react'
import logoWhite from '../assets/brand/logo-dark.svg'
import { ArrowRight, ArrowUpRight, Check } from './Icons'
import BrandBackground from './BrandBackground'
import ProductShowcase from './ProductShowcase'

const HEADLINE_LINES: { text: string; accent?: boolean }[][] = [
  [{ text: 'Automate' }, { text: 'LinkedIn' }, { text: 'outreach' }],
  [{ text: 'without' }, { text: 'risking' }, { text: 'your account', accent: true }],
]

// Give every word a running index so the stagger flows across both lines.
let runningIndex = 0
const HEADLINE = HEADLINE_LINES.map((line) => line.map((word) => ({ ...word, i: runningIndex++ })))

const TRUST = ['7-day free trial', 'Human-paced sending', 'Works in Claude and ChatGPT']

const delay = (ms: number) => ({ animationDelay: `${ms}ms` })

export default function Hero() {
  const panelRef = useRef<HTMLDivElement>(null)

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = panelRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <section className="relative isolate overflow-x-clip px-2 pt-2 sm:px-3 sm:pt-3" onMouseMove={onMouseMove}>
      <div
        ref={panelRef}
        className="absolute inset-x-2 top-2 -z-10 rounded-[1.75rem] sm:inset-x-3 sm:top-3 sm:rounded-[2.25rem] bottom-[330px] sm:bottom-[360px]"
      >
        <BrandBackground />
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-32 text-center sm:px-6 sm:pt-40">
        <a
          href="#"
          className="animate-fade-up group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 py-1 pl-1 pr-3 text-sm text-white backdrop-blur-md transition-colors hover:bg-white/15"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white py-1 pl-1.5 pr-2.5 text-xs font-semibold text-blue">
            <span className="grid size-4 place-items-center rounded-full bg-blue">
              <img src={logoWhite} alt="" className="size-2.5" />
            </span>
            New
          </span>
          <span className="font-medium">Ampliflow 2.0 is here</span>
          <span className="h-4 w-px bg-white/25" />
          <span className="inline-flex items-center gap-1 text-white/75 transition-colors group-hover:text-white">
            Read more
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
          </span>
        </a>

        <h1 className="mx-auto mt-8 max-w-6xl text-[2.6rem] font-bold leading-[1.04] tracking-[-0.045em] text-white sm:text-[4rem] lg:text-[4.9rem]">
          {HEADLINE.map((line, li) => (
            <span key={li} className="block">
              {line.map((word) => (
                <Fragment key={word.text}>
                  <span className="animate-fade-up inline-block" style={delay(100 + word.i * 70)}>
                    {word.accent ? (
                      <span className="relative isolate mt-1 inline-block whitespace-nowrap px-[0.18em] pb-[0.06em]">
                        <span
                          aria-hidden="true"
                          className="animate-grow absolute inset-0 -z-10 origin-left -rotate-[1.5deg] rounded-[0.22em] bg-white shadow-[0_18px_40px_-12px_rgb(23_23_23/0.5)]"
                          style={delay(650)}
                        />
                        <span className="animate-stamp" style={delay(900)}>
                          {word.text}
                        </span>
                      </span>
                    ) : (
                      word.text
                    )}
                  </span>{' '}
                </Fragment>
              ))}
            </span>
          ))}
        </h1>

        <p
          className="animate-fade-up mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl"
          style={delay(500)}
        >
          Ampliflow is the AI-first LinkedIn outreach platform. It drafts your campaigns, sends at a
          human pace from the cloud, and works right inside Claude and ChatGPT.
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="animate-fade-up mx-auto mt-9 flex max-w-md flex-col gap-2 rounded-2xl bg-white p-2 shadow-[0_24px_60px_-20px_rgb(23_23_23/0.6)] sm:flex-row sm:items-center"
          style={delay(620)}
        >
          <label htmlFor="hero-email" className="sr-only">
            Work email
          </label>
          <input
            id="hero-email"
            type="email"
            required
            placeholder="Enter your work email"
            className="min-w-0 flex-1 rounded-xl bg-transparent px-3 py-2.5 text-[15px] text-ink placeholder:text-ink/40 focus:outline-none"
          />
          <button
            type="submit"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-ink px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-blue"
          >
            Start free trial
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </form>

        <div
          className="animate-fade-up mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-white/80"
          style={delay(760)}
        >
          {TRUST.map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5">
              <Check className="size-4 text-white" strokeWidth={2.5} />
              {item}
            </span>
          ))}
          <span className="hidden h-4 w-px bg-white/25 sm:block" />
          <a href="#" className="group inline-flex items-center gap-1 font-medium text-white underline-offset-4 hover:underline">
            or book a demo
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      <ProductShowcase />
    </section>
  )
}

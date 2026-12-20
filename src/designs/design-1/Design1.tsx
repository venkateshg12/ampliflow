/**
 * design-1: the campaign builder section.
 * Three features, each with its own animated scene on an immersive stage.
 * The feature tabs underneath play the scenes in turn; clicking one jumps to it.
 */
import { useRef, useState, type ComponentType, type KeyboardEvent, type SVGProps } from 'react'
import { ArrowRight, ChevronRight, FileText, Lock, Sparkle } from '../../components/Icons'
import { usePrefersReducedMotion } from '../../lib/hooks'
import DescribeScene, { DESCRIBE_DURATION } from './DescribeScene'
import { Backdrop } from './parts'
import PlaceholdersScene, { PLACEHOLDERS_DURATION } from './PlaceholdersScene'
import { useInView, type SceneProps } from './scene-utils'
import TemplatesScene, { TEMPLATES_DURATION } from './TemplatesScene'

type Feature = {
  id: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  title: string
  desc: string
  duration: number
  Scene: ComponentType<SceneProps>
}

const FEATURES: Feature[] = [
  {
    id: 'describe',
    icon: Sparkle,
    title: 'Describe it, AI drafts it',
    desc: 'Write a sentence about who you want to reach. AI asks up to three quick questions, then drafts the whole campaign.',
    duration: DESCRIBE_DURATION,
    Scene: DescribeScene,
  },
  {
    id: 'templates',
    icon: FileText,
    title: '61 templates to start from',
    desc: 'Campaigns for 9 goals from our team, plus community templates, each one reviewed before it is listed.',
    duration: TEMPLATES_DURATION,
    Scene: TemplatesScene,
  },
  {
    id: 'placeholders',
    icon: Lock,
    title: 'Placeholders never go out',
    desc: 'Templates mark the parts only you can write. Launch stays locked until every part is filled in.',
    duration: PLACEHOLDERS_DURATION,
    Scene: PlaceholdersScene,
  },
]

export default function Design1() {
  const stageRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const inView = useInView(stageRef, 0.25)
  const reduced = usePrefersReducedMotion()
  const [active, setActive] = useState(0)

  const next = () => setActive((a) => (a + 1) % FEATURES.length)

  const select = (i: number) => {
    setActive(i)
    tabRefs.current[i]?.focus()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') select((active + 1) % FEATURES.length)
    if (e.key === 'ArrowLeft') select((active - 1 + FEATURES.length) % FEATURES.length)
  }

  const { Scene } = FEATURES[active]

  return (
    <section className="px-3 py-24 sm:px-6 sm:py-32">
      {/* Heading copy from ampliflow.in */}
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-2 text-[14px] font-medium text-ink/60">
            <span className="grid size-6 place-items-center rounded-lg bg-blue text-white shadow-[0_6px_14px_-6px_rgb(47_55_217/0.8)]">
              <Sparkle className="size-3.5" />
            </span>
            New campaign
          </span>
          <h2 className="mt-5 text-4xl font-bold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-[3.6rem]">
            From idea to live campaign in minutes
          </h2>
        </div>
        <div className="lg:pb-2">
          <p className="text-lg leading-relaxed text-ink/60">
            Describe who you want to reach and AI drafts the campaign, or start from one of 61 templates written for your goal. Every
            path ends in the same visual builder, so you can change any step before you launch.
          </p>
          <a
            href="#"
            className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[15px] font-semibold ring-1 ring-ink/[0.2] transition-all hover:ring-ink/[0.32] hover:shadow-[0_10px_24px_-14px_rgb(23_23_23/0.4)]"
          >
            See how campaigns start
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      <div
        ref={stageRef}
        id="design1-stage"
        role="tabpanel"
        aria-labelledby={`d1-tab-${FEATURES[active].id}`}
        className="relative isolate mx-auto mt-14 max-w-6xl overflow-hidden rounded-[1.75rem] px-3 py-10 sm:rounded-[2.25rem] sm:px-10 sm:py-16 lg:px-14 lg:py-20"
      >
        <Backdrop />
        <div key={active} className="animate-fade-in flex items-center md:min-h-[580px]">
          <Scene running={inView} />
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Campaign builder features"
        onKeyDown={onKeyDown}
        className="mx-auto mt-8 grid max-w-6xl sm:mt-10 sm:grid-cols-3"
      >
        {FEATURES.map((f, i) => {
          const on = i === active
          return (
            <div
              key={f.id}
              className={`relative border-ink/[0.2] px-2 py-6 sm:border-l sm:px-8 sm:first:border-l-0 ${i > 0 ? 'border-t sm:border-t-0' : ''}`}
            >
              {/* Progress through this feature's scene */}
              <div className="absolute inset-x-2 top-0 h-0.5 overflow-hidden rounded-full sm:inset-x-8">
                {on &&
                  (inView && !reduced ? (
                    <span
                      key={`${active}-${inView}`}
                      className="animate-progress block h-full origin-left bg-blue"
                      style={{ animationDuration: `${f.duration}ms` }}
                      onAnimationEnd={next}
                    />
                  ) : (
                    <span className="block h-full bg-blue" />
                  ))}
              </div>

              <button
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                id={`d1-tab-${f.id}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls="design1-stage"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                className="group block w-full text-left"
              >
                <span
                  className={`grid size-10 place-items-center rounded-xl transition-colors duration-300 ${
                    on ? 'bg-blue text-white shadow-[0_10px_24px_-10px_rgb(47_55_217/0.8)]' : 'bg-ink/[0.04] text-ink/40 group-hover:text-ink/70'
                  }`}
                >
                  <f.icon className="size-5" />
                </span>
                <span
                  className={`mt-4 block font-display text-xl font-bold tracking-tight transition-colors duration-300 ${
                    on ? 'text-ink' : 'text-ink/40 group-hover:text-ink/70'
                  }`}
                >
                  {f.title}
                </span>
                <span
                  className={`mt-2 text-[15px] leading-relaxed transition-colors duration-300 ${
                    on ? 'block text-ink/65' : 'hidden text-ink/35 group-hover:text-ink/55 sm:block'
                  }`}
                >
                  {f.desc}
                </span>
              </button>

              <a
                href="#"
                className={`group/link mt-4 inline-flex items-center gap-1 text-[15px] font-semibold transition-colors ${
                  on ? 'text-ink' : 'text-ink/40 hover:text-ink'
                }`}
              >
                Learn more
                <ChevronRight className="size-4 transition-transform group-hover/link:translate-x-0.5" />
              </a>
            </div>
          )
        })}
      </div>
    </section>
  )
}

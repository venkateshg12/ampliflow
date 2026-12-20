/** Scene 2: browse the template library, filter by goal, preview a template and use it. */
import { useRef, type ComponentType, type RefObject, type SVGProps } from 'react'
import {
  Calendar,
  Check,
  Eye,
  Layers,
  LinkIcon,
  Lock,
  Message,
  Refresh,
  Reply,
  Search,
  Star,
  Target,
  TrendUp,
  UserPlus,
  Users,
} from '../../components/Icons'
import { Avatar, DemoCursor, FloatCard, Toast } from './parts'
import { cardShell, TONES, useSceneTimeline, type SceneProps, type Tone } from './scene-utils'

const T = { idle: 0, toFilter: 1, filter: 2, toCard: 3, open: 4, toUse: 5, use: 6 } as const
const TIMES = [0, 900, 1600, 2400, 3200, 5000, 5700]
const CLICKS: number[] = [T.filter, T.open, T.use]

export const TEMPLATES_DURATION = 10500

type Template = {
  title: string
  goal: string
  steps: number
  icon: ComponentType<SVGProps<SVGSVGElement>>
  tone: Tone
  by?: { name: string; initials: string; color: string }
}

const ALL: Template[] = [
  { title: 'Book sales calls', goal: 'Sales', steps: 5, icon: Target, tone: 'blue' },
  { title: 'Hire engineers', goal: 'Recruiting', steps: 4, icon: UserPlus, tone: 'green' },
  { title: 'Ask happy customers for referrals', goal: 'Customers', steps: 2, icon: Star, tone: 'amber' },
  { title: 'Invite people to your event', goal: 'Events', steps: 4, icon: Calendar, tone: 'violet' },
  { title: 'Meet investors', goal: 'Fundraising', steps: 5, icon: TrendUp, tone: 'pink' },
  { title: 'Find partners', goal: 'Partnerships', steps: 4, icon: LinkIcon, tone: 'teal' },
]

const RECRUITING: Template[] = [
  { title: 'Hire engineers', goal: 'Recruiting', steps: 4, icon: UserPlus, tone: 'green' },
  { title: 'Reach passive candidates', goal: 'Recruiting', steps: 3, icon: Refresh, tone: 'orange' },
  {
    title: 'Hire your first designer',
    goal: 'Recruiting',
    steps: 4,
    icon: Users,
    tone: 'violet',
    by: { name: 'Maya, talent lead', initials: 'MA', color: 'bg-ui-pink' },
  },
]

const GOALS = ['All 9 goals', 'Sales', 'Recruiting', 'Customers', 'Events', 'Fundraising']

const PREVIEW_STEPS = [
  { icon: Eye, title: 'Visit profile', when: 'Right away', body: null, slot: null },
  { icon: UserPlus, title: 'Invite note', when: 'Day 1', body: 'loved', slot: '[their project]' },
  { icon: Message, title: 'Message', when: 'Day 3', body: 'we are', slot: '[what you build]' },
  { icon: Reply, title: 'Follow-up', when: 'Day 7, only if no reply', body: null, slot: null },
]

function StepDots({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`size-1.5 rounded-full ${i < n ? 'bg-blue/50' : 'bg-ink/10'}`} />
      ))}
    </span>
  )
}

function TemplateCard({
  t,
  index,
  selected,
  hovered,
  cardRef,
}: {
  t: Template
  index: number
  selected: boolean
  hovered: boolean
  cardRef?: RefObject<HTMLDivElement | null>
}) {
  return (
    <div
      ref={cardRef}
      className={`animate-fade-up flex flex-col rounded-2xl border bg-white p-3 transition-all duration-300 ${
        selected
          ? 'border-blue shadow-[0_0_0_4px_rgb(47_55_217/0.12),0_16px_30px_-16px_rgb(47_55_217/0.6)]'
          : hovered
            ? '-translate-y-1 border-ink/[0.24] shadow-[0_16px_30px_-16px_rgb(23_23_23/0.35)]'
            : 'border-ink/[0.18]'
      }`}
      style={{ animationDelay: `${index * 70}ms`, animationDuration: '600ms' }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className={`grid size-8 place-items-center rounded-lg ${TONES[t.tone]}`}>
          <t.icon className="size-4" />
        </span>
        {t.by ? (
          <span className="rounded-md bg-ink/[0.05] px-1.5 py-0.5 text-[10px] font-semibold text-ink/60">Community</span>
        ) : (
          <span className="inline-flex items-center gap-0.5 rounded-md bg-tint px-1.5 py-0.5 text-[10px] font-semibold text-blue">
            <Check className="size-2.5" strokeWidth={3} />
            Ampliflow
          </span>
        )}
      </div>
      <p className="mt-3 line-clamp-2 min-h-[2.6em] text-[13.5px] font-semibold leading-snug">{t.title}</p>
      <div className="mt-auto flex items-center gap-2 pt-2 text-[11px] text-ink/50">
        <StepDots n={t.steps} />
        {t.steps} steps
      </div>
      {t.by && (
        <div className="mt-2 flex items-center gap-1.5 border-t border-ink/[0.18] pt-2 text-[10.5px] text-ink/55">
          <Avatar initials={t.by.initials} color={t.by.color} size="size-4" ring="ring-transparent" />
          {t.by.name}
          <span className="ml-auto font-semibold text-ui-green">Reviewed</span>
        </div>
      )}
    </div>
  )
}

export default function TemplatesScene({ running }: SceneProps) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const filterRef = useRef<HTMLSpanElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const useBtnRef = useRef<HTMLSpanElement>(null)

  const { phase, reduced } = useSceneTimeline(TIMES, running, T.use)

  const filtered = phase >= T.filter
  const list = filtered ? RECRUITING : ALL
  const open = phase >= T.open

  const target =
    phase === T.toFilter || phase === T.filter
      ? filterRef
      : phase === T.toCard || phase === T.open
        ? cardRef
        : phase === T.toUse || phase === T.use
          ? useBtnRef
          : null

  return (
    <div ref={sceneRef} className="relative grid w-full grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
      {/* Library */}
      <div className={cardShell}>
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-ink/[0.18] p-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-tint text-blue">
            <Layers className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold">Template library</p>
            <p className="truncate text-[12px] text-ink/50">61 templates for 9 goals</p>
          </div>
          <div className="hidden items-center gap-1.5 rounded-xl border border-ink/[0.18] px-2.5 py-1.5 text-[12px] text-ink/40 sm:flex">
            <Search className="size-3.5" />
            Search templates
          </div>
          <div className="flex basis-full rounded-xl bg-ink/[0.05] p-0.5 text-[12px] font-medium sm:basis-auto">
            <span className="flex-1 rounded-[10px] bg-white px-2.5 py-1 text-center shadow-[0_1px_3px_rgb(23_23_23/0.12)] sm:flex-none">Our team</span>
            <span className="flex-1 px-2.5 py-1 text-center text-ink/50 sm:flex-none">Community</span>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5 px-1">
          {GOALS.map((g) => {
            const on = filtered ? g === 'Recruiting' : g === 'All 9 goals'
            return (
              <span
                key={g}
                ref={g === 'Recruiting' ? filterRef : undefined}
                className={`rounded-lg px-2.5 py-1 text-[12px] font-medium transition-all duration-300 ${
                  on ? 'bg-blue text-white shadow-[0_6px_16px_-6px_rgb(47_55_217/0.8)]' : 'bg-ink/[0.045] text-ink/60'
                }`}
              >
                {g}
                {g === 'Recruiting' && <span className={`ml-1 ${on ? 'text-white/70' : 'text-ink/35'}`}>7</span>}
              </span>
            )
          })}
        </div>

        <div key={filtered ? 'recruiting' : 'all'} className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {list.map((t, i) => (
            <TemplateCard
              key={t.title}
              t={t}
              index={i}
              cardRef={filtered && t.title === 'Hire engineers' ? cardRef : undefined}
              hovered={filtered && t.title === 'Hire engineers' && phase === T.toCard}
              selected={open && t.title === 'Hire engineers'}
            />
          ))}
        </div>
        {filtered && (
          <p className="animate-fade-in px-1 pb-1 pt-3 text-[11px] text-ink/45">
            Showing 3 of 7 recruiting templates · community templates are reviewed before they are listed
          </p>
        )}
      </div>

      {/* Preview */}
      <div className="relative">
        {open ? (
          <div className={`animate-fade-up ${cardShell}`} style={{ animationDuration: '600ms' }}>
            <div className="flex items-center gap-3 rounded-2xl border border-ink/[0.18] p-3">
              <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${TONES.green}`}>
                <UserPlus className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-semibold">Hire engineers</p>
                <p className="truncate text-[12px] text-ink/50">From our team · 4 steps</p>
              </div>
            </div>

            <ol className="relative mt-2 space-y-1.5">
              <span aria-hidden="true" className="absolute bottom-5 left-[26px] top-5 w-px bg-ink/[0.2]" />
              {PREVIEW_STEPS.map((s, i) => (
                <li
                  key={s.title}
                  className="animate-fade-up relative flex gap-2.5 rounded-xl border border-ink/[0.18] bg-white p-2.5"
                  style={{ animationDelay: `${200 + i * 120}ms`, animationDuration: '500ms' }}
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-tint text-blue">
                    <s.icon className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-[12.5px] font-semibold">{s.title}</p>
                      <span className="shrink-0 text-[10px] text-ink/40">{s.when}</span>
                    </div>
                    {s.body && (
                      <p className="mt-0.5 truncate text-[11px] text-ink/55">
                        Hi <span className="font-mono text-[10px] text-blue">{'{{first_name}}'}</span>, {s.body}{' '}
                        <span className="rounded border border-dashed border-ui-amber/60 bg-ui-amber/10 px-1 text-ui-amber">
                          {s.slot}
                        </span>
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-2.5 flex items-center justify-between gap-2 px-1 pb-0.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] text-ink/55">
                <Lock className="size-3.5 text-ui-amber" />2 parts only you can write
              </span>
              <span
                ref={useBtnRef}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-[13px] font-medium text-white transition-all duration-300 ${
                  phase >= T.use ? 'bg-ui-green' : 'bg-ink'
                }`}
              >
                {phase >= T.use ? (
                  <>
                    <Check className="size-3.5" strokeWidth={2.5} />
                    Added
                  </>
                ) : (
                  'Use template'
                )}
              </span>
            </div>
          </div>
        ) : (
          <div className="hidden min-h-[380px] flex-col items-center justify-center gap-3 rounded-[1.4rem] border border-dashed border-white/30 bg-white/[0.06] p-6 text-center text-white/75 backdrop-blur-sm lg:flex">
            <span className="grid size-11 place-items-center rounded-xl bg-white/10">
              <Layers className="size-5" />
            </span>
            <p className="max-w-[200px] text-[13px] leading-relaxed">Pick a template to see every step before you use it</p>
          </div>
        )}

        <Toast
          show={phase >= T.use}
          title="Template added"
          detail="Fill the 2 parts only you can write, then launch"
          className="inset-x-4 -bottom-7 lg:bottom-auto lg:top-full lg:mt-4"
        />
      </div>

      <FloatCard show className="-left-6 -top-12 -rotate-2">
        <div className="flex items-center gap-2 rounded-xl bg-ink/80 px-3 py-2 text-[11px] font-medium text-white shadow-[0_20px_50px_-15px_rgb(23_23_23/0.7)] ring-1 ring-white/15 backdrop-blur">
          <span className="flex -space-x-1">
            <Avatar initials="MA" color="bg-ui-pink" size="size-5" ring="ring-ink" />
            <Avatar initials="DO" color="bg-ui-teal" size="size-5" ring="ring-ink" />
            <Avatar initials="SL" color="bg-ui-orange" size="size-5" ring="ring-ink" />
          </span>
          Community templates, each one reviewed
        </div>
      </FloatCard>

      <DemoCursor
        containerRef={sceneRef}
        targetRef={target}
        phase={phase}
        visible={!reduced && phase >= T.toFilter}
        clicking={CLICKS.includes(phase)}
      />
    </div>
  )
}

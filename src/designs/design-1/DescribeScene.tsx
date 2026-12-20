/** Scene 1: a one-line brief becomes a full campaign draft. */
import { useRef, type ComponentType, type ReactNode, type RefObject, type SVGProps } from 'react'
import { useCountUp, useTypewriter } from '../../lib/hooks'
import { ArrowRight, Check, Clock, Eye, FileText, Flow, Lock, Message, Sparkle, UserPlus, Users } from '../../components/Icons'
import { Avatar, DemoCursor, FloatCard, Toast } from './parts'
import { cardShell, eyebrow, useSceneTimeline, type SceneProps } from './scene-utils'

const P = {
  idle: 0,
  typing: 1,
  toDraft: 2,
  clickDraft: 3,
  q1: 4,
  toQ1: 5,
  pickQ1: 6,
  q2: 7,
  toQ2: 8,
  pickQ2: 9,
  messages: 10,
  ready: 11,
  toReview: 12,
  clickReview: 13,
} as const

const TIMES = [0, 400, 3500, 4200, 4900, 5500, 6100, 6700, 7300, 7900, 8700, 9500, 10200, 10900]
const CLICKS: number[] = [P.clickDraft, P.pickQ1, P.pickQ2, P.clickReview]

export const DESCRIBE_DURATION = 14500

const PROMPT = 'Founders of seed-stage B2B SaaS companies in India. I run a design studio and want intro calls.'

const AVATARS = [
  { initials: 'RM', color: 'bg-ui-violet' },
  { initials: 'AS', color: 'bg-ui-teal' },
  { initials: 'KN', color: 'bg-ui-orange' },
  { initials: 'PJ', color: 'bg-ui-pink' },
]

function TypedPrompt() {
  const { typed, done } = useTypewriter(PROMPT, 26)
  return (
    <>
      {typed}
      {!done && <span className="animate-caret ml-px inline-block h-4 w-px translate-y-0.5 bg-blue" />}
    </>
  )
}

function MatchCount() {
  const n = useCountUp(1240, 1200)
  return <span className="tabular-nums">{n.toLocaleString('en-US')}</span>
}

function Question({
  n,
  title,
  options,
  picked,
  visible,
  target,
  targetRef,
}: {
  n: number
  title: string
  options: string[]
  picked: string | null
  visible: boolean
  target: string
  targetRef: RefObject<HTMLSpanElement | null>
}) {
  return (
    <div
      className={`mt-2 rounded-2xl border border-ink/[0.18] bg-white p-3.5 transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
      }`}
    >
      <p className={eyebrow}>Quick question, {n} of 3</p>
      <p className="mt-1.5 text-[14px] font-medium">{title}</p>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {options.map((o) => (
          <span
            key={o}
            ref={o === target ? targetRef : undefined}
            className={`rounded-lg px-2.5 py-1 text-[12px] font-medium transition-all duration-300 ${
              picked === o ? 'scale-105 bg-blue text-white shadow-[0_6px_16px_-6px_rgb(47_55_217/0.8)]' : 'bg-ink/[0.045] text-ink/60'
            }`}
          >
            {o}
          </span>
        ))}
      </div>
    </div>
  )
}

function DraftRow({
  icon: Icon,
  label,
  drafted,
  shimmering,
  children,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  label: string
  drafted: boolean
  shimmering: boolean
  children: ReactNode
}) {
  return (
    <div
      className={`mt-2 flex items-center gap-3 rounded-2xl border p-3 transition-all duration-500 ${
        drafted ? 'border-ink/[0.18] bg-white shadow-[0_6px_20px_-12px_rgb(23_23_23/0.25)]' : 'border-ink/[0.18] bg-ink/[0.015]'
      }`}
    >
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${
          drafted ? 'bg-tint text-blue' : 'bg-ink/[0.04] text-ink/30'
        }`}
      >
        <Icon className="size-[18px]" />
      </span>
      <div className="flex min-h-[58px] min-w-0 flex-1 flex-col justify-center">
        {drafted ? (
          <div className="animate-fade-up" style={{ animationDuration: '500ms' }}>
            <p className={eyebrow}>{label}</p>
            <div className="mt-1">{children}</div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className={`skeleton h-2.5 w-2/5 rounded-full ${shimmering ? 'animate-shimmer' : ''}`} />
            <div className={`skeleton h-2.5 w-4/5 rounded-full ${shimmering ? 'animate-shimmer' : ''}`} />
          </div>
        )}
      </div>
      {drafted && (
        <span className="animate-pop shrink-0 self-start rounded-md bg-ui-green/10 px-2 py-0.5 text-[11px] font-semibold text-ui-green">
          Drafted
        </span>
      )}
    </div>
  )
}

function StatusBadge({ phase }: { phase: number }) {
  if (phase >= P.ready)
    return (
      <span className="animate-pop inline-flex shrink-0 items-center gap-1 rounded-md bg-ui-green/10 px-2 py-1 text-[11px] font-semibold text-ui-green">
        <Check className="size-3" strokeWidth={3} />
        Ready to review
      </span>
    )
  if (phase >= P.clickDraft)
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-tint px-2 py-1 text-[11px] font-semibold text-blue">
        <span className="size-2.5 animate-spin rounded-full border-[1.5px] border-blue/25 border-t-blue" />
        Drafting
      </span>
    )
  return <span className="shrink-0 rounded-md bg-ink/[0.05] px-2 py-1 text-[11px] font-semibold text-ink/45">Waiting</span>
}

export default function DescribeScene({ running }: SceneProps) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const draftRef = useRef<HTMLSpanElement>(null)
  const q1Ref = useRef<HTMLSpanElement>(null)
  const q2Ref = useRef<HTMLSpanElement>(null)
  const reviewRef = useRef<HTMLSpanElement>(null)

  const { phase, reduced } = useSceneTimeline(TIMES, running, P.clickReview)

  const target =
    phase === P.toDraft || phase === P.clickDraft
      ? draftRef
      : phase === P.toQ1 || phase === P.pickQ1
        ? q1Ref
        : phase === P.toQ2 || phase === P.pickQ2
          ? q2Ref
          : phase === P.toReview || phase === P.clickReview
            ? reviewRef
            : null

  const drafting = phase >= P.clickDraft && phase < P.ready

  return (
    <div ref={sceneRef} className="relative w-full">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-0">
        {/* The brief */}
        <div className={`w-full max-w-[400px] justify-self-center ${cardShell}`}>
          <div className="flex items-center gap-3 rounded-2xl border border-ink/[0.18] p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-tint text-blue">
              <Sparkle className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold">New campaign</p>
              <p className="truncate text-[12px] text-ink/50">Describe it in a sentence</p>
            </div>
            <span className="shrink-0 rounded-md bg-tint px-2 py-1 text-[11px] font-semibold text-blue">Pro and Agency</span>
          </div>

          <div
            className={`mt-2 rounded-2xl border p-3.5 transition-all duration-500 ${
              phase >= P.typing && phase <= P.toDraft ? 'border-blue/40 shadow-[0_0_0_4px_rgb(47_55_217/0.1)]' : 'border-ink/[0.18]'
            }`}
          >
            <p className={eyebrow}>Who do you want to reach?</p>
            <p className="mt-2 min-h-[72px] text-[14px] leading-relaxed text-ink/85">
              {reduced ? PROMPT : phase >= P.typing && <TypedPrompt />}
            </p>
          </div>

          <div className="mt-2 flex justify-end">
            <span
              ref={draftRef}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-medium text-white transition-all duration-300 ${
                phase >= P.ready ? 'bg-ui-green' : 'bg-ink'
              } ${phase === P.clickDraft ? 'scale-95' : ''}`}
            >
              {phase >= P.ready ? (
                <>
                  <Check className="size-3.5" strokeWidth={2.5} />
                  Drafted
                </>
              ) : phase >= P.clickDraft ? (
                <>
                  <span className="size-3 animate-spin rounded-full border-[1.5px] border-white/30 border-t-white" />
                  Drafting
                </>
              ) : (
                <>
                  <Sparkle className="size-3.5" />
                  Draft campaign
                </>
              )}
            </span>
          </div>

          <Question
            n={1}
            title="Who should hear from you first?"
            options={['Founders', 'Heads of product', 'Both']}
            target="Founders"
            targetRef={q1Ref}
            picked={phase >= P.pickQ1 ? 'Founders' : null}
            visible={phase >= P.q1}
          />
          <Question
            n={2}
            title="What should the first message offer?"
            options={['A short call', 'A free audit', 'Both']}
            target="A free audit"
            targetRef={q2Ref}
            picked={phase >= P.pickQ2 ? 'A free audit' : null}
            visible={phase >= P.q2}
          />
        </div>

        {/* The AI beam */}
        <div aria-hidden="true" className="relative mx-auto flex h-14 w-px items-center justify-center md:h-auto md:w-28">
          <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/25 md:inset-x-0 md:inset-y-auto md:left-0 md:top-1/2 md:h-px md:w-full md:translate-x-0 md:-translate-y-1/2" />
          {drafting &&
            [0, 530, 1060].map((d) => (
              <span
                key={d}
                className="animate-beam absolute top-1/2 hidden h-[3px] w-6 -translate-y-1/2 rounded-full bg-linear-to-r from-white/0 via-white to-white/0 md:block"
                style={{ animationDelay: `${d}ms` }}
              />
            ))}
          <span
            className={`relative grid size-11 place-items-center rounded-full ring-4 transition-all duration-500 ${
              drafting ? 'bg-white text-blue ring-white/30' : 'bg-white/90 text-blue/60 ring-white/10'
            }`}
          >
            {drafting && <span className="absolute inset-0 animate-ping rounded-full bg-white/40" />}
            <Sparkle className="relative size-5" />
          </span>
        </div>

        {/* The draft */}
        <div className="relative w-full max-w-[400px] justify-self-center">
          <div className={cardShell}>
            <div className="flex items-center gap-3 rounded-2xl border border-ink/[0.18] p-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-tint text-blue">
                <FileText className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-semibold">Campaign draft</p>
                <p className="truncate text-[12px] text-ink/50">Audience, sequence and messages</p>
              </div>
              <StatusBadge phase={phase} />
            </div>

            <DraftRow icon={Users} label="Audience" drafted={phase >= P.pickQ1} shimmering={drafting}>
              <p className="truncate text-[14px] font-semibold">Founders, B2B SaaS, India</p>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="flex -space-x-1">
                  {AVATARS.map((a) => (
                    <Avatar key={a.initials} {...a} />
                  ))}
                </div>
                <span className="whitespace-nowrap text-[11px] font-medium text-ink/55">
                  <MatchCount /> matches
                </span>
              </div>
            </DraftRow>

            <DraftRow icon={Flow} label="Sequence" drafted={phase >= P.pickQ2} shimmering={drafting}>
              <div className="flex items-center gap-1">
                {[Eye, UserPlus, Message, Clock].map((StepIcon, i) => (
                  <span key={i} className="flex items-center gap-1">
                    {i > 0 && <span className="text-[11px] text-ink/30">›</span>}
                    <span
                      className="animate-pop grid size-6 place-items-center rounded-md bg-ink/[0.05] text-ink/70"
                      style={{ animationDelay: `${i * 90}ms` }}
                    >
                      <StepIcon className="size-3.5" />
                    </span>
                  </span>
                ))}
                <span className="ml-1.5 whitespace-nowrap text-[14px] font-semibold">4 steps</span>
              </div>
            </DraftRow>

            <DraftRow icon={Message} label="Messages" drafted={phase >= P.messages} shimmering={drafting}>
              <p className="truncate text-[14px] font-semibold">3 messages, written for you</p>
              <p className="mt-0.5 truncate text-[11px] text-ink/50">
                “Hi <span className="font-mono text-blue">{'{{first_name}}'}</span>, loved what you shipped at…”
              </p>
            </DraftRow>

            <div
              className={`mt-2.5 flex items-center justify-between gap-2 transition-all duration-500 ${
                phase >= P.ready ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-ink/[0.05] px-3 py-2 text-[12px] font-medium text-ink/70">
                <Lock className="size-3.5" />
                <span className="hidden sm:inline">Sends only on launch</span>
                <span className="sm:hidden">On launch</span>
              </span>
              <span
                ref={reviewRef}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-ink px-3.5 py-2 text-[13px] font-medium text-white transition-transform duration-300 ${
                  phase === P.clickReview ? 'scale-95' : ''
                }`}
              >
                Review campaign
                <ArrowRight className="size-3.5" />
              </span>
            </div>
          </div>

          <Toast
            show={phase >= P.clickReview}
            title="Campaign ready to launch"
            detail="1,240 leads · starts Monday 9:00 · human pace"
            className="inset-x-5 -bottom-6"
          />
        </div>
      </div>

      <FloatCard show={phase >= P.pickQ1} className="-right-4 -top-10 -rotate-2">
        <div className="flex items-center gap-2.5 rounded-2xl bg-white/95 p-2.5 pr-3.5 shadow-[0_20px_50px_-15px_rgb(23_23_23/0.6)] ring-1 ring-white/70">
          <Avatar initials="RM" color="bg-ui-violet" size="size-9" ring="ring-tint" />
          <div>
            <p className="text-[12px] font-semibold">Rohan Mehta</p>
            <p className="text-[10.5px] text-ink/50">Founder · Kitestack</p>
          </div>
          <span className="ml-1 rounded-md bg-ui-green/10 px-1.5 py-0.5 text-[10px] font-semibold text-ui-green">96% match</span>
        </div>
      </FloatCard>

      <FloatCard show={phase >= P.clickDraft} className="-bottom-10 -left-4 rotate-2" delay={-3}>
        <div className="flex items-center gap-2 rounded-xl bg-ink/80 px-3 py-2 text-[11px] font-medium text-white shadow-[0_20px_50px_-15px_rgb(23_23_23/0.7)] ring-1 ring-white/15 backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-ui-green/60" />
            <span className="relative size-2 rounded-full bg-ui-green" />
          </span>
          Human pace on · 0 of 80 sent today
        </div>
      </FloatCard>

      <DemoCursor
        containerRef={sceneRef}
        targetRef={target}
        phase={phase}
        visible={!reduced && phase >= P.toDraft}
        clicking={CLICKS.includes(phase)}
      />
    </div>
  )
}

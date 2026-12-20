/** Scene 3: launch stays locked until every part only you can write is filled in. */
import { useRef, type ReactNode } from 'react'
import { useTypewriter } from '../../lib/hooks'
import { Bot, Check, Clock, Code, Eye, Layers, Lock, Message, Monitor, Reply, Rocket, UserPlus } from '../../components/Icons'
import { DemoCursor } from './parts'
import { cardShell, eyebrow, useSceneTimeline, type SceneProps } from './scene-utils'

const Q = { idle: 0, toLock: 1, nudge: 2, toSlot: 3, edit: 4, typing: 5, filled: 6, unlock: 7, toLaunch: 8, launch: 9 } as const
const TIMES = [0, 800, 1400, 2600, 3300, 3700, 5800, 6500, 7200, 7900]
const CLICKS: number[] = [Q.edit, Q.launch]

export const PLACEHOLDERS_DURATION = 11500

const OFFER = 'We help SaaS teams ship design faster.'

const STEPS = [
  { icon: Eye, title: 'Visit profile', detail: 'Right away' },
  { icon: UserPlus, title: 'Invite note', detail: 'Hi Priya, enjoyed your post…' },
  { icon: Message, title: 'Opening message', detail: '', current: true },
  { icon: Reply, title: 'Follow-up', detail: 'Three days later' },
  { icon: Message, title: 'Last note', detail: 'Happy to send a short overview…' },
]

const CHANNELS = [
  { icon: Monitor, label: 'The app' },
  { icon: Code, label: 'The API' },
  { icon: Bot, label: 'Your AI assistant' },
]

function Filled({ children }: { children: ReactNode }) {
  return <span className="rounded-md bg-tint px-1.5 py-0.5 text-blue">{children}</span>
}

function TypedOffer() {
  const { typed } = useTypewriter(OFFER, 45)
  return <>{typed}</>
}

export default function PlaceholdersScene({ running }: SceneProps) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const slotRef = useRef<HTMLSpanElement>(null)
  const launchRef = useRef<HTMLSpanElement>(null)

  const { phase, reduced } = useSceneTimeline(TIMES, running, Q.launch)

  const filled = phase >= Q.filled
  const unlocked = phase >= Q.unlock
  const launched = phase >= Q.launch

  const target =
    phase === Q.toLock || phase === Q.nudge || phase === Q.toLaunch || phase === Q.launch
      ? launchRef
      : phase >= Q.toSlot && phase <= Q.unlock
        ? slotRef
        : null

  return (
    <div
      ref={sceneRef}
      className="relative grid w-full grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[210px_minmax(0,1fr)_210px]"
    >
      {/* Steps rail */}
      <ol className="hidden space-y-2 lg:block">
        {STEPS.map((s, i) => {
          const done = s.current ? filled : true
          return (
            <li
              key={s.title}
              className={`animate-fade-up rounded-2xl p-3 transition-all duration-500 ${
                s.current
                  ? 'bg-white shadow-[0_20px_40px_-15px_rgb(23_23_23/0.6)] ring-2 ring-white'
                  : 'bg-white/80 ring-1 ring-white/50 backdrop-blur'
              }`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center gap-2.5">
                <span className={`grid size-7 shrink-0 place-items-center rounded-lg ${s.current ? 'bg-blue text-white' : 'bg-tint text-blue'}`}>
                  <s.icon className="size-3.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-semibold">{s.title}</p>
                  <p className="text-[10px] text-ink/40">Step {i + 1}</p>
                </div>
                {done ? (
                  <span key="done" className="animate-pop grid size-5 place-items-center rounded-full bg-ui-green/10 text-ui-green">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                ) : (
                  <span className="rounded-md bg-ui-amber/10 px-1.5 py-0.5 text-[10px] font-semibold text-ui-amber">1 left</span>
                )}
              </div>
              <p className="mt-2 truncate text-[11px] text-ink/50">
                {s.current ? (filled ? 'Every part filled in' : 'One part only you can write') : s.detail}
              </p>
            </li>
          )
        })}
      </ol>

      {/* Editor */}
      <div className={cardShell}>
        <div className="flex items-center gap-3 rounded-2xl border border-ink/[0.18] p-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-tint text-blue">
            <Message className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold">Opening message</p>
            <p className="truncate text-[12px] text-ink/50">Book sales calls, step 3 of 5</p>
          </div>
          {filled ? (
            <span key="2" className="animate-pop shrink-0 rounded-md bg-ui-green/10 px-2 py-1 text-[11px] font-semibold text-ui-green">
              2 of 2 filled
            </span>
          ) : (
            <span className="shrink-0 rounded-md bg-ui-amber/10 px-2 py-1 text-[11px] font-semibold text-ui-amber">1 of 2 filled</span>
          )}
        </div>

        <div className="mt-2 rounded-2xl border border-ink/[0.18] p-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className={eyebrow}>Insert</span>
            {['First name', 'Last name', 'Position', 'Company'].map((v) => (
              <span key={v} className="rounded-full border border-ink/[0.2] px-2.5 py-0.5 text-[11.5px] font-medium text-ink/65">
                {v}
              </span>
            ))}
          </div>

          <div className="mt-4 space-y-2.5 text-[14.5px] leading-7 text-ink/85">
            <p>
              Hi <span className="rounded bg-tint px-1 py-0.5 font-mono text-[12.5px] text-blue">{'{{first_name}}'}</span>,
            </p>
            <p>
              I saw your post on <Filled>hiring your first designer</Filled>.
            </p>
            <p>
              {/* One element through every state, so the cursor can stay on it. */}
              <span
                ref={slotRef}
                className={`rounded-md px-1.5 py-0.5 transition-all duration-300 ${
                  filled
                    ? `bg-tint text-blue ${reduced ? '' : 'animate-pop inline-block'}`
                    : phase >= Q.edit
                      ? 'bg-white text-blue shadow-[0_0_0_2px_rgb(47_55_217/0.45),0_0_0_6px_rgb(47_55_217/0.1)]'
                      : `border border-dashed border-ui-amber/70 bg-ui-amber/10 font-mono text-[12.5px] text-ui-amber ${
                          phase === Q.nudge || phase === Q.toSlot ? 'shadow-[0_0_0_5px_rgb(217_119_6/0.18)]' : ''
                        }`
                }`}
              >
                {filled ? (
                  OFFER
                ) : phase >= Q.edit ? (
                  <>
                    {phase >= Q.typing && <TypedOffer />}
                    <span className="animate-caret ml-px inline-block h-4 w-px translate-y-0.5 bg-blue" />
                  </>
                ) : (
                  '[one line on what you offer]'
                )}
              </span>
            </p>
            <p>Open to a quick chat next week?</p>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-ink/[0.18] px-2 pt-3 text-[12.5px] text-ink/70">
          <span className="inline-flex items-center gap-1.5">
            <span className="grid size-4 place-items-center rounded-full bg-ui-green text-white">
              <Check className="size-2.5" strokeWidth={3.5} />
            </span>
            What caught your eye
          </span>
          <span className="inline-flex items-center gap-1.5">
            {filled ? (
              <span key="ok" className="animate-pop grid size-4 place-items-center rounded-full bg-ui-green text-white">
                <Check className="size-2.5" strokeWidth={3.5} />
              </span>
            ) : (
              <Clock className="size-4 text-ui-amber" />
            )}
            What you offer
          </span>
        </div>

        <div className="relative mt-3 flex items-center justify-end gap-2 px-1 pb-1">
          {/* Nudge when the locked button is tried */}
          <span
            className={`absolute bottom-full right-1 mb-2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-[11.5px] font-medium text-white shadow-lg transition-all duration-300 ${
              phase === Q.nudge || phase === Q.toSlot ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-1 opacity-0'
            }`}
          >
            Fill “what you offer” first
            <span className="absolute -bottom-1 right-6 size-2 rotate-45 bg-ink" />
          </span>

          <span
            className={`whitespace-nowrap rounded-xl bg-ink px-3 py-2 text-[12px] font-medium text-white shadow-[0_10px_24px_-10px_rgb(23_23_23/0.7)] transition-all duration-500 ${
              launched ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-2 opacity-0'
            }`}
          >
            Every word is yours
          </span>

          <span
            ref={launchRef}
            key={phase === Q.nudge ? 'shake' : 'still'}
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-[13px] font-semibold transition-all duration-500 ${
              phase === Q.nudge ? 'animate-shake' : ''
            } ${
              launched
                ? 'bg-ui-green text-white'
                : unlocked
                  ? 'bg-ink text-white shadow-[0_12px_28px_-10px_rgb(23_23_23/0.7)]'
                  : 'border border-ink/[0.2] bg-ink/[0.05] text-ink/45'
            }`}
          >
            {launched ? (
              <>
                <Check className="size-4" strokeWidth={2.5} />
                Launched
              </>
            ) : unlocked ? (
              <>
                <Rocket className="size-4" />
                Launch campaign
              </>
            ) : (
              <>
                <Lock className="size-4" />
                Fill every part to launch
              </>
            )}
          </span>
        </div>
      </div>

      {/* Where the lock applies */}
      <div className="hidden space-y-2 lg:block">
        <div className="animate-fade-up rounded-2xl bg-white/80 p-3 ring-1 ring-white/50 backdrop-blur" style={{ animationDelay: '120ms' }}>
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-lg bg-tint text-blue">
              <Layers className="size-3.5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-semibold">Book sales calls</p>
              <p className="text-[10px] text-ink/40">From our team</p>
            </div>
          </div>
          <p className="mt-2 text-[11px] text-ink/50">Visit, invite, 3 messages</p>
        </div>

        <div
          className={`animate-fade-up rounded-2xl p-3 transition-all duration-500 ${
            filled ? 'bg-white shadow-[0_20px_40px_-15px_rgb(23_23_23/0.6)] ring-2 ring-white' : 'bg-white/80 ring-1 ring-white/50 backdrop-blur'
          }`}
          style={{ animationDelay: '200ms' }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`grid size-7 place-items-center rounded-lg transition-colors duration-500 ${
                filled ? 'bg-ui-green/10 text-ui-green' : 'bg-ui-amber/10 text-ui-amber'
              }`}
            >
              {filled ? <Check className="size-3.5" strokeWidth={2.5} /> : <Lock className="size-3.5" />}
            </span>
            <div className="min-w-0">
              <p className="text-[12.5px] font-semibold">Same lock in</p>
              <p className="text-[10px] text-ink/40">{filled ? 'Ready everywhere' : 'Until every part is filled'}</p>
            </div>
          </div>
          <ul className="mt-2.5 space-y-1.5">
            {CHANNELS.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2 text-[11.5px] text-ink/65">
                <c.icon className="size-3.5 text-ink/40" />
                {c.label}
                <span
                  className="ml-auto transition-colors duration-300"
                  style={{ transitionDelay: filled && !reduced ? `${i * 160}ms` : '0ms' }}
                >
                  {filled ? (
                    <span className="text-[10px] font-semibold text-ui-green">Open</span>
                  ) : (
                    <Lock className="size-3 text-ui-amber" />
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <DemoCursor
        containerRef={sceneRef}
        targetRef={target}
        phase={phase}
        visible={!reduced && phase >= Q.toLock}
        clicking={CLICKS.includes(phase)}
      />
    </div>
  )
}

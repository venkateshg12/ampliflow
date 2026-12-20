/** Unified inbox: a reply lands, the AI summarises the thread and drafts the answer. */
import { useEffect, useRef, useState, type ReactNode, type SVGProps } from 'react'
import { useTypewriter } from '../../lib/hooks'
import { Check, FileText, LinkIcon, Search, Send, Sparkle, Star } from '../Icons'
import AppShell from './AppShell'
import { Person, type Tone } from './kit'
import { usePhases } from './phases'

type IconProps = SVGProps<SVGSVGElement>
const Line = ({ children, ...p }: IconProps & { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    {children}
  </svg>
)
const Mail = (p: IconProps) => (
  <Line {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </Line>
)
const Archive = (p: IconProps) => (
  <Line {...p}>
    <rect x="3" y="4" width="18" height="5" rx="1.5" />
    <path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4" />
  </Line>
)
const Clip = (p: IconProps) => (
  <Line {...p}>
    <path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7" />
  </Line>
)
const Resume = (p: IconProps) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m10 9 5 3-5 3V9Z" />
  </Line>
)
const Ticks = (p: IconProps) => (
  <Line {...p}>
    <path d="m2 12 4 4 8-8M10 16l8-8" />
  </Line>
)

/* ---------- data ---------- */

type Convo = { name: string; initials: string; tone: Tone; preview: string; when: string; star?: boolean; interested?: boolean; unread?: boolean }

const LIST: Convo[] = [
  { name: 'Nadia Rhodes', initials: 'NR', tone: 'violet', preview: 'Totally fair question. We pull pipeline…', when: '4h', star: true, interested: true },
  { name: 'Nikhil Abernathy', initials: 'NA', tone: 'pink', preview: 'Received, thanks.', when: 'Thu', unread: true },
  { name: 'Ines Sinclair', initials: 'IS', tone: 'orange', preview: 'Appreciate the note. We are evaluating a…', when: 'Dec 1', unread: true },
  { name: 'Kenji Serrano', initials: 'KS', tone: 'teal', preview: 'Please do, and loop in our RevOps lead t…', when: 'Dec 1', star: true, interested: true, unread: true },
]

const REPLY = 'Sure, Thursday afternoon works. Can you send a few times?'
const SUMMARY =
  'Nadia said pipeline reviews run on spreadsheets today and asked what you do differently. You explained that you pull pipeline from the CRM and flag deals that slipped or went quiet, so the Monday review takes 10 minutes, and offered a walkthrough. Nadia said Thursday afternoon works and asked for a few times.'
const DRAFT = "Thursday works well. How about 2pm or 4pm? I'll send an invite for whichever suits you."

// typing → reply → summary → next step → draft → send
const TIMES = [0, 600, 1900, 2500, 4300, 4700, 6900] as const

function Typed({ text, speed, className }: { text: string; speed: number; className?: string }) {
  const { typed, done } = useTypewriter(text, speed)
  return (
    <span className={className}>
      {typed}
      {!done && <span className="animate-caret ml-px inline-block h-3 w-px translate-y-0.5 bg-current" />}
    </span>
  )
}

function Day({ children }: { children: ReactNode }) {
  return (
    <div className="my-2 flex justify-center">
      <span className="rounded-full bg-white px-2 py-0.5 text-[9.5px] text-ink/50 ring-1 ring-ink/[0.2]">{children}</span>
    </div>
  )
}

function Mine({ children, time, seen }: { children: ReactNode; time: string; seen?: boolean }) {
  return (
    <div className="flex flex-col items-end">
      <p className="max-w-[78%] rounded-2xl rounded-br-md bg-blue px-3 py-2 text-[11px] font-medium leading-snug text-white">{children}</p>
      <span className="mt-0.5 flex items-center gap-1 text-[9px] text-ink/40">
        {time}
        <Ticks className={`size-3 ${seen ? 'text-blue' : ''}`} />
        {seen && <span className="text-blue">Seen</span>}
      </span>
    </div>
  )
}

function Theirs({ children, time, fresh }: { children: ReactNode; time: string; fresh?: boolean }) {
  return (
    <div className={`flex items-end gap-1.5 ${fresh ? 'animate-fade-up' : ''}`}>
      <Person initials="NR" tone="violet" className="size-5 text-[8px]" />
      <div>
        <p className="max-w-[16rem] rounded-2xl rounded-bl-md bg-white px-3 py-2 text-[11px] leading-snug ring-1 ring-ink/[0.18]">{children}</p>
        <span className="mt-0.5 block text-[9px] text-ink/40">{time}</span>
      </div>
    </div>
  )
}

const label = 'text-[9px] font-semibold uppercase tracking-[0.08em] text-ink/40'

export default function InboxPanel() {
  const phase = usePhases(TIMES)
  const [filter, setFilter] = useState<'All' | 'Needs reply'>('Needs reply')
  const thread = useRef<HTMLDivElement>(null)
  const replied = phase >= 2

  // Keep the newest message in view.
  useEffect(() => {
    const el = thread.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [phase])

  const list = LIST.map((c, i) => (i === 0 && replied ? { ...c, preview: REPLY, when: 'now', unread: true } : c))
  const shown = filter === 'All' ? list : list.filter((c) => c.unread || c.interested)

  return (
    <AppShell nav="Inbox">
      <div className="flex h-full">
        {/* Conversations */}
        <div className="hidden w-[13.5rem] shrink-0 flex-col border-r border-ink/[0.18] lg:flex">
          <div className="flex items-center gap-1.5 px-3 pb-2 pt-3">
            <p className="font-display text-[15px] font-bold">Inbox</p>
            <span className="rounded-full bg-blue px-1.5 text-[9.5px] font-semibold leading-4 text-white">3</span>
            <span className="ml-auto flex items-center gap-1 text-[10px] text-ink/50">
              <Check className="size-3" />
              Mark all read
            </span>
          </div>
          <div className="mx-3 flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[10.5px] text-ink/40 ring-1 ring-ink/[0.2]">
            <Search className="size-3" />
            Search conversations
          </div>
          <div className="relative mx-3 mt-2 grid grid-cols-2 rounded-lg bg-ink/[0.04] p-0.5 text-[10px] font-medium">
            <span
              className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-md bg-white shadow-[0_1px_3px_rgb(23_23_23/0.15)] transition-transform duration-300 ease-out-expo"
              style={{ transform: filter === 'All' ? 'none' : 'translateX(100%)' }}
            />
            {(['All', 'Needs reply'] as const).map((f) => (
              <button
                key={f}
                type="button"
                tabIndex={-1}
                onClick={() => setFilter(f)}
                className={`relative cursor-pointer py-1 transition-colors ${f === filter ? 'text-ink' : 'text-ink/45'}`}
              >
                {f} <span className="text-ink/35">{f === 'All' ? 12 : 3}</span>
              </button>
            ))}
          </div>
          <ul className="mt-2 space-y-0.5 px-1.5">
            {shown.map((c, i) => (
              <li
                key={c.name}
                className={`flex gap-2 rounded-lg px-1.5 py-2 transition-colors duration-500 ${
                  i === 0 ? (replied && phase < 4 ? 'bg-tint' : 'bg-ink/[0.04]') : ''
                }`}
              >
                <Person initials={c.initials} tone={c.tone} className="size-7 text-[9px]" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1">
                    <span className="truncate text-[11px] font-semibold">{c.name}</span>
                    {c.star && <Star className="size-2.5 shrink-0 fill-ui-amber text-ui-amber" />}
                    {c.interested && (
                      <span className="shrink-0 rounded-full bg-tint px-1 text-[8.5px] font-medium text-blue">Interested</span>
                    )}
                    <span className={`ml-auto shrink-0 text-[9px] ${c.when === 'now' ? 'font-semibold text-blue' : 'text-ink/40'}`}>{c.when}</span>
                  </span>
                  <span className="mt-0.5 flex items-center gap-1">
                    <span key={c.preview} className="animate-fade-in truncate text-[10px] text-ink/50">
                      {c.preview}
                    </span>
                    {c.unread && <span className="ml-auto size-1.5 shrink-0 rounded-full bg-blue" />}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Thread */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-2 border-b border-ink/[0.18] px-3 py-2">
            <Person initials="NR" tone="violet" className="size-7 text-[9px]" />
            <span className="min-w-0 flex-1 leading-tight">
              <span className="flex items-center gap-1.5 text-[11.5px] font-semibold">
                Nadia Rhodes
                <span className="rounded-full bg-tint px-1.5 text-[8.5px] font-medium text-blue">Interested</span>
              </span>
              <span className="block truncate text-[9.5px] text-ink/45">Chief Revenue Officer at Umberfield Freight</span>
            </span>
            <Star className="size-3.5 fill-ui-amber text-ui-amber" />
            <Mail className="size-3.5 text-ink/45" />
            <Archive className="size-3.5 text-ink/45" />
            <span className="hidden items-center gap-1 rounded-md bg-ui-orange/10 px-1.5 py-0.5 text-[9.5px] font-semibold text-ui-orange ring-1 ring-ui-orange/25 sm:inline-flex">
              <Resume className="size-3" />
              Resume
            </span>
          </div>

          <div ref={thread} className="min-h-0 flex-1 space-y-2 overflow-y-auto bg-ink/[0.015] px-3 py-3 [scrollbar-width:none]">
            <div className="mx-auto w-fit rounded-xl bg-white px-4 py-3 text-center ring-1 ring-ink/[0.18]">
              <Person initials="NR" tone="violet" className="mx-auto size-9 text-[11px]" />
              <p className="mt-1.5 text-[11.5px] font-semibold">Nadia Rhodes</p>
              <p className="text-[9.5px] text-ink/45">Chief Revenue Officer at Umberfield Freight</p>
              <div className="mt-2 flex justify-center gap-1.5 text-[9px] text-ink/60">
                <span className="rounded-md px-1.5 py-0.5 ring-1 ring-ink/[0.2]">Heads of Sales, UK Fintech</span>
                <span className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 ring-1 ring-ink/[0.2]">
                  <LinkIcon className="size-2.5" />
                  View profile
                </span>
              </div>
            </div>

            <Day>Sat, Dec 5</Day>
            <Mine time="1:22 PM">Appreciate the connect, Nadia. How is Umberfield Freight handling forecast accuracy as the team grows?</Mine>
            <Day>Yesterday</Day>
            <Theirs time="10:36 AM">
              Hi Alex, thanks for reaching out. Honestly it is a mess of spreadsheets right now. What does your tool do differently?
            </Theirs>
            <Day>Today</Day>
            <Mine time="4:16 AM" seen>
              Totally fair question. We pull pipeline straight from the CRM and flag deals that slipped or went quiet, so the Monday review takes 10
              minutes instead of an hour. Want a quick walkthrough?
            </Mine>
            {phase === 1 && (
              <div className="animate-fade-in flex items-end gap-1.5">
                <Person initials="NR" tone="violet" className="size-5 text-[8px]" />
                <span className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-3 py-2.5 ring-1 ring-ink/[0.18]">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="animate-dot size-1.5 rounded-full bg-ink/40" style={{ animationDelay: `${d * 150}ms` }} />
                  ))}
                </span>
              </div>
            )}
            {replied && (
              <Theirs time="11:24 AM" fresh>
                {REPLY}
              </Theirs>
            )}
          </div>

          {/* Composer */}
          <div className="border-t border-ink/[0.18] p-2">
            <div className={`rounded-xl px-2.5 pb-1.5 pt-2 ring-1 transition-colors ${phase >= 5 ? 'ring-blue/40' : 'ring-ink/[0.2]'}`}>
              {phase >= 5 && (
                <span className="animate-fade-in mb-1 inline-flex items-center gap-1 rounded-md bg-tint px-1.5 py-0.5 text-[9px] font-semibold text-blue">
                  <Sparkle className="size-2.5" />
                  Reply drafted
                </span>
              )}
              <p className="min-h-[2.1rem] text-[11px] leading-snug">
                {phase >= 5 ? <Typed text={DRAFT} speed={18} /> : <span className="text-ink/35">Write a reply…</span>}
              </p>
              <div className="mt-1 flex items-center gap-2.5 text-[9.5px] text-ink/45">
                <Clip className="size-3" />
                <span className="inline-flex items-center gap-1">
                  <FileText className="size-3" />
                  Templates
                </span>
                <span
                  className={`ml-auto inline-flex items-center gap-1 rounded-md px-1.5 py-1 font-medium ring-1 ring-ink/[0.2] ${
                    phase >= 6 ? 'animate-press bg-ui-green/10 text-ui-green ring-ui-green/30' : 'text-ink/65'
                  }`}
                >
                  <Resume className="size-3" />
                  Send &amp; resume
                </span>
                <span className="grid size-6 place-items-center rounded-md bg-blue text-white">
                  <Send className="size-3" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="hidden w-[12.5rem] shrink-0 flex-col gap-3 overflow-hidden border-l border-ink/[0.18] p-3 xl:flex">
          <p className="text-[11.5px] font-semibold">Details</p>
          <div>
            <p className={label}>Status</p>
            <div className="mt-1.5 grid grid-cols-3 rounded-lg bg-ink/[0.04] p-0.5 text-[9.5px] font-medium">
              {['Interested', 'Booked', 'Done'].map((s, i) => (
                <span key={s} className={`flex items-center justify-center gap-1 rounded-md py-1 ${i === 0 ? 'bg-white text-ink shadow-sm' : 'text-ink/45'}`}>
                  <span className={`size-1 rounded-full ${i === 0 ? 'bg-blue' : 'bg-ink/25'}`} />
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className={label}>Campaign</p>
            <div className="mt-1.5 rounded-lg p-2 ring-1 ring-ink/[0.18]">
              <p className="text-[10.5px] font-medium">Heads of Sales, UK Fintech</p>
              <div className="mt-1.5 flex gap-0.5">
                {[0, 1, 2].map((s) => (
                  <span key={s} className="h-1 flex-1 rounded-full bg-blue" />
                ))}
              </div>
              <p className="mt-1 text-[9px] text-ink/45">Step 3 of 3</p>
              <p className="mt-1 flex items-center gap-1 text-[9px] font-medium text-ui-orange">
                <Resume className="size-2.5" />
                Sequence paused for this lead
              </p>
            </div>
          </div>
          <div className="min-h-0">
            <p className={`${label} flex items-center gap-1`}>
              <Sparkle className="size-2.5 text-blue" />
              Summary
            </p>
            <p className="mt-1.5 text-[10px] leading-relaxed text-ink/65">
              {phase >= 3 ? <Typed text={SUMMARY} speed={7} /> : <span className="block h-14 animate-pulse rounded-md bg-ink/[0.05]" />}
            </p>
            {phase >= 4 && (
              <>
                <div className="animate-fade-up mt-2 rounded-lg bg-tint/60 p-2 ring-1 ring-blue/15">
                  <p className="text-[8.5px] font-semibold uppercase tracking-wide text-blue">Next step</p>
                  <p className="mt-0.5 text-[10px] leading-snug">Send two or three Thursday afternoon times for the walkthrough.</p>
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {['Wants a call', 'Asked a question'].map((t, i) => (
                    <span
                      key={t}
                      className={`animate-pop rounded-full px-1.5 py-0.5 text-[9px] font-medium ${i === 0 ? 'bg-ui-green/10 text-ui-green' : 'text-ink/60 ring-1 ring-ink/[0.2]'}`}
                      style={{ animationDelay: `${200 + i * 120}ms` }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}

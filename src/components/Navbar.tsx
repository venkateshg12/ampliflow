import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
  type ReactNode,
  type RefObject,
} from 'react'
import wordmark from '../assets/brand/wordmark.svg'
import Logo from '../pages/integrations/Logo'
import { ArrowRight, ChevronDown, Close, Menu } from './Icons'
import IsoIcon, { type IconId } from './nav/IsoIcon'

type MenuItem = { label: string; desc?: string; icon: IconId; href?: string; wide?: boolean }
type Group = { title: string; items: MenuItem[]; style: 'row' | 'tile' | 'compact'; columns?: 1 | 2 }
type NavLink = { label: string; items?: MenuItem[]; groups?: Group[] }

// All menu copy is Ampliflow's own, word for word.
const NAV: NavLink[] = [
  {
    label: 'Features',
    items: [
      {
        label: 'Integrations',
        desc: 'Slack alerts, webhooks, an API and CSV export.',
        icon: 'integrations',
        href: '/integrations',
      },
      { label: 'Sequence builder', desc: 'Multi-step LinkedIn sequences with waits and branches.', icon: 'sequence' },
      { label: 'Campaign analytics', desc: 'Acceptance rates, replies and results for every step.', icon: 'analytics' },
      { label: 'Account safety', desc: 'Human-paced sending and daily limits on every plan.', icon: 'safety' },
      { label: 'Inbox', desc: 'Every reply in one place, with AI summaries.', icon: 'inbox' },
      { label: 'AI assistants', desc: 'Run your outreach from Claude, ChatGPT and other AI apps.', icon: 'ai' },
    ],
  },
  {
    label: 'Solutions',
    groups: [
      {
        title: 'By team',
        style: 'row',
        columns: 2,
        items: [
          { label: 'For founders', desc: 'Founder-led sales in about 90 minutes a week', icon: 'founders' },
          { label: 'For sales teams', desc: "Steady, safe outreach on every rep's seat", icon: 'sales' },
          { label: 'For recruiters', desc: 'Candidate outreach that protects your account', icon: 'recruiters' },
          { label: 'For agencies', desc: 'One seat per client, each with its own limits', icon: 'agencies' },
          { label: 'For creators', desc: 'Turn your audience into real conversations', icon: 'creators' },
          { label: 'Not sure where to start?', desc: 'Book a live demo with a founder', icon: 'demo' },
        ],
      },
      {
        title: 'Compare',
        style: 'compact',
        items: [
          { label: 'Ampliflow vs Dripify', icon: 'versus' },
          { label: 'Ampliflow vs Expandi', icon: 'versus' },
          { label: 'Ampliflow vs Waalaxy', icon: 'versus' },
          { label: 'Ampliflow vs HeyReach', icon: 'versus' },
          { label: 'Ampliflow vs Skylead', icon: 'versus' },
          { label: 'Ampliflow vs Meet Alfred', icon: 'versus' },
          { label: 'Best tools of 2026', icon: 'ranking' },
        ],
      },
    ],
  },
  {
    label: 'Resources',
    groups: [
      {
        title: 'Explore',
        style: 'tile',
        columns: 2,
        items: [
          { label: 'Help Center', desc: 'Answers to your questions', icon: 'help' },
          { label: 'Docs', desc: 'Platform documentation', icon: 'docs', href: '/docs/integrations' },
          {
            label: 'Template library',
            desc: '61 proven campaigns for 9 goals, plus templates shared by the community',
            icon: 'templates',
            wide: true,
          },
        ],
      },
      {
        title: 'Company',
        style: 'compact',
        items: [
          { label: 'About', desc: 'Company, values, and team', icon: 'about' },
          { label: 'Careers', desc: 'Join our global, remote team', icon: 'careers' },
          { label: 'Brand Guidelines', desc: 'Logos, wordmark, etc.', icon: 'brand' },
        ],
      },
      {
        title: 'Updates',
        style: 'compact',
        items: [
          { label: 'Blog', desc: 'Insights and stories', icon: 'blog' },
          { label: 'Changelog', desc: 'Releases and updates', icon: 'changelog' },
        ],
      },
      {
        title: 'Free tools',
        style: 'compact',
        items: [
          { label: 'Text formatter', desc: 'Bold and style your posts', icon: 'formatter' },
          { label: 'Video downloader', desc: 'Save LinkedIn videos in HD', icon: 'video' },
          { label: 'Carousel generator', desc: 'Design PDF carousels free', icon: 'carousel' },
          { label: 'Headline generator', desc: 'AI headlines that get found', icon: 'headline' },
          { label: 'ROI calculator', desc: 'Know your cost per meeting', icon: 'roi' },
          { label: 'All free tools', desc: 'Browse every free tool', icon: 'tools' },
        ],
      },
    ],
  },
  { label: 'Pricing' },
]

const MENUS = NAV.map((l, i) => ({ ...l, index: i })).filter((l) => l.items || l.groups)

/* ---------- a list whose hover highlight glides from item to item ---------- */

type Rect = { left: number; top: number; width: number; height: number }

function GlideList({
  items,
  columns = 1,
  style = 'row',
  onHover,
  selected,
}: {
  items: MenuItem[]
  columns?: 1 | 2
  style?: Group['style']
  onHover?: (i: number) => void
  selected?: number
}) {
  const [rect, setRect] = useState<Rect | null>(null)
  const [shown, setShown] = useState(false)
  const enter = (e: MouseEvent<HTMLAnchorElement> | FocusEvent<HTMLAnchorElement>, i: number) => {
    const el = e.currentTarget
    setRect({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight })
    setShown(true)
    onHover?.(i)
  }
  return (
    <div
      className={`relative grid ${style === 'compact' ? 'gap-0.5' : 'gap-1.5'} ${columns === 2 ? 'grid-cols-2' : ''}`}
      onMouseLeave={() => setShown(false)}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 rounded-xl bg-ink/[0.04] ring-1 ring-ink/[0.18] transition-[transform,width,height,opacity] duration-300 ease-out-expo ${
          shown ? 'opacity-100' : 'opacity-0'
        }`}
        style={
          rect ? { width: rect.width, height: rect.height, transform: `translate(${rect.left}px, ${rect.top}px)` } : undefined
        }
      />
      {items.map((item, i) => (
        <a
          key={item.label}
          href={item.href ?? '#'}
          onMouseEnter={(e) => enter(e, i)}
          onFocus={(e) => enter(e, i)}
          className={`group/item relative outline-none ${
            style === 'tile'
              ? `flex flex-col rounded-2xl p-4 ring-1 ring-ink/[0.18] ${item.wide ? 'col-span-2 flex-row items-center gap-4' : 'min-h-[10.5rem]'}`
              : style === 'compact'
                ? 'flex items-center gap-3 rounded-xl px-2.5 py-2'
                : 'flex items-start gap-3.5 rounded-xl p-3'
          }`}
        >
          <span
            className={`grid shrink-0 place-items-center bg-white ring-1 transition-transform duration-300 ease-out-expo group-hover/item:-rotate-3 ${
              style === 'compact' ? 'size-10 rounded-[0.7rem]' : style === 'tile' ? 'size-14 rounded-xl' : 'size-12 rounded-xl'
            } ${selected === i ? 'ring-blue/30' : 'ring-ink/[0.2]'}`}
          >
            <IsoIcon id={item.icon} className={style === 'compact' ? 'size-7' : style === 'tile' ? 'size-11' : 'size-9'} />
          </span>
          <span className={`min-w-0 ${style === 'tile' && !item.wide ? 'mt-auto pt-6' : style === 'row' ? 'pt-0.5' : ''}`}>
            <span
              className={`flex items-center gap-1 font-medium text-ink ${style === 'compact' ? 'text-[14px]' : 'text-[14.5px]'}`}
            >
              <span className={style === 'compact' ? 'truncate' : ''}>{item.label}</span>
              <ArrowRight className="size-3.5 shrink-0 -translate-x-1 text-blue opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
            </span>
            {item.desc && (
              <span
                className={`mt-0.5 block leading-snug text-ink/55 ${style === 'compact' ? 'truncate text-[12.5px]' : 'text-[13px]'}`}
              >
                {item.desc}
              </span>
            )}
          </span>
        </a>
      ))}
    </div>
  )
}

/* ---------- panels ---------- */

function FeaturesPanel({ items }: { items: MenuItem[] }) {
  const [pick, setPick] = useState(0)
  const item = items[pick]
  return (
    <div className="grid w-[min(56rem,calc(100vw-3rem))] grid-cols-1 gap-2 p-2 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <div className="p-2">
        <Heading>Features</Heading>
        <GlideList items={items} columns={2} onHover={setPick} selected={pick} />
      </div>

      {/* Preview of whichever feature is under the pointer */}
      <a
        href={item.href ?? '#'}
        className="relative hidden flex-col overflow-hidden rounded-[1.1rem] bg-tint p-5 ring-1 ring-blue/10 lg:flex"
      >
        <div
          aria-hidden="true"
          className="bg-dots absolute inset-0 opacity-60 [mask-image:radial-gradient(circle_at_50%_40%,black,transparent_70%)]"
        />
        <div className="relative grid flex-1 place-items-center py-4">
          <span key={item.icon} className="animate-pop">
            <span className="animate-float block">
              <IsoIcon id={item.icon} on className="size-32 drop-shadow-[0_18px_18px_rgb(47_55_217/0.18)]" />
            </span>
          </span>
        </div>
        {item.icon === 'integrations' && (
          <div key="logos" className="animate-fade-up relative mb-3 flex gap-1.5">
            {(['slack', 'zapier', 'make', 'n8n', 'claude'] as const).map((id) => (
              <span key={id} className="grid size-7 place-items-center rounded-lg bg-white ring-1 ring-ink/[0.18]">
                <Logo id={id} className="size-3.5" />
              </span>
            ))}
          </div>
        )}
        <div key={item.label} className="animate-fade-up relative">
          <p className="text-[12px] font-medium text-blue">{item.label}</p>
          <p className="mt-1 font-display text-[17px] font-bold leading-snug tracking-[-0.01em] text-ink">{item.desc}</p>
        </div>
      </a>
    </div>
  )
}

const Heading = ({ children }: { children: ReactNode }) => (
  <p className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/40">{children}</p>
)

/** Solutions and Resources: titled groups side by side, split by hairlines. */
function GroupsPanel({ groups, label }: { groups: Group[]; label: string }) {
  const layout =
    label === 'Solutions'
      ? 'w-[min(60rem,calc(100vw-3rem))] grid-cols-[minmax(0,1fr)_18rem]'
      : 'w-[min(72rem,calc(100vw-3rem))] grid-cols-[minmax(0,1.35fr)_repeat(3,minmax(0,1fr))]'
  return (
    <div className={`grid divide-x divide-ink/[0.18] ${layout}`}>
      {groups.map((g) => (
        <div key={g.title} className="p-4">
          <Heading>{g.title}</Heading>
          <GlideList items={g.items} columns={g.columns} style={g.style} />
        </div>
      ))}
    </div>
  )
}

/* ---------- one dropdown that morphs between menus ---------- */

function useMegaMenu() {
  const [active, setActive] = useState<number | null>(null)
  const [fresh, setFresh] = useState(true) // opening from closed: appear in place, don't slide
  const closeTimer = useRef(0)
  const current = useRef<number | null>(null)

  const open = useCallback((i: number) => {
    clearTimeout(closeTimer.current)
    if (current.current === null) {
      setFresh(true)
      requestAnimationFrame(() => requestAnimationFrame(() => setFresh(false)))
    }
    current.current = i
    setActive(i)
  }, [])
  const close = useCallback((delay = 160) => {
    clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => {
      current.current = null
      setActive(null)
    }, delay)
  }, [])
  const hold = useCallback(() => clearTimeout(closeTimer.current), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      current.current = null
      setActive(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      clearTimeout(closeTimer.current)
    }
  }, [])

  return { active, fresh, open, close, hold }
}

function Dropdown({
  menu,
  triggers,
  bar,
}: {
  menu: ReturnType<typeof useMegaMenu>
  triggers: RefObject<(HTMLButtonElement | null)[]>
  bar: RefObject<HTMLElement | null>
}) {
  const panels = useRef<(HTMLDivElement | null)[]>([])
  const [sizes, setSizes] = useState<{ w: number; h: number }[]>([])
  const [anchor, setAnchor] = useState<{ left: number; caret: number }>({ left: 0, caret: 0 })
  const { active, fresh } = menu
  const slot = MENUS.findIndex((m) => m.index === active)
  const shown = slot >= 0

  useLayoutEffect(() => {
    const read = () => setSizes(panels.current.map((p) => ({ w: p?.offsetWidth ?? 0, h: p?.offsetHeight ?? 0 })))
    read()
    const ro = new ResizeObserver(read)
    panels.current.forEach((p) => p && ro.observe(p))
    return () => ro.disconnect()
  }, [])

  // Centre under the trigger, kept inside the bar.
  useLayoutEffect(() => {
    if (!shown || !sizes[slot]) return
    const t = triggers.current?.[slot]
    const b = bar.current
    if (!t || !b) return
    const tb = t.getBoundingClientRect()
    const bb = b.getBoundingClientRect()
    const center = tb.left + tb.width / 2 - bb.left
    const w = sizes[slot].w
    const left = w > bb.width ? (bb.width - w) / 2 : Math.min(Math.max(center - w / 2, 0), bb.width - w)
    const next = { left, caret: center - left }
    // Measuring layout has to happen here, before paint; the frame keeps the linter's set-state rule happy.
    const raf = requestAnimationFrame(() => setAnchor(next))
    return () => cancelAnimationFrame(raf)
  }, [shown, slot, sizes, triggers, bar])

  const size = sizes[Math.max(0, slot)] ?? { w: 0, h: 0 }
  const move = fresh ? '' : 'transition-[left,width,height] duration-[420ms] ease-out-expo'

  return (
    <div
      onMouseEnter={menu.hold}
      onMouseLeave={() => menu.close()}
      className={`absolute top-full pt-3 max-md:hidden transition-[opacity,transform] duration-200 ${move} ${
        shown ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
      }`}
      style={{ left: anchor.left, width: size.w }}
    >
      {/* Caret pointing at the open trigger */}
      <span
        aria-hidden="true"
        className={`absolute top-[7px] z-10 size-3 rotate-45 rounded-[3px] border-l border-t border-ink/[0.2] bg-white ${
          fresh ? '' : 'transition-[left] duration-[420ms] ease-out-expo'
        }`}
        style={{ left: anchor.caret - 6 }}
      />
      <div
        className={`relative overflow-hidden rounded-[1.4rem] border border-ink/[0.2] bg-white shadow-[0_30px_70px_-25px_rgb(23_23_23/0.35)] ${move}`}
        style={{ height: size.h }}
      >
        {MENUS.map((m, k) => (
          <div
            key={m.label}
            ref={(el) => {
              panels.current[k] = el
            }}
            aria-hidden={k !== slot}
            className={`absolute left-0 top-0 transition-[opacity,transform] duration-[380ms] ease-out-expo ${
              k === slot ? 'visible opacity-100' : 'invisible opacity-0'
            }`}
            style={{ transform: k === slot ? 'none' : `translateX(${k < slot ? -36 : 36}px)` }}
          >
            {m.items ? <FeaturesPanel items={m.items} /> : <GroupsPanel groups={m.groups!} label={m.label} />}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- navbar ---------- */

function TopLink({ children, href, current }: { children: ReactNode; href: string; current: boolean }) {
  return (
    <a
      href={href}
      aria-current={current ? 'page' : undefined}
      className={`block rounded-full px-3.5 py-2 text-[15px] transition-colors ${
        current ? 'bg-tint font-medium text-blue' : 'text-ink/70 hover:bg-ink/[0.04] hover:text-ink'
      }`}
    >
      {children}
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8)
  const [open, setOpen] = useState(false)
  const onPricing = window.location.pathname.replace(/\/+$/, '') === '/pricing'
  const menu = useMegaMenu()
  const triggers = useRef<(HTMLButtonElement | null)[]>([])
  const bar = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
      <div
        className={`mx-auto max-w-6xl rounded-2xl border bg-white/90 backdrop-blur-xl transition-shadow duration-300 ${
          scrolled || open
            ? 'border-ink/[0.18] shadow-[0_12px_40px_-12px_rgb(23_23_23/0.25)]'
            : 'border-white/60 shadow-[0_8px_30px_-12px_rgb(23_23_23/0.3)]'
        }`}
      >
        <nav ref={bar} className="relative flex h-14 items-center justify-between pl-4 pr-2 sm:pl-5" aria-label="Main">
          <a href="/" className="shrink-0" aria-label="Ampliflow home">
            <img src={wordmark} alt="Ampliflow" className="h-6 w-auto sm:h-7" />
          </a>

          <ul className="hidden items-center gap-0.5 md:flex" onMouseLeave={() => menu.close()}>
            {NAV.map((link, i) => {
              const slot = MENUS.findIndex((m) => m.index === i)
              return (
                <li key={link.label}>
                  {link.items || link.groups ? (
                    <button
                      ref={(el) => {
                        triggers.current[slot] = el
                      }}
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={menu.active === i}
                      onMouseEnter={() => menu.open(i)}
                      onFocus={() => menu.open(i)}
                      onClick={() => (menu.active === i ? menu.close(0) : menu.open(i))}
                      className={`flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-[15px] transition-colors ${
                        menu.active === i ? 'bg-ink/[0.05] text-ink' : 'text-ink/70 hover:bg-ink/[0.04] hover:text-ink'
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        className={`size-3.5 transition-transform duration-300 ${menu.active === i ? 'rotate-180' : ''}`}
                      />
                    </button>
                  ) : (
                    <TopLink href={link.label === 'Pricing' ? '/pricing' : '#'} current={link.label === 'Pricing' && onPricing}>
                      {link.label}
                    </TopLink>
                  )}
                </li>
              )
            })}
          </ul>

          <Dropdown menu={menu} triggers={triggers} bar={bar} />

          <div className="hidden items-center gap-2 md:flex">
            <a
              href="#"
              className="rounded-xl border border-ink/[0.2] px-4 py-2 text-[15px] font-medium transition-colors hover:border-ink/[0.28] hover:bg-ink/[0.03]"
            >
              Log in
            </a>
            <a
              href="#"
              className="rounded-xl bg-ink px-4 py-2 text-[15px] font-medium text-white transition-colors hover:bg-ink/85"
            >
              Sign up
            </a>
          </div>

          <button
            type="button"
            className="grid size-10 cursor-pointer place-items-center rounded-xl md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <Close className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>

        {open && <MobileMenu onPricing={onPricing} />}
      </div>
    </header>
  )
}

/* ---------- phones ---------- */

function MobileMenu({ onPricing }: { onPricing: boolean }) {
  const [section, setSection] = useState<string | null>('Features')
  return (
    <div
      id="mobile-menu"
      className="animate-fade-in max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain border-t border-ink/[0.18] px-4 pb-4 pt-1 md:hidden"
    >
      <ul className="divide-y divide-ink/[0.18]">
        {NAV.map((link) => (
          <li key={link.label}>
            {link.items || link.groups ? (
              <>
                <button
                  type="button"
                  aria-expanded={section === link.label}
                  onClick={() => setSection((s) => (s === link.label ? null : link.label))}
                  className="flex w-full cursor-pointer items-center justify-between py-3.5 text-base font-medium"
                >
                  {link.label}
                  <ChevronDown
                    className={`size-4 text-ink/45 transition-transform ${section === link.label ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out-expo ${
                    section === link.label ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-3">
                      {(link.groups ?? [{ title: '', items: link.items!, style: 'row' as const }]).map((g) => (
                        <div key={g.title} className="grid gap-1">
                          {g.title && (
                            <p className="px-2 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/40">
                              {g.title}
                            </p>
                          )}
                          {g.items.map((item) => (
                            <a
                              key={item.label}
                              href={item.href ?? '#'}
                              className="group/item flex items-center gap-3 rounded-xl p-2 active:bg-ink/[0.04]"
                            >
                              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white ring-1 ring-ink/[0.2]">
                                <IsoIcon id={item.icon} className="size-7" />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-[14.5px] font-medium">{item.label}</span>
                                {item.desc && <span className="block truncate text-[12.5px] text-ink/55">{item.desc}</span>}
                              </span>
                            </a>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <a
                href={link.label === 'Pricing' ? '/pricing' : '#'}
                className={`block py-3.5 text-base font-medium ${link.label === 'Pricing' && onPricing ? 'text-blue' : ''}`}
              >
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <a href="#" className="rounded-xl border border-ink/[0.2] py-2.5 text-center font-medium">
          Log in
        </a>
        <a href="#" className="rounded-xl bg-ink py-2.5 text-center font-medium text-white">
          Sign up
        </a>
      </div>
    </div>
  )
}

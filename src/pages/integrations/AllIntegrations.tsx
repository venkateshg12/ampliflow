import { useState } from 'react'
import { ArrowUpRight } from '../../components/Icons'
import { ALL_TITLE, CATEGORIES, INTEGRATIONS, type Category, type Integration } from './data'
import Logo from './Logo'

// Every integration card opens the Slack section of the integrations guide.
const SLACK_DOCS = '/docs/integrations#slack-alerts'

type Filter = 'All' | Category
const FILTERS: Filter[] = ['All', ...CATEGORIES]
const count = (f: Filter) => (f === 'All' ? INTEGRATIONS.length : INTEGRATIONS.filter((i) => i.category === f).length)

function Description({ item }: { item: Integration }) {
  if (!item.code) return <>{item.desc}</>
  const [before, after] = item.desc.split(item.code)
  return (
    <>
      {before}
      <code className="rounded-md bg-tint px-1.5 py-0.5 font-mono text-[12.5px] text-blue">{item.code}</code>
      {after}
    </>
  )
}

function IntegrationCard({ item, index }: { item: Integration; index: number }) {
  return (
    <a
      href={SLACK_DOCS}
      className="animate-fade-up group relative flex flex-col rounded-3xl bg-white p-6 ring-1 ring-ink/[0.18] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_25px_-5px_rgb(23_23_23/0.1),0_8px_10px_-6px_rgb(23_23_23/0.1)]"
      style={{ animationDelay: `${index * 45}ms` }}
    >
      <div className="-my-1 flex items-start justify-between">
        <div className="flex items-center">
          {item.logos.map((id, i) => (
            // Paired marks overlap, separated by a white gap like stacked avatars.
            <span key={id} className={`rounded-[1.15rem] p-1 ${i > 0 ? '-ml-5 bg-white' : '-ml-1'}`}>
              <span className="grid size-12 place-items-center rounded-2xl bg-white ring-1 ring-ink/[0.18]">
                <Logo id={id} className="size-[22px]" />
              </span>
            </span>
          ))}
        </div>
        <span className="grid size-8 place-items-center rounded-full bg-tint text-blue opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      <h3 className="mt-5 text-[17px] font-semibold">{item.name}</h3>
      <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-ink/60">
        <Description item={item} />
      </p>
      <span className="mt-5 text-[13px] text-ink/45">{item.category}</span>
    </a>
  )
}

export default function AllIntegrations() {
  const [filter, setFilter] = useState<Filter>('All')
  const items = filter === 'All' ? INTEGRATIONS : INTEGRATIONS.filter((i) => i.category === filter)

  return (
    <section id="all" className="scroll-mt-24 px-2 pt-24 sm:px-3 sm:pt-32">
      <div className="relative isolate mx-auto max-w-[88rem] overflow-hidden rounded-[1.75rem] bg-ink/[0.025] px-4 py-16 sm:rounded-[2.25rem] sm:px-8 sm:py-24">

        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-4xl font-bold tracking-[-0.04em] sm:text-5xl">{ALL_TITLE}</h2>

          {/* Filters */}
          <div className="mt-9 flex justify-center">
            <div
              role="tablist"
              aria-label="Filter integrations"
              className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 ring-1 ring-ink/[0.18] [scrollbar-width:none]"
            >
              {FILTERS.map((f) => {
                const on = f === filter
                return (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setFilter(f)}
                    className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[14px] font-medium transition-all duration-300 ${
                      on ? 'bg-ink text-white' : 'text-ink/60 hover:bg-ink/[0.04] hover:text-ink'
                    }`}
                  >
                    {f}
                    <span
                      className={`text-[12px] tabular-nums ${on ? 'text-white/50' : 'text-ink/35'}`}
                    >
                      {count(f)}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div role="tabpanel" className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <IntegrationCard key={`${filter}-${item.name}`} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { ArrowRight, Check, ChevronDown } from '../../components/Icons'
import { COMPARE, PLANS, type Cell } from './data'

function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={`group inline-flex cursor-pointer select-none items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 text-[14px] font-medium ring-1 transition-all duration-200 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] ${
        on
          ? 'bg-white text-ink shadow-[0_8px_24px_-12px_rgb(47_55_217/0.55)] ring-blue/30'
          : 'bg-white text-ink/75 shadow-[0_6px_18px_-12px_rgb(23_23_23/0.35)] ring-ink/[0.2] hover:text-ink hover:ring-ink/[0.28]'
      }`}
    >
      <span
        className={`relative h-6 w-11 shrink-0 rounded-full shadow-[inset_0_1px_2px_rgb(23_23_23/0.18)] transition-colors duration-300 ${
          on ? 'bg-blue' : 'bg-ink/20 group-hover:bg-ink/25'
        }`}
      >
        <span
          className={`absolute left-0.5 top-0.5 grid size-5 place-items-center rounded-full bg-white shadow-[0_1px_3px_rgb(23_23_23/0.3)] transition-transform duration-300 ease-out-expo ${
            on ? 'translate-x-5' : 'translate-x-0'
          }`}
        >
          <Check className={`size-3 text-blue transition-opacity duration-200 ${on ? 'opacity-100' : 'opacity-0'}`} strokeWidth={3} />
        </span>
      </span>
      {label}
    </button>
  )
}

function CellView({ cell, pro }: { cell: Cell; pro: boolean }) {
  if (cell.off)
    return (
      <span className="flex items-start gap-3 text-[14.5px] text-ink/30">
        <span className="mt-0.5 grid size-5 shrink-0 place-items-center">
          <span className="h-0.5 w-2.5 rounded-full bg-ink/20" />
        </span>
        {cell.text}
      </span>
    )
  return (
    <span className="flex items-start gap-3 text-[14.5px] text-ink/80">
      <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${pro ? 'bg-blue text-white' : 'bg-tint text-blue'}`}>
        <Check className="size-3" strokeWidth={3} />
      </span>
      <a href="#" className="underline decoration-ink/20 decoration-dotted decoration-1 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink/50">
        {cell.text}
      </a>
    </span>
  )
}

export default function ComparePlans() {
  const [onlyDiff, setOnlyDiff] = useState(false)
  const [closed, setClosed] = useState<Record<string, boolean>>({})
  const [mobilePlan, setMobilePlan] = useState(1)

  const isSame = (row: [Cell, Cell, Cell]) => row.every((c) => c.text === row[0].text && !c.off)

  // On phones only the chosen plan's column shows.
  const colClass = (i: number) => (i === mobilePlan ? 'flex' : 'hidden md:flex')

  return (
    <section className="px-4 pt-24 sm:px-6 sm:pt-32" id="compare">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-4xl font-bold tracking-[-0.04em] sm:text-5xl lg:text-6xl">Compare plans</h2>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Switch on={onlyDiff} onChange={setOnlyDiff} label="Show only differences" />
        </div>

        {/* Plan picker for phones */}
        <div role="tablist" aria-label="Plan" className="mx-auto mt-6 flex max-w-sm rounded-2xl bg-ink/[0.05] p-1 md:hidden">
          {PLANS.map((p, i) => (
            <button
              key={p.id}
              role="tab"
              type="button"
              aria-selected={i === mobilePlan}
              onClick={() => setMobilePlan(i)}
              className={`flex-1 rounded-xl py-2 text-[14px] font-semibold transition-all ${
                i === mobilePlan ? 'bg-white text-ink shadow-[0_2px_8px_rgb(23_23_23/0.12)]' : 'text-ink/50'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="relative mt-8">
          {/* Pro column glow */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/3 hidden w-1/3 rounded-[1.75rem] bg-tint/60 ring-1 ring-blue/10 md:block" />

          {/* Sticky plan header */}
          <div className="sticky top-[76px] z-20 sm:top-[84px]">
            <div className="grid grid-cols-1 rounded-2xl border border-ink/[0.18] bg-white/85 shadow-[0_12px_40px_-24px_rgb(23_23_23/0.35)] backdrop-blur-xl md:grid-cols-3">
              {PLANS.map((p, i) => {
                const pro = p.id === 'pro'
                return (
                  <div key={p.id} className={`${colClass(i)} flex-col gap-3 p-4 sm:p-5 ${i > 0 ? 'md:border-l md:border-ink/[0.18]' : ''}`}>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-lg font-bold">{p.name}</span>
                      {pro && <span className="rounded-full bg-blue px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">{p.badge}</span>}
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      {p.was && <span className="font-display text-[15px] text-ink/35 line-through">{p.was}</span>}
                      <span className="font-display text-2xl font-bold tracking-tight">{p.price}</span>
                      <span className="text-[13px] text-ink/50">per month</span>
                    </div>
                    <a
                      href="#"
                      className={`group/cta flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-[14px] font-semibold transition-colors ${
                        pro ? 'bg-ink text-white hover:bg-blue' : 'border border-ink/[0.2] bg-white text-ink hover:border-ink/[0.32]'
                      }`}
                    >
                      {p.compareCta}
                      <ArrowRight className="size-3.5 transition-transform group-hover/cta:translate-x-0.5" />
                    </a>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Sections */}
          <div className="relative mt-4 space-y-3">
            {COMPARE.map((section) => {
              const rows = onlyDiff ? section.rows.filter((r) => !isSame(r)) : section.rows
              const isClosed = closed[section.name] ?? false
              if (rows.length === 0) return null
              return (
                <div key={section.name} className="overflow-hidden rounded-[1.5rem] border border-ink/[0.18] bg-white/70 backdrop-blur-sm">
                  <button
                    type="button"
                    aria-expanded={!isClosed}
                    onClick={() => setClosed((c) => ({ ...c, [section.name]: !isClosed }))}
                    className="flex w-full items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-ink/[0.02] sm:px-5"
                  >
                    <span className="grid size-9 place-items-center rounded-xl bg-blue text-white shadow-[0_8px_20px_-8px_rgb(47_55_217/0.8)]">
                      <section.icon className="size-[18px]" />
                    </span>
                    <span className="font-display text-xl font-bold tracking-tight">{section.name}</span>
                    <ChevronDown className={`ml-auto size-5 text-ink/40 transition-transform duration-300 ${isClosed ? '-rotate-90' : ''}`} />
                  </button>

                  <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${isClosed ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]'}`}>
                    <ul className="overflow-hidden">
                      {rows.map((row, ri) => (
                        <li key={ri} className="grid grid-cols-1 border-t border-ink/[0.18] transition-colors hover:bg-tint/40 md:grid-cols-3">
                          {row.map((cell, ci) => (
                            <div key={ci} className={`${colClass(ci)} px-4 py-3.5 sm:px-5`}>
                              <CellView cell={cell} pro={ci === 1} />
                            </div>
                          ))}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

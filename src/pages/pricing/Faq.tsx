import { useState } from 'react'
import { Plus } from '../../components/Icons'
import { FAQ } from './data'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="px-4 pt-24 sm:px-6 sm:pt-32">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-4xl font-bold tracking-[-0.04em] sm:text-5xl">Frequently asked questions</h2>
        </div>

        <ul className="space-y-3">
          {FAQ.map((item, i) => {
            const on = open === i
            return (
              <li
                key={item.q}
                className={`rounded-[1.4rem] border transition-all duration-200 ${
                  on ? 'border-blue/20 bg-tint/50 shadow-[0_20px_50px_-30px_rgb(47_55_217/0.6)]' : 'border-ink/[0.18] bg-white hover:border-ink/[0.24]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(on ? -1 : i)}
                  className="flex w-full cursor-pointer items-center gap-4 px-5 py-5 text-left sm:px-6"
                >
                  <span className="flex-1 text-[17px] font-semibold leading-snug">{item.q}</span>
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-200 ${
                      on ? 'rotate-45 bg-blue text-white' : 'bg-ink/[0.05] text-ink/60'
                    }`}
                  >
                    <Plus className="size-4" />
                  </span>
                </button>
                <div className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out-expo ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <p className="overflow-hidden px-5 text-[15.5px] leading-relaxed text-ink/65 sm:px-6">
                    <span className="block pb-6">{item.a}</span>
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

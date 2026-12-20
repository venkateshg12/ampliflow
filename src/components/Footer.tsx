/** Site footer. Content copied from ampliflow.in; only the layout is redesigned. */
import wordmark from '../assets/brand/wordmark.svg'

const COLUMNS: { title: string; links: string[] }[] = [
  {
    title: 'Product',
    links: ['Sequence builder', 'Campaign analytics', 'Account safety', 'Integrations', 'Inbox', 'AI assistants', 'Pricing', 'Changelog'],
  },
  { title: 'Solutions', links: ['For founders', 'For sales teams', 'For recruiters', 'For agencies', 'For creators', 'More use cases'] },
  { title: 'Resources', links: ['Blog', 'Docs', 'Learn', 'Help Center', 'Free LinkedIn tools', 'Best LinkedIn tools 2026'] },
  { title: 'Company', links: ['About', 'Careers', 'Brand kit', 'Book a demo', 'System status'] },
  {
    title: 'Compare',
    links: [
      'Ampliflow vs Dripify',
      'Ampliflow vs Expandi',
      'Ampliflow vs Waalaxy',
      'Ampliflow vs HeyReach',
      'Ampliflow vs Skylead',
      'Ampliflow vs Meet Alfred',
      'All comparisons',
      'Alternatives',
    ],
  },
  { title: 'Legal', links: ['Privacy', 'Terms', 'DPA', 'SLA', 'Subprocessors', 'Report abuse'] },
]

// Deterministic heights so the strip reads like the logo's waveform.
const BARS = Array.from({ length: 48 }, (_, i) => 28 + Math.round(72 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21))))

const BOTTOM_LINKS = ['Privacy', 'Terms', 'DPA', 'SLA', 'Subprocessors', 'Report abuse', 'Affiliate terms', 'Partner terms']

export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-ink/[0.18] bg-white px-4 pt-16 sm:px-6 sm:pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_3fr]">
          <div>
            <img src={wordmark} alt="Ampliflow" className="h-7 w-auto" />
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-ink/55">
              LinkedIn outreach automation that respects your account. Runs in the cloud, at a human pace, for founders, sales
              teams, recruiters and agencies.
            </p>
            <a
              href="#"
              aria-label="Ampliflow on LinkedIn"
              className="mt-6 inline-grid size-9 place-items-center rounded-xl bg-ink text-white transition-colors hover:bg-blue"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v6.45h-4v-5.72c0-1.36-.03-3.12-1.9-3.12-1.9 0-2.2 1.49-2.2 3.02v5.82h-4z" />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="text-[13px] font-semibold">{col.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a
                        href={l === 'Pricing' ? '/pricing' : l === 'Integrations' ? '/integrations' : l === 'Docs' ? '/docs/integrations' : '#'}
                        className="text-[13.5px] text-ink/55 transition-colors hover:text-blue"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ink/[0.18] py-6 text-[12.5px] text-ink/50 lg:flex-row lg:items-center lg:justify-between">
          <a href="#" className="inline-flex w-fit items-center gap-2 rounded-full border border-ink/[0.2] px-3 py-1.5 font-medium text-ink/70 hover:border-ink/[0.28]">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-ui-green/60" />
              <span className="relative size-2 rounded-full bg-ui-green" />
            </span>
            System status
          </a>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {BOTTOM_LINKS.map((l) => (
              <li key={l}>
                <a href="#" className="transition-colors hover:text-ink">
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <span>© 2026 Ampliflow</span>
        </div>

        <p className="max-w-2xl pb-10 text-[12px] leading-relaxed text-ink/40">
          Ampliflow is an independent product and is not affiliated with, endorsed by or sponsored by LinkedIn Corporation.
          LinkedIn is a registered trademark of LinkedIn Corporation.
        </p>
      </div>

      {/* Logo bars, echoing the mark, cropped by the page edge */}
      <div aria-hidden="true" className="mx-auto flex h-28 max-w-6xl items-end gap-[0.6%] overflow-hidden sm:h-40">
        {BARS.map((h, i) => (
          <span key={i} className="flex-1 rounded-t-full bg-tint" style={{ height: `${h}%` }} />
        ))}
      </div>
    </footer>
  )
}

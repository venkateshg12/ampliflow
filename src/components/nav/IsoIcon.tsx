/**
 * Small isometric line drawings for the menus: grey blocks outlined in ink, with one
 * accent part that turns blue and lifts when its menu item is hovered (or when `on`).
 */
import type { ReactNode } from 'react'

type Prism = { x: number; y: number; z?: number; w: number; d: number; h: number; accent?: boolean }
type Project = (x: number, y: number, z: number) => [number, number]
type Icon = { prisms: Prism[]; deco?: (p: Project, accent: string) => ReactNode; still?: boolean }

const P: Project = (x, y, z) => [(x - y) * 8.66, (x + y) * 5 - z * 10]
const pts = (list: [number, number][]) => list.map(([a, b]) => `${a.toFixed(2)},${b.toFixed(2)}`).join(' ')

export type IconId =
  | 'sequence'
  | 'analytics'
  | 'safety'
  | 'integrations'
  | 'inbox'
  | 'ai'
  | 'founders'
  | 'sales'
  | 'recruiters'
  | 'agencies'
  | 'blog'
  | 'docs'
  | 'help'
  | 'changelog'
  | 'creators'
  | 'demo'
  | 'versus'
  | 'ranking'
  | 'templates'
  | 'about'
  | 'careers'
  | 'brand'
  | 'formatter'
  | 'video'
  | 'carousel'
  | 'headline'
  | 'roi'
  | 'tools'

const ICONS: Record<IconId, Icon> = {
  // Three steps, each one further along.
  sequence: {
    prisms: [
      { x: 0, y: 0, w: 1.6, d: 1.6, h: 1 },
      { x: 2.2, y: 0, w: 1.6, d: 1.6, h: 1.8 },
      { x: 4.4, y: 0, w: 1.6, d: 1.6, h: 2.8, accent: true },
    ],
    still: true,
    deco: (p) => <path d={`M${pts([p(1.6, 0.8, 0.5), p(2.2, 0.8, 0.9)])} M${pts([p(3.8, 0.8, 0.9), p(4.4, 0.8, 1.4)])}`} />,
  },
  // Bars on a base.
  analytics: {
    prisms: [
      { x: 0, y: 0, w: 4.6, d: 2, h: 0.4 },
      { x: 0.3, y: 0.4, z: 0.4, w: 1, d: 1.2, h: 1.2 },
      { x: 1.8, y: 0.4, z: 0.4, w: 1, d: 1.2, h: 2.2 },
      { x: 3.3, y: 0.4, z: 0.4, w: 1, d: 1.2, h: 3.4, accent: true },
    ],
  },
  // A block with a padlock on top.
  safety: {
    prisms: [
      { x: 0, y: 0, w: 3, d: 3, h: 1.8 },
      { x: 0.9, y: 0.9, z: 1.8, w: 1.2, d: 1.2, h: 1, accent: true },
    ],
    deco: (p, a) => (
      <path
        className={a}
        fill="none"
        d={`M${pts([p(1.15, 1.5, 2.8)])} C${pts([p(1.15, 1.5, 3.9), p(1.85, 1.5, 3.9), p(1.85, 1.5, 2.8)])}`}
      />
    ),
  },
  // Two blocks joined by a cable.
  integrations: {
    prisms: [
      { x: 0, y: 0, w: 2, d: 2, h: 2 },
      { x: 2, y: 0.75, z: 0.7, w: 1.4, d: 0.5, h: 0.5, accent: true },
      { x: 3.4, y: 0, w: 2, d: 2, h: 2 },
    ],
  },
  // A tray with a letter in it.
  inbox: {
    prisms: [
      { x: 0, y: 0, w: 3.6, d: 3, h: 0.7 },
      { x: 0.5, y: 0.5, z: 0.7, w: 2.6, d: 2, h: 0.35, accent: true },
    ],
    deco: (p) => <path fill="none" d={`M${pts([p(0.5, 0.5, 1.05), p(1.8, 1.5, 1.05), p(3.1, 0.5, 1.05)])}`} />,
  },
  // A block with a spark above it.
  ai: {
    prisms: [{ x: 0, y: 0, w: 2.8, d: 2.8, h: 2.2 }],
    deco: (p, a) => {
      const [cx, cy] = p(1.4, 1.4, 4)
      return (
        <path
          className={a}
          d={`M${cx} ${cy - 9} Q${cx + 1.5} ${cy - 1.5} ${cx + 9} ${cy} Q${cx + 1.5} ${cy + 1.5} ${cx} ${cy + 9} Q${cx - 1.5} ${cy + 1.5} ${cx - 9} ${cy} Q${cx - 1.5} ${cy - 1.5} ${cx} ${cy - 9}Z`}
        />
      )
    },
  },
  // A tower with a lit top.
  founders: {
    prisms: [
      { x: 0, y: 0, w: 2.6, d: 2.6, h: 0.5 },
      { x: 0.6, y: 0.6, z: 0.5, w: 1.4, d: 1.4, h: 2.8 },
      { x: 0.6, y: 0.6, z: 3.3, w: 1.4, d: 1.4, h: 0.8, accent: true },
    ],
  },
  // A small group.
  sales: {
    prisms: [
      { x: 0, y: 0, w: 1.5, d: 1.5, h: 1.5 },
      { x: 2, y: 0, w: 1.5, d: 1.5, h: 2.4, accent: true },
      { x: 0, y: 2, w: 1.5, d: 1.5, h: 1.2 },
      { x: 2, y: 2, w: 1.5, d: 1.5, h: 1.8 },
    ],
  },
  // A base with a beacon reaching up.
  recruiters: {
    prisms: [
      { x: 0, y: 0, w: 3.2, d: 3.2, h: 0.6 },
      { x: 1.25, y: 1.25, z: 0.6, w: 0.7, d: 0.7, h: 2.6, accent: true },
    ],
    deco: (p) => {
      const [cx, cy] = p(1.6, 1.6, 3.6)
      return <ellipse cx={cx} cy={cy} rx={9} ry={5} fill="none" />
    },
  },
  // A block of buildings.
  agencies: {
    prisms: [
      { x: 0, y: 0, w: 1.4, d: 1.4, h: 2.6 },
      { x: 1.8, y: 0, w: 1.4, d: 1.4, h: 1.6 },
      { x: 0, y: 1.8, w: 1.4, d: 1.4, h: 1.4 },
      { x: 1.8, y: 1.8, w: 1.4, d: 1.4, h: 3.2, accent: true },
    ],
  },
  // A stack of pages.
  blog: {
    prisms: [
      { x: 0, y: 0, w: 3.2, d: 2.4, h: 0.45 },
      { x: 0.2, y: 0.15, z: 0.45, w: 3.2, d: 2.4, h: 0.45 },
      { x: 0.4, y: 0.3, z: 0.9, w: 3.2, d: 2.4, h: 0.45, accent: true },
    ],
  },
  // A slab with lines of text.
  docs: {
    prisms: [
      { x: 0, y: 0, w: 3.4, d: 2.6, h: 0.6 },
      { x: 0.4, y: 0.4, z: 0.6, w: 2.6, d: 1.8, h: 0.3, accent: true },
    ],
    deco: (p) => <path fill="none" d={[0.9, 1.3, 1.7].map((y) => `M${pts([p(0.8, y, 0.9), p(2.6, y, 0.9)])}`).join(' ')} />,
  },
  // A block with a float above it.
  help: {
    prisms: [
      { x: 0, y: 0, w: 2.6, d: 2.6, h: 1.8 },
      { x: 0.85, y: 0.85, z: 2.6, w: 0.9, d: 0.9, h: 0.9, accent: true },
    ],
  },
  // Releases stepping forward.
  changelog: {
    prisms: [
      { x: 0, y: 0, w: 1.4, d: 3, h: 0.6 },
      { x: 1.7, y: 0, w: 1.4, d: 3, h: 1.2 },
      { x: 3.4, y: 0, w: 1.4, d: 3, h: 1.8, accent: true },
    ],
  },
  // A stage with someone on it.
  creators: {
    prisms: [
      { x: 0, y: 0, w: 3.2, d: 3.2, h: 0.5 },
      { x: 1, y: 1, z: 0.5, w: 1.2, d: 1.2, h: 1.8, accent: true },
    ],
    deco: (p) => {
      const [cx, cy] = p(1.6, 1.6, 0.5)
      return <ellipse cx={cx} cy={cy} rx={22} ry={12} fill="none" strokeDasharray="2 3" />
    },
    still: true,
  },
  // Two seats and a word between them.
  demo: {
    prisms: [
      { x: 0, y: 0, w: 1.5, d: 1.5, h: 1.4 },
      { x: 2.6, y: 0, w: 1.5, d: 1.5, h: 1.4 },
      { x: 1.65, y: 0.35, z: 2, w: 0.8, d: 0.8, h: 0.5, accent: true },
    ],
  },
  // Two side by side; ours stands taller.
  versus: {
    prisms: [
      { x: 0, y: 0, w: 1.6, d: 1.6, h: 1.8 },
      { x: 2.2, y: 0, w: 1.6, d: 1.6, h: 2.8, accent: true },
    ],
  },
  // A podium.
  ranking: {
    prisms: [
      { x: 0, y: 0, w: 1.4, d: 1.6, h: 1.4 },
      { x: 1.4, y: 0, w: 1.4, d: 1.6, h: 2.4, accent: true },
      { x: 2.8, y: 0, w: 1.4, d: 1.6, h: 0.9 },
    ],
  },
  // A fan of cards.
  templates: {
    prisms: [
      { x: 0, y: 0, w: 2.6, d: 2, h: 0.35 },
      { x: 0.5, y: 0.5, z: 0.35, w: 2.6, d: 2, h: 0.35 },
      { x: 1, y: 1, z: 0.7, w: 2.6, d: 2, h: 0.35, accent: true },
    ],
  },
  // A building with a lit roof.
  about: {
    prisms: [
      { x: 0, y: 0, w: 2.8, d: 2.2, h: 2.4 },
      { x: 0.7, y: 0.5, z: 2.4, w: 1.4, d: 1.2, h: 0.6, accent: true },
    ],
  },
  // A case with a handle.
  careers: {
    prisms: [
      { x: 0, y: 0, w: 3.2, d: 1.8, h: 2 },
      { x: 1.1, y: 0.65, z: 2, w: 1, d: 0.5, h: 0.45, accent: true },
    ],
  },
  // Swatches.
  brand: {
    prisms: [
      { x: 0, y: 0, w: 0.5, d: 2.4, h: 2.6 },
      { x: 1.1, y: 0, w: 0.5, d: 2.4, h: 2.6 },
      { x: 2.2, y: 0, w: 0.5, d: 2.4, h: 2.6, accent: true },
    ],
  },
  // A post with one bold line.
  formatter: {
    prisms: [
      { x: 0, y: 0, w: 3.4, d: 2.6, h: 0.5 },
      { x: 0.5, y: 0.5, z: 0.5, w: 2.4, d: 0.5, h: 0.35, accent: true },
    ],
    deco: (p) => <path fill="none" d={[1.4, 1.9].map((y) => `M${pts([p(0.5, y, 0.5), p(2.6, y, 0.5)])}`).join(' ')} />,
    still: true,
  },
  // A screen with a play button.
  video: {
    prisms: [
      { x: 0, y: 0, w: 3.2, d: 1.6, h: 0.3 },
      { x: 0.2, y: 0.6, z: 0.3, w: 2.8, d: 0.35, h: 2.2 },
    ],
    deco: (p, a) => <polygon className={a} points={pts([p(1.25, 0.95, 0.9), p(1.25, 0.95, 1.9), p(2.05, 0.95, 1.4)])} />,
    still: true,
  },
  // Slides in a row.
  carousel: {
    prisms: [
      { x: 0, y: 0, w: 0.35, d: 1.8, h: 2 },
      { x: 1, y: 0, w: 0.35, d: 1.8, h: 2.6, accent: true },
      { x: 2, y: 0, w: 0.35, d: 1.8, h: 2 },
    ],
  },
  // A page with its headline raised.
  headline: {
    prisms: [
      { x: 0, y: 0, w: 3.2, d: 3, h: 0.5 },
      { x: 0.4, y: 0.4, z: 0.5, w: 2.4, d: 0.8, h: 0.6, accent: true },
    ],
    deco: (p) => <path fill="none" d={[1.8, 2.3].map((y) => `M${pts([p(0.4, y, 0.5), p(2.2, y, 0.5)])}`).join(' ')} />,
    still: true,
  },
  // A calculator.
  roi: {
    prisms: [
      { x: 0, y: 0, w: 2.8, d: 3.2, h: 0.8 },
      { x: 0.35, y: 0.35, z: 0.8, w: 0.9, d: 0.9, h: 0.3 },
      { x: 1.55, y: 0.35, z: 0.8, w: 0.9, d: 0.9, h: 0.3 },
      { x: 0.35, y: 1.6, z: 0.8, w: 0.9, d: 0.9, h: 0.3 },
      { x: 1.55, y: 1.6, z: 0.8, w: 0.9, d: 0.9, h: 0.3, accent: true },
    ],
  },
  // A box of tools.
  tools: {
    prisms: [
      { x: 0, y: 0, w: 3.2, d: 2, h: 1.4 },
      { x: 0.4, y: 0.7, z: 1.4, w: 0.5, d: 0.5, h: 1 },
      { x: 1.35, y: 0.7, z: 1.4, w: 0.5, d: 0.5, h: 1.5, accent: true },
      { x: 2.3, y: 0.7, z: 1.4, w: 0.5, d: 0.5, h: 0.7 },
    ],
  },
}

function faces({ x, y, z = 0, w, d, h }: Prism) {
  return {
    top: [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)],
    east: [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)],
    south: [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)],
  }
}

export default function IsoIcon({ id, on = false, className = '' }: { id: IconId; on?: boolean; className?: string }) {
  const icon = ICONS[id]
  // Fit the view box to the drawing.
  const all = icon.prisms.flatMap((p) => {
    const f = faces(p)
    return [...f.top, ...f.east, ...f.south, P(p.x, p.y, p.z ?? 0)]
  })
  const xs = all.map((a) => a[0])
  const ys = all.map((a) => a[1])
  const pad = 6
  const minX = Math.min(...xs) - pad
  const minY = Math.min(...ys) - pad - (id === 'ai' || id === 'safety' ? 14 : 0)
  const width = Math.max(...xs) + pad - minX
  const height = Math.max(...ys) + pad - minY
  const size = Math.max(width, height)
  const vb = `${minX - (size - width) / 2} ${minY - (size - height) / 2} ${size} ${size}`

  // Written out in full so Tailwind sees every class.
  const accentTop = on ? 'fill-blue' : 'fill-white group-hover/item:fill-blue'
  const accentEast = on ? 'fill-[#1a2196]' : 'fill-[#e0e0e5] group-hover/item:fill-[#1a2196]'
  const accentSouth = on ? 'fill-[#2028b0]' : 'fill-[#ececef] group-hover/item:fill-[#2028b0]'
  const decoAccent = on ? 'fill-blue stroke-blue' : 'fill-white group-hover/item:fill-blue group-hover/item:stroke-blue'
  const lift = on ? '-translate-y-[3px]' : 'group-hover/item:-translate-y-[3px]'

  // Back to front: further blocks first.
  const order = [...icon.prisms].sort((a, b) => a.x + a.y - (b.x + b.y) || (a.z ?? 0) - (b.z ?? 0))

  return (
    <svg viewBox={vb} className={className} aria-hidden="true">
      <g
        strokeLinejoin="round"
        strokeLinecap="round"
        className="stroke-ink/75"
        style={{ strokeWidth: 1.1, vectorEffect: 'non-scaling-stroke' }}
      >
        {order.map((p, i) => {
          const f = faces(p)
          return (
            <g
              key={i}
              className={`transition-transform duration-300 ease-out-expo ${p.accent ? lift : ''}`}
              style={{ vectorEffect: 'non-scaling-stroke' }}
            >
              <polygon
                points={pts(f.south)}
                className={`transition-[fill] duration-300 ${p.accent ? accentSouth : 'fill-[#ececef]'}`}
              />
              <polygon
                points={pts(f.east)}
                className={`transition-[fill] duration-300 ${p.accent ? accentEast : 'fill-[#e0e0e5]'}`}
              />
              <polygon points={pts(f.top)} className={`transition-[fill] duration-300 ${p.accent ? accentTop : 'fill-white'}`} />
            </g>
          )
        })}
        {icon.deco && (
          <g className={`transition-all duration-300 ease-out-expo ${icon.still ? '' : lift}`}>
            {icon.deco(P, `transition-[fill,stroke] duration-300 ${decoAccent}`)}
          </g>
        )}
      </g>
    </svg>
  )
}

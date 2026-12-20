// The logo's bars, stretched into a waveform that rises toward the edges of the panel.
const BAR_COUNT = 64
const BARS = Array.from({ length: BAR_COUNT }, (_, i) => {
  const mid = (BAR_COUNT - 1) / 2
  const edge = Math.abs(i - mid) / mid
  const height = 10 + 90 * Math.pow(edge, 1.5) * (0.62 + 0.38 * Math.abs(Math.sin(i * 0.9)))
  return { height, opacity: 0.08 + edge * 0.22, delay: -((i * 137) % 2600) }
})

/** Ampliflow Blue panel: turning color field, grid, mouse spotlight, logo-bar waveform and grain. */
export default function BrandBackground({ bars = true }: { bars?: boolean }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[inherit] bg-blue">
      {/* Slowly turning color field: Blue, Tint and Ink only. */}
      <div
        className="animate-orbit absolute left-1/2 top-[38%] aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 opacity-80 blur-[90px] sm:w-[120%]"
        style={{
          background:
            'conic-gradient(from 90deg, #2f37d9 0%, #eef0fe 10%, #2f37d9 24%, #171717 40%, #2f37d9 55%, color-mix(in srgb, #2f37d9 55%, #eef0fe) 68%, #2f37d9 80%, #171717 92%, #2f37d9 100%)',
        }}
      />
      {/* Light behind the headline, depth at the corners. */}
      <div className="animate-drift absolute left-1/2 top-[-12%] h-[60%] w-[70%] -translate-x-1/2 rounded-full bg-tint/20 blur-[100px]" />
      <div className="absolute -bottom-1/4 -left-1/4 size-[60%] rounded-full bg-ink/60 blur-[120px]" />
      <div className="absolute -bottom-1/4 -right-1/4 size-[55%] rounded-full bg-ink/50 blur-[120px]" />

      <div className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent_75%)]" />

      {/* Mouse spotlight, driven by --mx / --my on the panel. */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(520px circle at var(--mx, 50%) var(--my, 30%), rgb(255 255 255 / 0.16), transparent 60%)',
        }}
      />

      {bars && (
        <div className="absolute inset-x-0 bottom-0 flex h-[70%] items-end justify-between gap-[3px] px-1">
          {BARS.map((bar, i) => (
            <span
              key={i}
              className="animate-wave flex-1 origin-bottom rounded-t-full bg-linear-to-t from-white to-white/0"
              style={{ height: `${bar.height}%`, opacity: bar.opacity, animationDelay: `${bar.delay}ms` }}
            />
          ))}
        </div>
      )}

      <div className="bg-grain absolute inset-0 opacity-[0.22] mix-blend-overlay" />
    </div>
  )
}

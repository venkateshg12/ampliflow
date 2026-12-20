import Design2 from './Design2'

/** Standalone preview at /design-2. */
export default function Design2Preview() {
  return (
    <>
      <div className="sticky top-0 z-50 flex items-center justify-between border-b border-ink/[0.18] bg-white/85 px-5 py-2.5 text-[13px] backdrop-blur">
        <span>
          <span className="font-mono font-medium text-blue">design-2</span>
          <span className="text-ink/50"> · preview</span>
        </span>
        <a href="/" className="font-medium text-ink/70 hover:text-ink">
          Back to landing page →
        </a>
      </div>
      <Design2 />
    </>
  )
}

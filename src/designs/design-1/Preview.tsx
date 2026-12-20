import Design1 from './Design1'

/** Standalone preview at /design-1. The section is also on the landing page. */
export default function Design1Preview() {
  return (
    <>
      <div className="sticky top-0 z-50 flex items-center justify-between border-b border-ink/[0.18] bg-white/85 px-5 py-2.5 text-[13px] backdrop-blur">
        <span>
          <span className="font-mono font-medium text-blue">design-1</span>
          <span className="text-ink/50"> · preview (also on the landing page)</span>
        </span>
        <a href="/" className="font-medium text-ink/70 hover:text-ink">
          Back to landing page →
        </a>
      </div>
      <Design1 />
    </>
  )
}

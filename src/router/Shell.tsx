/**
 * Shows the right page for the address. A page is mounted hidden behind its skeleton and
 * only revealed once it has fully arrived: its code, the web fonts and every image that
 * isn't lazy. Then the animations start (see lib/ready.ts), so every intro is seen whole.
 */
import { Suspense, createElement, useCallback, useEffect, useRef, useState, type ComponentType } from 'react'
import { setReady, useReady } from '../lib/ready'
import { takePendingScroll, usePath } from './navigation'
import { LOADERS, pageFor, prefetch } from './routes'
import { DocsSkeleton, HomeSkeleton, IntegrationsSkeleton, PreviewSkeleton, PricingSkeleton } from './Skeletons'

const SKELETONS: Record<string, ComponentType> = {
  '/': HomeSkeleton,
  '/pricing': PricingSkeleton,
  '/integrations': IntegrationsSkeleton,
  '/docs/integrations': DocsSkeleton,
  '/design-1': PreviewSkeleton,
  '/design-2': PreviewSkeleton,
}

const TITLES: Record<string, string> = {
  '/': 'Ampliflow: LinkedIn outreach that respects your account',
  '/pricing': 'Pricing · Ampliflow',
  '/integrations': 'Integrations · Ampliflow',
  '/docs/integrations': 'Integrations, webhooks and API · Ampliflow Docs',
  '/design-1': 'design-1 · Ampliflow',
  '/design-2': 'design-2 · Ampliflow',
}

function arrival(root: HTMLElement | null) {
  const loaded =
    document.readyState === 'complete' ? null : new Promise<void>((r) => window.addEventListener('load', () => r(), { once: true }))
  const images = Array.from(root?.querySelectorAll('img') ?? [])
    .filter((img) => img.loading !== 'lazy' && !img.complete)
    .map((img) => img.decode().catch(() => undefined))
  const all = Promise.all([loaded, document.fonts.ready, ...images])
  // Never hold the page back for ever on a slow image.
  return Promise.race([all, new Promise((r) => setTimeout(r, 6000))])
}

/** Rendered after the page inside the same Suspense boundary, so its effect runs once the page is in. */
function Arrived({ onArrive }: { onArrive: () => () => void }) {
  useEffect(onArrive, [onArrive])
  return null
}

export default function Shell() {
  const path = usePath()
  const ready = useReady()
  const root = useRef<HTMLDivElement>(null)
  const [firstLoad, setFirstLoad] = useState(true)
  const [fadedFor, setFadedFor] = useState<string | null>(null)
  const Skeleton = SKELETONS[path] ?? HomeSkeleton

  useEffect(() => {
    document.title = TITLES[path] ?? TITLES['/']
  }, [path])

  const arrive = useCallback(() => {
    let live = true
    arrival(root.current).then(() => {
      if (!live) return
      const y = takePendingScroll()
      const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null
      if (y !== null) window.scrollTo(0, y)
      else if (target) target.scrollIntoView({ block: 'start' }) // respects the heading's scroll margin
      setReady(true)
      if (target) {
        // Mark the heading the link pointed at, once it can be seen.
        target.dataset.arrived = 'true'
        window.setTimeout(() => delete target.dataset.arrived, 1400)
      }
      setFirstLoad(false)
      // With this page showing, fetch the others quietly so the next click is instant.
      const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500))
      idle(() => Object.keys(LOADERS).forEach(prefetch))
    })
    return () => {
      live = false
    }
  }, [])

  // Take the skeleton away once it has faded out.
  useEffect(() => {
    if (!ready) return
    const t = window.setTimeout(() => setFadedFor(path), 550)
    return () => clearTimeout(t)
  }, [ready, path])

  const overlay = !ready || fadedFor !== path

  return (
    <>
      <div
        key={path}
        ref={root}
        data-page
        className={`transition-opacity duration-300 ${ready ? 'opacity-100' : 'invisible opacity-0'}`}
      >
        <Suspense fallback={null}>
          {/* A lookup, not a new component: the same page component every time for a route. */}
          {createElement(pageFor(path))}
          <Arrived onArrive={arrive} />
        </Suspense>
      </div>

      {overlay && (
        <div
          role="status"
          aria-label="Loading"
          className={`fixed inset-0 z-[100] overflow-hidden bg-white transition-[opacity,visibility] ${
            ready ? 'invisible opacity-0 duration-500' : `visible opacity-100 duration-200 ${firstLoad ? '' : 'delay-150'}`
          }`}
        >
          <Skeleton />
        </div>
      )}
    </>
  )
}

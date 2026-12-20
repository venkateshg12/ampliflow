/**
 * Same-site links switch pages in place instead of reloading the whole site.
 * A click on any <a> that points to one of our pages is taken over here, so every
 * link in the app (navbar, footer, cards) gets it without changes.
 */
import { useSyncExternalStore } from 'react'
import { setReady } from '../lib/ready'
import { isRoute, prefetch, routeOf } from './routes'

const listeners = new Set<() => void>()
const notify = () => listeners.forEach((l) => l())

/** Where to scroll once the next page is in: a saved position, the top, or null to leave it to a #heading. */
let pendingScroll: number | null = location.hash ? null : 0
export const takePendingScroll = () => {
  const y = pendingScroll
  pendingScroll = null
  return y
}

export function usePath() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => routeOf(location.pathname),
  )
}

export function navigate(href: string) {
  const url = new URL(href, location.href)
  // Remember where we were, for the back button.
  history.replaceState({ ...(history.state ?? {}), scroll: window.scrollY }, '')
  history.pushState({ scroll: 0 }, '', url.pathname + url.search + url.hash)
  pendingScroll = url.hash ? null : 0
  setReady(false)
  notify()
}

function linkFrom(target: EventTarget | null) {
  const a = (target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
  if (!a || a.target === '_blank' || a.hasAttribute('download')) return null
  const url = new URL(a.href, location.href)
  if (url.origin !== location.origin || !isRoute(url.pathname)) return null
  return { a, url }
}

export function startNavigation() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const hit = linkFrom(e.target)
    if (!hit) return
    const { url } = hit
    const same = routeOf(url.pathname) === routeOf(location.pathname)
    // A jump to a heading on the page we are on is the browser's job.
    if (same && url.hash) return
    if (same) {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    e.preventDefault()
    navigate(url.href)
  })

  // Fetch a page's code as soon as the pointer or focus reaches a link to it.
  const warm = (e: Event) => {
    const hit = linkFrom(e.target)
    if (hit) prefetch(routeOf(hit.url.pathname))
  }
  document.addEventListener('pointerover', warm, { passive: true })
  document.addEventListener('focusin', warm)
  document.addEventListener('touchstart', warm, { passive: true })

  window.addEventListener('popstate', (e) => {
    pendingScroll = location.hash ? null : ((e.state as { scroll?: number } | null)?.scroll ?? 0)
    setReady(false)
    notify()
  })
}

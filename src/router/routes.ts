/**
 * Every page is its own chunk. A page's code is fetched the first time it is needed,
 * or earlier: when a link to it is hovered or focused, and in idle time once the
 * current page is showing. By the time someone clicks, it is usually already here.
 */
import { lazy, type ComponentType } from 'react'

type Loader = () => Promise<{ default: ComponentType }>

export const LOADERS: Record<string, Loader> = {
  '/': () => import('../App'),
  '/pricing': () => import('../pages/pricing/PricingPage'),
  '/integrations': () => import('../pages/integrations/IntegrationsPage'),
  '/docs/integrations': () => import('../pages/docs/DocsPage'),
  '/design-1': () => import('../designs/design-1/Preview'),
  '/design-2': () => import('../designs/design-2/Preview'),
}

export type Route = keyof typeof LOADERS

export const PAGES = Object.fromEntries(Object.entries(LOADERS).map(([path, load]) => [path, lazy(load)])) as Record<
  string,
  ComponentType
>

/** '/pricing/' → '/pricing'; anything unknown falls back to the landing page. */
export function routeOf(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return clean in LOADERS ? clean : '/'
}

export const isRoute = (pathname: string) => (pathname.replace(/\/+$/, '') || '/') in LOADERS

const fetched = new Set<string>()
/** Pages whose code has arrived. These render straight away, without suspending. */
const loaded: Record<string, ComponentType> = {}

export function prefetch(route: string) {
  if (fetched.has(route) || !LOADERS[route]) return
  fetched.add(route)
  LOADERS[route]()
    .then((m) => {
      loaded[route] = m.default
    })
    .catch(() => fetched.delete(route))
}

/**
 * The component for a route. Once its code is here we skip React.lazy: a lazy page that
 * suspends is revealed on React's ~300 ms throttle even when its code is already cached.
 */
export const pageFor = (route: string): ComponentType => loaded[route] ?? PAGES[route]

/**
 * Whether the current page has fully arrived: its code, fonts and above-the-fold images.
 * Until then the page stays hidden behind its skeleton, CSS animations inside it are
 * paused (see index.css) and the animation hooks wait, so every intro plays from the
 * start once the page is actually visible.
 */
import { useSyncExternalStore } from 'react'

let ready = false
const listeners = new Set<() => void>()

export function setReady(next: boolean) {
  if (ready === next) return
  ready = next
  document.documentElement.toggleAttribute('data-ready', next)
  listeners.forEach((l) => l())
}

export const isReady = () => ready

export function useReady() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => ready,
    () => false,
  )
}

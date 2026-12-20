/**
 * CSS 3D building blocks for isometric scenes (design-2, the integrations page).
 * Place them inside a floor with [transform-style:preserve-3d] that is rotated by
 * rotateX(var(--rx)) rotateZ(var(--rz)); Billboard reads the same variables to face the camera.
 */
import type { ReactNode } from 'react'

export function Block({
  s: S = 68,
  x,
  y,
  w = 1,
  d = 1,
  h,
  tone,
  up,
  lift = 0,
  delay,
  children,
}: {
  /** One floor cell, px. */
  s?: number
  x: number
  y: number
  w?: number
  d?: number
  h: number
  tone: 'white' | 'blue' | 'ghost' | 'dark'
  up: boolean
  lift?: number
  delay: number
  children?: ReactNode
}) {
  const W = w * S - 10
  const D = d * S - 10
  const faces = {
    white: { top: 'bg-white', south: 'bg-[#e9e9ec]', east: 'bg-[#dcdce1]', north: 'bg-[#f1f1f3]', west: 'bg-[#e3e3e7]' },
    blue: { top: 'bg-blue', south: 'bg-[#2028b0]', east: 'bg-[#1a2196]', north: 'bg-[#3a42e0]', west: 'bg-[#252dc4]' },
    ghost: { top: 'bg-[#f7f7f8]', south: 'bg-[#ededf0]', east: 'bg-[#e6e6ea]', north: 'bg-[#f3f3f5]', west: 'bg-[#eaeaed]' },
    dark: { top: 'bg-[#2a2a2e]', south: 'bg-[#1f1f22]', east: 'bg-[#19191c]', north: 'bg-[#26262a]', west: 'bg-[#1c1c1f]' },
  }[tone]
  const z = up ? lift : -h - 4 // below the floor until it rises
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute rounded-xl bg-ink/30 blur-md transition-opacity duration-700"
        style={{
          left: x * S + 9,
          top: y * S + 13,
          width: W,
          height: D,
          transform: 'translateZ(0.5px)',
          opacity: up ? (lift ? 0.35 : 0.6) : 0,
          transitionDelay: `${delay}ms`,
        }}
      />
      <div
        className="absolute [transform-style:preserve-3d] transition-transform duration-[900ms] ease-out-expo motion-reduce:transition-none"
        style={{
          left: x * S + 5,
          top: y * S + 5,
          width: W,
          height: D,
          transform: `translateZ(${z}px)`,
          transitionDelay: up && lift === 0 ? `${delay}ms` : '0ms',
        }}
      >
        <div
          className={`absolute inset-0 grid place-items-center rounded-[10px] ${faces.top} ring-1 ring-ink/[0.18] shadow-[inset_0_1px_0_rgb(255_255_255/0.9),inset_0_-2px_6px_rgb(23_23_23/0.06)]`}
          style={{ transform: `translateZ(${h}px)` }}
        >
          {children}
        </div>
        <div
          className={`absolute left-0 ${faces.south}`}
          style={{ top: D, width: W, height: h, transformOrigin: 'top', transform: 'rotateX(90deg)' }}
        />
        <div
          className={`absolute left-0 ${faces.north}`}
          style={{ top: -h, width: W, height: h, transformOrigin: 'bottom', transform: 'rotateX(-90deg)' }}
        />
        <div
          className={`absolute top-0 ${faces.east}`}
          style={{ left: W, width: h, height: D, transformOrigin: 'left', transform: 'rotateY(-90deg)' }}
        />
        <div
          className={`absolute top-0 ${faces.west}`}
          style={{ left: -h, width: h, height: D, transformOrigin: 'right', transform: 'rotateY(90deg)' }}
        />
      </div>
    </>
  )
}

/** Stands upright above a floor point, always facing the camera. */
export function Billboard({ x, y, z, children }: { x: number; y: number; z: number; children: ReactNode }) {
  return (
    <div
      className="pointer-events-none absolute left-0 top-0 [transform-style:preserve-3d]"
      style={{
        transform: `translate3d(${x}px, ${y}px, ${z}px) rotateZ(calc(-1 * var(--rz))) rotateX(calc(-1 * var(--rx)))`,
      }}
    >
      <div className="-translate-x-1/2 -translate-y-full">{children}</div>
    </div>
  )
}


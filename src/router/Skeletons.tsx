/**
 * Placeholder layouts shown while a page loads. Each follows the real page's structure
 * closely, so nothing jumps when the page appears in its place.
 */
import type { ReactNode } from 'react'

function Bone({ className = '', dark = false, width }: { className?: string; dark?: boolean; width?: string }) {
  return (
    <div
      style={width ? { width } : undefined}
      className={`animate-shimmer rounded-lg bg-[length:400%_100%] ${
        dark
          ? 'bg-[linear-gradient(90deg,rgb(255_255_255/0.1)_25%,rgb(255_255_255/0.2)_37%,rgb(255_255_255/0.1)_63%)]'
          : 'bg-[linear-gradient(90deg,rgb(23_23_23/0.055)_25%,rgb(23_23_23/0.1)_37%,rgb(23_23_23/0.055)_63%)]'
      } ${className}`}
    />
  )
}

function Nav() {
  return (
    <div className="px-4 pt-4 sm:px-6 sm:pt-5">
      <div className="mx-auto flex h-[3.6rem] max-w-6xl items-center justify-between rounded-2xl border border-ink/[0.18] bg-white px-5">
        <Bone className="h-6 w-28" />
        <div className="hidden gap-6 md:flex">
          {[68, 74, 78, 52].map((w) => (
            <Bone key={w} className="h-3.5" width={`${w}px`} />
          ))}
        </div>
        <div className="flex gap-2">
          <Bone className="hidden h-9 w-20 rounded-xl md:block" />
          <Bone className="h-9 w-20 rounded-xl" />
        </div>
      </div>
    </div>
  )
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh overflow-hidden bg-white" aria-hidden="true">
      <div className="fixed inset-x-0 top-0 z-10">
        <Nav />
      </div>
      {children}
    </div>
  )
}

/** Centred title, paragraph and call to action. */
function Intro({ dark = false, left = false }: { dark?: boolean; left?: boolean }) {
  return (
    <div className={`flex flex-col gap-4 ${left ? 'items-start' : 'items-center'}`}>
      <Bone dark={dark} className="h-7 w-40 rounded-full" />
      <Bone dark={dark} className="h-12 w-[min(36rem,85%)] sm:h-14" />
      <Bone dark={dark} className="h-12 w-[min(28rem,70%)] sm:h-14" />
      <Bone dark={dark} className="mt-2 h-4 w-[min(32rem,80%)]" />
      <Bone dark={dark} className="h-4 w-[min(26rem,65%)]" />
      <Bone dark={dark} className="mt-4 h-12 w-[min(26rem,80%)] rounded-xl" />
    </div>
  )
}

/* ---------- pages ---------- */

export function HomeSkeleton() {
  return (
    <Frame>
      <div className="px-2 pt-2 sm:px-3 sm:pt-3">
        <div className="rounded-[1.75rem] bg-blue/90 px-4 pb-10 pt-36 sm:rounded-[2.25rem] sm:pt-44">
          <Intro dark />
          <div className="mx-auto mt-14 flex w-fit gap-2 rounded-full bg-white/10 p-1.5">
            {[0, 1, 2].map((i) => (
              <Bone key={i} dark className="h-9 w-24 rounded-full sm:w-32" />
            ))}
          </div>
          <div className="mx-auto mt-6 h-[420px] max-w-6xl rounded-3xl bg-white/95 p-4">
            <div className="flex h-full gap-4">
              <div className="hidden w-52 flex-col gap-3 md:flex">
                {Array.from({ length: 7 }, (_, i) => (
                  <Bone key={i} className="h-8" />
                ))}
              </div>
              <div className="grid flex-1 grid-cols-2 gap-3 md:grid-cols-4">
                {[0, 1, 2, 3].map((i) => (
                  <Bone key={i} className="h-24 rounded-2xl" />
                ))}
                <Bone className="col-span-2 h-56 rounded-2xl md:col-span-3" />
                <Bone className="hidden h-56 rounded-2xl md:block" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  )
}

export function PricingSkeleton() {
  return (
    <Frame>
      <div className="px-4 pt-40">
        <Intro />
        <div className="mx-auto mt-10 flex w-fit gap-1 rounded-full bg-ink/[0.04] p-1">
          <Bone className="h-9 w-24 rounded-full" />
          <Bone className="h-9 w-24 rounded-full" />
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col gap-4 rounded-3xl p-7 ring-1 ring-ink/[0.18]">
              <Bone className="h-5 w-24" />
              <Bone className="h-12 w-36" />
              <Bone className="h-4 w-full" />
              <Bone className="h-11 w-full rounded-xl" />
              {Array.from({ length: 6 }, (_, k) => (
                <Bone key={k} className="h-3.5 w-[85%]" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </Frame>
  )
}

export function IntegrationsSkeleton() {
  return (
    <Frame>
      <div className="px-2 pt-2 sm:px-3 sm:pt-3">
        <div className="grid items-center gap-10 rounded-[1.75rem] bg-blue/90 px-6 pb-20 pt-36 sm:rounded-[2.25rem] lg:grid-cols-2 lg:px-24 lg:pt-44">
          <Intro dark left />
          <div className="mx-auto hidden size-80 rounded-full border-2 border-dashed border-white/20 lg:grid lg:place-items-center">
            <Bone dark className="size-24 rounded-3xl" />
          </div>
        </div>
      </div>
      <div className="mx-auto mt-24 max-w-6xl px-4">
        <div className="flex flex-col items-center gap-4">
          <Bone className="h-10 w-80" />
          <Bone className="h-4 w-[min(30rem,80%)]" />
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {[0, 1].map((i) => (
            <div key={i} className="rounded-[1.75rem] p-2 ring-1 ring-ink/[0.18]">
              <Bone className="h-[22rem] rounded-[1.35rem]" />
              <div className="flex gap-4 p-6">
                <Bone className="size-11 shrink-0 rounded-xl" />
                <div className="flex flex-1 flex-col gap-2">
                  <Bone className="h-4 w-28" />
                  <Bone className="h-3.5 w-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  )
}

export function DocsSkeleton() {
  return (
    <Frame>
      <div className="border-b border-ink/[0.2] px-4 pb-14 pt-36 sm:px-6 sm:pt-40">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_25rem]">
          <div className="flex flex-col gap-5">
            <Bone className="h-7 w-48" />
            <Bone className="h-14 w-[min(32rem,90%)]" />
            <Bone className="h-14 w-[min(26rem,75%)]" />
            <Bone className="h-4 w-[min(36rem,95%)]" />
            <Bone className="h-4 w-[min(28rem,80%)]" />
          </div>
          <Bone className="hidden h-64 rounded-3xl lg:block" />
        </div>
      </div>
      <div className="px-4 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <div className="flex flex-col gap-3 pt-14">
            {[100, 96, 70].map((w) => (
              <Bone key={w} className="h-4" width={`${w}%`} />
            ))}
            <Bone className="mt-10 h-8 w-64" />
            <Bone className="mt-2 h-64 rounded-2xl" />
          </div>
          <div className="hidden flex-col gap-4 border-l border-ink/[0.2] pl-8 pt-14 lg:flex">
            <Bone className="h-4 w-32" />
            {Array.from({ length: 10 }, (_, i) => (
              <Bone key={i} className={`h-3.5 ${i === 3 || i === 4 ? 'ml-4 w-32' : 'w-40'}`} />
            ))}
          </div>
        </div>
      </div>
    </Frame>
  )
}

/** The design previews at /design-1 and /design-2. */
export function PreviewSkeleton() {
  return (
    <div className="min-h-dvh bg-white" aria-hidden="true">
      <div className="flex items-center justify-between border-b border-ink/[0.18] px-5 py-3">
        <Bone className="h-4 w-56" />
        <Bone className="h-4 w-40" />
      </div>
      <div className="mx-auto max-w-6xl px-4 pt-24">
        <Intro left />
        <Bone className="mt-14 h-[480px] rounded-3xl" />
      </div>
    </div>
  )
}

import { useState, type ReactNode } from 'react'
import { Check } from '../../components/Icons'

// A small highlighter for the three snippets on the page: strings, object keys and keywords.
const STRING = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/
const KEYWORD = /\b(import|from|function|const|return|POST)\b/

function highlight(line: string): ReactNode[] {
  return line.split(STRING).map((part, i, all) => {
    if (i % 2 === 1) {
      const isKey = /^\s*:/.test(all[i + 1] ?? '')
      return (
        <span key={i} className={isKey ? 'text-white' : 'text-tint/90'}>
          {part}
        </span>
      )
    }
    return part.split(KEYWORD).map((bit, j) =>
      j % 2 === 1 ? (
        <span key={`${i}-${j}`} className="text-[color:color-mix(in_srgb,var(--color-blue)_45%,white)]">
          {bit}
        </span>
      ) : (
        <span key={`${i}-${j}`} className="text-white/55">
          {bit}
        </span>
      ),
    )
  })
}

function CopyIcon(p: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <rect x="8" y="8" width="12" height="12" rx="2.5" />
      <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
    </svg>
  )
}

export default function CodeBlock({ code, lang }: { code: string; lang: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard blocked: nothing to do */
    }
  }
  const lines = code.split('\n')

  return (
    <figure className="my-7 overflow-hidden rounded-2xl bg-ink ring-1 ring-ink shadow-[0_24px_50px_-30px_rgb(23_23_23/0.6)]">
      <figcaption className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
        <span className="flex items-center gap-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </span>
          <span className="ml-2 font-mono text-[11.5px] text-white/45">{lang}</span>
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[12px] font-medium text-white/60 transition-colors hover:bg-white/[0.08] hover:text-white"
        >
          {copied ? <Check className="size-3.5 text-tint" /> : <CopyIcon className="size-3.5" />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </figcaption>
      <pre className="overflow-x-auto py-4 font-mono text-[13px] leading-6">
        <code className="grid min-w-max">
          {lines.map((line, i) => (
            <span key={i} className="flex pr-6 hover:bg-white/[0.03]">
              <span className="w-11 shrink-0 select-none pr-4 text-right text-white/20">{i + 1}</span>
              <span className="whitespace-pre">{line ? highlight(line) : ' '}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}

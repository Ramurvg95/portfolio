'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { CalendarCheck, PhoneIncoming } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

type Line =
  | { kind: 'caller' | 'agent'; text: string }
  | { kind: 'tool'; name: string; result: string }
  | { kind: 'done'; text: string }

/** Turns from a test call replayed through Calldeck's real webhook and engine on the local stack (fictional caller). */
const lines: Line[] = [
  { kind: 'agent', text: 'Thanks for calling Main Street Home Services. I’m an AI assistant. How can I help?' },
  { kind: 'caller', text: 'My water heater is leaking all over the basement floor.' },
  { kind: 'tool', name: 'intake_update', result: 'ask · heater_fuel · gas | electric | not_sure' },
  { kind: 'caller', text: 'It’s gas.' },
  { kind: 'tool', name: 'intake_update', result: 'ask · gas_odor  (safety-relevant)' },
  { kind: 'caller', text: 'No, nothing like that.' },
  { kind: 'tool', name: 'intake_update', result: '3 more questions · complete' },
  { kind: 'tool', name: 'check_availability', result: '3 slots offered' },
  { kind: 'tool', name: 'book_appointment', result: 'booked · Friday, December 18 at 10 AM' },
  { kind: 'done', text: 'Booked · summary sent to the dashboard' },
]

export function CallTrace() {
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce ? lines.length : 1)

  useEffect(() => {
    if (reduce) return
    if (shown >= lines.length) {
      const restart = setTimeout(() => setShown(1), 5200)
      return () => clearTimeout(restart)
    }
    const t = setTimeout(() => setShown((n) => n + 1), shown === 1 ? 1100 : 950)
    return () => clearTimeout(t)
  }, [shown, reduce])

  return (
    <div className="relative">
      <div aria-hidden className="absolute -inset-px rounded-[1.4rem] bg-gradient-to-b from-signal-400/30 via-white/5 to-transparent" />
      <figure className="relative overflow-hidden rounded-[1.35rem] border border-line bg-ink-900/90 shadow-2xl shadow-black/50 backdrop-blur">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-full bg-signal-400/15 text-signal-300">
              <PhoneIncoming className="size-3.5" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-medium">Calldeck AI · call trace</p>
              <p className="font-mono text-[11px] text-fg-subtle">POST /webhooks/vapi</p>
            </div>
          </div>
          <Waveform active={!reduce && shown < lines.length} />
        </div>

        <ol className="flex h-[372px] flex-col justify-end gap-2.5 overflow-hidden px-5 py-5 text-[13px] sm:h-[388px]" aria-label="Replay of a test call">
          {lines.slice(0, shown).map((l, i) => (
            <motion.li
              key={`${i}-${shown > i}`}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <TraceLine line={l} />
            </motion.li>
          ))}
        </ol>

        <figcaption className="border-t border-line px-5 py-3 text-[11px] leading-relaxed text-fg-subtle">
          A test call replayed through the project’s real engine on a local stack (fictional caller).{' '}
          <Link href="/projects/calldeck-ai" className="text-signal-300 underline-offset-2 hover:underline">
            How it works →
          </Link>
        </figcaption>
      </figure>
    </div>
  )
}

function TraceLine({ line }: { line: Line }) {
  if (line.kind === 'tool') {
    return (
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 rounded-lg border border-line bg-white/[0.02] px-3 py-2 font-mono text-[12px]">
        <span className="text-cyan-glow">ƒ {line.name}</span>
        <span className="text-fg-subtle">→</span>
        <span className="text-fg-muted">{line.result}</span>
      </div>
    )
  }
  if (line.kind === 'done') {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-signal-400/30 bg-signal-400/10 px-3 py-2 text-signal-300">
        <CalendarCheck className="size-4" aria-hidden /> {line.text}
      </div>
    )
  }
  const caller = line.kind === 'caller'
  return (
    <div className={`flex ${caller ? 'justify-start' : 'justify-end'}`}>
      <p
        className={`max-w-[85%] rounded-2xl px-3.5 py-2 leading-snug ${
          caller ? 'rounded-bl-sm bg-white/[0.06] text-fg' : 'rounded-br-sm bg-signal-400/12 text-signal-300'
        }`}
      >
        <span className="sr-only">{caller ? 'Caller: ' : 'Assistant: '}</span>
        {line.text}
      </p>
    </div>
  )
}

function Waveform({ active }: { active: boolean }) {
  return (
    <div aria-hidden className="flex h-5 items-center gap-[3px]">
      {[0.5, 0.9, 0.6, 1, 0.7, 0.4, 0.8].map((h, i) => (
        <span
          key={i}
          className={`w-[3px] origin-center rounded-full bg-signal-400 ${active ? 'animate-wave' : ''}`}
          style={{ height: `${h * 100}%`, animationDelay: `${i * 0.12}s`, opacity: active ? 1 : 0.35 }}
        />
      ))}
    </div>
  )
}

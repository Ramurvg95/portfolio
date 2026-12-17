'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { callSteps, flowNodes } from '@/data/calldeck'

const groupLabel: Record<(typeof flowNodes)[number]['group'], string> = {
  edge: 'Voice',
  api: 'API',
  core: 'Domain',
  data: 'Data & alerts',
  client: 'Dashboard',
}

const groups = ['edge', 'api', 'core', 'data', 'client'] as const

/** Step-by-step walkthrough of one call through Calldeck's architecture. */
export function CallFlow() {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const current = callSteps[step]!

  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => {
      if (step >= callSteps.length - 1) setPlaying(false)
      else setStep(step + 1)
    }, 4200)
    return () => clearTimeout(t)
  }, [playing, step])

  const go = (n: number) => {
    setPlaying(false)
    setStep(Math.max(0, Math.min(callSteps.length - 1, n)))
  }

  return (
    <div className="surface overflow-hidden">
      {/* Diagram */}
      <div className="relative border-b border-line p-4 sm:p-6">
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative grid gap-3 sm:grid-cols-5">
          {groups.map((g) => (
            <div key={g} className="rounded-xl border border-dashed border-line-strong/70 p-2.5">
              <p className="mb-2 font-mono text-[10px] tracking-[0.14em] text-fg-subtle uppercase">{groupLabel[g]}</p>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-1">
                {flowNodes
                  .filter((n) => n.group === g)
                  .map((n) => {
                    const lit = current.nodes.includes(n.id)
                    return (
                      <li
                        key={n.id}
                        className={`rounded-lg border px-2.5 py-2 transition-all duration-300 ${
                          lit
                            ? 'border-signal-400/60 bg-signal-400/10 shadow-[0_0_24px_-8px_rgb(63_224_197/0.7)]'
                            : 'border-line bg-ink-850 opacity-55'
                        }`}
                      >
                        <span className="block text-[13px] font-medium">{n.label}</span>
                        <span className="block font-mono text-[10.5px] leading-tight text-fg-subtle">{n.sub}</span>
                        {lit ? <span className="sr-only"> (active in this step)</span> : null}
                      </li>
                    )
                  })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Step detail */}
      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_1.05fr]">
        <div aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <p className="font-mono text-xs text-signal-300">
                Step {step + 1} of {callSteps.length}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{current.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">{current.body}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="min-h-[148px]">
          {current.code ? (
            <figure className="h-full overflow-hidden rounded-xl border border-line bg-ink-950">
              <figcaption className="border-b border-line px-4 py-2 font-mono text-[11px] text-fg-subtle">{current.code.label}</figcaption>
              <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-signal-300">
                <code>{current.code.text}</code>
              </pre>
            </figure>
          ) : (
            <div className="grid h-full place-items-center rounded-xl border border-dashed border-line p-4 text-center text-sm text-fg-subtle">
              Highlighted components above take part in this step.
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3.5 sm:px-7">
        <ol className="flex flex-wrap gap-1.5" aria-label="Steps">
          {callSteps.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Step ${i + 1}: ${s.title}`}
                aria-current={i === step ? 'step' : undefined}
                className={`h-2 rounded-full transition-all ${i === step ? 'w-8 bg-signal-400' : 'w-2 bg-white/20 hover:bg-white/40'}`}
              />
            </li>
          ))}
        </ol>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => go(step - 1)} disabled={step === 0} aria-label="Previous step" className="grid size-9 place-items-center rounded-full text-fg-muted transition hover:bg-white/[0.06] hover:text-fg disabled:opacity-30">
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (step >= callSteps.length - 1) setStep(0)
              setPlaying((p) => !p)
            }}
            aria-label={playing ? 'Pause walkthrough' : 'Play walkthrough'}
            className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-1.5 text-sm text-fg transition hover:border-signal-400/50"
          >
            {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button type="button" onClick={() => go(step + 1)} disabled={step === callSteps.length - 1} aria-label="Next step" className="grid size-9 place-items-center rounded-full text-fg-muted transition hover:bg-white/[0.06] hover:text-fg disabled:opacity-30">
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

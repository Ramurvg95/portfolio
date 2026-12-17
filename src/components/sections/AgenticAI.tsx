'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { agentNodes, capabilities } from '@/data/agentic'
import { Reveal } from '../ui/Reveal'
import { Accent, Section } from '../ui/Section'

const sourceStyle = {
  Stripe: 'border-cyan-glow/30 bg-cyan-glow/10 text-cyan-glow',
  'Calldeck AI': 'border-signal-400/30 bg-signal-400/10 text-signal-300',
  'Resume skills': 'border-line-strong bg-white/[0.04] text-fg-muted',
} as const

export function AgenticAI() {
  const [activeId, setActiveId] = useState(capabilities[0]!.id)
  const active = capabilities.find((c) => c.id === activeId) ?? capabilities[0]!

  return (
    <Section
      id="ai"
      eyebrow="Agentic AI engineering"
      title={
        <>
          Agents with <Accent>structure</Accent>: state, tools, guardrails and evals
        </>
      }
      lead="Pick a capability to see where it sits in an agent system, what it’s for, and where I’ve used it. The diagram is a reference architecture, not a specific employer’s system."
    >
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Reveal className="min-w-0">
          <div role="tablist" aria-label="Agentic AI capabilities" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {capabilities.map((c) => {
              const selected = c.id === activeId
              return (
                <button
                  key={c.id}
                  role="tab"
                  type="button"
                  id={`cap-tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls="cap-panel"
                  onClick={() => setActiveId(c.id)}
                  className={`shrink-0 rounded-xl border px-4 py-2.5 text-left text-sm transition ${
                    selected
                      ? 'border-signal-400/40 bg-signal-400/10 text-fg'
                      : 'border-transparent text-fg-muted hover:border-line hover:bg-white/[0.03] hover:text-fg'
                  }`}
                >
                  {c.title}
                </button>
              )
            })}
          </div>
        </Reveal>

        <Reveal delay={0.05} className="surface min-w-0 overflow-hidden">
          {/* Reference architecture */}
          <div className="relative border-b border-line p-5 sm:p-7">
            <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
            <ol className="relative grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Agent reference architecture">
              {agentNodes.map((n, i) => {
                const lit = active.nodes.includes(n.id)
                return (
                  <li
                    key={n.id}
                    className={`relative rounded-xl border p-3 transition-all duration-300 ${
                      lit
                        ? 'border-signal-400/60 bg-signal-400/[0.09] shadow-[0_0_28px_-6px_rgb(63_224_197/0.55)]'
                        : 'border-line bg-ink-900/70 opacity-60'
                    }`}
                  >
                    <span className="font-mono text-[10px] text-fg-subtle">{String(i + 1).padStart(2, '0')}</span>
                    <p className={`mt-1 text-sm font-medium ${lit ? 'text-fg' : 'text-fg-muted'}`}>{n.label}</p>
                    <p className="font-mono text-[11px] text-fg-subtle">{n.sub}</p>
                    {lit ? <span className="sr-only">(highlighted)</span> : null}
                  </li>
                )
              })}
            </ol>
          </div>

          <div id="cap-panel" role="tabpanel" aria-labelledby={`cap-tab-${active.id}`} className="p-5 sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="text-xl font-semibold tracking-tight">{active.title}</h3>
                <div className="mt-4 grid gap-5 md:grid-cols-2">
                  <div>
                    <p className="text-xs tracking-wide text-fg-subtle uppercase">What it is</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{active.what}</p>
                  </div>
                  <div>
                    <p className="text-xs tracking-wide text-fg-subtle uppercase">Real-world use</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{active.application}</p>
                  </div>
                </div>
                <p className="mt-6 text-xs tracking-wide text-fg-subtle uppercase">Where I’ve applied it</p>
                <ul className="mt-2 space-y-2">
                  {active.evidence.map((e) => (
                    <li key={e.text} className="flex flex-col gap-2 rounded-xl border border-line bg-white/[0.02] p-3.5 sm:flex-row sm:items-start">
                      <span className={`w-fit shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${sourceStyle[e.source]}`}>
                        {e.source}
                      </span>
                      <span className="text-sm leading-relaxed text-fg-muted">{e.text}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

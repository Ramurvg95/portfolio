'use client'

import { useState } from 'react'
import { architectures, concepts } from '@/data/architectures'
import { LaneDiagram } from '../diagrams/LaneDiagram'
import { Reveal } from '../ui/Reveal'
import { Accent, Section } from '../ui/Section'

export function CloudArchitecture() {
  const [tab, setTab] = useState(architectures[0]!.id)
  const arch = architectures.find((a) => a.id === tab) ?? architectures[0]!

  return (
    <Section
      id="architecture"
      eyebrow="Cloud & system architecture"
      title={
        <>
          Systems designed for <Accent>failure</Accent>, cost and change
        </>
      }
      lead="One real deployment and two patterns from my work. The real one is labelled as real; the patterns show how I put the technologies on my resume together."
    >
      <Reveal className="surface min-w-0 p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="tablist" aria-label="Architectures" className="flex max-w-full min-w-0 gap-1 overflow-x-auto rounded-full border border-line bg-ink-900 p-1">
            {architectures.map((a) => (
              <button
                key={a.id}
                role="tab"
                type="button"
                id={`arch-tab-${a.id}`}
                aria-selected={a.id === tab}
                aria-controls={`arch-panel`}
                onClick={() => setTab(a.id)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-sm transition ${
                  a.id === tab ? 'bg-white/[0.09] text-fg' : 'text-fg-muted hover:text-fg'
                }`}
              >
                {a.tab}
              </button>
            ))}
          </div>
          <span
            className={`w-fit rounded-full border px-2.5 py-0.5 text-xs font-medium ${
              arch.kind === 'real'
                ? 'border-signal-400/30 bg-signal-400/10 text-signal-300'
                : 'border-line-strong bg-white/[0.04] text-fg-muted'
            }`}
          >
            {arch.kind === 'real' ? 'Deployed · from the repository' : 'Pattern · from resume experience'}
          </span>
        </div>

        <div id="arch-panel" role="tabpanel" aria-labelledby={`arch-tab-${arch.id}`} className="mt-6">
          <h3 className="text-lg font-semibold tracking-tight">{arch.title}</h3>
          <p className="mt-1 mb-5 text-sm text-fg-muted">{arch.caption}</p>
          <LaneDiagram key={arch.id} arch={arch} />
        </div>
      </Reveal>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {concepts.map((c, i) => (
          <Reveal as="li" key={c.title} delay={i * 0.03} className="surface surface-hover p-5">
            <h3 className="text-sm font-medium">{c.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{c.body}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}

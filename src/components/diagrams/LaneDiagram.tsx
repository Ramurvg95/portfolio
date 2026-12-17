'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, MousePointerClick } from 'lucide-react'
import { Fragment, useState } from 'react'
import type { Architecture } from '@/data/architectures'

/**
 * An interactive left-to-right architecture diagram. Lanes become rows on small screens.
 * Nodes are buttons; the selected node's detail is shown below and announced to screen readers.
 */
export function LaneDiagram({ arch }: { arch: Architecture }) {
  const first = arch.lanes[0]?.nodes[0]?.id ?? ''
  const [selected, setSelected] = useState(first)
  const node = arch.lanes.flatMap((l) => l.nodes).find((n) => n.id === selected)

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl border border-line bg-ink-900/60 p-4 sm:p-6">
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative flex flex-col gap-3 lg:flex-row lg:items-stretch">
          {arch.lanes.map((lane, i) => (
            <Fragment key={lane.title}>
              {i > 0 ? (
                <div aria-hidden className="flex items-center justify-center text-fg-subtle">
                  <ArrowDown className="size-4 lg:hidden" />
                  <ArrowRight className="hidden size-4 lg:block" />
                </div>
              ) : null}
              <div className="flex-1 rounded-xl border border-dashed border-line-strong/70 p-3">
                <p className="mb-2.5 font-mono text-[10px] tracking-[0.14em] text-fg-subtle uppercase">{lane.title}</p>
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                  {lane.nodes.map((n) => {
                    const isSel = n.id === selected
                    return (
                      <li key={n.id}>
                        <button
                          type="button"
                          onClick={() => setSelected(n.id)}
                          aria-pressed={isSel}
                          className={`w-full rounded-lg border px-3 py-2.5 text-left transition ${
                            isSel
                              ? 'border-signal-400/60 bg-signal-400/10 shadow-[0_0_24px_-8px_rgb(63_224_197/0.6)]'
                              : 'border-line bg-ink-850 hover:border-line-strong hover:bg-ink-800'
                          }`}
                        >
                          <span className={`block text-sm font-medium ${isSel ? 'text-fg' : 'text-fg/90'}`}>{n.label}</span>
                          {n.sub ? <span className="block font-mono text-[11px] text-fg-subtle">{n.sub}</span> : null}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Fragment>
          ))}
        </div>
      </div>

      <div className="mt-4 min-h-[92px] rounded-2xl border border-line bg-white/[0.02] p-5" aria-live="polite">
        <AnimatePresence mode="wait">
          {node ? (
            <motion.div key={node.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <p className="text-sm font-medium">{node.label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{node.detail}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-xs text-fg-subtle">
        <MousePointerClick className="size-3.5" aria-hidden /> Select any component to see its role.
      </p>
    </div>
  )
}

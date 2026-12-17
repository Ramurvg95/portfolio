'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, MapPin } from 'lucide-react'
import { useId, useState } from 'react'
import { experience, type Role } from '@/data/experience'
import { Reveal } from '../ui/Reveal'
import { Accent, Section } from '../ui/Section'

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          Five years across <Accent>fintech</Accent> and enterprise platforms
        </>
      }
      lead="Three roles, each building on the last: data and workflow platforms, then developer platforms, now agentic AI."
    >
      <ol className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-px before:bg-gradient-to-b before:from-signal-400/60 before:via-line-strong before:to-transparent sm:before:left-[15px]">
        {experience.map((role, i) => (
          <Reveal as="li" key={role.company} delay={i * 0.05} className="relative pl-10 sm:pl-14">
            <span
              aria-hidden
              className={`absolute top-6 left-[5px] size-[13px] rounded-full border-2 sm:left-[9px] ${
                i === 0 ? 'border-signal-400 bg-signal-400/30 shadow-[0_0_16px_rgb(63_224_197/0.7)]' : 'border-line-strong bg-ink-900'
              }`}
            />
            <RoleCard role={role} current={i === 0} />
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

function RoleCard({ role, current }: { role: Role; current: boolean }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  return (
    <article className="surface p-6 sm:p-8">
      <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div>
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {role.company}
            {current ? (
              <span className="ml-3 rounded-full border border-signal-400/30 bg-signal-400/10 px-2 py-0.5 align-middle text-xs font-medium text-signal-300">
                Current
              </span>
            ) : null}
          </h3>
          <p className="mt-1 text-fg-muted">{role.title}</p>
        </div>
        <div className="text-right text-sm text-fg-muted max-sm:text-left">
          <p className="font-mono text-fg">{role.period}</p>
          <p className="mt-1 flex items-center gap-1 sm:justify-end">
            <MapPin className="size-3.5" aria-hidden /> {role.location}
          </p>
        </div>
      </header>

      <p className="mt-5 text-sm text-signal-300">{role.focus}</p>

      <ul className={`mt-4 grid gap-3 ${role.highlights.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        {role.highlights.map((h) => (
          <li key={h.text} className="rounded-xl border border-line bg-white/[0.02] p-4">
            {h.metric ? <p className="font-display text-3xl text-fg">{h.metric}</p> : null}
            <p className="mt-1 text-sm leading-relaxed text-fg-muted">{h.text}</p>
          </li>
        ))}
      </ul>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.ul
            id={panelId}
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            {role.details.map((d) => (
              <li key={d} className="relative mt-3 pl-5 text-sm leading-relaxed text-fg-muted first:mt-5">
                <span aria-hidden className="absolute top-2 left-0 size-1.5 rounded-full bg-signal-500/70" />
                {d}
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>

      <footer className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <ul className="flex flex-wrap gap-1.5" aria-label={`${role.company} technologies`}>
          {role.stack.map((s) => (
            <li key={s} className="chip !text-xs">
              {s}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm text-fg-muted transition hover:bg-white/[0.05] hover:text-fg"
        >
          {open ? 'Show less' : 'All responsibilities'}
          <ChevronDown className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>
      </footer>
    </article>
  )
}

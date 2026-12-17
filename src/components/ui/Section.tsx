import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className = '',
}: {
  id: string
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 max-w-3xl sm:mb-16">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`} className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            {title}
          </h2>
          {lead ? <p className="mt-5 text-lg leading-relaxed text-fg-muted text-pretty">{lead}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

/** An accent word in the display serif, used inside headings. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="font-display font-normal italic text-signal-300">{children}</span>
}

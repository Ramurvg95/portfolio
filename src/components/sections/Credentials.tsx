import { Award, GraduationCap } from 'lucide-react'
import { certifications, education } from '@/data/profile'
import { Reveal } from '../ui/Reveal'
import { Accent, Section } from '../ui/Section'

export function Credentials() {
  return (
    <Section
      id="credentials"
      eyebrow="Certifications & education"
      title={
        <>
          Credentials
          <Accent> & education</Accent>
        </>
      }
    >
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <ul className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {certifications.map((c, i) => (
            <Reveal as="li" key={c.name} delay={i * 0.05} className="surface surface-hover flex items-start gap-4 p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-gradient-to-br from-signal-400/15 to-transparent text-signal-300">
                <Award className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-medium leading-snug">{c.name}</h3>
                <p className="mt-1 text-sm text-fg-subtle">Certification</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={0.1} className="surface relative overflow-hidden p-7">
          <div aria-hidden className="absolute -top-20 -right-16 size-56 rounded-full bg-cyan-glow/10 blur-3xl" />
          <GraduationCap className="size-7 text-cyan-glow" aria-hidden />
          <h3 className="mt-6 text-xl font-semibold leading-snug tracking-tight">{education.degree}</h3>
          <p className="mt-2 text-fg-muted">{education.school}</p>
        </Reveal>
      </div>
    </Section>
  )
}

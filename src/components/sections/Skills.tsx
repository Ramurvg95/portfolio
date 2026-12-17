import { Cloud, Code2, Database, FlaskConical, LayoutTemplate, Network, Server, Sparkles, Users } from 'lucide-react'
import { skillGroups, type SkillGroup } from '@/data/skills'
import { Reveal } from '../ui/Reveal'
import { Accent, Section } from '../ui/Section'

const icons: Record<SkillGroup['icon'], typeof Code2> = {
  code: Code2,
  server: Server,
  layout: LayoutTemplate,
  sparkles: Sparkles,
  database: Database,
  cloud: Cloud,
  network: Network,
  flask: FlaskConical,
  users: Users,
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title={
        <>
          The <Accent>toolkit</Accent>, grouped by what it’s for
        </>
      }
      lead="Grouped as on my resume. No percentage bars: the experience and project sections show how each one was used."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon]
          return (
            <Reveal
              as="li"
              key={g.id}
              delay={(i % 3) * 0.05}
              className={`surface surface-hover p-6 ${g.span === 'wide' ? 'lg:col-span-2' : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg border border-line bg-white/[0.03] text-signal-400">
                  <Icon className="size-[18px]" aria-hidden />
                </span>
                <h3 className="font-medium">{g.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={g.title}>
                {g.items.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </ul>
    </Section>
  )
}

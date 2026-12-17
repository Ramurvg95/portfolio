import { ArrowUpRight, FileText, ShieldAlert, Workflow } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { calldeck, calldeckStats, features } from '@/data/calldeck'
import { GithubIcon } from '../ui/BrandIcons'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { Accent, Section } from '../ui/Section'
import { StatusBadge } from '../ui/StatusBadge'

export function FeaturedProject() {
  const live = features.filter((f) => f.status === 'live').length
  const progress = features.filter((f) => f.status === 'progress').length
  const planned = features.filter((f) => f.status === 'planned').length

  return (
    <Section
      id="projects"
      eyebrow="Featured project"
      title={
        <>
          Calldeck AI: a voice agent that <Accent>doesn’t improvise</Accent> where it matters
        </>
      }
      lead={calldeck.oneLiner}
    >
      {/* Bento grid */}
      <div className="grid auto-rows-auto gap-4 md:grid-cols-6">
        <Reveal className="surface group relative overflow-hidden md:col-span-4 md:row-span-2">
          <Link href={`/projects/${calldeck.slug}`} className="block h-full p-6 sm:p-8" aria-label="Read the Calldeck AI case study">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status="live" />
              <span className="chip !text-xs">{calldeck.status}</span>
            </div>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight">Owner dashboard, real data from the real engine</h3>
            <p className="mt-2 max-w-lg text-sm text-fg-muted">
              Six test calls driven through the production webhook and tools on a local stack: two bookings, two
              callbacks and two safety escalations, exactly as the code recorded them.
            </p>
            <div className="relative mt-6 overflow-hidden rounded-xl border border-line">
              <Image
                src="/projects/calldeck/overview.webp"
                alt="Calldeck dashboard overview with calls, bookings and safety escalations"
                width={1600}
                height={1000}
                sizes="(min-width: 768px) 60vw, 100vw"
                className="w-full transition duration-500 group-hover:scale-[1.015]"
                priority
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
            </div>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-signal-300">
              Read the case study <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </span>
          </Link>
        </Reveal>

        <Reveal delay={0.05} className="surface p-6 md:col-span-2">
          <p className="eyebrow !text-fg-subtle">By the numbers</p>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5">
            {calldeckStats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-3xl">{s.value}</span>
                  <span className="text-xs text-fg-muted">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="surface p-6 md:col-span-2">
          <p className="eyebrow !text-fg-subtle">Honest status</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center justify-between"><StatusBadge status="live" /><span className="font-mono text-fg">{live}</span></li>
            <li className="flex items-center justify-between"><StatusBadge status="progress" /><span className="font-mono text-fg">{progress}</span></li>
            <li className="flex items-center justify-between"><StatusBadge status="planned" /><span className="font-mono text-fg">{planned}</span></li>
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-fg-subtle">
            Most open items are real-world checks: a real call, a carrier approval, a Google project.
          </p>
        </Reveal>

        {[
          { icon: ShieldAlert, title: 'Safety in code', body: '7 reviewed life-safety rules end the call with a fixed script. The prompt can’t override them.' },
          { icon: Workflow, title: 'Intake as data', body: 'Each trade is a versioned JSON definition run by one deterministic engine.' },
          { icon: FileText, title: '17 written decisions', body: 'Every ADR lists what was rejected and why: DynamoDB over Postgres, Lambda over Fargate.' },
        ].map((c, i) => (
          <Reveal key={c.title} delay={0.05 * i} className="surface surface-hover p-6 md:col-span-2">
            <c.icon className="size-5 text-signal-400" aria-hidden />
            <h3 className="mt-4 font-medium">{c.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">{c.body}</p>
          </Reveal>
        ))}

        <Reveal className="surface flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center md:col-span-6">
          <div>
            <p className="font-medium">C# / .NET 10 · React 19 · DynamoDB · AWS Lambda · Vapi</p>
            <p className="mt-1 text-sm text-fg-muted">
              Built in C# and .NET rather than my day-to-day Python. The same build runs on Kestrel locally and on AWS
              Lambda in the pilot.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={`/projects/${calldeck.slug}`}>Case study</Button>
            <Button href={calldeck.repo} variant="secondary" external>
              <GithubIcon /> Source
            </Button>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-10 rounded-2xl border border-dashed border-line-strong p-6 text-sm leading-relaxed text-fg-muted">
        <p className="font-medium text-fg">More projects</p>
        <p className="mt-1">
          Calldeck is my main independent project. Professional work at Stripe, PayPal and Meta is covered under{' '}
          <Link href="/#experience" className="text-signal-300 underline-offset-2 hover:underline">
            Experience
          </Link>
          , and other public code is on{' '}
          <a href="https://github.com/Ramurvg95" target="_blank" rel="noopener noreferrer" className="text-signal-300 underline-offset-2 hover:underline">
            GitHub
          </a>
          .
        </p>
      </Reveal>
    </Section>
  )
}

import { ArrowLeft, ArrowUpRight, Check, ExternalLink, FileCode2, Lock, X } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { CallFlow } from '@/components/diagrams/CallFlow'
import { Gallery } from '@/components/diagrams/Gallery'
import { LaneDiagram } from '@/components/diagrams/LaneDiagram'
import { GithubIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { calldeckAws } from '@/data/architectures'
import {
  apiSurface,
  calldeck,
  calldeckStats,
  challenges,
  dataModel,
  decisions,
  features,
  problem,
  roadmap,
  screenshots,
  security,
  solution,
  stack,
  testing,
} from '@/data/calldeck'

const caseImage = '/og/calldeck-ai.png'

export const metadata: Metadata = {
  title: 'Calldeck AI case study',
  description:
    'How Calldeck AI works: a voice agent for local businesses built with .NET 10, React, DynamoDB and AWS Lambda, with safety enforced in code, 1,852 tests and 17 architecture decision records.',
  alternates: { canonical: `/projects/${calldeck.slug}/` },
  openGraph: {
    type: 'article',
    title: 'Calldeck AI case study · Ram Venkatesh',
    description:
      'An AI phone receptionist for local businesses: .NET 10, React, DynamoDB and AWS Lambda, with safety enforced in code and 1,852 tests.',
    url: `/projects/${calldeck.slug}/`,
    images: [{ url: caseImage, width: 1200, height: 630, alt: 'Calldeck AI case study: an AI phone receptionist for local businesses, on AWS.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Calldeck AI case study · Ram Venkatesh',
    description: 'An AI phone receptionist for local businesses, built on AWS with safety enforced in code.',
    images: [caseImage],
  },
}

const toc = [
  ['problem', 'Problem & solution'],
  ['walkthrough', 'How a call works'],
  ['status', 'What’s built'],
  ['ai', 'AI integration'],
  ['decisions', 'Decisions'],
  ['challenges', 'Challenges'],
  ['data', 'Data & API'],
  ['security', 'Security'],
  ['testing', 'Testing'],
  ['deployment', 'Deployment'],
  ['screens', 'Screenshots'],
  ['roadmap', 'Roadmap'],
] as const

export default function CalldeckCaseStudy() {
  return (
    <article className="relative">
      {/* Header */}
      <header className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="grid-bg absolute inset-0" />
          <div className="absolute -top-32 left-1/3 h-[420px] w-[620px] rounded-full bg-signal-500/[0.13] blur-[120px]" />
        </div>
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Link href="/#projects" className="inline-flex items-center gap-1.5 text-sm text-fg-muted transition hover:text-fg">
            <ArrowLeft className="size-4" aria-hidden /> All projects
          </Link>
          <p className="eyebrow mt-8">Case study · independent project</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            {calldeck.name}: <span className="font-display font-normal italic text-gradient">an AI phone receptionist for local businesses</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-fg-muted text-pretty">{calldeck.oneLiner}</p>

          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm">
            <Meta label="Role">{calldeck.role}</Meta>
            <Meta label="Timeline">{calldeck.period}</Meta>
            <Meta label="Status">{calldeck.status}</Meta>
          </dl>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={calldeck.repo} external>
              <GithubIcon /> View source
            </Button>
            <Button href={calldeck.website} variant="secondary" external>
              calldeckai.com <ExternalLink className="size-3.5" aria-hidden />
            </Button>
          </div>

          <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
            {calldeckStats.map((s) => (
              <li key={s.label} className="bg-ink-900 p-5">
                <p className="font-display text-3xl">{s.value}</p>
                <p className="mt-1 text-sm text-fg">{s.label}</p>
                <p className="mt-0.5 text-xs text-fg-subtle">{s.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:grid lg:grid-cols-[180px_1fr] lg:gap-14">
        {/* Table of contents */}
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-24 space-y-1 border-l border-line text-sm">
            {toc.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="-ml-px block border-l border-transparent py-1 pl-4 text-fg-subtle transition hover:border-signal-400 hover:text-fg">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-24 pb-28">
          <Block id="problem" eyebrow="01 · Problem & solution" title="Missed calls are missed revenue, and some calls are emergencies">
            <div className="grid gap-4 md:grid-cols-2">
              <Card title={problem.title} tone="muted">
                <List items={problem.points} />
              </Card>
              <Card title={solution.title} tone="accent">
                <List items={solution.points} />
              </Card>
            </div>
          </Block>

          <Block
            id="walkthrough"
            eyebrow="02 · Architecture"
            title="Follow one call through the system"
            lead="A modular monolith: Api, Application, Domain and Infrastructure projects, with the dependency rule enforced by tests. Step through a call, or press play. JSON shown is real output from the engine on a local stack."
          >
            <CallFlow />
          </Block>

          <Block id="status" eyebrow="03 · Status" title="What’s implemented, in progress and planned" lead="Taken from the project’s OpenSpec task lists. ‘In progress’ usually means the code and tests are done and a real-world check remains (a real call, a carrier approval, a Google project).">
            <ul className="grid gap-3 md:grid-cols-2">
              {features.map((f) => (
                <li key={f.title} className="surface flex flex-col gap-2 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-medium">{f.title}</h3>
                    <StatusBadge status={f.status} />
                  </div>
                  <p className="text-sm leading-relaxed text-fg-muted">{f.detail}</p>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="ai" eyebrow="04 · AI integration" title="The LLM talks; the backend decides" lead="The model (gpt-4o-mini through Vapi, Deepgram Nova-3 for speech) never owns a business rule. It must call a tool for every question and action, and the tools validate everything it sends.">
            <div className="grid gap-4 md:grid-cols-3">
              <Card title="Per-call assistant">
                <p>
                  Built on each <Code>assistant-request</Code> from the tenant’s settings: prompt, enabled trades, and
                  only the tools that business type may use. The assistant JSON is validated against Vapi’s published
                  schema in tests.
                </p>
              </Card>
              <Card title="Grounded answers">
                <p>
                  Free-text answers must appear in the caller’s words, placeholder names are rejected, and spoken digits
                  and “no” are interpreted by code. Choice answers the caller already named are recorded without asking
                  again.
                </p>
              </Card>
              <Card title="Measured, not guessed">
                <p>
                  Per-turn timing from Vapi’s metrics is stored on each call. Real calls cost <strong className="text-fg">$0.063 a minute</strong>{' '}
                  (6 calls, range $0.060–0.071), mostly platform and transcription; the model itself was $0.0002 of an
                  83-second call.
                </p>
              </Card>
            </div>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[560px] text-left text-sm">
                <caption className="sr-only">Tools available to the assistant</caption>
                <thead className="bg-white/[0.03] text-xs text-fg-subtle uppercase">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-medium">Business type</th>
                    <th scope="col" className="px-4 py-3 font-medium">Tools</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  <tr>
                    <td className="px-4 py-3 text-fg">Home services</td>
                    <td className="px-4 py-3 font-mono text-xs text-signal-300">intake_update · check_availability · book_appointment · capture_lead · transfer_to_person</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-fg">Restaurants</td>
                    <td className="px-4 py-3 font-mono text-xs text-signal-300">search_menu · add_item · change_item · remove_item · review_order · place_order · transfer_to_person</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Block>

          <Block id="decisions" eyebrow="05 · Technical decisions" title="Trade-offs, written down" lead="17 architecture decision records, each with the alternatives rejected. Eight that shaped the system:">
            <ul className="grid gap-4 md:grid-cols-2">
              {decisions.map((d) => (
                <li key={d.adr} className="surface p-5">
                  <p className="font-mono text-xs text-fg-subtle">ADR {d.adr}</p>
                  <h3 className="mt-1 font-medium">{d.title}</h3>
                  <p className="mt-3 flex gap-2 text-sm leading-relaxed text-fg-muted">
                    <Check className="mt-0.5 size-4 shrink-0 text-signal-400" aria-label="Chosen" />
                    <span>{d.choice}</span>
                  </p>
                  <p className="mt-2 flex gap-2 text-sm leading-relaxed text-fg-subtle">
                    <X className="mt-0.5 size-4 shrink-0 text-rose-glow/80" aria-label="Rejected" />
                    <span>{d.rejected}</span>
                  </p>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="challenges" eyebrow="06 · Engineering challenges" title="Problems real calls exposed, and how they were fixed">
            <ol className="grid gap-4 md:grid-cols-2">
              {challenges.map((c, i) => (
                <li key={c.title} className="surface p-6">
                  <span className="font-display text-3xl text-signal-300/80">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-2 font-medium">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{c.body}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="data" eyebrow="07 · Database & API design" title="One table, thirteen access patterns, one guard" lead="DynamoDB single-table design with access patterns AP1–AP13 planned up front. All tenant data goes through a guarded table that rejects any key outside the current tenant before the request leaves the process.">
            <div className="grid gap-4 xl:grid-cols-2">
              <div className="overflow-x-auto rounded-2xl border border-line">
                <table className="w-full min-w-[460px] text-left text-sm">
                  <caption className="px-4 pt-4 text-left text-sm font-medium text-fg">Key design</caption>
                  <thead className="text-xs text-fg-subtle uppercase">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-medium">Key</th>
                      <th scope="col" className="px-4 py-3 font-medium">Holds</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {dataModel.map((r) => (
                      <tr key={r.key}>
                        <td className="px-4 py-3 align-top font-mono text-xs whitespace-nowrap text-signal-300">{r.key}</td>
                        <td className="px-4 py-3 text-fg-muted">{r.what}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="overflow-x-auto rounded-2xl border border-line">
                <table className="w-full min-w-[460px] text-left text-sm">
                  <caption className="px-4 pt-4 text-left text-sm font-medium text-fg">API surface (ASP.NET Core minimal APIs, OpenAPI in development)</caption>
                  <thead className="text-xs text-fg-subtle uppercase">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-medium">Endpoint</th>
                      <th scope="col" className="px-4 py-3 font-medium">Auth</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {apiSurface.map((r) => (
                      <tr key={r.method + r.path}>
                        <td className="px-4 py-3 align-top">
                          <span className="mr-2 rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-cyan-glow">{r.method}</span>
                          <span className="font-mono text-xs text-fg">{r.path}</span>
                          <p className="mt-1 text-xs text-fg-subtle">{r.desc}</p>
                        </td>
                        <td className="px-4 py-3 align-top text-xs whitespace-nowrap text-fg-muted">{r.auth}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Block>

          <Block id="security" eyebrow="08 · Security" title="Multi-tenant by construction">
            <ul className="grid gap-3 md:grid-cols-2">
              {security.map((s) => (
                <li key={s} className="flex gap-3 rounded-xl border border-line bg-white/[0.02] p-4 text-sm leading-relaxed text-fg-muted">
                  <Lock className="mt-0.5 size-4 shrink-0 text-signal-400" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </Block>

          <Block id="testing" eyebrow="09 · Testing" title="1,852 .NET tests and 272 web tests, all offline" lead="No automated test calls Vapi or AWS. Every change ends with the same gate: build with warnings as errors, the full .NET suite, web lint, Vitest, the production build and a secret scan of the bundle.">
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {testing.map((t) => (
                <li key={t.label} className="surface p-5">
                  <p className="font-mono text-xs text-signal-300">{t.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t.text}</p>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="deployment" eyebrow="10 · Deployment" title="Serverless pilot, defined in CDK" lead="Hosting is staged: local at $0, then this AWS pilot, then a re-evaluation on measured traffic. Select a component to see why it’s there.">
            <LaneDiagram arch={calldeckAws} />
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {stack.map((s) => (
                <div key={s.group} className="rounded-xl border border-line p-4">
                  <p className="text-xs text-fg-subtle uppercase">{s.group}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {s.items.map((i) => (
                      <li key={i} className="chip !text-xs">
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Block>

          <Block id="screens" eyebrow="11 · Screenshots" title="The owner dashboard" lead="Captured from the real app running locally against DynamoDB Local, with six test calls driven through the real webhook and tools. Callers and numbers are fictional. The dashboard still uses the project’s working name, Dispatch AI.">
            <Gallery shots={screenshots} />
          </Block>

          <Block id="roadmap" eyebrow="12 · Roadmap" title="What’s next">
            <ol className="grid gap-4 md:grid-cols-3">
              {roadmap.map((r) => (
                <li key={r.when} className="surface p-6">
                  <p className="font-display text-2xl text-signal-300">{r.when}</p>
                  <List items={r.items} />
                </li>
              ))}
            </ol>
          </Block>

          <Reveal className="surface flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <FileCode2 className="mt-1 size-6 text-signal-400" aria-hidden />
              <div>
                <p className="font-medium">Read the code, ADRs and specs</p>
                <p className="mt-1 text-sm text-fg-muted">
                  Start with <Code>docs/architecture.md</Code>, then <Code>docs/adr/</Code> and{' '}
                  <Code>openspec/changes/</Code>.
                </p>
              </div>
            </div>
            <Button href={calldeck.repo} external>
              Open repository <ArrowUpRight className="size-4" aria-hidden />
            </Button>
          </Reveal>
        </div>
      </div>
    </article>
  )
}

function Block({ id, eyebrow, title, lead, children }: { id: string; eyebrow: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24">
      <Reveal className="mb-8 max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={`${id}-h`} className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
        {lead ? <p className="mt-4 leading-relaxed text-fg-muted text-pretty">{lead}</p> : null}
      </Reveal>
      <Reveal delay={0.05}>{children}</Reveal>
    </section>
  )
}

function Card({ title, children, tone = 'default' }: { title: string; children: ReactNode; tone?: 'default' | 'muted' | 'accent' }) {
  const toneCls =
    tone === 'accent' ? 'border-signal-400/25 bg-signal-400/[0.04]' : tone === 'muted' ? 'bg-white/[0.015]' : ''
  return (
    <div className={`surface p-6 text-sm leading-relaxed text-fg-muted ${toneCls}`}>
      <h3 className="mb-3 text-base font-medium text-fg">{title}</h3>
      {children}
    </div>
  )
}

function List({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((p) => (
        <li key={p} className="relative pl-5 text-sm leading-relaxed text-fg-muted">
          <span aria-hidden className="absolute top-2 left-0 size-1.5 rounded-full bg-signal-500/80" />
          {p}
        </li>
      ))}
    </ul>
  )
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-fg-subtle">{label}</dt>
      <dd className="mt-1 text-fg">{children}</dd>
    </div>
  )
}

function Code({ children }: { children: ReactNode }) {
  return <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.85em] text-fg">{children}</code>
}

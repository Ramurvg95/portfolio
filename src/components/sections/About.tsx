import { Bot, Cloud, Layers, ShieldCheck } from 'lucide-react'
import { Accent, Section } from '../ui/Section'
import { Reveal } from '../ui/Reveal'

const pillars = [
  {
    icon: Layers,
    title: 'Full stack, end to end',
    body: 'FastAPI and Django services, React and TypeScript front ends, PostgreSQL and Redis underneath. I own features from schema to UI.',
  },
  {
    icon: Bot,
    title: 'Agentic AI that ships',
    body: 'LangGraph and LangChain orchestration, MCP tools, RAG and evaluation pipelines, with the guardrails and human approval steps production needs.',
  },
  {
    icon: Cloud,
    title: 'Cloud-native delivery',
    body: 'AWS and GCP, Docker and Kubernetes, Terraform and CI/CD. Event-driven systems with SQS, Kafka and Temporal that recover from failure.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliability by default',
    body: 'Automated tests at every layer, OAuth 2.0 / JWT / RBAC, and observability with Prometheus, Grafana and OpenTelemetry.',
  },
]

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          From data pipelines to <Accent>agentic</Accent> systems
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-lg leading-relaxed text-fg-muted text-pretty">
          <p>
            I started at <span className="text-fg">Meta</span>, building Python services, ETL pipelines and workflow
            dashboards on private cloud infrastructure. At <span className="text-fg">PayPal</span> I built the internal
            platform side: self-service apps for deployments and provisioning, async workflows on Celery and Kafka, and
            infrastructure automation with Terraform on GCP.
          </p>
          <p>
            Today at <span className="text-fg">Stripe</span> I work on agentic AI for payment integrations: FastAPI and
            LangGraph services, multi-agent orchestration, MCP tools and automated agent evaluation, running on AWS EKS
            with event-driven pipelines.
          </p>
          <p>
            Outside work I’m building <span className="text-fg">Calldeck AI</span>, a voice agent for local businesses.
            It’s where I show how I make decisions: written trade-offs, tests first, and an honest status for every
            feature.
          </p>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.06} className="surface surface-hover p-5">
              <p.icon className="size-5 text-signal-400" aria-hidden />
              <h3 className="mt-4 font-medium">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}

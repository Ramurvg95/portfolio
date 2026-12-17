/**
 * Architecture diagrams for the Cloud & System Architecture section.
 * - "calldeck-aws" is the real deployment defined in the Calldeck repository (infra/, docs/aws-pilot.md).
 * - The other two are patterns drawn only from technologies and responsibilities named on the resume; they are
 *   labelled as patterns, not as diagrams of an employer's systems.
 */

export interface DiagramNode {
  id: string
  label: string
  sub?: string
  detail: string
}

export interface Lane {
  title: string
  nodes: DiagramNode[]
}

export interface Architecture {
  id: string
  tab: string
  kind: 'real' | 'pattern'
  title: string
  caption: string
  lanes: Lane[]
}

export const calldeckAws: Architecture = {
  id: 'calldeck-aws',
  tab: 'Calldeck on AWS',
  kind: 'real',
  title: 'Calldeck AI pilot · us-east-2',
  caption: 'One CloudFormation stack defined in AWS CDK (C#). About $0–3 a month at pilot volume: nothing is always-on.',
  lanes: [
    {
      title: 'Clients',
      nodes: [
        { id: 'caller', label: 'Caller → Vapi', sub: 'STT · LLM · TTS', detail: 'Vapi handles speech and the phone number. It sends every webhook (assistant request, tool calls, end-of-call report) to one HTTPS endpoint with a shared-secret header.' },
        { id: 'owner', label: 'Business owner', sub: 'browser', detail: 'Uses the React dashboard to review calls, manage settings, menus, orders and team members.' },
      ],
    },
    {
      title: 'Edge',
      nodes: [
        { id: 'apigw', label: 'API Gateway', sub: 'HTTP API', detail: 'Validates Cognito JWTs on /api/* before the function runs. The webhook route is authenticated by the application using the shared secret, with rotation support.' },
        { id: 'cf', label: 'CloudFront + S3', sub: 'dashboard', detail: 'The dashboard build in a private bucket behind CloudFront. /api/* is forwarded to the API and never cached.' },
        { id: 'cognito', label: 'Cognito', sub: 'hosted sign-in', detail: 'A Lite-tier user pool with the hosted sign-in page. Retained on stack deletion because memberships link to its user ids.' },
      ],
    },
    {
      title: 'Compute',
      nodes: [
        { id: 'lambda', label: 'Lambda', sub: '.NET 10 · arm64', detail: '1024 MB, 10 s timeout, reserved concurrency of 20 as a cost and abuse cap. The same ASP.NET Core build runs on Kestrel locally, so there is no separate serverless codebase.' },
      ],
    },
    {
      title: 'Data & services',
      nodes: [
        { id: 'ddb', label: 'DynamoDB', sub: 'single table', detail: 'On-demand, one GSI, TTL for idempotency records, deletion protection and point-in-time recovery. Every key is checked against the current tenant before a request is sent.' },
        { id: 'ses', label: 'SES', sub: 'email', detail: 'Safety, urgent-job and order alerts plus invitations, sent from the verified company domain. Production access granted.' },
        { id: 'ssm', label: 'SSM Parameter Store', sub: 'secrets', detail: 'SecureString parameters read once at cold start. No secret lives in the stack, the repository or the web bundle.' },
        { id: 'budget', label: 'AWS Budgets', sub: 'cost guard', detail: 'Emails at 80% of actual and 100% of forecast monthly spend.' },
      ],
    },
  ],
}

export const eventDriven: Architecture = {
  id: 'event-driven',
  tab: 'Event-driven agents',
  kind: 'pattern',
  title: 'Durable agent execution on AWS',
  caption: 'A pattern built from the stack on my resume (FastAPI, SQS, Temporal, EKS, PostgreSQL, Redis, CloudWatch). Not a diagram of an employer’s system.',
  lanes: [
    {
      title: 'Ingress',
      nodes: [
        { id: 'ui', label: 'React app', sub: 'approvals · monitoring', detail: 'Shows agent runs in real time and collects human approvals before high-impact steps.' },
        { id: 'api', label: 'FastAPI', sub: 'async · Pydantic', detail: 'Validates requests, authenticates with OAuth 2.0 / JWT, and enqueues work instead of running long tasks in the request.' },
      ],
    },
    {
      title: 'Messaging',
      nodes: [
        { id: 'sqs', label: 'SQS', sub: 'queues · DLQ', detail: 'Decouples producers from workers and absorbs bursts; failed messages land in a dead-letter queue for inspection.' },
        { id: 'temporal', label: 'Temporal', sub: 'durable workflows', detail: 'Workflow state survives crashes and deploys; retries, timeouts and compensation are declared rather than hand-coded.' },
      ],
    },
    {
      title: 'Execution',
      nodes: [
        { id: 'eks', label: 'Agent workers', sub: 'EKS · Docker', detail: 'Stateless workers scale horizontally on Kubernetes; each activity is idempotent so retries are safe.' },
        { id: 'router', label: 'Model router', sub: 'LLM providers', detail: 'Chooses a model per task by cost, latency and quality requirements.' },
      ],
    },
    {
      title: 'State & ops',
      nodes: [
        { id: 'pg', label: 'PostgreSQL', sub: 'system of record', detail: 'Runs, results and audit records with transactional guarantees.' },
        { id: 'redis', label: 'Redis', sub: 'cache', detail: 'Caches hot context and responses to cut agent latency.' },
        { id: 'cw', label: 'CloudWatch', sub: 'metrics · logs', detail: 'Latency, cost and error dashboards and alarms per workflow.' },
      ],
    },
  ],
}

export const gcpPlatform: Architecture = {
  id: 'gcp-platform',
  tab: 'GCP delivery platform',
  kind: 'pattern',
  title: 'Containerized services on GKE',
  caption: 'A pattern built from the stack on my resume (Terraform, GKE, Helm, Artifact Registry, Kafka, Celery, OpenTelemetry). Not a diagram of an employer’s system.',
  lanes: [
    {
      title: 'Build',
      nodes: [
        { id: 'gha', label: 'GitHub Actions / Jenkins', sub: 'CI', detail: 'Runs unit, integration and contract tests, builds images, and blocks merges on failures.' },
        { id: 'ar', label: 'Artifact Registry', sub: 'images', detail: 'Versioned container images promoted across environments.' },
      ],
    },
    {
      title: 'Provision',
      nodes: [
        { id: 'tf', label: 'Terraform', sub: 'IaC', detail: 'Reusable modules with automated validation, so environments are reproducible and reviewed like code.' },
        { id: 'helm', label: 'Helm', sub: 'releases', detail: 'Rolling deployments with resource limits and health checks; rollbacks are one command.' },
      ],
    },
    {
      title: 'Run',
      nodes: [
        { id: 'gke', label: 'GKE', sub: 'Kubernetes', detail: 'Horizontal scaling and fault-tolerant configurations for Python microservices.' },
        { id: 'kafka', label: 'Kafka + Celery', sub: 'async', detail: 'Event-driven communication between services and reliable background tasks with retries.' },
      ],
    },
    {
      title: 'Observe',
      nodes: [
        { id: 'prom', label: 'Prometheus + Grafana', sub: 'metrics', detail: 'Service-level dashboards and alerting.' },
        { id: 'otel', label: 'OpenTelemetry', sub: 'tracing', detail: 'Distributed traces across services to find slow hops and failures.' },
      ],
    },
  ],
}

export const architectures: Architecture[] = [calldeckAws, eventDriven, gcpPlatform]

export const concepts = [
  { title: 'Microservices', body: 'FastAPI services on EKS and GKE; and knowing when a modular monolith is the better call.' },
  { title: 'Distributed systems', body: 'Idempotency, retries, at-most-once side effects and conditional writes.' },
  { title: 'Event-driven', body: 'SQS, Kafka and Temporal for decoupled, durable processing.' },
  { title: 'Async processing', body: 'asyncio, Celery and concurrent execution for latency-sensitive paths.' },
  { title: 'Kubernetes', body: 'EKS and GKE with Docker and Helm; horizontal scaling, rolling deploys.' },
  { title: 'Terraform & CDK', body: 'Terraform Associate certified; AWS CDK for Calldeck’s pilot.' },
  { title: 'CI/CD', body: 'GitHub Actions and Jenkins with regression and API contract tests.' },
  { title: 'Serverless', body: 'Lambda, API Gateway and DynamoDB at ≈$0 fixed cost for Calldeck.' },
] as const

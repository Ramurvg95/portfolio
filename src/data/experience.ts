/**
 * Roles, worded from the resume. Metrics are quoted exactly as the resume states them, including
 * "targeting" where the resume uses it.
 */

export interface Role {
  company: string
  title: string
  location: string
  period: string
  focus: string
  /** Shown first, as short cards. */
  highlights: { metric?: string; text: string }[]
  /** The remaining resume bullets, shown on expand. */
  details: string[]
  stack: string[]
}

export const experience: Role[] = [
  {
    company: 'Stripe',
    title: 'Python Full Stack Developer',
    location: 'San Francisco, CA',
    period: 'Jan 2026 – Present',
    focus: 'Agentic AI for payment integration workflows',
    highlights: [
      {
        metric: '80%',
        text: 'reduction in selected payment integration development timelines, through reusable Python components, context-aware retrieval and LLM-powered implementation workflows.',
      },
      {
        metric: '38%',
        text: 'lower agent response latency, by optimizing async Python services with asyncio, Redis caching and concurrent execution.',
      },
      {
        metric: '27%',
        text: 'lower inference costs, through intelligent model routing and efficient use of AWS EC2, S3 and CloudWatch.',
      },
      {
        metric: '100+',
        text: 'reusable prompts supported by payment integration services built with REST APIs, MCP and LangChain.',
      },
    ],
    details: [
      'Developed scalable Python backend services using FastAPI, LangGraph and LLMs, integrating REST APIs, multi-agent orchestration, state management and automated business logic.',
      'Implemented automated agent evaluation pipelines with Python, Claude, LangSmith and PyTest, validating generated code, API compatibility, workflow execution and response quality.',
      'Built responsive full-stack applications with React.js, TypeScript, Redux Toolkit and FastAPI, including real-time execution monitoring and human approval workflows.',
      'Architected Python microservices on FastAPI, PostgreSQL, Docker and AWS EKS for distributed agent execution, secure API communication and fault tolerance.',
      'Implemented event-driven pipelines with AWS SQS, Temporal and Python for durable workflow execution, retries, failure recovery and agent coordination.',
      'Automated CI/CD with GitHub Actions, Docker, Kubernetes and Terraform, integrating regression testing, API contract validation and secure deployments.',
    ],
    stack: ['Python', 'FastAPI', 'LangGraph', 'LangChain', 'MCP', 'LangSmith', 'React', 'AWS EKS', 'SQS', 'Temporal', 'Redis'],
  },
  {
    company: 'PayPal',
    title: 'Python Full Stack Developer',
    location: 'San Jose, CA',
    period: 'Oct 2024 – Jan 2026',
    focus: 'Internal developer platform and infrastructure automation',
    highlights: [
      {
        metric: '35%',
        text: 'targeted reduction in API response latency, through async processing, PostgreSQL indexing, Redis caching and query optimization.',
      },
      {
        metric: '40%',
        text: 'targeted reduction in provisioning time, with Python-based infrastructure automation on Terraform and GCP.',
      },
      {
        metric: '30%',
        text: 'targeted improvement in developer productivity, through self-service React and TypeScript applications.',
      },
    ],
    details: [
      'Developed full-stack applications with Python, FastAPI, React.js and TypeScript so engineering teams could manage deployments, provisioning and operational workflows from one place.',
      'Engineered asynchronous backend workflows with Celery, asyncio and Apache Kafka for background tasks, event-driven communication and failure recovery.',
      'Designed relational schemas with PostgreSQL, SQLAlchemy and Alembic: data models, migrations, transactions and optimized reporting queries.',
      'Deployed containerized microservices on GCP with Docker, GKE and Helm, with horizontal scaling and rolling deployments.',
      'Established CI/CD with Jenkins, GitHub Actions and GCP Artifact Registry.',
      'Implemented OAuth 2.0, JWT and RBAC with granular access control and audit logging.',
      'Improved reliability with PyTest, Jest, Prometheus, Grafana and OpenTelemetry tracing.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Kafka', 'Celery', 'GCP GKE', 'Helm', 'Terraform', 'OpenTelemetry'],
  },
  {
    company: 'Meta',
    title: 'Software Engineer',
    location: 'India',
    period: 'Sep 2020 – Nov 2023',
    focus: 'Workflow automation and data processing platforms',
    highlights: [
      {
        metric: '32%',
        text: 'less manual scheduling time, with interactive workflow management dashboards in React.js and TypeScript.',
      },
      {
        metric: '25%',
        text: 'lower notebook execution latency, by optimizing Python pipelines with Pandas, SQL and Dataswarm.',
      },
    ],
    details: [
      'Engineered Python backend services and REST APIs integrating Jupyter Notebook execution, workflow scheduling and asynchronous task processing.',
      'Developed distributed microservices on private cloud infrastructure with containerized execution and internal scheduling services.',
      'Implemented automated ETL pipelines with Python, SQL and Pandas for scheduled extraction, transformation, validation and persistence.',
      'Integrated services with relational databases, covering schema design, query optimization, data lineage, access controls and privacy policies.',
      'Streamlined delivery with Phabricator, CI/CD pipelines, PyTest and automated integration testing.',
    ],
    stack: ['Python', 'React', 'TypeScript', 'Pandas', 'SQL', 'Dataswarm', 'Jupyter', 'Phabricator'],
  },
]

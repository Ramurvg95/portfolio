/** Skills exactly as grouped on the resume (no proficiency bars). */

export interface SkillGroup {
  id: string
  title: string
  icon: 'code' | 'server' | 'layout' | 'sparkles' | 'database' | 'cloud' | 'network' | 'flask' | 'users'
  items: string[]
  span?: 'wide' | 'tall'
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai',
    title: 'Generative & Agentic AI',
    icon: 'sparkles',
    span: 'wide',
    items: [
      'LLMs', 'LangGraph', 'LangChain', 'Claude', 'Model Context Protocol (MCP)', 'Multi-Agent Orchestration', 'RAG',
      'Prompt Engineering', 'Context Engineering', 'Function Calling', 'Agent Evaluation', 'LangSmith',
      'Intelligent Model Routing', 'Dynamic Tool Execution', 'Human-in-the-Loop',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Frameworks',
    icon: 'server',
    items: [
      'FastAPI', 'Django', 'Flask', 'RESTful APIs', 'SQLAlchemy', 'Alembic', 'Pydantic', 'asyncio', 'Celery',
      'Microservices', 'Event-Driven Architecture', 'API Integration',
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    icon: 'code',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML5', 'CSS3', 'Bash'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'layout',
    items: [
      'React.js', 'Next.js', 'Redux Toolkit', 'React Hooks', 'Tailwind CSS', 'Bootstrap', 'Responsive Design',
      'Component-Based Architecture', 'State Management',
    ],
  },
  {
    id: 'data',
    title: 'Databases & Data',
    icon: 'database',
    items: [
      'PostgreSQL', 'MySQL', 'Redis', 'MongoDB', 'Vector Databases', 'Pandas', 'NumPy', 'Jupyter', 'Dataswarm',
      'ETL Pipelines', 'Schema Design', 'Query Optimization',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    icon: 'cloud',
    span: 'wide',
    items: [
      'AWS EC2', 'AWS S3', 'AWS EKS', 'AWS SQS', 'CloudWatch', 'GCP GKE', 'GCP Artifact Registry', 'Docker',
      'Kubernetes', 'Terraform', 'Helm', 'Jenkins', 'GitHub Actions', 'CI/CD', 'Infrastructure as Code',
    ],
  },
  {
    id: 'distributed',
    title: 'Distributed Systems & Security',
    icon: 'network',
    items: [
      'Apache Kafka', 'Temporal', 'Async Processing', 'Workflow Orchestration', 'Horizontal Scaling',
      'Fault Tolerance', 'OAuth 2.0', 'JWT', 'RBAC', 'Concurrent Execution', 'Failure Recovery',
    ],
  },
  {
    id: 'testing',
    title: 'Testing & Observability',
    icon: 'flask',
    span: 'wide',
    items: [
      'PyTest', 'Jest', 'Playwright', 'Postman', 'Swagger/OpenAPI', 'Prometheus', 'Grafana', 'OpenTelemetry',
      'Integration Testing', 'API Contract Testing', 'Distributed Tracing',
    ],
  },
  {
    id: 'soft',
    title: 'Ways of Working',
    icon: 'users',
    items: [
      'Analytical Thinking', 'Technical Communication', 'Cross-Functional Collaboration', 'Agile/Scrum', 'Ownership',
    ],
  },
]

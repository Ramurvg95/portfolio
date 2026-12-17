/**
 * Agentic AI capabilities. "evidence" only cites the resume (Stripe, PayPal, Meta, skills list) or the Calldeck
 * repository. Calldeck does not use LangGraph, LangChain, RAG or a vector database, so it is never cited for them.
 */

export type AgentNodeId = 'input' | 'router' | 'orchestrator' | 'agents' | 'tools' | 'retrieval' | 'guard' | 'eval'

export const agentNodes: { id: AgentNodeId; label: string; sub: string }[] = [
  { id: 'input', label: 'Request', sub: 'user · event · call' },
  { id: 'router', label: 'Model router', sub: 'cost · latency · quality' },
  { id: 'orchestrator', label: 'Orchestrator', sub: 'graph · state' },
  { id: 'agents', label: 'Agents', sub: 'planner · specialists' },
  { id: 'tools', label: 'Tools', sub: 'MCP · function calls' },
  { id: 'retrieval', label: 'Retrieval', sub: 'RAG · vector store' },
  { id: 'guard', label: 'Guardrails & HITL', sub: 'validate · approve' },
  { id: 'eval', label: 'Evaluation', sub: 'traces · test sets' },
]

export interface Capability {
  id: string
  title: string
  nodes: AgentNodeId[]
  what: string
  application: string
  evidence: { source: 'Stripe' | 'Calldeck AI' | 'Resume skills'; text: string }[]
}

export const capabilities: Capability[] = [
  {
    id: 'llm',
    title: 'LLM integration',
    nodes: ['input', 'router', 'agents'],
    what: 'Putting language models behind typed APIs with prompts, context and output contracts the rest of the system can rely on.',
    application: 'Turning unstructured requests (a developer’s integration question, a caller’s description of a leak) into structured, validated actions.',
    evidence: [
      { source: 'Stripe', text: 'Python backend services with FastAPI, LangGraph and LLMs for payment integration workflows.' },
      { source: 'Calldeck AI', text: 'A per-call prompt and tool set rendered from the database for every phone call.' },
    ],
  },
  {
    id: 'langgraph',
    title: 'LangGraph',
    nodes: ['orchestrator', 'agents'],
    what: 'Agent workflows as explicit graphs with persistent state, so branching, retries and resumption are designed rather than emergent.',
    application: 'Long-running, multi-step tasks such as generating, validating and fixing integration code, where each step needs its own checks.',
    evidence: [{ source: 'Stripe', text: 'Multi-agent orchestration and state management in Python services built on LangGraph.' }],
  },
  {
    id: 'langchain',
    title: 'LangChain',
    nodes: ['agents', 'tools', 'retrieval'],
    what: 'Composable building blocks for prompts, retrievers, tools and model providers.',
    application: 'Quickly wiring retrieval and tools into an agent without hand-rolling each provider integration.',
    evidence: [{ source: 'Stripe', text: 'Payment integration services with REST APIs, MCP and LangChain, supporting 100+ reusable prompts.' }],
  },
  {
    id: 'multi',
    title: 'Multi-agent systems',
    nodes: ['orchestrator', 'agents'],
    what: 'Splitting work across specialized agents with a coordinator, instead of one prompt that does everything.',
    application: 'Separating planning, code generation and validation so each agent has a narrow job and a testable output.',
    evidence: [
      { source: 'Stripe', text: 'Distributed agent execution on AWS EKS, with SQS and Temporal for durable agent coordination.' },
    ],
  },
  {
    id: 'mcp',
    title: 'Model Context Protocol',
    nodes: ['tools'],
    what: 'A standard interface between agents and tools or data sources, so tools are written once and reused by any MCP client.',
    application: 'Exposing internal APIs and documentation to agents with consistent auth and schemas.',
    evidence: [{ source: 'Stripe', text: 'Payment integration services using MCP with dynamic tool execution and automated validation.' }],
  },
  {
    id: 'rag',
    title: 'RAG',
    nodes: ['retrieval', 'agents'],
    what: 'Grounding model output in retrieved, relevant context rather than in what the model remembers.',
    application: 'Answering from current documentation and code, and citing it, instead of hallucinating APIs.',
    evidence: [{ source: 'Stripe', text: 'Context-aware retrieval in LLM-powered implementation workflows.' }],
  },
  {
    id: 'vector',
    title: 'Vector databases',
    nodes: ['retrieval'],
    what: 'Embedding-based similarity search that powers semantic retrieval.',
    application: 'Finding the right document chunk or example for a query phrased in different words.',
    evidence: [{ source: 'Resume skills', text: 'Listed under Databases & Data Engineering alongside PostgreSQL, Redis and MongoDB.' }],
  },
  {
    id: 'functions',
    title: 'Function calling',
    nodes: ['agents', 'tools'],
    what: 'Letting the model choose and fill typed tool calls while the backend decides what is allowed.',
    application: 'An agent that takes actions (book, order, transfer) without the model ever owning business rules.',
    evidence: [
      { source: 'Calldeck AI', text: '5 home-service and 6 ordering tools; the backend validates every argument and refuses tools from another business type.' },
      { source: 'Stripe', text: 'Dynamic tool execution in payment integration services.' },
    ],
  },
  {
    id: 'tools',
    title: 'Tool execution',
    nodes: ['tools', 'guard'],
    what: 'Running tool calls reliably: timeouts, fallbacks, idempotency and safe errors.',
    application: 'Real-time agents (voice, chat) where a slow or retried tool call must never double-book or hang.',
    evidence: [
      { source: 'Calldeck AI', text: 'A dispatcher with a 4-second budget per tool, a fallback for each, and once-only execution per toolCallId.' },
    ],
  },
  {
    id: 'hitl',
    title: 'Human-in-the-loop',
    nodes: ['guard'],
    what: 'Designed points where a person approves, corrects or takes over.',
    application: 'High-stakes actions, such as shipping generated code or taking an order, that need an explicit yes.',
    evidence: [
      { source: 'Stripe', text: 'Human approval workflows and real-time execution monitoring in React and FastAPI applications.' },
      { source: 'Calldeck AI', text: 'Orders are placed only after a read-back and the caller’s yes; a backend-decided transfer to a person.' },
    ],
  },
  {
    id: 'eval',
    title: 'Agent evaluation',
    nodes: ['eval'],
    what: 'Measuring agent quality with traces, test sets and automated checks, not impressions.',
    application: 'Catching regressions when prompts, models or tools change.',
    evidence: [
      { source: 'Stripe', text: 'Evaluation pipelines with Claude, LangSmith and PyTest validating generated code, API compatibility and response quality.' },
      { source: 'Calldeck AI', text: 'Sanitized real-call payloads as contract tests, plus scripted real calls with recorded findings.' },
    ],
  },
  {
    id: 'routing',
    title: 'Intelligent model routing',
    nodes: ['router'],
    what: 'Sending each request to the cheapest model that meets its quality and latency bar.',
    application: 'Cutting inference cost without degrading the hard cases.',
    evidence: [{ source: 'Stripe', text: 'Intelligent model routing and resource optimization reduced inference costs by 27%.' }],
  },
]

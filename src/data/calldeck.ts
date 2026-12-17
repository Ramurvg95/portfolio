/**
 * Calldeck AI case study. Every fact here comes from the project repository (README, docs/, docs/adr/,
 * openspec/changes/*, the test gates recorded in tasks.md) as of 2026-12-17. Status labels follow the OpenSpec
 * task lists: "In progress" means tasks remain open, usually an owner verification on a real call or account.
 */

export const calldeck = {
  name: 'Calldeck AI',
  slug: 'calldeck-ai',
  tagline: 'An AI phone receptionist for local businesses',
  oneLiner:
    'Answers the phone for plumbing, HVAC and electrical companies and for restaurants: runs each trade’s intake, screens for danger, books jobs or takes pickup orders, and gives the owner a structured summary.',
  repo: 'https://github.com/Ramurvg95/calldeckai',
  website: 'https://calldeckai.com',
  period: 'Oct 2026 – present',
  role: 'Independent project · design, backend, frontend, infrastructure',
  status: 'AWS pilot live · real-call verification in progress',
} as const

export const calldeckStats = [
  { value: '1,852', label: '.NET tests', note: 'latest gate, 0 build warnings' },
  { value: '272', label: 'web tests', note: 'Vitest + Testing Library' },
  { value: '17', label: 'ADRs', note: 'each with rejected alternatives' },
  { value: '30', label: 'spec-driven changes', note: 'OpenSpec proposals → tasks' },
  { value: '$0.063', label: 'per call minute', note: 'measured over 6 real calls' },
  { value: '≈$0–3', label: 'AWS per month', note: 'no always-on compute' },
] as const

export const problem = {
  title: 'Small service businesses lose jobs to missed calls',
  points: [
    'A plumber under a sink or a cook on the line can’t answer the phone, and callers with a burst pipe or a dinner order call the next number.',
    'Generic voicemail and answering services don’t ask the trade-specific questions a technician needs, and can’t book against real availability.',
    'Some calls are emergencies (gas smell, carbon monoxide, arcing outlets). An AI that improvises here is dangerous, not just unhelpful.',
  ],
}

export const solution = {
  title: 'A voice agent whose decisions live in tested backend code',
  points: [
    'The voice platform (Vapi) handles speech only. Every question, safety rule, booking and order goes through backend tools the LLM must call.',
    'Each trade’s intake is a versioned JSON definition run by one deterministic engine, so a new trade is data, not code.',
    'Safety is platform-owned and enforced in code with reviewed scripts, never left to the prompt.',
    'Owners see every call as a structured summary in a multi-tenant dashboard, with alerts for emergencies and urgent jobs.',
  ],
}

export type Status = 'live' | 'progress' | 'planned'

export const features: { title: string; status: Status; detail: string }[] = [
  { title: 'Trade intake engine', status: 'live', detail: 'Plumbing, HVAC and electrical definitions; one question at a time; urgency rules.' },
  { title: 'Life-safety screen', status: 'live', detail: '7 reviewed rules (gas, CO, fire, shock, live wiring, arcing, water + electrics); post-call rescan.' },
  { title: 'Booking against availability', status: 'live', detail: 'Pure slot calculator, atomic slot claims in DynamoDB; no double booking.' },
  { title: 'Lead capture & callbacks', status: 'live', detail: 'One callback request per call; urgency carried to the dashboard.' },
  { title: 'Owner dashboard', status: 'live', detail: 'Overview, call search and filters, call detail with transcript, settings, team.' },
  { title: 'Multi-tenant onboarding', status: 'live', detail: 'Platform admin, invitations (hashed one-use codes), owner and staff roles.' },
  { title: 'Restaurant phone ordering', status: 'live', detail: 'Menu model and CSV import; order tools with read-back before placing.' },
  { title: 'Email alerts', status: 'live', detail: 'Safety, urgent and order emails; at most once per call and kind. Sent from the company domain via SES.' },
  { title: 'AWS pilot (CDK)', status: 'live', detail: 'Deployed in us-east-2; first hosted call 2026-11-17.' },
  { title: 'Google Calendar booking', status: 'progress', detail: 'Built and tested with a fake provider; waiting on the Google Cloud project for a real booking.' },
  { title: 'Live transfer to a person', status: 'progress', detail: 'Backend-decided transfer with hours and once-per-call rules; real-call check pending.' },
  { title: 'Caller confirmation texts', status: 'progress', detail: 'Consent, opt-out list, GSM-7 limits; Twilio and Telnyx adapters. Carrier approval pending.' },
  { title: 'Kitchen orders screen', status: 'progress', detail: 'Live Orders page and ready texts built; 3 of 8 tasks open.' },
  { title: 'Pilot reliability', status: 'progress', detail: 'Alerting and a self-test business; deploy step open.' },
  { title: 'Menu photo import', status: 'planned', detail: 'Read a menu photo or PDF with Claude into the CSV importer. Designed, paused.' },
  { title: 'CI pipeline', status: 'planned', detail: 'Today the full gate runs locally before each commit; GitHub Actions is next.' },
]

/** The interactive call walkthrough on the case study page. Node ids refer to `flowNodes`. */
export const flowNodes = [
  { id: 'caller', label: 'Caller', sub: 'PSTN', group: 'edge' },
  { id: 'vapi', label: 'Vapi', sub: 'STT · LLM · TTS', group: 'edge' },
  { id: 'webhook', label: 'Webhook router', sub: 'POST /webhooks/vapi', group: 'api' },
  { id: 'assistant', label: 'Assistant builder', sub: 'per-call prompt + tools', group: 'api' },
  { id: 'tools', label: 'Tool dispatcher', sub: 'idempotent · 4 s budget', group: 'api' },
  { id: 'domain', label: 'Domain engine', sub: 'intake · safety · slots', group: 'core' },
  { id: 'db', label: 'DynamoDB', sub: 'single table · tenant guard', group: 'data' },
  { id: 'notify', label: 'Notifications', sub: 'SES email · SMS', group: 'data' },
  { id: 'dashboard', label: 'Dashboard', sub: 'React · JWT', group: 'client' },
] as const

export type FlowNodeId = (typeof flowNodes)[number]['id']

export const callSteps: {
  title: string
  nodes: FlowNodeId[]
  body: string
  code?: { label: string; text: string }
}[] = [
  {
    title: 'A call arrives',
    nodes: ['caller', 'vapi', 'webhook'],
    body: 'The caller dials the business’s number. Vapi sends an assistant-request to the single webhook, authenticated with a shared secret header that can be rotated without downtime.',
  },
  {
    title: 'An assistant is built for this call',
    nodes: ['webhook', 'assistant', 'db'],
    body: 'The backend resolves the tenant from the dialled number only, never from the request body, then renders a transient assistant: prompt, only this business’s trades, and the tools it may call. Nothing business-specific is stored in Vapi.',
    code: {
      label: 'assistant (abridged)',
      text: `transcriber: deepgram nova-3, endpointing 300 ms
model:       gpt-4o-mini via Vapi
tools:       intake_update · check_availability
             book_appointment · capture_lead
             transfer_to_person`,
    },
  },
  {
    title: 'Every caller statement goes through intake_update',
    nodes: ['vapi', 'tools', 'domain'],
    body: 'The engine merges answers, screens for danger, classifies the trade and category within the tenant’s offerings, and returns exactly one next question. Free-text answers must be grounded in the caller’s words, so the model can’t invent them.',
    code: {
      label: 'real tool result, local stack',
      text: `{"action":"ask","category":"water_heater",
 "questionId":"heater_fuel",
 "text":"Is your water heater gas or electric?",
 "answerType":"choice",
 "options":["gas","electric","not_sure"]}`,
    },
  },
  {
    title: 'Danger ends the conversation, by code',
    nodes: ['tools', 'domain', 'notify'],
    body: 'If a safety rule triggers, the tool returns a fixed, reviewed script and endCall. A flagged lead is created from caller ID, booking is refused for the rest of the call, and the owner gets a safety email.',
    code: {
      label: 'safety rules (platform-owned)',
      text: `gas_odor · carbon_monoxide · fire_smoke
electric_shock · exposed_live_wiring
electrical_arcing · water_electrical_contact`,
    },
  },
  {
    title: 'Book against real availability',
    nodes: ['tools', 'domain', 'db'],
    body: 'When intake completes, the category’s booking policy decides the next action. A pure SlotCalculator offers up to three times; booking claims each slot unit with a conditional write, so two callers can never take the same time.',
    code: {
      label: 'real tool result, local stack',
      text: `{"action":"booked",
 "time":"Friday, December 18 at 10 AM",
 "confirmPhone":true}`,
    },
  },
  {
    title: 'After the call',
    nodes: ['vapi', 'webhook', 'domain', 'db', 'notify'],
    body: 'The end-of-call report stores the conversation, rescans the whole transcript for missed safety indicators, derives the outcome and records per-turn timing. Alerts go out at most once per call and kind.',
  },
  {
    title: 'The owner reviews it',
    nodes: ['dashboard', 'db'],
    body: 'The owner signs in (Cognito on the pilot) and sees calls, summaries and safety flags for their business only. Tenant comes from the user’s membership, and every DynamoDB key is checked against it before a request is sent.',
  },
]

export const decisions = [
  {
    adr: '0001',
    title: 'Modular monolith, not microservices',
    choice: 'One deployable app split into Api, Application, Domain and Infrastructure projects, with the dependency rule enforced by architecture tests.',
    rejected: 'Microservices: more hosting cost, deployment work and distributed failure modes for a one-person product with no traffic yet.',
  },
  {
    adr: '0004',
    title: 'The assistant is built per call',
    choice: 'Vapi gets a transient assistant on every assistant-request, rendered from the database.',
    rejected: 'Saved assistants or Vapi’s visual workflows: business logic and copy would live in a vendor UI, untested and unversioned.',
  },
  {
    adr: '0007',
    title: 'DynamoDB single table over PostgreSQL',
    choice: 'On-demand DynamoDB, access patterns designed up front (AP1–AP13), atomic slot claims for bookings.',
    rejected: 'RDS PostgreSQL: about $14/mo at zero traffic, and Lambda in a VPC would need endpoints or a NAT gateway.',
  },
  {
    adr: '0006',
    title: 'Tenant isolation in layers',
    choice: 'Tenant set once per request from authenticated context; every key built from it and checked by a guard before any request.',
    rejected: 'Filtering by tenant id in each store method: the common approach, where one forgotten filter leaks data.',
  },
  {
    adr: '0015',
    title: 'Intake is data, run by a deterministic engine',
    choice: 'Versioned JSON definitions per trade, validated against a schema at startup; a declarative condition language.',
    rejected: 'All questions in the prompt: the LLM skips or reorders them, and nothing is testable.',
  },
  {
    adr: '0016',
    title: 'Safety is enforced by the backend',
    choice: 'Platform-owned rules with phrase and answer triggers, reviewed scripts, and a post-call rescan.',
    rejected: 'Prompt-only instructions (the model may soften them) or an LLM danger classifier (non-deterministic, adds latency).',
  },
  {
    adr: '0011',
    title: 'Staged hosting on Lambda',
    choice: 'Local first at $0, then one Lambda behind an HTTP API; re-evaluate Fargate or EC2 on measured data.',
    rejected: 'Fargate from day one: always-on task plus a load balancer, paid before there is a single customer.',
  },
  {
    adr: '0013',
    title: 'Offline, deterministic tests',
    choice: 'Unit tests, integration tests against DynamoDB Local, and captured, sanitized Vapi payloads as contract fixtures.',
    rejected: 'Automated calls through Vapi: billed per minute and non-deterministic. Real calls are run by hand from a script.',
  },
] as const

export const challenges = [
  {
    title: 'Keeping the LLM from inventing answers',
    body: 'Real calls showed the model filling in answers the caller never gave. The fix was structural: free-text answers must be grounded in the caller’s words, placeholder names are rejected, and choice answers named in the caller’s sentence are recorded directly.',
  },
  {
    title: 'Safety that survives real phrasing',
    body: 'In the first round of real calls, “no, I don’t smell gas” could read as a gas trigger. The safety screen gained negation handling and a new arcing rule; every safety change goes to a human review step before release.',
  },
  {
    title: 'Voice-grade latency on serverless',
    body: 'Each tool has a 4-second budget with a safe fallback, and the webhook always answers HTTP 200, even when storage is down. Turn timing from Vapi’s metrics is stored on each call so latency is measured, not guessed.',
  },
  {
    title: 'Retries without double effects',
    body: 'Vapi can retry a tool call. State-changing tools run once per toolCallId, a booking is a set of conditional slot claims, and alerts use leased at-most-once records.',
  },
] as const

/** Key shapes as documented in ADR 0007 and the key builders (TenantKeys, PlatformTable, membership store). */
export const dataModel = [
  { key: 'T#{tenant} … PROFILE', what: 'Business profile, versioned with a conditional replace (409 on a stale save)' },
  { key: 'T#{tenant} … CONV#', what: 'A call: intake answers, summary, outcome, safety flags, turn timing' },
  { key: 'GSI1 T#{tenant}#CONV', what: 'Lists a business’s calls newest first' },
  { key: 'T#{tenant} … UNIT#{utcStart}', what: 'Slot claims: a booking claims every unit it covers, so it is atomic' },
  { key: 'T#{tenant} … ORDER# / ORDERSEQ#', what: 'Phone orders and their daily numbers (C-101, C-102…)' },
  { key: 'PHONE# · E164#', what: 'Platform mapping from a dialled number to its tenant' },
  { key: 'USER#{sub} → MEMBER#{tenant}', what: 'A user’s businesses and role; mirrored as TENANT# → MEMBER#{sub}' },
] as const

export const apiSurface = [
  { method: 'POST', path: '/webhooks/vapi', auth: 'X-Vapi-Secret', desc: 'One endpoint for every Vapi message, routed by type' },
  { method: 'GET', path: '/api/overview', auth: 'JWT + membership', desc: 'Week and today figures, calls per day, follow-ups' },
  { method: 'GET', path: '/api/conversations', auth: 'JWT + membership', desc: 'Search and filter calls (capped scan)' },
  { method: 'GET', path: '/api/conversations/{id}', auth: 'JWT + membership', desc: 'Call detail with transcript and alerts' },
  { method: 'PUT', path: '/api/settings', auth: 'JWT · owner', desc: 'Versioned business profile save' },
  { method: 'PUT', path: '/api/menu/draft', auth: 'JWT + membership', desc: 'Edit the menu draft; /import takes a CSV, /publish goes live' },
  { method: 'POST', path: '/api/orders/{id}/status', auth: 'JWT + membership', desc: 'Kitchen moves an order along; ready sends a text' },
  { method: 'GET', path: '/health', auth: 'none', desc: 'Liveness' },
] as const

export const security = [
  'Webhook authenticated with a shared secret header; a previous secret is accepted during rotation.',
  'Tenant identity only from authenticated context, never from bodies, query strings or LLM tool arguments.',
  'Every DynamoDB key checked by a guarded table wrapper before the request is sent; enforced by architecture tests.',
  'Invitation codes are 256-bit, stored only as SHA-256 hashes, one use, 7-day expiry, rate-limited.',
  'Unhandled errors answer generically and never echo request headers.',
  'The web build fails if a secret-shaped string or third-party asset ends up in the bundle.',
  'Caller phone numbers masked in lists; raw call captures and real numbers are git-ignored.',
] as const

export const testing = [
  { label: 'Unit', text: 'Pure domain logic: conditions, intake order, urgency, safety triggers, slot calculation.' },
  { label: 'Definition', text: 'Every trade definition loads and passes content rules; a test trade runs end to end.' },
  { label: 'Integration', text: 'WebApplicationFactory + DynamoDB Local; reusable contract suites for every store port.' },
  { label: 'Contract', text: 'Sanitized real Vapi payloads replayed through the webhook; assistant JSON validated against Vapi’s schema.' },
  { label: 'Architecture', text: 'Layer references, tenant rules and “no trade names in code” checked as tests.' },
  { label: 'Web', text: 'Vitest, Testing Library and MSW; contrast and accessibility checks for the design tokens.' },
  { label: 'Break proofs', text: 'Each change breaks its own code on purpose to show the new tests fail, then restores it.' },
  { label: 'Real calls', text: 'Scripted manual calls with recorded findings, latency and billed cost per minute.' },
] as const

export const stack = [
  { group: 'Backend', items: ['C# / .NET 10', 'ASP.NET Core minimal APIs', 'xUnit v3'] },
  { group: 'Voice AI', items: ['Vapi', 'Deepgram Nova-3', 'gpt-4o-mini', 'Function calling'] },
  { group: 'Frontend', items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'Vitest + MSW'] },
  { group: 'Data', items: ['DynamoDB single table', 'DynamoDB Local'] },
  { group: 'AWS', items: ['Lambda (arm64)', 'API Gateway HTTP API', 'Cognito', 'CloudFront + S3', 'SES', 'SSM', 'Budgets'] },
  { group: 'Delivery', items: ['AWS CDK (C#)', 'OpenSpec', 'ADRs'] },
] as const

export const screenshots = [
  { src: '/projects/calldeck/overview.webp', alt: 'Dashboard overview: calls, bookings, callback requests and safety escalations for the week', caption: 'Overview: the week at a glance, with what needs follow-up' },
  { src: '/projects/calldeck/call-safety.webp', alt: 'Call detail for a safety escalation about a sparking outlet, with the alert email recorded', caption: 'A safety escalation: fixed script, call ended, owner emailed' },
  { src: '/projects/calldeck/call-booked.webp', alt: 'Call detail for a booked water heater job with the structured intake summary and transcript', caption: 'A booked job: structured intake, appointment and transcript' },
  { src: '/projects/calldeck/calls.webp', alt: 'Call list with search, outcome, urgency and date filters', caption: 'Call search with filters kept in the address' },
  { src: '/projects/calldeck/settings.webp', alt: 'Business settings page with hours, service area and greeting', caption: 'Settings: versioned saves with a live greeting preview' },
  { src: '/projects/calldeck/calendar.webp', alt: 'Calendar connection page', caption: 'Calendar: Google Calendar connection (real booking pending)' },
] as const

export const roadmap = [
  { when: 'Now', items: ['Repeat scripted real calls on the hosted pilot', 'First restaurant on the pilot (menu, ordering, kitchen screen)', 'Carrier approval for caller texts'] },
  { when: 'Next', items: ['GitHub Actions running the full gate on every push', 'Google Calendar as the booking source of truth', 'Pilot alerting and a self-test business'] },
  { when: 'Later', items: ['Menu photo import with Claude', 'Outbound callbacks', 'Re-evaluate hosting on measured traffic (ADR 0011, stage 3)'] },
] as const

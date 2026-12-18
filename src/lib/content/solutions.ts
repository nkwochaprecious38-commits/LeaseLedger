import type { PageSpec } from '@/components/marketing/PageKit';

const NOTE = 'Illustrative scenarios based on typical workloads. Actual results vary.';
const THREE = (title: string, items: [string, string][]) => ({ k: 'features' as const, title, cols: 3 as const, tone: 'sage' as const, items: items.map(([t, b]) => ({ title: t, body: b })) });

export const SOLUTIONS: Record<string, PageSpec> = {
  'finance-and-accounting': {
    path: '/solutions/finance-and-accounting', eyebrow: 'Finance and accounting', title: 'Built for finance, powered by AI',
    lead: 'Close faster, with confidence and precision. Lease accounting, data extraction and an AI assistant in one workspace.', mock: 'journal',
    blocks: [
      { k: 'statement', title: 'Close faster, with confidence and precision', body: 'Controllers and lease accountants get a single register, automated schedules and a clean audit trail.' },
      { k: 'features', title: 'Explore our AI solutions, purpose-built for finance and accounting', cols: 4, items: [{ title: 'Lease Accounting', body: 'Schedules, entries and disclosures.', href: '/products/lease-accounting' }, { title: 'Revenue Assurance', body: 'Contract-to-cash verification.', href: '/products/revenue-assurance' }, { title: 'Data Extract', body: 'Documents to data.', href: '/products/data-extract' }, { title: 'Ledgi Chatbot', body: 'Ask your portfolio anything.', href: '/products/ledgi-agent' }] },
      { k: 'stats', title: 'Achieving meaningful results', note: NOTE, items: [{ stat: '↓ 90%', label: 'abstraction time' }, { stat: '↓ 60%', label: 'close effort for leases' }, { stat: '1', label: 'source of truth' }] },
      THREE('Why work with LeaseLedger?', [['Gain precision and peace of mind', 'Deterministic calculations you can re-perform.'], ['Break down silos, securely', 'Shared register, scoped permissions.'], ['Save time with our AI', 'AI drafts, you approve.']]),
      { k: 'dark', eyebrow: 'Explore LeaseLedger', title: 'See your own leases in the platform', body: 'Upload a lease and watch an abstract, schedule and journal entries appear.', cta: ['Start free trial', '/signup'] },
    ],
  },
  'internal-audit': {
    path: '/solutions/internal-audit', eyebrow: 'Internal Audit Software', title: 'The AI platform for the next generation of internal audit',
    lead: 'Test full populations, link evidence to procedures and give the audit committee a defensible trail.', mock: 'workflow',
    blocks: [
      { k: 'statement', title: 'The internal audit pressure point', body: 'Same scope. Fewer resources. Higher standards.' },
      { k: 'features', title: 'Where internal audit gets stuck', cols: 4, items: [{ title: 'Sampling gaps create risk', body: 'What you do not test cannot be assured.' }, { title: 'Fragmented evidence', body: 'Files live in email, shares and tools.' }, { title: 'Manual, repetitive fieldwork', body: 'Skilled people re-keying data.' }, { title: 'AI without guardrails', body: 'Opaque tools cannot be relied on.' }] },
      { k: 'features', title: 'Internal audit software use cases', cols: 3, tone: 'sage', items: [{ title: 'Journal entry testing', body: 'Run criteria across the full ledger and review exceptions.' }, { title: 'Lease and contract compliance', body: 'Verify balances against contract terms.' }, { title: 'Control testing', body: 'Collect evidence on a schedule and record conclusions.' }] },
      { k: 'features', title: 'Agents, automation and intelligence in one powerful platform', cols: 3, items: [{ title: 'Agents', body: 'Ledgi answers with citations.', href: '/products/ledgi-agent' }, { title: 'Workflow automation', body: 'Programs run as workflows.', href: '/products/workflows' }, { title: 'Knowledge', body: 'Standards and policies on tap.', href: '/products/knowledge-room' }] },
      { k: 'dark', title: 'Audit smarter, together', body: 'Bring internal audit, finance and the external auditor onto the same evidence.', cta: ['Book a demo', '/book-a-demo'] },
    ],
  },
  'audit-teams': {
    path: '/solutions/audit-teams', eyebrow: 'Audit', title: 'Audit with confidence, automate with precision',
    lead: 'Deliver faster, higher-quality audits with automated extraction, vouching, tracing and re-performance.', mock: 'workflow',
    blocks: [
      { k: 'features', title: 'Our AI solutions are custom-built to improve the audit workflow', cols: 4, items: [{ title: 'Automate testing, vouching and tracing', body: 'Run procedures across entire populations.' }, { title: 'Extract all your source data instantly', body: 'Contracts and invoices become structured data.' }, { title: 'Cross-check financials in minutes', body: 'Statement validation with tickmarks.' }, { title: 'Get answers with your AI audit assistant', body: 'Cited answers from client evidence.' }] },
      THREE('Work smarter with AI-powered precision', [['Ensure accuracy and peace of mind', 'Re-performance is automatic and logged.'], ['Break down silos, securely', 'Share an engagement workspace with clients.'], ['Save time with AI', 'Spend hours on judgement, not data entry.']]),
      { k: 'stats', title: 'Results for audit teams', note: NOTE, items: [{ stat: '↓ 50%', label: 'manual audit task time' }, { stat: '3 hrs → 10 min', label: 'calculation re-performance' }, { stat: '100%', label: 'population coverage' }] },
      { k: 'related', title: 'Explore LeaseLedger', items: [{ title: 'Lease Accounting', body: 'Re-perform client lease balances.', href: '/products/lease-accounting' }, { title: 'Audit Suite', body: 'The engagement workspace.', href: '/products/audit-suite' }, { title: 'Ledgi', body: 'Your AI audit assistant.', href: '/products/ledgi-agent' }, { title: 'Substantive Testing', body: 'Full-population tests.', href: '/products/substantive-testing' }] },
    ],
  },
  'managed-services': {
    path: '/solutions/managed-services', eyebrow: 'Managed Services', title: 'Be a hero: unlock new value for clients',
    lead: 'Give clients more with less heavy lifting. Run lease accounting as a service across your client base.', mock: 'journal',
    blocks: [
      { k: 'statement', title: 'Give your clients more, with less heavy lifting', body: 'Advisory and accounting firms use LeaseLedger to deliver recurring lease accounting services without building tooling.' },
      { k: 'features', title: 'How we empower your firm', cols: 4, items: [{ title: 'Personalized enablement', body: 'Onboarding aligned to your methodology.' }, { title: 'Hands-on support', body: 'Direct access to product specialists.' }, { title: 'Instant answers', body: 'Ledgi handles routine questions.' }, { title: 'Product collaboration', body: 'Your feedback shapes the roadmap.' }] },
      { k: 'features', title: 'Offer innovative services without the overhead', cols: 3, tone: 'sage', items: [{ title: 'Lease Accounting', body: 'Run client portfolios in separate organizations.', href: '/products/lease-accounting' }, { title: 'Revenue Assurance', body: 'Add contract-to-cash checks.', href: '/products/revenue-assurance' }, { title: 'Ledgi', body: 'Answer client questions faster.', href: '/products/ledgi-agent' }] },
      { k: 'dark', title: 'Achieving meaningful results for accounting and finance teams', body: 'Talk to us about partner pricing and multi-client workspaces.', cta: ['Become a partner', '/partners'] },
    ],
  },
  'trusted-ai': {
    path: '/trusted-ai', eyebrow: 'Trusted AI', title: 'AI changes the work. Not the responsibility.',
    lead: 'Most AI is built to produce answers. Auditable AI is built to produce answers you can defend.', mock: 'chat',
    blocks: [
      { k: 'features', title: 'The three pillars of auditable AI', cols: 3, items: [{ title: 'Evidence is embedded, not attached', body: 'Every output carries the clause, cell or document it came from.' }, { title: 'Workflows are grounded in professional standards', body: 'Procedures follow ASC, IFRS and audit methodology, not generic prompts.' }, { title: 'AI is visible, inspectable and interruptible', body: 'You can see each step, inspect inputs and stop or override at any time.' }] },
      { k: 'features', title: 'Generic AI breaks where audit requires the most scrutiny', cols: 3, tone: 'sage', items: [{ title: 'Procedure-to-evidence traceability', body: 'Link every conclusion to the evidence it rests on.' }, { title: 'Journal entry and exception testing', body: 'Rules and populations, not summaries.' }, { title: 'Judgment-heavy estimates', body: 'AI proposes; the professional decides.' }] },
      { k: 'statement', title: 'Not all AI is built for audit', body: 'In LeaseLedger every figure is computed by a deterministic engine. AI reads documents, drafts abstracts and explains results, but it never invents a number.' },
      { k: 'features', title: 'One connected platform, built for trust', cols: 2, items: [{ title: 'Auditable agents', body: 'Ledgi cites its sources and logs its actions.', href: '/products/ledgi-agent' }, { title: 'Workflows', body: 'Review gates and immutable logs.', href: '/products/workflows' }] },
    ],
  },
};

export type Article = { slug: string; title: string; type: 'Blog' | 'eBooks' | 'Guide'; date: string; read: string; summary: string; body: string[] };

export const ARTICLES: Article[] = [
  {
    slug: 'lease-ai-readiness-assessment', title: 'From Pencils to Agents: Lease & Audit AI Readiness Assessment', type: 'eBooks', date: '2026-02-10', read: '12 min',
    summary: 'A self-assessment for finance and audit leaders deciding where AI can safely take over lease and testing work.',
    body: ['Most teams do not need an AI strategy. They need a map of which procedures are repeatable, which are judgement-heavy and where evidence already lives. This assessment walks through five dimensions: data availability, procedure repeatability, review controls, standards coverage and change readiness.', 'For each dimension we give a scoring rubric and a typical next step. A team scoring low on data availability should start with extraction and a governed lease register, not with a chatbot. A team scoring high on repeatability but low on review controls should start with workflows that produce evidence for every output.', 'Use the result to rank candidate procedures: initial lease classification, payment schedule rebuilds, modification remeasurement, disclosure tie-outs and sample selection are common first candidates.'],
  },
  {
    slug: 'six-criteria-lease-platforms', title: 'The 6 Criteria for Evaluating Lease Accounting Platforms in the Age of AI', type: 'eBooks', date: '2026-01-22', read: '9 min',
    summary: 'Accuracy, auditability, standards coverage, data extraction, integrations and total cost of ownership.',
    body: ['Choosing a lease platform used to be a feature checklist. With AI in the mix the questions change. We suggest six criteria: calculation accuracy and reproducibility, auditability of every number, coverage of ASC 842, IFRS 16, GASB 87 and FRS 102, quality of document extraction, integration depth and total cost of ownership.', 'Ask vendors to show the calculation behind a single liability balance, from the lease clause to the journal entry. If the answer involves a black box, the platform will be hard to defend in an audit.', 'Run a proof of concept on your own messiest ten leases: modifications, embedded leases, variable payments and a foreign-currency contract. The differences appear quickly.'],
  },
  {
    slug: 'accounting-needs-agency', title: 'Accounting Doesn’t Need AI Agents. It Needs Agency.', type: 'Blog', date: '2026-02-03', read: '6 min',
    summary: 'Why the best accounting AI keeps the professional in control of every conclusion.',
    body: ['An agent that acts without being inspected is a liability. In accounting, the unit of trust is the working paper: a conclusion, the evidence and the reasoning.', 'Agency means the accountant decides what to delegate, can see what the agent did and can interrupt it. We design every LeaseLedger agent to produce a reviewable artefact, never a bare answer.', 'The practical test is simple: can a reviewer who was not in the room reproduce the result from the artefact alone?'],
  },
  {
    slug: 'true-cost-of-audit', title: 'The True Cost of a $100K Audit', type: 'Blog', date: '2026-01-15', read: '7 min',
    summary: 'Where the hours go in an audit and which of them software can safely remove.',
    body: ['Audit fees are mostly hours spent on extraction, tick-and-tie and re-performance. These tasks are repeatable and evidence-heavy, which makes them the best candidates for automation.', 'When leases are tested manually, the same contract is re-read by the client, the preparer and the auditor. A governed register that exposes source clauses reduces that to a single read and two reviews.'],
  },
  {
    slug: 'best-lease-management-software', title: '10 Best Lease Management Software Platforms for Finance Teams', type: 'Guide', date: '2026-03-04', read: '14 min',
    summary: 'How to compare lease management platforms on the criteria that matter in an audit.',
    body: ['Lease management tools range from real-estate portfolio systems to accounting-first platforms. Finance teams should weight accounting accuracy and audit support above portfolio features.', 'This guide explains how to structure a shortlist, which demos to request and which questions expose weak calculation engines.'],
  },
  {
    slug: 'ifrs-16-complete-guide', title: 'IFRS 16 Leases: The Complete Guide With Examples', type: 'Guide', date: '2026-02-26', read: '18 min',
    summary: 'Recognition, measurement, modifications and disclosures with worked examples.',
    body: ['IFRS 16 requires lessees to recognise a right-of-use asset and a lease liability for almost all leases. The liability equals the present value of lease payments not yet paid, discounted at the rate implicit in the lease or the incremental borrowing rate.', 'Worked example: a five-year lease with annual payments of 100,000 in advance and an IBR of 6% gives an initial liability of 446,511 (100,000 × 4.4651, the annuity-due factor). Create the same lease in your LeaseLedger workspace to reproduce the full schedule.', 'Subsequent measurement unwinds interest on the liability and depreciates the ROU asset straight-line. Modifications that are not separate leases trigger a remeasurement with a corresponding adjustment to the ROU asset.'],
  },
  {
    slug: 'asc-842-software-guide', title: '10 Best ASC 842 Software Solutions for Lease Accounting', type: 'Guide', date: '2026-02-18', read: '13 min',
    summary: 'A practical buyer’s guide to ASC 842 tooling, from spreadsheets to AI-native platforms.',
    body: ['ASC 842 introduced the operating versus finance lease distinction for lessees. Operating leases keep a single straight-line lease cost; finance leases split interest and amortization.', 'When evaluating tools, check classification tests (the five criteria), discount rate handling, practical expedients, modification workflows and disclosure outputs.'],
  },
  {
    slug: 'ai-in-auditing', title: 'AI in Auditing: Benefits, Risks, and What to Look For', type: 'Blog', date: '2026-03-12', read: '8 min',
    summary: 'A balanced look at where AI helps auditors and where guardrails are non-negotiable.',
    body: ['AI helps most with extraction, matching and exception surfacing. It helps least where judgement and professional scepticism are the product.', 'Look for traceability from output to source, deterministic math for anything numeric, and the ability to pause or override the system at every step.'],
  },
  {
    slug: 'future-of-lease-accounting', title: 'How AI and Automation Will Shape the Future of Lease Accounting', type: 'Blog', date: '2026-03-20', read: '6 min',
    summary: 'From abstraction to continuous compliance: what the next three years look like.',
    body: ['Lease accounting is moving from periodic spreadsheet rebuilds to continuous, event-driven processing: a document arrives, an abstract is drafted, a schedule is computed and a journal entry is proposed for approval.', 'The accountant’s role shifts toward review, estimation and policy decisions, the parts that need judgement.'],
  },
  {
    slug: 'internal-audit-automation', title: 'Internal Audit Process Automation: 2026 Guide', type: 'Guide', date: '2026-03-27', read: '11 min',
    summary: 'Automating planning, fieldwork and reporting without losing defensibility.',
    body: ['Internal audit automation starts with population access. Once full populations are available, sampling becomes a choice rather than a constraint.', 'Evidence linking and exception workflows come next, followed by reporting that aggregates findings across engagements.'],
  },
];

export const bySlug = (s: string) => ARTICLES.find((a) => a.slug === s);

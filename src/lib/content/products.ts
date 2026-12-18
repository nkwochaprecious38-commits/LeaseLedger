import type { PageSpec, Block } from '@/components/marketing/PageKit';

const rel = (...slugs: string[]): Block => {
  const all: Record<string, [string, string, string]> = {
    'lease-accounting': ['Lease Accounting', 'Classification, schedules and journal entries under four standards.', '/products/lease-accounting'],
    'data-extract': ['Data Extract', 'Structured fields from leases, invoices and contracts.', '/products/data-extract'],
    'document-matching': ['Document Matching', 'Reconcile ledgers to source documents automatically.', '/products/document-matching'],
    'fsv': ['Financial Statement Validation', 'Tick, tie and cross-foot financial statements.', '/products/financial-statement-validation'],
    'ledgi': ['Ledgi Agent', 'An accounting assistant that cites every answer.', '/products/ledgi-agent'],
    'workflows': ['Workflows', 'Governed procedures that produce evidence.', '/products/workflows'],
    'knowledge': ['Knowledge Room', 'Standards, policies and precedent in one place.', '/products/knowledge-room'],
    'audit': ['Audit Suite', 'One connected workspace for audit execution.', '/products/audit-suite'],
    'revenue-assurance': ['Revenue Assurance', 'Verify revenue against contracts and cash.', '/products/revenue-assurance'],
    'substantive-testing': ['Substantive Testing', 'Full-population tests with evidence.', '/products/substantive-testing'],
    'abstraction': ['Lease Abstraction', 'Abstract a lease in minutes, not days.', '/products/lease-abstraction'],
  };
  return { k: 'related', title: 'One connected platform', items: slugs.map((s) => ({ title: all[s][0], body: all[s][1], href: all[s][2] })) };
};

const STATS_NOTE = 'Illustrative scenarios based on typical workloads. Actual results vary by portfolio and process.';

export const PRODUCTS: Record<string, PageSpec> = {
  platform: {
    path: '/platform', eyebrow: 'AI-Powered Accounting Platform', title: 'The Auditable AI Platform for Modern Accounting',
    lead: 'Agents, workflows and a knowledge layer working from the same governed data, so every output can be traced, reviewed and defended.', mock: 'workflow', secondary: ['Why auditable AI', '/trusted-ai'],
    blocks: [
      { k: 'statement', title: 'Connected Execution Across Every Workflow', body: 'Point tools create handoffs. LeaseLedger removes them: documents become structured data, data becomes schedules and entries, and entries become evidence, all inside one workspace.' },
      { k: 'split', eyebrow: 'Agents', title: 'Agents that work like a colleague', body: 'Ledgi reads your contracts, schedules and policies, answers questions with citations, and drafts the work product for your review.', bullets: ['Answers linked to clauses and cells', 'Drafts journal entries for approval', 'Runs only the actions you permit'], mock: 'chat', link: ['Meet Ledgi', '/products/ledgi-agent'] },
      { k: 'split', eyebrow: 'Workflows', title: 'Procedures that run themselves', body: 'Turn your lease close checklist or audit program into a repeatable workflow with owners, due dates, review steps and an audit log.', bullets: ['Templates for close, remeasurement and testing', 'Reviewer sign-off with comments', 'Exportable evidence packs'], mock: 'workflow', flip: true, link: ['Explore workflows', '/products/workflows'] },
      { k: 'split', eyebrow: 'Knowledge', title: 'Standards your team can query', body: 'Load ASC 842, IFRS 16, your accounting policy memos and prior-year conclusions. Agents and workflows answer from them, never from guesswork.', mock: 'knowledge', link: ['Open the Knowledge Room', '/products/knowledge-room'] },
      { k: 'features', title: 'Built for Modern Accounting and Audit Teams', cols: 3, items: [
        { title: 'Control by design', body: 'Role-based access, approval gates and immutable logs on every calculation and edit.' },
        { title: 'Consistency at scale', body: 'The same method applied to every lease, every period, every entity.' },
        { title: 'Audit-readiness built in', body: 'Each number carries its source clause, formula and reviewer.' } ] },
      { k: 'features', title: 'Purpose-built Solutions for Accounting and Audit', cols: 4, items: [
        { title: 'Document Matching', body: 'Reconcile data to the source, automatically.', href: '/products/document-matching' },
        { title: 'Data Extract', body: 'Structured data from any document.', href: '/products/data-extract' },
        { title: 'Financial Statement Validation', body: 'Tick and tie in minutes.', href: '/products/financial-statement-validation' },
        { title: 'Lease Accounting', body: 'ASC 842, IFRS 16, GASB 87, FRS 102.', href: '/products/lease-accounting' } ] },
    ],
  },

  'lease-accounting': {
    path: '/products/lease-accounting', eyebrow: 'Lease accounting software', title: 'AI-powered lease accounting software',
    lead: 'Classify leases, compute liabilities and ROU assets, post journal entries and produce disclosures under ASC 842, IFRS 16, GASB 87 and FRS 102.', mock: 'journal', cta: ['Start free trial', '/signup'], secondary: ['Book a demo', '/book-a-demo'],
    blocks: [
      { k: 'statement', title: 'Effortless lease accounting compliance', body: 'Upload a lease and LeaseLedger drafts the abstract, applies the classification tests, builds the amortization schedule and proposes the entries. You review and approve.' },
      { k: 'features', title: 'What is lease accounting software?', intro: 'It centralizes every lease, calculates the accounting required by the standards and keeps the supporting evidence. Done well it replaces the spreadsheet, the abstract binder and the year-end scramble.', cols: 3, items: [
        { title: 'A governed lease register', body: 'One record per lease with terms, options, modifications, documents and history.' },
        { title: 'A deterministic calculation engine', body: 'Present values, interest, amortization and straight-line cost computed with reproducible formulas, never by a language model.' },
        { title: 'Reporting and disclosures', body: 'Roll-forwards, maturity analysis and weighted-average term and rate, ready for the footnotes.' } ] },
      { k: 'tabs', title: 'Every standard, one engine', intro: 'Choose the framework per lease or per entity. Differences in classification, expense pattern and disclosure are handled for you.', items: [
        { tab: 'ASC 842', title: 'US GAAP lessee accounting', body: 'Operating leases keep a single straight-line lease cost; finance leases split interest and amortization.', bullets: ['Five-test classification', 'Practical expedients tracked per portfolio', 'Operating and finance disclosures'] },
        { tab: 'IFRS 16', title: 'Single lessee model', body: 'Every lease creates an ROU asset and a lease liability, with depreciation and interest expensed separately.', bullets: ['Short-term and low-value exemptions', 'Remeasurement on index changes', 'Maturity analysis by band'] },
        { tab: 'GASB 87', title: 'Public sector leases', body: 'Lease liability and intangible right-to-use asset, with inflows and outflows presented for governments.', bullets: ['Lessee and lessor views', 'Short-term lease handling', 'Note disclosure templates'] },
        { tab: 'FRS 102 (UK)', title: 'UK and Ireland reporting', body: 'Support for the current finance and operating lease model and for the upcoming on-balance-sheet changes.', bullets: ['Transition-ready schedules', 'Parallel reporting', 'Lessee disclosure support'] } ] },
      { k: 'split', eyebrow: 'Workflow', title: 'From contract to journal entry', body: 'Each step is visible: extracted field, calculation input, schedule row and posted entry. Click any figure to see where it came from.', bullets: ['Initial recognition and remeasurement', 'Modifications, terminations and renewals', 'Per-lease currency tracking'], mock: 'journal' },
      { k: 'stats', title: 'Achieving meaningful results', note: STATS_NOTE, items: [{ stat: '↓ 90%', label: 'time abstracting lease documents' }, { stat: '↓ 60%', label: 'close effort on lease entries' }, { stat: '100%', label: 'of figures linked to a source' }] },
      { k: 'features', title: 'Why choose LeaseLedger lease accounting software?', cols: 3, tone: 'sage', items: [
        { title: 'Gain precision and peace of mind', body: 'Reproducible math with a formula trail. Auditors can re-perform any balance.' },
        { title: 'Break down silos, securely', body: 'Finance, real estate and audit share one register with role-based permissions.' },
        { title: 'Save time with our AI', body: 'AI handles reading and drafting; you handle judgement and approval.' } ] },
      { k: 'faq', title: 'Lease accounting software FAQs', items: [
        { q: 'Does AI calculate the lease liability?', a: 'No. AI extracts and suggests inputs. All present-value, interest and amortization figures come from a deterministic engine so the same inputs always yield the same outputs.' },
        { q: 'Which discount rates are supported?', a: 'You can enter the rate implicit in the lease or an incremental borrowing rate per lease, and keep a rate table by term and currency.' },
        { q: 'How are modifications handled?', a: 'A modification creates a dated version of the lease. The engine remeasures the liability and adjusts the ROU asset from the effective date, preserving history.' },
        { q: 'Can I export to my ERP?', a: 'Journal entries export as CSV today. Direct ERP connectors are on the roadmap and are not yet available.' },
        { q: 'Is there a free trial?', a: 'Yes. Create an account and load your first leases. See Pricing for plan limits.' } ] },
      rel('abstraction', 'data-extract', 'ledgi', 'audit'),
    ],
  },

  'lease-abstraction': {
    path: '/products/lease-abstraction', eyebrow: 'Lease abstraction software', title: 'Lease abstraction, done in minutes',
    lead: 'Upload a lease PDF and get a structured abstract with every field linked to the paragraph it came from.', mock: 'extract', cta: ['Try abstraction', '/signup'],
    blocks: [
      { k: 'statement', title: 'AI-powered with precision', body: 'Abstraction is where lease accounting is won or lost. LeaseLedger reads the full document, proposes values with confidence scores and asks you to confirm the ones that matter.' },
      { k: 'features', title: 'AI features built for finance teams', cols: 4, items: [
        { title: 'Smart data', body: 'Dates, rent steps, options, deposits, CAM and indexation captured as structured fields.' },
        { title: 'AI contextualization', body: 'Distinguishes a renewal option from a purchase option and flags reasonably-certain judgments.' },
        { title: 'Translations and summarization', body: 'Read leases in other languages and get a plain-English summary alongside the original.' },
        { title: 'Bespoke field extraction', body: 'Add your own fields, such as break clauses or landlord consent, and extract them across the portfolio.' } ] },
      { k: 'split', title: 'Review beside the source', body: 'The abstract sits next to the document. Click a field and the supporting text is highlighted. Accept, edit or reject in seconds.', bullets: ['Confidence score per field', 'Edit history for every value', 'One click to create the lease record'], mock: 'extract' },
      { k: 'steps', title: 'How it works', items: [
        { title: 'Upload', body: 'Drop in PDFs or scanned leases, singly or in bulk.' }, { title: 'Extract', body: 'AI proposes values and cites the clause for each.' }, { title: 'Review', body: 'Confirm or correct, with differences highlighted.' }, { title: 'Create', body: 'Push the confirmed abstract into the lease register and schedule.' } ] },
      { k: 'stats', title: 'We help customers achieve meaningful results', note: STATS_NOTE, items: [{ stat: '< 5 min', label: 'typical time to a reviewable abstract' }, { stat: '40+', label: 'standard fields extracted' }, { stat: '1 click', label: 'from abstract to lease record' }] },
      { k: 'dark', eyebrow: 'See it in action', title: 'Boost accuracy, save time, and minimize risk', body: 'Bring a lease you know well and compare the abstract to your own.', cta: ['Book a demo', '/book-a-demo'] },
      rel('data-extract', 'lease-accounting', 'document-matching', 'ledgi'),
    ],
  },

  'data-extract': {
    path: '/products/data-extract', eyebrow: 'Data Extract', title: 'Data extraction software for accounting and audit',
    lead: 'Turn contracts, invoices, statements and agreements into clean, traceable data, with the source highlighted for every field.', mock: 'extract',
    blocks: [
      { k: 'statement', title: 'Your data is buried in documents', body: 'Teams re-key numbers from PDFs into spreadsheets and hope nothing slips. Extraction should be fast, but it should also be inspectable.' },
      { k: 'features', title: 'AI data extraction built for accounting documents', cols: 3, items: [
        { title: 'Any layout', body: 'Native PDFs, scans and photographs, tables and free text.' }, { title: 'Any language', body: 'Extract from non-English documents with translated output.' }, { title: 'Any volume', body: 'Single documents or thousand-document batches with a progress queue.' } ] },
      { k: 'features', title: 'Built for audit and accounting teams', cols: 4, tone: 'sage', items: [
        { title: 'Smart data', body: 'Typed fields with units, currencies and dates normalized.' }, { title: 'AI-powered contextualization', body: 'Understands what a clause means, not just where it is.' }, { title: 'Translations and summarization', body: 'Summaries and translations with the original text retained.' }, { title: 'Bespoke field extraction', body: 'Define the fields you need in plain language.' } ] },
      { k: 'steps', title: 'From document to dataset', items: [{ title: 'Define', body: 'Choose a template or describe your fields.' }, { title: 'Extract', body: 'AI reads the documents and proposes values.' }, { title: 'Verify', body: 'See every value beside its source.' }, { title: 'Export', body: 'Push to the lease register, CSV or your tools.' }] },
      { k: 'faq', title: 'Data Extract FAQs', items: [
        { q: 'What file types are supported?', a: 'PDF and common image formats. Scanned documents are read with vision models.' },
        { q: 'How do I know a value is right?', a: 'Each value has a confidence score and a highlighted source passage, and low-confidence values are flagged for review.' },
        { q: 'Is my data used to train models?', a: 'LeaseLedger does not train models on customer documents. Documents are processed through the AI provider configured by your administrator.' } ] },
      rel('lease-accounting', 'document-matching', 'fsv', 'ledgi'),
    ],
  },

  'document-matching': {
    path: '/products/document-matching', status: 'preview', eyebrow: 'Document Matching', title: 'Data reconciliation software, tied to the source',
    lead: 'Match ledger entries, schedules and sub-ledgers to the documents that support them, and surface only the exceptions.', mock: 'workflow',
    blocks: [
      { k: 'statement', title: 'Manual data matching is slow and error-prone', body: 'Vouching and tracing are essential and repetitive. Matching engines should do the comparison; people should review the differences.' },
      { k: 'steps', title: 'How Document Matching works', items: [{ title: 'Connect', body: 'Bring in the ledger extract and the supporting documents.' }, { title: 'Match', body: 'Rules and AI pair records on amount, date, party and reference.' }, { title: 'Review', body: 'Exceptions are queued with the evidence side by side.' }, { title: 'Conclude', body: 'Sign off and export the evidence pack.' }] },
      { k: 'features', title: 'Built for audit and accounting teams', cols: 3, items: [
        { title: 'External audit', body: 'Vouch samples or full populations to source and keep the trail for the file.' }, { title: 'Internal audit', body: 'Reconcile whole populations rather than samples, and track exceptions to closure.' }, { title: 'Corporate accounting', body: 'Close faster by clearing reconciling items automatically each period.' } ] },
      { k: 'stats', title: 'Results from audit and accounting leaders', note: STATS_NOTE, items: [{ stat: '↓ 70%', label: 'time on vouching and tracing' }, { stat: '100%', label: 'population coverage' }, { stat: '0', label: 'untraceable matches' }] },
      rel('data-extract', 'fsv', 'ledgi', 'workflows'),
    ],
  },

  'financial-statement-validation': {
    path: '/products/financial-statement-validation', status: 'preview', eyebrow: 'Financial statement validation', title: 'Automate validation with AI-native financial statement software',
    lead: 'Foot, cross-foot, tick and tie the whole financial statement package in minutes, and compare every version.', mock: 'journal',
    blocks: [
      { k: 'statement', title: 'Manual ticking and tying slows your financial team down', body: 'Late changes and last-minute versions turn review into rework. Automation keeps pace with the draft.' },
      { k: 'features', title: 'Audit-ready financial validation with AI', cols: 4, items: [
        { title: 'Mathematical accuracy', body: 'Every subtotal, total and note table recomputed.' }, { title: 'Inner-consistency', body: 'Numbers quoted in text agree with tables and notes.' }, { title: 'Year-over-year comparison', body: 'Movements flagged against prior-year statements.' }, { title: 'Version comparison', body: 'See exactly what changed between drafts.' } ] },
      { k: 'steps', title: 'How financial statement validation software works', items: [{ title: 'Upload', body: 'Statements and notes in PDF or Word.' }, { title: 'Validate', body: 'Checks run across math, consistency and comparatives.' }, { title: 'Resolve', body: 'Review flagged items with the page highlighted.' }, { title: 'Sign off', body: 'Export a tickmarked report.' }] },
      { k: 'features', title: 'As simple as it is sophisticated', cols: 3, tone: 'sage', items: [{ title: 'Efficiency at scale', body: 'Hundreds of pages checked in minutes.' }, { title: 'Data you can trust', body: 'Calculations are deterministic and logged.' }, { title: 'Enterprise-ready', body: 'Role-based access and approval workflows.' }] },
      { k: 'stats', title: 'Actual results from financial leaders', note: STATS_NOTE, items: [{ stat: '↓ 80%', label: 'review time per package' }, { stat: '3x', label: 'more checks than manual' }, { stat: '<10 min', label: 'for a full re-validation' }] },
      rel('document-matching', 'data-extract', 'audit', 'ledgi'),
    ],
  },

  'revenue-assurance': {
    path: '/products/revenue-assurance', status: 'preview', eyebrow: 'Revenue Assurance', title: 'Automation built for efficient, accurate revenue assurance',
    lead: 'Verify recognized revenue against contracts, invoices and cash with full-population analysis.', mock: 'workflow',
    blocks: [
      { k: 'statement', title: 'A smarter path, powered by AI', body: 'Revenue is judgement-heavy and data-heavy. We take the data work, so you can spend your time on the judgement.' },
      { k: 'features', title: 'Why work with LeaseLedger?', cols: 3, items: [{ title: 'Gain precision and peace of mind', body: 'Every recognized amount reconciles to a contract term.' }, { title: 'Break down silos, securely', body: 'Sales ops, billing and finance share a governed dataset.' }, { title: 'Save time with our AI', body: 'Contracts are read once and reused across periods.' }] },
      { k: 'steps', title: 'Save time, boost revenue, and work smarter', items: [{ title: 'Ingest', body: 'Contracts, invoices and ledgers.' }, { title: 'Compare', body: 'Expected vs. billed vs. recognized.' }, { title: 'Investigate', body: 'Drill from variance to clause.' }, { title: 'Correct', body: 'Raise adjustments with evidence.' }] },
      { k: 'faq', title: 'Revenue Assurance FAQs', items: [{ q: 'Is this a revenue recognition engine?', a: 'It is an assurance layer. It tests revenue against contract terms and surfaces differences; it does not replace your revenue sub-ledger.' }, { q: 'Which systems can feed it?', a: 'CSV and spreadsheet uploads today, with API connectors planned.' }] },
      rel('lease-accounting', 'audit', 'ledgi', 'document-matching'),
    ],
  },

  'revenue-leakage': {
    path: '/products/revenue-leakage', status: 'preview', eyebrow: 'Revenue Leakage Prevention Software', title: 'Stay ahead of revenue leakage',
    lead: 'Find billing gaps, missed escalations and contract-to-invoice mismatches before they become write-offs.', mock: 'journal',
    blocks: [
      { k: 'statement', title: 'Revenue leakage hides in manual processes', body: 'Rent escalations missed, usage unbilled, discounts left running. These small gaps compound quietly.' },
      { k: 'features', title: 'Surface revenue discrepancies instantly', cols: 2, items: [{ title: 'Connect revenue data across systems', body: 'Bring contracts, billing and ledgers into one comparison.' }, { title: 'Validate revenue against source documents', body: 'Expected amounts are computed from contract terms and compared line by line.' }, { title: 'Run financial statement review', body: 'Check that revenue disclosures agree to the underlying data.' }, { title: 'One platform for accounting workflows', body: 'Raise, assign and close each finding without leaving the workspace.' }] },
      { k: 'stats', title: 'Find and fix revenue leakage faster', note: STATS_NOTE, items: [{ stat: '1–3%', label: 'revenue commonly at risk in manual billing' }, { stat: 'Daily', label: 'automated variance monitoring' }, { stat: '1 view', label: 'for each finding and its evidence' }] },
      { k: 'faq', title: 'Revenue Leakage Prevention FAQs', items: [{ q: 'What counts as leakage?', a: 'Any amount owed under a contract that is not billed or collected: missed escalations, expired discounts still applied, or unbilled pass-throughs.' }, { q: 'Is the 1–3% figure a guarantee?', a: 'No. It is a commonly cited range for manual billing environments and is not a promise of results.' }] },
      rel('revenue-assurance', 'document-matching', 'lease-accounting', 'ledgi'),
    ],
  },

  'ledgi-agent': {
    path: '/products/ledgi-agent', eyebrow: 'AI-powered financial assistant', title: 'Auditable Agents: driven by data, anchored in truth',
    lead: 'Ledgi answers lease and accounting questions from your own data and policies, and shows the source every time.', mock: 'chat', cta: ['Try Ledgi', '/signup'],
    blocks: [
      { k: 'statement', title: 'Audit teams are stuck in spreadsheets', body: 'Questions that should take seconds take days of searching. An agent with access to your register and your standards can answer in one step.' },
      { k: 'features', title: 'Agents that speak accounting', cols: 3, items: [{ title: 'Built with financial DNA at its core', body: 'Prompts, tools and checks encode accounting practice, not general chat.' }, { title: 'Powered by your data', body: 'Ledgi reads your lease register, schedules and uploaded documents.' }, { title: 'Backed by a source, every time', body: 'Each answer links to a record, clause or calculation.' }] },
      { k: 'steps', title: 'How Ledgi works as your AI-powered financial assistant', items: [{ title: 'Ask', body: 'Natural-language questions about your portfolio.' }, { title: 'Retrieve', body: 'Relevant leases, schedules and policies are pulled in.' }, { title: 'Answer', body: 'A concise response with cited records.' }, { title: 'Act', body: 'Draft entries or tasks for your approval.' }] },
      { k: 'features', title: 'What you can ask', cols: 3, tone: 'sage', items: [{ title: 'Research standards and policies with cited answers', body: 'How does our policy treat renewal options reasonably certain of exercise?' }, { title: 'Summarize thousands of documents at once', body: 'List every lease with a termination option inside 12 months.' }, { title: 'Analyze leases, contracts and statements', body: 'What is the total remaining liability for leases expiring this year?' }] },
      { k: 'dark', eyebrow: 'Guardrails', title: 'Numbers come from the engine, not the model', body: 'Ledgi retrieves figures computed by the deterministic calculation engine and quotes them. It does not do arithmetic on its own.', cta: ['Read about Trusted AI', '/trusted-ai'] },
      rel('knowledge', 'workflows', 'lease-accounting', 'data-extract'),
    ],
  },

  workflows: {
    path: '/products/workflows', status: 'preview', eyebrow: 'Workflows', title: 'Accounting workflow automation backed by auditable AI',
    lead: 'Run the lease close, remeasurements and audit procedures as governed workflows with owners, review gates and evidence.', mock: 'workflow',
    blocks: [
      { k: 'statement', title: 'Manual handoffs slow accounting and audit work down', body: 'Emails, shared folders and status meetings are where deadlines go to die. Workflows make the process explicit.' },
      { k: 'features', title: 'Accounting workflow automation for accounting and audit teams', cols: 3, items: [{ title: 'Templates', body: 'Start from lease close, modification, year-end and testing templates.' }, { title: 'Assignments', body: 'Owners, due dates and reminders for every step.' }, { title: 'Review gates', body: 'Preparer and reviewer sign-off, enforced.' }] },
      { k: 'features', title: 'Control, consistency, and audit-readiness built in', cols: 3, tone: 'sage', items: [{ title: 'Control', body: 'Permissions govern who can run, edit and approve.' }, { title: 'Consistency', body: 'The same steps every period, every entity.' }, { title: 'Audit-readiness', body: 'Every action is logged with who, what and when.' }] },
      { k: 'split', title: 'Workflows grounded in standards, accelerated by AI', body: 'Ledgi answers with citations and the Knowledge Room keeps methodology in one place, built by former accountants and auditors.', bullets: ['Cited answers powered by Ledgi', 'Standards and methodology in one place', 'Built by accountants and auditors'], mock: 'chat' },
      rel('lease-accounting', 'data-extract', 'document-matching', 'fsv'),
    ],
  },

  'knowledge-room': {
    path: '/products/knowledge-room', status: 'preview', eyebrow: 'Knowledge Room', title: 'The intelligence layer connected to your accounting workflow',
    lead: 'Standards, regulations and your firm’s own precedent, searchable and cited, inside the work.', mock: 'knowledge',
    blocks: [
      { k: 'statement', title: 'One source of truth across all frameworks', body: 'Different entities follow different frameworks. The Knowledge Room keeps them side by side so teams apply the right one.' },
      { k: 'features', title: 'What lives in the Knowledge Room', cols: 3, items: [{ title: 'Accounting & audit standards', body: 'ASC 842, IFRS 16, GASB 87, FRS 102 and auditing standards.' }, { title: 'Industry-specific regulations', body: 'Sector rules and guidance for the industries you serve.' }, { title: 'Firm knowledge & historical precedent', body: 'Policy memos, prior conclusions and checklists.' }] },
      { k: 'split', title: 'Knowledge that powers action', body: 'Knowledge is not a library you visit. It feeds Ledgi and workflows so the right guidance appears where the work happens.', mock: 'chat' },
      { k: 'statement', title: 'From static documentation to dynamic intelligence', body: 'Upload a memo and it becomes a source your agents cite. Update it once and every future answer reflects the change.' },
      rel('ledgi', 'workflows', 'lease-accounting', 'audit'),
    ],
  },

  'audit-suite': {
    path: '/products/audit-suite', status: 'preview', eyebrow: 'Audit Software', title: 'AI audit software for faster, defensible audits',
    lead: 'Automate extraction, vouching, testing and tick-and-tie, and keep the whole engagement in one workspace.', mock: 'workflow',
    blocks: [
      { k: 'statement', title: 'AI-powered audit automations', body: 'Audit work is evidence work. LeaseLedger automates the evidence handling so auditors can spend time on conclusions.' },
      { k: 'features', title: 'Faster, error-free audits with LeaseLedger', cols: 4, items: [{ title: 'AI that works the way auditors do', body: 'Procedures, samples and conclusions mirror the audit file.' }, { title: 'Collaborate in real time', body: 'Preparers, reviewers and clients work from one source.' }, { title: 'Improve accuracy', body: 'Re-performance is automatic and logged.' }, { title: 'Elevate managed services', body: 'Offer new, higher-margin services with the same team.' }] },
      { k: 'stats', title: 'Save time with AI', note: STATS_NOTE, items: [{ stat: '↓ 50%', label: 'time on manual audit tasks' }, { stat: '3 hrs → 10 min', label: 'for a typical calculation re-performance' }, { stat: '100%', label: 'of procedures linked to evidence' }] },
      { k: 'faq', title: 'Audit software FAQs', items: [{ q: 'Does it replace my audit methodology?', a: 'No. You load your methodology as workflows and checklists; LeaseLedger runs and records them.' }, { q: 'Can clients upload evidence directly?', a: 'Yes, through a shared engagement workspace with scoped permissions.' }] },
      { k: 'dark', eyebrow: 'Partners', title: 'Join our partner network', body: 'Audit and advisory firms can offer LeaseLedger to clients as part of managed services.', cta: ['Explore partnerships', '/partners'] },
      rel('substantive-testing', 'document-matching', 'fsv', 'ledgi'),
    ],
  },

  'substantive-testing': {
    path: '/products/substantive-testing', status: 'preview', eyebrow: 'Substantive Testing Automation', title: 'Better testing, full defensibility',
    lead: 'Run substantive tests across full populations, link every exception to evidence and keep reviewers in control.', mock: 'workflow',
    blocks: [
      { k: 'statement', title: 'Leave tedious substantive testing in the past', body: 'Sampling exists because testing is expensive. When the cost drops, you can test everything.' },
      { k: 'features', title: 'One piece of the connected audit', cols: 4, items: [{ title: 'Financial Statement Validation', body: 'Confirm the numbers add up.', href: '/products/financial-statement-validation' }, { title: 'Data Match', body: 'Tie records to documents.', href: '/products/document-matching' }, { title: 'Data Extract', body: 'Capture the evidence.', href: '/products/data-extract' }, { title: 'Ledgi', body: 'Ask questions of the results.', href: '/products/ledgi-agent' }] },
      { k: 'split', eyebrow: 'Execution layer', title: 'Your accelerated execution layer', body: 'Define the test once. Run it on the population. Review exceptions with the evidence beside them.', mock: 'workflow' },
      { k: 'faq', title: 'Substantive Testing FAQs', items: [{ q: 'Can I still sample?', a: 'Yes. Sampling and full-population testing are both supported; you choose per procedure.' }, { q: 'How are exceptions documented?', a: 'Each exception stores the population row, the evidence and the reviewer’s conclusion.' }] },
      rel('audit', 'document-matching', 'fsv', 'ledgi'),
    ],
  },
};

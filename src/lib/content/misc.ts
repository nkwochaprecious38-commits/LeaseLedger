export const STORIES = [
  { slug: 'retail-portfolio-scenario', name: 'Multi-site retailer', headline: '↓ 90% time spent on lease abstraction', sub: 'Scenario: 200 store leases abstracted for quarter-end', body: ['A retailer with 200 store leases rebuilt its abstract spreadsheet every quarter. In this scenario the team uploads each lease, reviews the AI-drafted abstract beside the source and confirms fields in minutes.', 'Calculations run in the deterministic engine, so the reviewed abstract flows directly into schedules and journal entries.', 'Outcome modelled: abstraction effort falls by roughly nine tenths while every value remains linked to a clause.'] },
  { slug: 'audit-support-scenario', name: 'Mid-size audit firm', headline: '↓ 50% time on manual audit tasks', sub: 'Scenario: year-end lease balance re-performance', body: ['An audit team must re-perform lease liabilities for a client with 120 leases. Instead of rebuilding schedules, they load the lease terms and compare LeaseLedger’s schedule with the client’s.', 'Differences are isolated to specific leases and periods, and each links to the input that caused it.', 'Outcome modelled: re-performance time falls by about half, with a full trail for the working paper.'] },
  { slug: 'multi-entity-scenario', name: 'Global group', headline: '30 days saved on annual lease accounting', sub: 'Scenario: group reporting across currencies', body: ['A group with entities in five currencies consolidates lease balances by spreadsheet. In this scenario each entity maintains its own register with its own rates, and group reporting aggregates them.', 'Modifications are versioned and remeasured from their effective dates.', 'Outcome modelled: roughly a month of annual effort removed from the close calendar.'] },
];

export const GLOSSARY = [
  ['Right-of-use (ROU) asset', 'The lessee’s asset representing its right to use the underlying asset over the lease term. Initially equals the lease liability plus initial direct costs and prepayments, less incentives.'],
  ['Lease liability', 'The present value of lease payments not yet paid, discounted at the rate implicit in the lease or the incremental borrowing rate.'],
  ['Incremental borrowing rate (IBR)', 'The rate a lessee would pay to borrow, over a similar term and with similar security, the funds needed to obtain an asset of similar value.'],
  ['Operating lease (ASC 842)', 'A lease whose cost is recognized on a straight-line basis as a single lease expense.'],
  ['Finance lease (ASC 842)', 'A lease treated like a financed purchase: interest on the liability and amortization of the ROU asset are recognized separately.'],
  ['Lease term', 'The non-cancellable period plus periods covered by options that the lessee is reasonably certain to exercise.'],
  ['Reasonably certain', 'A high threshold used to decide whether renewal or purchase options are included in the lease term.'],
  ['Lease modification', 'A change to the scope or consideration of a lease that was not part of the original terms; may require remeasurement.'],
  ['Remeasurement', 'Recalculating the lease liability and adjusting the ROU asset after a change in term, payments or assessment.'],
  ['Variable lease payment', 'Payments that vary with usage, sales or an index; only index- or rate-based amounts are included in the liability initially.'],
  ['Short-term lease exemption', 'A practical election to exclude leases of 12 months or less from balance-sheet recognition.'],
  ['Initial direct costs', 'Incremental costs of obtaining a lease that would not have been incurred otherwise, such as commissions.'],
  ['Straight-line lease cost', 'Total remaining lease payments spread evenly across the lease term.'],
  ['Embedded lease', 'A contract that is not labeled a lease but conveys the right to control an identified asset.'],
  ['Maturity analysis', 'A disclosure of undiscounted lease payments by period, reconciled to the lease liability.'],
  ['GASB 87', 'Governmental accounting standard that requires recognition of lease liabilities and intangible right-to-use assets.'],
  ['IFRS 16', 'IASB standard that eliminates the operating/finance split for lessees and recognizes nearly all leases on balance sheet.'],
  ['FRS 102', 'UK and Ireland financial reporting standard; lease accounting changes are phasing in on-balance-sheet treatment.'],
] as const;

export const UPDATES = [
  { date: '2026-12-01', title: 'Lease register and calculation engine', body: 'Create leases and generate ASC 842 operating, ASC 842 finance and IFRS 16 schedules with journal entries.' },
  { date: '2026-12-08', title: 'AI lease abstraction', body: 'Upload a lease PDF and review an AI-drafted abstract before creating the lease record.' },
  { date: '2026-12-12', title: 'Ledgi assistant', body: 'Ask questions about your portfolio and receive answers grounded in your register.' },
  { date: '2026-12-15', title: 'Plans and billing', body: 'Choose a plan, track usage and manage your subscription from Billing.' },
];

export const EVENTS = [
  { title: 'Lease accounting close: a 5-day playbook', kind: 'Webinar', when: 'Dates to be announced', body: 'A practical walkthrough of a lease close, from new leases to journal entries.' },
  { title: 'Auditable AI for finance teams', kind: 'Webinar', when: 'Dates to be announced', body: 'What to ask any vendor before you trust AI with accounting data.' },
  { title: 'IFRS 16 and ASC 842 side by side', kind: 'Workshop', when: 'Dates to be announced', body: 'Understand where the standards diverge and how it affects your schedules.' },
];

export const NEWS = [
  { date: '2026-12-01', title: 'LeaseLedger launches auditable AI for lease accounting', body: 'LeaseLedger introduces a lease accounting platform that pairs AI extraction with a deterministic calculation engine and a complete audit trail.' },
];

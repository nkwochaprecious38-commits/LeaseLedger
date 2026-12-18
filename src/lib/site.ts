export const SITE = {
  name: 'LeaseLedger',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  tagline: 'Lease accounting software with auditable AI',
};

export type NavItem = { label: string; href: string; desc?: string };
export type NavGroup = { label: string; href?: string; columns?: { title: string; items: NavItem[] }[]; items?: NavItem[] };

export const NAV: NavGroup[] = [
  { label: 'Trusted AI', href: '/trusted-ai' },
  {
    label: 'Platform',
    columns: [
      {
        title: 'The platform',
        items: [
          { label: 'Overview', href: '/platform', desc: 'Agents, workflows and knowledge on one platform' },
          { label: 'Ledgi Agent', href: '/products/ledgi-agent', desc: 'Your always-on accounting assistant' },
          { label: 'Workflows', href: '/products/workflows', desc: 'Automate lease and audit procedures' },
          { label: 'Knowledge Room', href: '/products/knowledge-room', desc: 'Standards and policy in one place' },
        ],
      },
      {
        title: 'Solutions',
        items: [
          { label: 'Lease Accounting', href: '/products/lease-accounting', desc: 'ASC 842, IFRS 16, GASB 87, FRS 102' },
          { label: 'Lease Abstraction', href: '/products/lease-abstraction', desc: 'Lease data from documents in minutes' },
          { label: 'Data Extract', href: '/products/data-extract', desc: 'Structured data from any document' },
          { label: 'Document Matching', href: '/products/document-matching', desc: 'Tie every figure to its source' },
          { label: 'Financial Statement Validation', href: '/products/financial-statement-validation' },
          { label: 'Revenue Assurance', href: '/products/revenue-assurance' },
          { label: 'Revenue Leakage', href: '/products/revenue-leakage' },
          { label: 'Substantive Testing', href: '/products/substantive-testing' },
          { label: 'Audit Suite', href: '/products/audit-suite' },
        ],
      },
    ],
  },
  {
    label: 'Solutions',
    items: [
      { label: 'Finance & Accounting', href: '/solutions/finance-and-accounting', desc: 'Close faster with confidence' },
      { label: 'Internal Audit', href: '/solutions/internal-audit', desc: 'Full-population testing and evidence' },
      { label: 'External Audit', href: '/solutions/audit-teams', desc: 'Automate testing, vouching and tracing' },
      { label: 'Managed Services', href: '/solutions/managed-services', desc: 'Offer new services without the overhead' },
    ],
  },
  { label: 'Pricing', href: '/pricing' },
  {
    label: 'Resources',
    items: [
      { label: 'Blog', href: '/resources', desc: 'Guides and perspectives' },
      { label: 'Webinars & Events', href: '/events' },
      { label: 'Customer Stories', href: '/customer-stories' },
      { label: 'Compliance Glossary', href: '/glossary' },
      { label: 'Product Updates', href: '/product-updates' },
      { label: 'Security & Trust', href: '/security' },
    ],
  },
  {
    label: 'Company',
    items: [
      { label: 'About', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Partners', href: '/partners' },
      { label: 'Newsroom', href: '/newsroom' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export const FOOTER = [
  { title: 'Platform', links: [['Overview', '/platform'], ['Ledgi Agent', '/products/ledgi-agent'], ['Workflows', '/products/workflows'], ['Knowledge', '/products/knowledge-room'], ['Trusted AI', '/trusted-ai']] },
  {
    title: 'Solutions',
    links: [['Lease Accounting', '/products/lease-accounting'], ['Lease Abstraction', '/products/lease-abstraction'], ['Document Matching', '/products/document-matching'], ['Data Extraction', '/products/data-extract'], ['Financial Statement Validation', '/products/financial-statement-validation'], ['Revenue Assurance', '/products/revenue-assurance'], ['Revenue Leakage', '/products/revenue-leakage'], ['Substantive Testing', '/products/substantive-testing'], ['Audit Suite', '/products/audit-suite']],
  },
  { title: 'Who We Serve', links: [['Finance & Accounting', '/solutions/finance-and-accounting'], ['Internal Audit', '/solutions/internal-audit'], ['External Audit', '/solutions/audit-teams'], ['Managed Services', '/solutions/managed-services'], ['Pricing', '/pricing']] },
  { title: 'Resources', links: [['Blog', '/resources'], ['Webinars & Events', '/events'], ['Security & Trust', '/security'], ['Product Updates', '/product-updates'], ['Customer Stories', '/customer-stories'], ['Compliance Glossary', '/glossary']] },
  { title: 'Company', links: [['About', '/about'], ['Careers', '/careers'], ['Contact', '/contact'], ['Newsroom', '/newsroom'], ['Partners', '/partners']] },
] as const;

import { PageHero, Blocks } from '@/components/marketing/PageKit';
export const metadata = { title: 'Security and Trust' };
export default function Page() {
  return (<>
    <PageHero p={{ path: '/security', eyebrow: 'Security and Trust', title: 'Security you can sign off on', lead: 'How we protect lease data, control access and keep AI inside clear boundaries.', cta: ['Contact security', '/contact'], blocks: [] }} />
    <Blocks blocks={[
      { k: 'features', title: 'Enterprise-grade security practices', cols: 3, items: [
        { title: 'Tenant isolation', body: 'Every record is protected by PostgreSQL row-level security so users only see their own organization’s data.' },
        { title: 'Encryption', body: 'Data is encrypted in transit with TLS and at rest by our database and storage provider.' },
        { title: 'Private document storage', body: 'Uploaded leases live in private storage buckets, accessed through short-lived signed URLs.' },
        { title: 'Server-side secrets', body: 'AI and payment credentials are held server-side and never shipped to the browser.' },
        { title: 'Verified payments', body: 'Plans change only after Stripe confirms payment via a signature-verified webhook.' },
        { title: 'Audit trail', body: 'Lease edits, approvals and journal entry postings are logged with user and timestamp.' }] },
      { k: 'statement', title: 'Built by people who understand the stakes', body: 'Finance data is sensitive. We keep the architecture simple, minimize third parties and document what each one receives.' },
      { k: 'features', title: 'What we are transparent about', cols: 2, tone: 'sage', items: [
        { title: 'Certifications', body: 'LeaseLedger relies on infrastructure providers that hold SOC 2 attestations. LeaseLedger itself has not yet completed an independent SOC 2 audit.' },
        { title: 'AI processing', body: 'When you run extraction or use Ledgi, relevant document text is sent to the configured AI provider (Google Gemini) to produce the output.' }] },
      { k: 'faq', title: 'Security FAQs', items: [
        { q: 'Where is data stored?', a: 'In a Supabase (PostgreSQL) project in the region chosen by the administrator.' },
        { q: 'Can I delete my data?', a: 'Yes. Leases, documents and your account can be deleted from Settings, and we will remove remaining data on request.' },
        { q: 'Do you train models on my documents?', a: 'No. LeaseLedger does not train models on customer data.' }] },
    ]} />
  </>);
}

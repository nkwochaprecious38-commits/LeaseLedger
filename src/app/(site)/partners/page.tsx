import { PageHero, Blocks } from '@/components/marketing/PageKit';
export const metadata = { title: 'Partners' };
export default function Page() {
  return (<>
    <PageHero p={{ path: '/partners', eyebrow: 'Partners & Alliances', title: 'You’re in good company.', lead: 'We work with accounting firms, audit technology providers and standard setters to make lease accounting simpler.', cta: ['Become a partner', '/contact'], blocks: [] }} />
    <Blocks blocks={[
      { k: 'features', title: 'Partner programs', cols: 3, items: [{ title: 'Accounting firm networks', body: 'Offer lease accounting as a managed service to clients.' }, { title: 'Audit tech partners', body: 'Integrate LeaseLedger data into your audit tools.' }, { title: 'Strategic partners', body: 'Joint solutions with ERP and real-estate systems.' }] },
      { k: 'features', title: 'Standards we build to', cols: 4, tone: 'sage', items: [{ title: 'FASB ASC 842', body: 'US GAAP leases.' }, { title: 'IFRS 16', body: 'IASB leases standard.' }, { title: 'GASB 87', body: 'Government leases.' }, { title: 'FRS 102', body: 'UK and Ireland GAAP.' }] },
      { k: 'dark', title: 'Join our partner network', body: 'Tell us about your firm and we will share partner terms.', cta: ['Contact partnerships', '/contact'] },
    ]} />
  </>);
}

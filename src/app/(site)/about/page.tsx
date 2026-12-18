import { PageHero, Blocks } from '@/components/marketing/PageKit';
export const metadata = { title: 'About' };
export default function Page() {
  return (<>
    <PageHero p={{ path: '/about', eyebrow: 'About LeaseLedger', title: 'Our vision is to make the future accountable.', lead: 'We build software that gives finance and audit professionals the leverage of AI without giving up the evidence behind their conclusions.', secondary: ['Careers', '/careers'], blocks: [] }} />
    <Blocks blocks={[
      { k: 'statement', title: 'AI meets accounting', body: 'Lease accounting is a perfect first domain: documents are dense, rules are precise and every number must be defended. We start there and extend to the wider close and audit.' },
      { k: 'features', title: 'What we believe', cols: 3, items: [{ title: 'Evidence over assertion', body: 'A number without a source is an opinion.' }, { title: 'Math belongs in code', body: 'Deterministic engines calculate. AI reads and explains.' }, { title: 'Professionals stay in charge', body: 'Our software drafts and the accountant decides.' }] },
      { k: 'features', title: 'How we work', cols: 4, tone: 'sage', items: [{ title: 'Ship small', body: 'Release useful workflows often.' }, { title: 'Listen to practitioners', body: 'Accountants shape the roadmap.' }, { title: 'Be honest', body: 'We document limits and never overstate.' }, { title: 'Protect data', body: 'Security is a feature, not a footnote.' }] },
      { k: 'dark', title: 'Good news. We’re hiring.', body: 'Join us in building the next generation of accounting software.', cta: ['See open roles', '/careers'] },
    ]} />
  </>);
}

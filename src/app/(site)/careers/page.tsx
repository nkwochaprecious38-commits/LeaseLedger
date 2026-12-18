import { PageHero, Blocks } from '@/components/marketing/PageKit';
export const metadata = { title: 'Careers' };
export default function Page() {
  return (<>
    <PageHero p={{ path: '/careers', eyebrow: 'Careers', title: 'Build the future of accounting.', lead: 'We are a small team of accountants and engineers. If you care about precise software for demanding users, we would like to hear from you.', cta: ['Introduce yourself', '/contact'], blocks: [] }} />
    <Blocks blocks={[
      { k: 'features', title: 'Why LeaseLedger', cols: 3, items: [{ title: 'Real problems', body: 'Work on software finance teams rely on every close.' }, { title: 'Small teams, real ownership', body: 'Own features from idea to release.' }, { title: 'Remote-friendly', body: 'Work where you do your best work.' }] },
      { k: 'features', title: 'Areas we hire in', cols: 4, tone: 'sage', items: [{ title: 'Engineering', body: 'Full-stack TypeScript, data and AI.' }, { title: 'Accounting', body: 'Technical accountants and auditors.' }, { title: 'Design', body: 'Product and interface design.' }, { title: 'Customer success', body: 'Onboarding and support.' }] },
      { k: 'statement', title: 'Curious? Learn more about LeaseLedger.', body: 'There are no open roles listed right now. Send us a note and tell us how you would like to contribute.' },
    ]} />
  </>);
}

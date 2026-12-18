import { PageHero } from '@/components/marketing/PageKit';
import { Section } from '@/components/ui';
import { GLOSSARY } from '@/lib/content/misc';
export const metadata = { title: 'Compliance Glossary' };
export default function Page() {
  return (<>
    <PageHero p={{ path: '/glossary', eyebrow: 'Compliance glossary', title: 'Lease accounting terms, explained', lead: 'Plain-language definitions of the concepts behind ASC 842, IFRS 16, GASB 87 and FRS 102.', blocks: [] }} />
    <Section><dl className="mx-auto max-w-[860px] divide-y divide-sage-200">{GLOSSARY.map(([t, d]) => <div key={t} className="grid gap-2 py-6 sm:grid-cols-[260px_1fr]"><dt className="font-serif text-[22px]">{t}</dt><dd className="text-[16px] leading-[25px] text-[#4a5346]">{d}</dd></div>)}</dl></Section>
  </>);
}

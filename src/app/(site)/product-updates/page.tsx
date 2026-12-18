import { PageHero } from '@/components/marketing/PageKit';
import { Section } from '@/components/ui';
import { UPDATES } from '@/lib/content/misc';
export const metadata = { title: 'Product Updates' };
export default function Page() {
  return (<>
    <PageHero p={{ path: '/product-updates', eyebrow: 'Product updates', title: 'What’s new in LeaseLedger', lead: 'A running log of what we have shipped.', blocks: [] }} />
    <Section><ol className="mx-auto max-w-[820px] space-y-4">{UPDATES.map((u) => <li key={u.title} className="card p-7"><p className="text-[13px] text-sage-500">{u.date}</p><h3 className="mt-1 font-serif text-[26px]">{u.title}</h3><p className="lead mt-2">{u.body}</p></li>)}</ol></Section>
  </>);
}

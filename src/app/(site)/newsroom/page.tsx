import { PageHero } from '@/components/marketing/PageKit';
import { Section } from '@/components/ui';
import { NEWS } from '@/lib/content/misc';
export const metadata = { title: 'Newsroom' };
export default function Page() {
  return (<>
    <PageHero p={{ path: '/newsroom', eyebrow: 'Newsroom', title: 'LeaseLedger in the news', lead: 'Announcements and press resources.', blocks: [] }} />
    <Section><div className="mx-auto max-w-[820px] divide-y divide-sage-200 border-y border-sage-200">{NEWS.map((n) => <article key={n.title} className="py-8"><p className="text-[13px] text-sage-500">{n.date}</p><h3 className="mt-2 font-serif text-[28px] leading-[1.15]">{n.title}</h3><p className="lead mt-3">{n.body}</p></article>)}</div></Section>
  </>);
}

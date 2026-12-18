import Link from 'next/link';
import { PageHero } from '@/components/marketing/PageKit';
import { Section } from '@/components/ui';
import { EVENTS } from '@/lib/content/misc';
export const metadata = { title: 'Webinars & Events' };
export default function Page() {
  return (<>
    <PageHero p={{ path: '/events', eyebrow: 'Webinars & events', title: 'Learn with LeaseLedger', lead: 'Upcoming sessions for lease accounting and audit teams. Dates will be announced here.', blocks: [] }} />
    <Section><div className="grid gap-4 md:grid-cols-3">{EVENTS.map((e) => <div key={e.title} className="card p-7"><span className="tag">{e.kind}</span><h3 className="mt-4 font-serif text-[24px] leading-[1.15]">{e.title}</h3><p className="mt-3 text-[15px] text-[#4a5346]">{e.body}</p><p className="mt-4 text-[13px] text-sage-500">{e.when}</p></div>)}</div><div className="mt-10"><Link href="/contact" className="btn-dark">Get notified</Link></div></Section>
  </>);
}

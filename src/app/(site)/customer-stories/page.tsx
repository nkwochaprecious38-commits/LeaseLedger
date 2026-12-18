import Link from 'next/link';
import { PageHero } from '@/components/marketing/PageKit';
import { Section, ArrowLink } from '@/components/ui';
import { STORIES } from '@/lib/content/misc';
export const metadata = { title: 'Customer Stories' };
export default function Page() {
  return (<>
    <PageHero p={{ path: '/customer-stories', eyebrow: 'Customer stories', title: 'Future-proof accounting. Forward-thinking companies.', lead: 'We are building our first customer stories. Until then, these modelled scenarios show the outcomes we design for.', blocks: [] }} />
    <Section><div className="grid gap-4 md:grid-cols-3">
      {STORIES.map((s) => (
        <Link key={s.slug} href={`/customer-stories/${s.slug}`} className="card group overflow-hidden">
          <div className="flex h-[160px] items-center justify-center bg-sage-100 px-6 text-center font-serif text-[28px] text-forest-700">{s.name}</div>
          <div className="p-7"><span className="tag mb-3">Illustrative scenario</span><h3 className="font-serif text-[24px] leading-[1.15]">{s.headline}</h3><p className="mt-2 text-[14px] text-[#5b6557]">{s.sub}</p><div className="mt-5"><ArrowLink href={`/customer-stories/${s.slug}`}>Read the scenario</ArrowLink></div></div>
        </Link>
      ))}
    </div><h2 className="h-section mt-24 text-center">All signs point to signing up.</h2><div className="mt-6 flex justify-center"><Link href="/signup" className="btn-dark">Start free trial</Link></div></Section>
  </>);
}

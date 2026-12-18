import Link from 'next/link';
import { PageHero } from '@/components/marketing/PageKit';
import { Section } from '@/components/ui';
import { ARTICLES } from '@/lib/content/articles';
export const metadata = { title: 'Resource Center' };
export default function Page() {
  return (<>
    <PageHero p={{ path: '/resources', eyebrow: 'Resources', title: 'Resource Center', lead: 'Guides, perspectives and checklists for lease accounting and audit teams.', blocks: [] }} />
    <Section><div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
      {ARTICLES.map((a) => (
        <Link key={a.slug} href={`/resources/${a.slug}`} className="group">
          <div className="flex aspect-[1.7] items-end rounded-[12px] bg-forest-800 p-5"><span className="tag">{a.type}</span></div>
          <h3 className="mt-4 font-serif text-[22px] leading-[1.2] group-hover:underline">{a.title}</h3>
          <p className="mt-2 text-[14px] text-[#5b6557]">{a.summary}</p>
          <p className="mt-2 text-[12px] text-sage-500">{a.read} read</p>
        </Link>
      ))}
    </div></Section>
  </>);
}

import { notFound } from 'next/navigation';
import { Section, ArrowLink } from '@/components/ui';
import { ARTICLES, bySlug } from '@/lib/content/articles';
export function generateStaticParams() { return ARTICLES.map((a) => ({ slug: a.slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const a = bySlug((await params).slug); if (!a) notFound();
  return (<>
    <section className="bg-forest-900 text-white"><div className="container-page py-16 sm:py-20"><span className="tag mb-5">{a.type}</span><h1 className="h-display max-w-[900px] !text-[44px] sm:!text-[54px]">{a.title}</h1><p className="mt-4 text-sage-300">{a.read} read</p></div></section>
    <Section><article className="mx-auto max-w-[720px] space-y-6 text-[18px] leading-[30px]"><p className="font-serif text-[24px] leading-[1.35]">{a.summary}</p>{a.body.map((p) => <p key={p}>{p}</p>)}<ArrowLink href="/resources">All resources</ArrowLink></article></Section>
  </>);
}

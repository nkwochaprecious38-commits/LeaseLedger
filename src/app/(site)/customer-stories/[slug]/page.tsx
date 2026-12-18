import { notFound } from 'next/navigation';
import { Section, ArrowLink } from '@/components/ui';
import { STORIES } from '@/lib/content/misc';
export function generateStaticParams() { return STORIES.map((s) => ({ slug: s.slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = STORIES.find((x) => x.slug === slug); if (!s) notFound();
  return (<>
    <section className="bg-forest-900 text-white"><div className="container-page py-16 sm:py-24"><span className="tag mb-5">Illustrative scenario</span><p className="text-[15px] text-sage-400">{s.name}</p><h1 className="h-display max-w-[800px]">{s.headline}</h1><p className="mt-4 text-sage-300">{s.sub}</p></div></section>
    <Section><div className="mx-auto max-w-[720px] space-y-6 text-[18px] leading-[30px]">{s.body.map((b) => <p key={b}>{b}</p>)}<p className="text-[13px] text-sage-500">This is a modelled scenario, not a customer testimonial.</p><ArrowLink href="/customer-stories">All scenarios</ArrowLink></div></Section>
  </>);
}

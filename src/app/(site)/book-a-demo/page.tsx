import LeadForm from '@/components/forms/LeadForm';
import { Section } from '@/components/ui';
import { ARTICLES } from '@/lib/content/articles';
import Link from 'next/link';
export const metadata = { title: 'Book a demo' };
export default function Page() {
  return (
    <>
      <section className="bg-forest-900 text-white"><div className="container-page grid gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div><p className="mb-5 text-[15px] text-sage-400">Book a demo</p><h1 className="h-display">Auditable AI for lease accounting and audit.</h1>
          <p className="mt-6 max-w-[480px] text-[18px] leading-[27px] text-sage-300">See your own lease through the platform: abstract, schedule and journal entries in a 30-minute walkthrough.</p>
          <ul className="mt-8 space-y-3 text-[15px] text-sage-300"><li>✓ Tailored to your standards and ERP</li><li>✓ Bring a lease you know well</li><li>✓ No obligation</li></ul></div>
        <div className="text-ink"><LeadForm kind="demo" cta="Request a demo" /></div>
      </div></section>
      <Section><h2 className="h-section mb-10">Helpful articles.</h2>
        <div className="grid gap-4 md:grid-cols-3">{ARTICLES.slice(0, 3).map((a) => <Link key={a.slug} href={`/resources/${a.slug}`} className="card p-6 hover:border-forest-700"><span className="tag">{a.type}</span><h3 className="mt-3 font-serif text-[22px] leading-[1.2]">{a.title}</h3></Link>)}</div></Section>
    </>
  );
}

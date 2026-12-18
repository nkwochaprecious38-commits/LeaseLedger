import Link from 'next/link';
import { Check } from 'lucide-react';
import { PLANS } from '@/lib/plans';
import { Section } from '@/components/ui';
import { PageHero, Blocks } from '@/components/marketing/PageKit';

export const metadata = { title: 'Pricing', description: 'Simple monthly pricing for lease accounting software with auditable AI.' };

export default function Pricing() {
  return (
    <>
      <PageHero p={{ path: '/pricing', eyebrow: 'Pricing', title: 'Simple pricing for serious lease accounting', lead: 'Start free with 5 leases. Upgrade when your portfolio grows. All prices are per month.', cta: ['Start free trial', '/signup'], blocks: [] }} />
      <Section>
        <div className="grid gap-4 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div key={p.id} className={`card relative flex flex-col p-8 ${p.popular ? 'border-2 border-forest-700 shadow-xl' : ''}`}>
              {p.popular && <span className="tag absolute -top-3 left-8">Most popular</span>}
              <h3 className="font-serif text-[30px]">{p.name}</h3>
              <p className="mt-1 text-[15px] text-[#5b6557]">{p.blurb}</p>
              <p className="mt-6 flex items-end gap-1"><span className="font-serif text-[56px] leading-none">${p.price}</span><span className="pb-1.5 text-[15px] text-sage-500">/ month</span></p>
              <Link href={`/signup?plan=${p.id}`} className={`mt-6 ${p.popular ? 'btn-dark' : 'btn-ghost'}`}>Choose {p.name}</Link>
              <ul className="mt-8 space-y-3">{p.features.map((f) => <li key={f} className="flex gap-3 text-[15px]"><Check size={18} className="mt-0.5 shrink-0 text-emerald-brand" />{f}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-[13px] text-sage-500">Payments are processed securely by Stripe. Sample environment currently uses Stripe test-mode links.</p>
      </Section>
      <Section tone="sage">
        <h2 className="h-section text-center">Compare plans</h2>
        <div className="mx-auto mt-10 max-w-[900px] overflow-x-auto rounded-[12px] bg-white">
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <thead><tr className="border-b border-sage-200"><th className="p-4" />{PLANS.map((p) => <th key={p.id} className="p-4 font-serif text-[20px]">{p.name}</th>)}</tr></thead>
            <tbody>
              {[['Leases', ...PLANS.map((p) => p.leases)], ['AI credits / month', ...PLANS.map((p) => p.aiCredits)], ['Ledgi assistant', 'Included', 'Included', 'Included'], ['Disclosure reports', '—', 'Included', 'Included'], ['Audit log export', '—', '—', 'Included']].map((r) => (
                <tr key={String(r[0])} className="border-b border-sage-100 last:border-0">{r.map((c, i) => <td key={i} className={`p-4 ${i === 0 ? 'font-medium' : ''}`}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Blocks blocks={[{ k: 'faq', title: 'Pricing FAQs', items: [
        { q: 'What is an AI credit?', a: 'One credit is used each time you run a document extraction or send a message to Ledgi. Calculations and reports never use credits.' },
        { q: 'Can I change plans?', a: 'Yes. Choose another plan from the Billing page at any time. Upgrades apply once Stripe confirms payment.' },
        { q: 'How is payment confirmed?', a: 'Your plan is activated only after Stripe confirms the payment to our servers by webhook, not when you return from checkout.' },
        { q: 'Do you offer annual billing or enterprise terms?', a: 'Contact us for annual and multi-entity arrangements.' }] }]} />
    </>
  );
}

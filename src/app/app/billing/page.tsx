import { Check } from 'lucide-react';
import { PageTitle } from '@/components/app/Shell';
import { creditsUsed, getProfile, money, TABLES } from '@/lib/db';
import { PLANS, paymentLink, TRIAL } from '@/lib/plans';
export const metadata = { title: 'Billing' };

export default async function Page() {
  const { sb, user, profile, limits } = await getProfile();
  const [used, { count: leaseCount }, { data: pays }] = await Promise.all([
    creditsUsed(sb, user.id), sb.from(TABLES.leases).select('id', { count: 'exact', head: true }),
    sb.from(TABLES.payments).select('plan,amount_total,currency,created_at,status,source').order('created_at', { ascending: false }).limit(10),
  ]);
  const current = profile.plan;
  return (
    <>
      <PageTitle title="Billing" sub="Plans, usage and payment history." />
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="card p-5"><p className="text-[13px] text-sage-500">Current plan</p><p className="font-serif text-[30px] capitalize">{current === 'trial' ? 'Free trial' : current}</p><p className="text-[13px] text-sage-500">Status: {profile.plan_status}</p></div>
        <div className="card p-5"><p className="text-[13px] text-sage-500">Leases</p><p className="font-serif text-[30px]">{leaseCount ?? 0} <span className="text-[18px] text-sage-500">/ {limits.leases}</span></p><div className="mt-2 h-1.5 overflow-hidden rounded bg-sage-200"><div className="h-full bg-forest-700" style={{ width: `${Math.min(100, ((leaseCount ?? 0) / limits.leases) * 100)}%` }} /></div></div>
        <div className="card p-5"><p className="text-[13px] text-sage-500">AI credits this month</p><p className="font-serif text-[30px]">{used} <span className="text-[18px] text-sage-500">/ {limits.aiCredits}</span></p><div className="mt-2 h-1.5 overflow-hidden rounded bg-sage-200"><div className="h-full bg-forest-700" style={{ width: `${Math.min(100, (used / limits.aiCredits) * 100)}%` }} /></div></div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {PLANS.map((p) => {
          const isCurrent = current === p.id;
          return (
            <div key={p.id} className={`card flex flex-col p-6 ${isCurrent ? 'border-2 border-forest-700' : ''}`}>
              <div className="flex items-center justify-between"><h3 className="font-serif text-[26px]">{p.name}</h3>{isCurrent && <span className="tag">Current</span>}</div>
              <p className="mt-2 font-serif text-[40px] leading-none">${p.price}<span className="text-[15px] text-sage-500"> / month</span></p>
              <ul className="my-5 flex-1 space-y-2">{p.features.slice(0, 5).map((f) => <li key={f} className="flex gap-2 text-[14px]"><Check size={16} className="mt-0.5 shrink-0 text-emerald-brand" />{f}</li>)}</ul>
              {isCurrent ? <button disabled className="btn-ghost opacity-60">Your plan</button> : <a href={paymentLink(p, user.id, user.email)} className="btn-dark" rel="noopener">{PLANS.findIndex((x) => x.id === current) > PLANS.findIndex((x) => x.id === p.id) && current !== 'trial' ? 'Switch to' : 'Upgrade to'} {p.name}</a>}
            </div>
          );
        })}
      </div>
      <p className="mt-4 rounded-[8px] bg-sage-100 p-4 text-[13px] text-[#46513f]">Checkout opens on Stripe. Your plan changes only after Stripe confirms the payment to our servers (usually within a minute). Returning from checkout does not by itself activate a plan; refresh this page if it hasn’t updated. {current === 'trial' && `Free trial limits: ${TRIAL.leases} leases, ${TRIAL.aiCredits} AI credits.`}</p>

      <div className="card mt-6 overflow-x-auto"><h2 className="p-5 pb-2 font-serif text-[22px]">Payment history</h2>
        <table className="w-full min-w-[480px] text-left text-[14px]"><thead><tr className="border-b border-sage-200 text-[12px] uppercase text-sage-500"><th className="p-4">Date</th><th className="p-4">Plan</th><th className="p-4">Amount</th><th className="p-4">Status</th></tr></thead>
          <tbody>{(pays ?? []).map((p: { created_at: string; plan: string; amount_total: number; currency: string; status: string; source: string }, i: number) => <tr key={i} className="border-b border-sage-100"><td className="p-4">{new Date(p.created_at).toLocaleDateString()}</td><td className="p-4 capitalize">{p.plan}</td><td className="p-4">{p.source === 'admin' ? 'Manual' : money(p.amount_total / 100, (p.currency || 'usd').toUpperCase())}</td><td className="p-4">{p.status}</td></tr>)}
            {(pays ?? []).length === 0 && <tr><td colSpan={4} className="p-6 text-center text-sage-500">No payments yet.</td></tr>}</tbody></table></div>
    </>
  );
}

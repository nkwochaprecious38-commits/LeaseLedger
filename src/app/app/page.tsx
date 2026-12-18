import Link from 'next/link';
import { Plus, FileText } from 'lucide-react';
import { PageTitle } from '@/components/app/Shell';
import { RunoffChart } from '@/components/app/Charts';
import { getProfile, safeSchedule, money0, today, TABLES, creditsUsed, type Lease } from '@/lib/db';
import { addMonths, positionAt } from '@/lib/lease-calc';

export const metadata = { title: 'Dashboard' };

export default async function Dashboard() {
  const { sb, user, profile, limits } = await getProfile();
  const [{ data }, used, { data: audit }] = await Promise.all([
    sb.from(TABLES.leases).select('*').order('created_at', { ascending: false }),
    creditsUsed(sb, user.id),
    sb.from(TABLES.audit).select('action,entity,detail,created_at').order('created_at', { ascending: false }).limit(6),
  ]);
  const leases = (data ?? []) as Lease[];
  const active = leases.filter((l) => l.status === 'active');
  const t = today();
  const scheds = active.map((l) => ({ l, s: safeSchedule(l) })).filter((x) => x.s);
  let liab = 0, rou = 0, next12 = 0;
  for (const { s } of scheds) { const p = positionAt(s!, t); liab += p.liability; rou += p.rou; next12 += s!.periods.filter((x) => x.end > t && x.end <= addMonths(t, 12)).reduce((a, x) => a + x.payment, 0); }
  const series = Array.from({ length: 25 }, (_, i) => {
    const d = addMonths(t.slice(0, 8) + '01', i); const end = addMonths(d, 1);
    const e = new Date(Date.parse(end) - 86400000).toISOString().slice(0, 10);
    let L = 0, R = 0; for (const { s } of scheds) { const p = positionAt(s!, e); L += p.liability; R += p.rou; }
    return { label: new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', year: '2-digit', timeZone: 'UTC' }), liability: Math.round(L), rou: Math.round(R) };
  });
  const expiring = active.map((l) => ({ l, end: addMonths(l.commencement_date, l.term_months) })).filter((x) => x.end >= t).sort((a, b) => a.end.localeCompare(b.end)).slice(0, 5);
  const kpis = [['Active leases', String(active.length), `${leases.length} total · plan limit ${limits.leases}`], ['Lease liability', money0(liab), `as of ${t}`], ['ROU asset', money0(rou), `as of ${t}`], ['Payments, next 12 months', money0(next12), 'undiscounted']];

  return (
    <>
      <PageTitle title={`Welcome${profile.full_name ? ', ' + profile.full_name.split(' ')[0] : ''}`} sub="Your lease portfolio at a glance." action={<Link href="/app/leases/new" className="btn-dark"><Plus size={16} />New lease</Link>} />
      {leases.length === 0 ? (
        <div className="card flex flex-col items-center px-6 py-16 text-center">
          <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sage-100"><FileText className="text-forest-700" /></span>
          <h2 className="font-serif text-[28px]">Add your first lease</h2>
          <p className="lead mt-2 max-w-[480px]">Upload a lease PDF to have the AI draft an abstract, or enter the terms yourself. Schedules and journal entries are generated instantly.</p>
          <div className="mt-6 flex gap-3"><Link href="/app/extract" className="btn-dark">Upload a lease</Link><Link href="/app/leases/new" className="btn-ghost">Enter manually</Link></div>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {kpis.map(([k, v, s]) => <div key={k} className="card p-5"><p className="text-[13px] text-sage-500">{k}</p><p className="mt-1 font-serif text-[32px] leading-none">{v}</p><p className="mt-2 text-[12px] text-sage-500">{s}</p></div>)}
          </div>
          <div className="mt-4 grid gap-4 xl:grid-cols-[2fr_1fr]">
            <div className="card p-5"><h2 className="mb-3 font-serif text-[22px]">Balance run-off, next 24 months</h2><RunoffChart data={series} /></div>
            <div className="card p-5">
              <h2 className="mb-3 font-serif text-[22px]">Next expirations</h2>
              {expiring.length === 0 ? <p className="text-[14px] text-sage-500">No active leases with a future end date.</p> : (
                <ul className="divide-y divide-sage-100">{expiring.map(({ l, end }) => <li key={l.id}><Link href={`/app/leases/${l.id}`} className="flex items-center justify-between py-3 text-[14px] hover:text-forest-700"><span>{l.name}</span><span className="text-sage-500">{end}</span></Link></li>)}</ul>
              )}
            </div>
          </div>
          <div className="mt-4 grid gap-4 xl:grid-cols-2">
            <div className="card p-5"><h2 className="mb-3 font-serif text-[22px]">Recent activity</h2>
              {(audit ?? []).length === 0 ? <p className="text-[14px] text-sage-500">No activity yet.</p> : <ul className="divide-y divide-sage-100 text-[14px]">{(audit ?? []).map((a: { action: string; created_at: string }, i: number) => <li key={i} className="flex justify-between py-2.5"><span>{a.action}</span><span className="text-sage-500">{new Date(a.created_at).toLocaleString()}</span></li>)}</ul>}
            </div>
            <div className="card p-5"><h2 className="mb-3 font-serif text-[22px]">AI usage this month</h2>
              <p className="font-serif text-[40px] leading-none">{used}<span className="text-[20px] text-sage-500"> / {limits.aiCredits}</span></p>
              <div className="mt-3 h-2 overflow-hidden rounded bg-sage-200"><div className="h-full bg-forest-700" style={{ width: `${Math.min(100, (used / limits.aiCredits) * 100)}%` }} /></div>
              <p className="mt-3 text-[13px] text-sage-500">Credits are used by document extraction and Ledgi messages. Calculations are free.</p>
            </div>
          </div>
        </>
      )}
    </>
  );
}

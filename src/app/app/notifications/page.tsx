import Link from 'next/link';
import { AlertTriangle, CalendarClock, Info } from 'lucide-react';
import { PageTitle } from '@/components/app/Shell';
import { creditsUsed, getProfile, TABLES, today, type Lease } from '@/lib/db';
import { addMonths } from '@/lib/lease-calc';
export const metadata = { title: 'Notifications' };

export default async function Page() {
  const { sb, user, limits, profile } = await getProfile();
  const { data } = await sb.from(TABLES.leases).select('*').eq('status', 'active');
  const used = await creditsUsed(sb, user.id);
  const t = today(), horizon = addMonths(t, 6);
  const items: { icon: typeof Info; tone: string; title: string; body: string; href?: string; when?: string }[] = [];
  for (const l of (data ?? []) as Lease[]) {
    const end = addMonths(l.commencement_date, l.term_months);
    if (end >= t && end <= horizon) items.push({ icon: CalendarClock, tone: end <= addMonths(t, 3) ? 'text-orange-600' : 'text-forest-700', title: `${l.name} expires ${end}`, body: 'Review renewal options, remeasure if the term changes, or plan termination entries.', href: `/app/leases/${l.id}`, when: end });
    if (end < t) items.push({ icon: AlertTriangle, tone: 'text-red-600', title: `${l.name} ended on ${end}`, body: 'The lease is still marked active. Mark it terminated or record a modification.', href: `/app/leases/${l.id}`, when: end });
  }
  if (used >= limits.aiCredits * 0.8) items.push({ icon: AlertTriangle, tone: 'text-orange-600', title: `AI credits: ${used} of ${limits.aiCredits} used`, body: 'Upgrade your plan to keep using extraction and Ledgi this month.', href: '/app/billing' });
  if (profile.plan === 'trial') items.push({ icon: Info, tone: 'text-forest-700', title: 'You are on the free trial', body: `Limits: ${limits.leases} leases and ${limits.aiCredits} AI credits per month.`, href: '/app/billing' });
  items.sort((a, b) => (a.when ?? '9999').localeCompare(b.when ?? '9999'));
  return (
    <>
      <PageTitle title="Notifications" sub="Expirations in the next six months, overdue leases and usage alerts." />
      <div className="space-y-3">
        {items.map((n, i) => { const Icon = n.icon; return (
          <div key={i} className="card flex gap-4 p-5"><Icon className={`mt-0.5 shrink-0 ${n.tone}`} size={20} /><div className="flex-1"><p className="font-medium">{n.title}</p><p className="text-[14px] text-[#5b6557]">{n.body}</p></div>{n.href && <Link href={n.href} className="self-center text-[14px] text-forest-700 underline">Open</Link>}</div>
        ); })}
        {items.length === 0 && <div className="card p-10 text-center text-sage-500">You’re all caught up.</div>}
      </div>
    </>
  );
}

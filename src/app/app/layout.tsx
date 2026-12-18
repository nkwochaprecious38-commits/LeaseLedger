import Shell from '@/components/app/Shell';
import { getProfile, creditsUsed, TABLES, today } from '@/lib/db';
import { addMonths } from '@/lib/lease-calc';

export const dynamic = 'force-dynamic';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { sb, user, profile, limits, dbMissing } = await getProfile();
  const used = await creditsUsed(sb, user.id);
  const admins = (process.env.ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  const notes = await countNotifications(sb, used, limits.aiCredits);
  return (
    <Shell user={{ name: profile.full_name || '', email: user.email || '' }} plan={profile.plan} used={used} limit={limits.aiCredits} notifications={notes} isAdmin={admins.includes((user.email || '').toLowerCase())}>
      {dbMissing && <div role="alert" className="mb-6 rounded-[10px] border border-orange-300 bg-orange-50 p-4 text-[14px] text-orange-900"><b>Database not set up.</b> Run <code>supabase/migrations/0001_init.sql</code> in the Supabase SQL Editor, then reload. Until then nothing can be saved.</div>}
      {children}
    </Shell>
  );
}

async function countNotifications(sb: Awaited<ReturnType<typeof getProfile>>['sb'], used: number, limit: number) {
  const { data } = await sb.from(TABLES.leases).select('commencement_date,term_months,status').eq('status', 'active');
  const horizon = addMonths(today(), 3);
  const expiring = (data ?? []).filter((l: { commencement_date: string; term_months: number }) => { const end = addMonths(l.commencement_date, l.term_months); return end >= today() && end <= horizon; }).length;
  return expiring + (used >= limit * 0.8 ? 1 : 0);
}

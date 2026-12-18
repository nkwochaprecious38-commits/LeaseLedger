import { notFound } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { PageTitle } from '@/components/app/Shell';
import { getProfile, TABLES } from '@/lib/db';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { PLANS } from '@/lib/plans';
export const metadata = { title: 'Admin' };

const admins = () => (process.env.ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);

async function activatePlan(fd: FormData) {
  'use server';
  const { user } = await getProfile();
  if (!admins().includes((user.email || '').toLowerCase())) return;
  const email = String(fd.get('email') || '').trim().toLowerCase(), plan = String(fd.get('plan'));
  if (!email || !['trial', 'starter', 'professional', 'business'].includes(plan)) return;
  const sb = supabaseAdmin();
  const { data: p } = await sb.from(TABLES.profiles).select('id').ilike('email', email).maybeSingle();
  if (!p) return;
  await sb.from(TABLES.profiles).update({ plan, plan_status: 'active' }).eq('id', p.id);
  await sb.from(TABLES.payments).insert({ user_id: p.id, plan, status: 'manual', source: 'admin' });
  revalidatePath('/app/admin');
}

export default async function Page() {
  const { user } = await getProfile();
  if (!admins().includes((user.email || '').toLowerCase())) notFound();
  const configured = !!process.env.SUPABASE_SERVICE_ROLE_KEY;
  let leads: { name: string; email: string; kind: string; company: string | null; message: string | null; created_at: string }[] = [];
  if (configured) { const { data } = await supabaseAdmin().from(TABLES.leads).select('*').order('created_at', { ascending: false }).limit(50); leads = data ?? []; }
  return (
    <>
      <PageTitle title="Admin" sub="Manual plan activation (for payments verified outside the webhook) and inbound leads." />
      {!configured && <p className="mb-4 rounded-[8px] bg-orange-50 p-4 text-orange-900">SUPABASE_SERVICE_ROLE_KEY is not set, so admin actions are disabled.</p>}
      <form action={activatePlan} className="card mb-6 flex flex-wrap items-end gap-3 p-6">
        <div><label className="label" htmlFor="email">User email</label><input id="email" name="email" type="email" required className="field sm:w-[300px]" /></div>
        <div><label className="label" htmlFor="plan">Plan</label><select id="plan" name="plan" className="field"><option value="trial">Free trial</option>{PLANS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
        <button disabled={!configured} className="btn-dark">Set plan</button>
      </form>
      <div className="card overflow-x-auto"><h2 className="p-5 pb-2 font-serif text-[22px]">Recent leads</h2>
        <table className="w-full min-w-[640px] text-left text-[14px]"><tbody>{leads.map((l, i) => <tr key={i} className="border-t border-sage-100"><td className="p-3">{new Date(l.created_at).toLocaleDateString()}</td><td className="p-3">{l.kind}</td><td className="p-3">{l.name} · {l.email}</td><td className="p-3 text-sage-500">{l.company}</td><td className="p-3">{l.message}</td></tr>)}{leads.length === 0 && <tr><td className="p-6 text-sage-500">No leads yet.</td></tr>}</tbody></table></div>
    </>
  );
}

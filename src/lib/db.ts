import { redirect } from 'next/navigation';
import { supabaseServer } from '@/lib/supabase/server';
import { planLimits } from '@/lib/plans';
import { buildSchedule, type LeaseInput, type Schedule } from '@/lib/lease-calc';

export type Lease = {
  id: string; user_id: string; name: string; lessor: string | null; asset_class: string; standard: 'asc842' | 'ifrs16'; classification: 'operating' | 'finance';
  commencement_date: string; term_months: number; payment_amount: number; payment_frequency: 'monthly' | 'quarterly' | 'annual'; payment_timing: 'advance' | 'arrears';
  escalation_pct: number; escalation_every_months: number; discount_rate: number; initial_direct_costs: number; incentives: number; prepaid: number;
  currency: string; status: 'active' | 'terminated'; notes: string | null; document_id: string | null; extraction: unknown; created_at: string;
};
export type Profile = { id: string; email: string | null; full_name: string | null; company: string | null; plan: string; plan_status: string };

export const TABLES = { profiles: 'll_profiles', leases: 'll_leases', docs: 'll_documents', je: 'll_journal_entries', usage: 'll_usage_events', chat: 'll_chat_messages', audit: 'll_audit_log', payments: 'll_payments', leads: 'll_leads' } as const;

export function leaseToInput(l: Lease): LeaseInput {
  return {
    standard: l.standard, classification: l.classification, commencementDate: l.commencement_date, termMonths: l.term_months,
    paymentAmount: Number(l.payment_amount), frequency: l.payment_frequency, timing: l.payment_timing, escalationPct: Number(l.escalation_pct),
    escalationEveryMonths: l.escalation_every_months, discountRate: Number(l.discount_rate), initialDirectCosts: Number(l.initial_direct_costs),
    incentives: Number(l.incentives), prepaid: Number(l.prepaid),
  };
}
export function safeSchedule(l: Lease): Schedule | null { try { return buildSchedule(leaseToInput(l)); } catch { return null; } }

export async function requireUser() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');
  return { sb, user };
}

export async function getProfile(): Promise<{ sb: Awaited<ReturnType<typeof supabaseServer>>; user: { id: string; email?: string }; profile: Profile; limits: ReturnType<typeof planLimits>; dbMissing: boolean }> {
  const { sb, user } = await requireUser();
  let { data: profile, error: pErr } = await sb.from(TABLES.profiles).select('*').eq('id', user.id).maybeSingle();
  const dbMissing = !!pErr && ['PGRST205', '42P01', '42501'].includes(pErr.code);
  if (!profile) { // trigger missing or delayed: self-heal (insert allowed? no: fall back to a transient profile)
    profile = { id: user.id, email: user.email ?? null, full_name: '', company: null, plan: 'trial', plan_status: 'active' };
  }
  return { sb, user: { id: user.id, email: user.email }, profile: profile as Profile, limits: planLimits(profile.plan), dbMissing };
}

export function monthStartISO(d = new Date()) { return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString(); }

export async function creditsUsed(sb: Awaited<ReturnType<typeof supabaseServer>>, userId: string) {
  const { count } = await sb.from(TABLES.usage).select('id', { count: 'exact', head: true }).eq('user_id', userId).gte('created_at', monthStartISO());
  return count ?? 0;
}

export async function logAudit(sb: Awaited<ReturnType<typeof supabaseServer>>, action: string, entity: string, entityId?: string, detail?: unknown) {
  await sb.from(TABLES.audit).insert({ action, entity, entity_id: entityId ?? null, detail: detail ?? null });
}

export const money = (n: number, cur = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency: cur, maximumFractionDigits: 2 }).format(n);
export const money0 = (n: number, cur = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(n);
export const today = () => new Date().toISOString().slice(0, 10);

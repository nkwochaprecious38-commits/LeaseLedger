'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { getProfile, logAudit, TABLES, leaseToInput, type Lease } from '@/lib/db';
import { buildSchedule, validateInput } from '@/lib/lease-calc';

export type FormState = { error?: string } | undefined;

const num = (min = 0, max = 1e12) => z.coerce.number().finite().min(min).max(max);
const leaseSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(160),
  lessor: z.string().trim().max(160).optional().default(''),
  asset_class: z.string().trim().min(1).max(60).default('Real estate'),
  standard: z.enum(['asc842', 'ifrs16']),
  classification: z.enum(['operating', 'finance']),
  commencement_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Commencement date is required'),
  term_months: z.coerce.number().int().min(1).max(600),
  payment_amount: num(),
  payment_frequency: z.enum(['monthly', 'quarterly', 'annual']),
  payment_timing: z.enum(['advance', 'arrears']),
  escalation_pct: num(0, 100).default(0),
  escalation_every_months: z.coerce.number().int().min(1).max(120).default(12),
  discount_rate: num(0, 100),
  initial_direct_costs: num().default(0),
  incentives: num().default(0),
  prepaid: num().default(0),
  currency: z.string().trim().length(3).toUpperCase().default('USD'),
  notes: z.string().trim().max(4000).optional().default(''),
  document_id: z.string().uuid().optional().or(z.literal('')),
});

function parse(fd: FormData) {
  const raw = Object.fromEntries([...fd.entries()].map(([k, v]) => [k, typeof v === 'string' ? v : '']));
  return leaseSchema.safeParse(raw);
}

export async function saveLease(leaseId: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  const parsed = parse(fd);
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? 'Please check the form.' };
  const v = parsed.data;
  const check = validateInput({ standard: v.standard, classification: v.classification, commencementDate: v.commencement_date, termMonths: v.term_months, paymentAmount: v.payment_amount, frequency: v.payment_frequency, timing: v.payment_timing, escalationPct: v.escalation_pct, escalationEveryMonths: v.escalation_every_months, discountRate: v.discount_rate, initialDirectCosts: v.initial_direct_costs, incentives: v.incentives, prepaid: v.prepaid });
  if (check.length) return { error: check[0] };
  const { sb, user, limits } = await getProfile();

  const row = { ...v, document_id: v.document_id || null, lessor: v.lessor || null, notes: v.notes || null, updated_at: new Date().toISOString() };
  let id = leaseId;
  if (leaseId) {
    const { error } = await sb.from(TABLES.leases).update(row).eq('id', leaseId);
    if (error) return { error: `Could not save: ${error.message}` };
    // changing terms invalidates posted entries: warn by clearing them? keep history but mark void
    await sb.from(TABLES.je).update({ status: 'void' }).eq('lease_id', leaseId).eq('status', 'posted');
    await logAudit(sb, 'lease.update', 'lease', leaseId, { name: v.name, note: 'Posted journal entries voided; re-post from the new schedule.' });
  } else {
    const { count } = await sb.from(TABLES.leases).select('id', { count: 'exact', head: true });
    if ((count ?? 0) >= limits.leases) return { error: `Your plan allows ${limits.leases} leases. Upgrade on the Billing page to add more.` };
    const { data, error } = await sb.from(TABLES.leases).insert({ ...row, user_id: user.id }).select('id').single();
    if (error || !data) return { error: `Could not save: ${error?.message ?? 'unknown error'}` };
    id = data.id;
    if (v.document_id) await sb.from(TABLES.docs).update({ lease_id: id }).eq('id', v.document_id);
    await logAudit(sb, 'lease.create', 'lease', id!, { name: v.name });
  }
  revalidatePath('/app', 'layout');
  redirect(`/app/leases/${id}`);
}

export async function deleteLease(id: string) {
  const { sb } = await getProfile();
  await sb.from(TABLES.leases).delete().eq('id', id);
  await logAudit(sb, 'lease.delete', 'lease', id);
  revalidatePath('/app', 'layout');
  redirect('/app/leases');
}

export async function setLeaseStatus(id: string, status: 'active' | 'terminated') {
  const { sb } = await getProfile();
  await sb.from(TABLES.leases).update({ status }).eq('id', id);
  await logAudit(sb, `lease.${status}`, 'lease', id);
  revalidatePath(`/app/leases/${id}`);
}

/** Post journal entries up to and including `throughPeriod` (0 = initial recognition). Idempotent per (lease, period). */
export async function postEntries(leaseId: string, throughPeriod: number) {
  const { sb, user } = await getProfile();
  const { data: lease } = await sb.from(TABLES.leases).select('*').eq('id', leaseId).single<Lease>();
  if (!lease) return;
  const sched = buildSchedule(leaseToInput(lease));
  const { data: existing } = await sb.from(TABLES.je).select('period_index,status').eq('lease_id', leaseId);
  const live = new Set((existing ?? []).filter((e: { status: string }) => e.status === 'posted').map((e: { period_index: number }) => e.period_index));
  const toPost = sched.entries.filter((e) => e.period <= throughPeriod && !live.has(e.period));
  if (!toPost.length) return;
  // void rows (from an edited lease) are replaced
  await sb.from(TABLES.je).delete().eq('lease_id', leaseId).eq('status', 'void').in('period_index', toPost.map((e) => e.period));
  const { error } = await sb.from(TABLES.je).insert(toPost.map((e) => ({ user_id: user.id, lease_id: leaseId, period_index: e.period, entry_date: e.date, memo: e.memo, lines: e.lines, status: 'posted' })));
  if (!error) await logAudit(sb, 'journal.post', 'lease', leaseId, { through: throughPeriod, count: toPost.length });
  revalidatePath(`/app/leases/${leaseId}`); revalidatePath('/app/journal');
}

export async function voidEntry(entryId: string, leaseId: string) {
  const { sb } = await getProfile();
  await sb.from(TABLES.je).update({ status: 'void' }).eq('id', entryId);
  await logAudit(sb, 'journal.void', 'journal_entry', entryId);
  revalidatePath(`/app/leases/${leaseId}`); revalidatePath('/app/journal');
}

export async function updateProfile(_p: FormState, fd: FormData): Promise<FormState> {
  const { sb, user } = await getProfile();
  const full_name = String(fd.get('full_name') || '').slice(0, 120), company = String(fd.get('company') || '').slice(0, 160);
  const { error } = await sb.from(TABLES.profiles).update({ full_name, company }).eq('id', user.id);
  if (error) return { error: error.message };
  revalidatePath('/app', 'layout');
  return undefined;
}

export async function deleteAllData() {
  const { sb, user } = await getProfile();
  const { data: docs } = await sb.from(TABLES.docs).select('storage_path');
  if (docs?.length) await sb.storage.from('lease-documents').remove(docs.map((d: { storage_path: string }) => d.storage_path));
  for (const t of [TABLES.je, TABLES.docs, TABLES.leases, TABLES.chat]) await sb.from(t).delete().eq('user_id', user.id);
  await logAudit(sb, 'account.data_deleted', 'account');
  await sb.auth.signOut();
  redirect('/');
}

import { PageTitle } from '@/components/app/Shell';
import LeaseForm, { type LeaseDefaults } from '@/components/app/LeaseForm';
import { getProfile, TABLES } from '@/lib/db';
import { extractionSchema } from '@/lib/extraction';

export const metadata = { title: 'New lease' };

export default async function NewLease({ searchParams }: { searchParams: Promise<{ doc?: string }> }) {
  const { doc } = await searchParams;
  let defaults: LeaseDefaults = {}; const hints: Record<string, string> = {};
  if (doc && /^[0-9a-f-]{36}$/i.test(doc)) {
    const { sb } = await getProfile();
    const { data } = await sb.from(TABLES.docs).select('id,filename,extraction').eq('id', doc).maybeSingle();
    const parsed = extractionSchema.safeParse(data?.extraction);
    if (data && parsed.success) {
      const x = parsed.data;
      defaults = { document_id: data.id, name: x.lease_name ?? data.filename.replace(/\.[^.]+$/, ''), lessor: x.lessor ?? '', asset_class: x.asset_class ?? 'Real estate', commencement_date: x.commencement_date ?? '', term_months: x.term_months ?? undefined, payment_amount: x.payment_amount ?? undefined, payment_frequency: x.payment_frequency ?? 'monthly', payment_timing: x.payment_timing ?? 'advance', escalation_pct: x.escalation_pct ?? 0, escalation_every_months: x.escalation_every_months ?? 12, discount_rate: x.discount_rate ?? undefined, initial_direct_costs: x.initial_direct_costs ?? 0, incentives: x.incentives ?? 0, prepaid: x.prepaid ?? 0, currency: x.currency ?? 'USD', notes: x.notes ?? '' };
      for (const [k, c] of Object.entries(x.confidence ?? {})) hints[k] = `AI ${Math.round(Number(c) * 100)}%`;
    }
  }
  return (<><PageTitle title="New lease" sub={doc ? 'Pre-filled from your extracted abstract. Review every field before saving.' : 'Enter the lease terms. The calculation updates as you type.'} /><LeaseForm leaseId={null} defaults={defaults} hints={hints} /></>);
}

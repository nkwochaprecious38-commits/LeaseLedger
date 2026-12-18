import { notFound } from 'next/navigation';
import { PageTitle } from '@/components/app/Shell';
import LeaseForm from '@/components/app/LeaseForm';
import { getProfile, TABLES, type Lease } from '@/lib/db';

export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { sb } = await getProfile();
  const { data: l } = await sb.from(TABLES.leases).select('*').eq('id', id).maybeSingle<Lease>();
  if (!l) notFound();
  return (<><PageTitle title={`Edit ${l.name}`} sub="Saving voids any posted journal entries so you can re-post them from the updated schedule." /><LeaseForm leaseId={l.id} defaults={{ name: l.name, lessor: l.lessor ?? '', asset_class: l.asset_class, standard: l.standard, classification: l.classification, commencement_date: l.commencement_date, term_months: l.term_months, payment_amount: Number(l.payment_amount), payment_frequency: l.payment_frequency, payment_timing: l.payment_timing, escalation_pct: Number(l.escalation_pct), escalation_every_months: l.escalation_every_months, discount_rate: Number(l.discount_rate), initial_direct_costs: Number(l.initial_direct_costs), incentives: Number(l.incentives), prepaid: Number(l.prepaid), currency: l.currency, notes: l.notes ?? '', document_id: l.document_id ?? '' }} /></>);
}

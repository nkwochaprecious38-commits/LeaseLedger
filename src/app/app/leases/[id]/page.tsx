import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Download, Pencil } from 'lucide-react';
import { PageTitle } from '@/components/app/Shell';
import { ConfirmButton } from '@/components/app/Bits';
import { getProfile, leaseToInput, money, TABLES, today, type Lease } from '@/lib/db';
import { addMonths, buildSchedule, positionAt } from '@/lib/lease-calc';
import { deleteLease, postEntries, setLeaseStatus, voidEntry } from '../../actions';

export default async function LeasePage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ tab?: string }> }) {
  const { id } = await params; const { tab = 'schedule' } = await searchParams;
  const { sb } = await getProfile();
  const { data: l } = await sb.from(TABLES.leases).select('*').eq('id', id).maybeSingle<Lease>();
  if (!l) notFound();
  const [{ data: entries }, { data: doc }] = await Promise.all([
    sb.from(TABLES.je).select('*').eq('lease_id', id).order('period_index'),
    l.document_id ? sb.from(TABLES.docs).select('id,filename,created_at').eq('id', l.document_id).maybeSingle() : Promise.resolve({ data: null }),
  ]);
  let s; let err = '';
  try { s = buildSchedule(leaseToInput(l)); } catch (e) { err = (e as Error).message; }
  const t = today(); const cur = l.currency;
  const pos = s ? positionAt(s, t) : null;
  const posted = new Map<number, { id: string; status: string }>((entries ?? []).filter((e: { status: string }) => e.status === 'posted').map((e: { period_index: number; id: string; status: string }) => [e.period_index, e]));
  const duePeriods = s ? s.periods.filter((p) => p.end <= t).length : 0;
  const tabs = [['schedule', 'Amortization schedule'], ['journal', 'Journal entries'], ['terms', 'Terms'], ['source', 'Source']] as const;

  return (
    <>
      <PageTitle title={l.name} sub={`${l.lessor ?? l.asset_class} · ${l.standard === 'ifrs16' ? 'IFRS 16' : 'ASC 842 ' + l.classification} · ${l.commencement_date} → ${addMonths(l.commencement_date, l.term_months)}`}
        action={<div className="flex flex-wrap gap-2"><Link href={`/app/leases/${id}/export`} className="btn-ghost"><Download size={15} />CSV</Link><Link href={`/app/leases/${id}/edit`} className="btn-ghost"><Pencil size={15} />Edit</Link></div>} />
      {err && <p role="alert" className="mb-4 rounded-[8px] bg-red-50 p-4 text-red-800">This lease can’t be calculated: {err} <Link className="underline" href={`/app/leases/${id}/edit`}>Edit it</Link>.</p>}
      {s && pos && (
        <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[['Initial liability', money(s.initialLiability, cur)], ['Initial ROU asset', money(s.initialRou, cur)], [`Liability at ${t}`, money(pos.liability, cur)], [`ROU asset at ${t}`, money(pos.rou, cur)]].map(([k, v]) => <div key={k} className="card p-5"><p className="text-[13px] text-sage-500">{k}</p><p className="mt-1 font-serif text-[28px]">{v}</p></div>)}
        </div>
      )}
      <div className="mb-4 flex gap-1 overflow-x-auto border-b border-sage-200" role="tablist">
        {tabs.map(([k, label]) => <Link key={k} role="tab" aria-selected={tab === k} href={`?tab=${k}`} className={`whitespace-nowrap border-b-2 px-4 py-3 text-[14px] ${tab === k ? 'border-forest-700 font-medium' : 'border-transparent text-sage-500 hover:text-ink'}`}>{label}</Link>)}
      </div>

      {s && tab === 'schedule' && (
        <div className="card overflow-x-auto"><table className="w-full min-w-[900px] text-right text-[13px]">
          <thead><tr className="border-b border-sage-200 bg-sage-50 text-[11px] uppercase tracking-wide text-sage-500"><th className="p-3 text-left">#</th><th className="p-3 text-left">Period</th><th className="p-3">Payment</th><th className="p-3">Opening liability</th><th className="p-3">Interest</th><th className="p-3">Closing liability</th><th className="p-3">Lease cost</th><th className="p-3">ROU amort.</th><th className="p-3">Closing ROU</th></tr></thead>
          <tbody>{s.periods.map((p) => (
            <tr key={p.n} className={`border-b border-sage-100 ${p.end <= t ? '' : 'text-[#6b7a65]'}`}>
              <td className="p-3 text-left">{p.n}</td><td className="p-3 text-left">{p.start} – {p.end}</td><td className="p-3">{money(p.payment, cur)}</td><td className="p-3">{money(p.openLiability, cur)}</td><td className="p-3">{money(p.interest, cur)}</td><td className="p-3">{money(p.closeLiability, cur)}</td><td className="p-3">{money(p.cost, cur)}</td><td className="p-3">{money(p.amortization, cur)}</td><td className="p-3">{money(p.closeRou, cur)}</td>
            </tr>))}</tbody>
        </table></div>
      )}

      {s && tab === 'journal' && (
        <>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <ConfirmButton className="btn-dark" label={`Post all due entries (through period ${duePeriods})`} pendingLabel="Posting…" action={postEntries.bind(null, id, duePeriods)} />
            <span className="text-[13px] text-sage-500">{posted.size} of {s.entries.length} entries posted. Posting is idempotent: already-posted periods are skipped.</span>
          </div>
          <div className="space-y-3">
            {s.entries.map((e) => {
              const p = posted.get(e.period);
              return (
                <div key={e.period} className="card p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[14px]"><b>{e.date} · {e.memo}</b>
                    {p ? <span className="flex items-center gap-2"><span className="rounded bg-lime-tag/60 px-2 py-0.5 text-[12px]">Posted</span><ConfirmButton className="text-[12px] text-red-700 underline" label="Void" confirm="Void this posted entry?" action={voidEntry.bind(null, p.id, id)} /></span>
                      : <ConfirmButton className="btn-ghost !px-3 !py-1 text-[12px]" label="Post" action={postEntries.bind(null, id, e.period)} />}</div>
                  <table className="mt-3 w-full text-[13px]"><tbody>{e.lines.map((ln, i) => <tr key={i} className="border-t border-sage-100"><td className={`py-1.5 ${ln.credit ? 'pl-8' : ''}`}>{ln.account}</td><td className="w-32 py-1.5 text-right">{ln.debit ? money(ln.debit, cur) : ''}</td><td className="w-32 py-1.5 text-right">{ln.credit ? money(ln.credit, cur) : ''}</td></tr>)}</tbody></table>
                </div>
              );
            })}
          </div>
        </>
      )}

      {tab === 'terms' && (
        <div className="card grid gap-x-10 gap-y-3 p-6 text-[14px] sm:grid-cols-2">
          {[['Standard', l.standard === 'ifrs16' ? 'IFRS 16' : 'ASC 842'], ['Classification', l.classification], ['Asset class', l.asset_class], ['Commencement', l.commencement_date], ['Term', `${l.term_months} months`], ['Payment', `${money(Number(l.payment_amount), cur)} ${l.payment_frequency}, ${l.payment_timing}`], ['Escalation', `${l.escalation_pct}% every ${l.escalation_every_months} months`], ['Discount rate', `${l.discount_rate}% p.a.`], ['Initial direct costs', money(Number(l.initial_direct_costs), cur)], ['Incentives', money(Number(l.incentives), cur)], ['Prepaid rent', money(Number(l.prepaid), cur)], ['Method', s?.method ?? '—'], ['Notes', l.notes || '—']].map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-sage-100 py-2"><span className="text-sage-500">{k}</span><span className="text-right font-medium">{v}</span></div>)}
          <div className="mt-4 flex gap-3 sm:col-span-2">
            <ConfirmButton label={l.status === 'active' ? 'Mark terminated' : 'Reactivate'} action={setLeaseStatus.bind(null, id, l.status === 'active' ? 'terminated' : 'active')} />
            <ConfirmButton className="btn border border-red-300 text-red-700 hover:bg-red-50" label="Delete lease" confirm="Delete this lease and all its journal entries? This cannot be undone." action={deleteLease.bind(null, id)} />
          </div>
        </div>
      )}

      {tab === 'source' && (
        <div className="card p-6 text-[14px]">
          {doc ? <p>Created from <b>{doc.filename}</b> (uploaded {new Date(doc.created_at).toLocaleDateString()}). Fields marked with AI confidence were reviewed before saving.</p> : <p>This lease was entered manually.</p>}
          {l.extraction ? <pre className="mt-4 max-h-[400px] overflow-auto rounded bg-sage-50 p-4 text-[12px]">{JSON.stringify(l.extraction, null, 2)}</pre> : null}
        </div>
      )}
    </>
  );
}

import { PageTitle } from '@/components/app/Shell';
import { PaymentsChart } from '@/components/app/Charts';
import { getProfile, money, TABLES, today, type Lease } from '@/lib/db';
import { buildReport } from '@/lib/reports';
export const metadata = { title: 'Reports' };

export default async function Page({ searchParams }: { searchParams: Promise<{ asOf?: string }> }) {
  const sp = await searchParams;
  const asOf = /^\d{4}-\d{2}-\d{2}$/.test(sp.asOf ?? '') ? sp.asOf! : today();
  const { sb } = await getProfile();
  const { data } = await sb.from(TABLES.leases).select('*');
  const r = buildReport((data ?? []) as Lease[], asOf);
  const labels = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5', 'Thereafter'];
  const row = (k: string, v: number, bold = false) => <tr key={k} className={`border-b border-sage-100 ${bold ? 'font-semibold' : ''}`}><td className="p-3">{k}</td><td className="p-3 text-right">{money(v)}</td></tr>;
  return (
    <>
      <PageTitle title="Reports" sub="Disclosure-ready roll-forward and maturity analysis, computed from your active leases. Amounts shown in reporting currency units at face value (no FX conversion)."
        action={<form className="flex items-end gap-2"><div><label className="label" htmlFor="asOf">As of</label><input id="asOf" type="date" name="asOf" defaultValue={asOf} className="field" /></div><button className="btn-dark">Update</button></form>} />
      {r.skipped > 0 && <p role="alert" className="mb-4 rounded-[8px] bg-orange-50 p-3 text-[14px] text-orange-900">{r.skipped} lease(s) could not be calculated and were excluded. Fix them on the Leases page.</p>}
      <div className="grid gap-4 xl:grid-cols-2">
        <div className="card overflow-hidden"><h2 className="p-5 pb-2 font-serif text-[22px]">Lease liability roll-forward</h2><p className="px-5 text-[13px] text-sage-500">{r.start} to {asOf}</p>
          <table className="mt-2 w-full text-[14px]"><tbody>{row('Opening balance', r.rf.openLiab)}{row('Additions (new leases)', r.rf.additions)}{row('Interest accretion', r.rf.interest)}{row('Payments', -r.rf.payments)}{row('Closing balance', r.rf.closeLiab, true)}</tbody></table>
          <p className={`p-4 text-[12px] ${r.rollCheck === 0 ? 'text-forest-700' : 'text-red-700'}`}>Roll-forward check: {r.rollCheck === 0 ? 'balances reconcile ✓' : `difference ${money(r.rollCheck)}`}</p></div>
        <div className="card overflow-hidden"><h2 className="p-5 pb-2 font-serif text-[22px]">ROU asset roll-forward</h2><p className="px-5 text-[13px] text-sage-500">{r.start} to {asOf}</p>
          <table className="mt-2 w-full text-[14px]"><tbody>{row('Opening balance', r.rf.openRou)}{row('Additions', r.rf.addRou)}{row('Amortization / depreciation', -r.rf.amort)}{row('Closing balance', r.rf.closeRou, true)}</tbody></table></div>
        <div className="card p-5"><h2 className="font-serif text-[22px]">Maturity analysis (undiscounted)</h2>
          <PaymentsChart data={labels.map((label, i) => ({ label, payments: Math.round(r.maturity[i]) }))} />
          <table className="mt-2 w-full text-[14px]"><tbody>{labels.map((l, i) => row(l, r.maturity[i]))}{row('Total undiscounted payments', r.undiscounted, true)}{row('Less: imputed interest', -r.imputedInterest)}{row('Lease liability', r.rf.closeLiab, true)}</tbody></table></div>
        <div className="card p-5"><h2 className="font-serif text-[22px]">Portfolio summary</h2>
          <table className="mt-3 w-full text-[14px]"><thead><tr className="border-b border-sage-200 text-left text-[12px] uppercase text-sage-500"><th className="p-2">Category</th><th className="p-2 text-right">Leases</th><th className="p-2 text-right">Liability</th><th className="p-2 text-right">ROU</th><th className="p-2 text-right">12-mo cost</th></tr></thead>
            <tbody>{Object.entries(r.byClass).map(([k, c]) => <tr key={k} className="border-b border-sage-100"><td className="p-2">{k}</td><td className="p-2 text-right">{c.count}</td><td className="p-2 text-right">{money(c.liability)}</td><td className="p-2 text-right">{money(c.rou)}</td><td className="p-2 text-right">{money(c.cost)}</td></tr>)}</tbody></table>
          <dl className="mt-5 grid grid-cols-2 gap-3 text-[14px]"><div className="rounded-[8px] bg-sage-100 p-3"><dt className="text-[12px] text-sage-500">Weighted-avg remaining term</dt><dd className="font-serif text-[24px]">{r.wTermYears.toFixed(1)} yrs</dd></div><div className="rounded-[8px] bg-sage-100 p-3"><dt className="text-[12px] text-sage-500">Weighted-avg discount rate</dt><dd className="font-serif text-[24px]">{r.wRate.toFixed(2)}%</dd></div></dl></div>
      </div>
    </>
  );
}

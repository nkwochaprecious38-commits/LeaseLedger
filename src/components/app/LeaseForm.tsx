'use client';
import { useActionState, useMemo, useState } from 'react';
import { saveLease, type FormState } from '@/app/app/actions';
import { buildSchedule, classifyAsc842, freqMonths, validateInput, type Frequency, type LeaseInput } from '@/lib/lease-calc';

export type LeaseDefaults = Partial<{
  name: string; lessor: string; asset_class: string; standard: 'asc842' | 'ifrs16'; classification: 'operating' | 'finance'; commencement_date: string; term_months: number;
  payment_amount: number; payment_frequency: Frequency; payment_timing: 'advance' | 'arrears'; escalation_pct: number; escalation_every_months: number; discount_rate: number;
  initial_direct_costs: number; incentives: number; prepaid: number; currency: string; notes: string; document_id: string;
}>;

const fmt = (n: number, c = 'USD') => n.toLocaleString('en-US', { style: 'currency', currency: c, maximumFractionDigits: 0 });

export default function LeaseForm({ leaseId, defaults = {}, hints = {} }: { leaseId: string | null; defaults?: LeaseDefaults; hints?: Record<string, string> }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveLease.bind(null, leaseId), undefined);
  const [v, setV] = useState({
    standard: defaults.standard ?? 'asc842', classification: defaults.classification ?? 'operating', commencement: defaults.commencement_date ?? '', term: String(defaults.term_months ?? 60),
    pay: String(defaults.payment_amount ?? ''), freq: defaults.payment_frequency ?? 'monthly', timing: defaults.payment_timing ?? 'advance', esc: String(defaults.escalation_pct ?? 0), escEvery: String(defaults.escalation_every_months ?? 12),
    rate: String(defaults.discount_rate ?? ''), idc: String(defaults.initial_direct_costs ?? 0), inc: String(defaults.incentives ?? 0), pre: String(defaults.prepaid ?? 0), cur: defaults.currency ?? 'USD',
  });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setV((s) => ({ ...s, [k]: e.target.value }));
  const [ct, setCt] = useState({ own: false, opt: false, life: '', fv: '', spec: false });

  const input: LeaseInput | null = useMemo(() => {
    if (!v.commencement || v.pay === '' || v.rate === '') return null;
    return { standard: v.standard as 'asc842', classification: v.classification as 'operating', commencementDate: v.commencement, termMonths: Number(v.term), paymentAmount: Number(v.pay), frequency: v.freq as Frequency, timing: v.timing as 'advance', escalationPct: Number(v.esc), escalationEveryMonths: Number(v.escEvery) || 12, discountRate: Number(v.rate), initialDirectCosts: Number(v.idc) || 0, incentives: Number(v.inc) || 0, prepaid: Number(v.pre) || 0 };
  }, [v]);
  const preview = useMemo(() => {
    if (!input) return { err: 'Enter commencement date, payment and discount rate to see a live preview.' as string, s: null };
    const e = validateInput(input); if (e.length) return { err: e[0], s: null };
    try { return { err: '', s: buildSchedule(input) }; } catch (x) { return { err: (x as Error).message, s: null }; }
  }, [input]);
  const suggestion = useMemo(() => classifyAsc842({ transfersOwnership: ct.own, purchaseOptionReasonablyCertain: ct.opt, termMonths: Number(v.term) || 0, economicLifeMonths: ct.life ? Number(ct.life) * 12 : undefined, presentValue: preview.s?.initialLiability ?? 0, fairValue: ct.fv ? Number(ct.fv) : undefined, specializedAsset: ct.spec }), [ct, v.term, preview.s]);

  const H = (k: string) => hints[k] ? <span className="ml-2 rounded bg-lime-tag px-1.5 py-0.5 text-[11px] font-normal">{hints[k]}</span> : null;
  return (
    <form action={action} className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
      <input type="hidden" name="document_id" value={defaults.document_id ?? ''} />
      <div className="space-y-6">
        <fieldset className="card space-y-4 p-6"><legend className="sr-only">Basics</legend>
          <h2 className="font-serif text-[22px]">Basics</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="name">Lease name{H('name')}</label><input id="name" name="name" required defaultValue={defaults.name} className="field" placeholder="Midtown HQ – Floor 12" /></div>
            <div><label className="label" htmlFor="lessor">Lessor{H('lessor')}</label><input id="lessor" name="lessor" defaultValue={defaults.lessor} className="field" /></div>
            <div><label className="label" htmlFor="asset_class">Asset class</label><select id="asset_class" name="asset_class" defaultValue={defaults.asset_class ?? 'Real estate'} className="field">{['Real estate', 'Vehicles', 'Equipment', 'IT & telecom', 'Other'].map((x) => <option key={x}>{x}</option>)}</select></div>
            <div><label className="label" htmlFor="currency">Currency</label><input id="currency" name="currency" maxLength={3} value={v.cur} onChange={(e) => setV((s) => ({ ...s, cur: e.target.value.toUpperCase() }))} className="field" /></div>
            <div><label className="label" htmlFor="standard">Standard</label><select id="standard" name="standard" value={v.standard} onChange={set('standard')} className="field"><option value="asc842">ASC 842 (US GAAP)</option><option value="ifrs16">IFRS 16</option></select></div>
            <div><label className="label" htmlFor="classification">Classification</label><select id="classification" name="classification" value={v.standard === 'ifrs16' ? 'finance' : v.classification} onChange={set('classification')} disabled={v.standard === 'ifrs16'} className="field"><option value="operating">Operating</option><option value="finance">Finance</option></select>
              {v.standard === 'ifrs16' && <input type="hidden" name="classification" value="finance" />}
              {v.standard === 'ifrs16' && <p className="mt-1 text-[12px] text-sage-500">IFRS 16 uses a single lessee model.</p>}</div>
          </div>
        </fieldset>

        <fieldset className="card space-y-4 p-6"><legend className="sr-only">Terms</legend>
          <h2 className="font-serif text-[22px]">Term and payments</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div><label className="label" htmlFor="commencement_date">Commencement date{H('commencement_date')}</label><input id="commencement_date" name="commencement_date" type="date" required value={v.commencement} onChange={set('commencement')} className="field" /></div>
            <div><label className="label" htmlFor="term_months">Term (months){H('term_months')}</label><input id="term_months" name="term_months" type="number" min={1} max={600} required value={v.term} onChange={set('term')} className="field" /></div>
            <div><label className="label" htmlFor="discount_rate">Discount rate (% p.a.){H('discount_rate')}</label><input id="discount_rate" name="discount_rate" type="number" step="0.0001" min={0} max={100} required value={v.rate} onChange={set('rate')} className="field" /></div>
            <div><label className="label" htmlFor="payment_amount">Payment per period{H('payment_amount')}</label><input id="payment_amount" name="payment_amount" type="number" step="0.01" min={0} required value={v.pay} onChange={set('pay')} className="field" /></div>
            <div><label className="label" htmlFor="payment_frequency">Frequency</label><select id="payment_frequency" name="payment_frequency" value={v.freq} onChange={set('freq')} className="field"><option value="monthly">Monthly</option><option value="quarterly">Quarterly</option><option value="annual">Annual</option></select></div>
            <div><label className="label" htmlFor="payment_timing">Timing</label><select id="payment_timing" name="payment_timing" value={v.timing} onChange={set('timing')} className="field"><option value="advance">In advance</option><option value="arrears">In arrears</option></select></div>
            <div><label className="label" htmlFor="escalation_pct">Escalation (%){H('escalation_pct')}</label><input id="escalation_pct" name="escalation_pct" type="number" step="0.01" min={0} max={100} value={v.esc} onChange={set('esc')} className="field" /></div>
            <div><label className="label" htmlFor="escalation_every_months">Escalates every (months)</label><input id="escalation_every_months" name="escalation_every_months" type="number" min={1} value={v.escEvery} onChange={set('escEvery')} className="field" /></div>
          </div>
          {Number(v.term) % freqMonths(v.freq as Frequency) !== 0 && <p role="alert" className="text-[13px] text-red-700">Term must be a multiple of {freqMonths(v.freq as Frequency)} months for {v.freq} payments.</p>}
        </fieldset>

        <fieldset className="card space-y-4 p-6"><legend className="sr-only">Adjustments</legend>
          <h2 className="font-serif text-[22px]">ROU asset adjustments</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div><label className="label" htmlFor="initial_direct_costs">Initial direct costs</label><input id="initial_direct_costs" name="initial_direct_costs" type="number" step="0.01" min={0} value={v.idc} onChange={set('idc')} className="field" /></div>
            <div><label className="label" htmlFor="incentives">Lease incentives received</label><input id="incentives" name="incentives" type="number" step="0.01" min={0} value={v.inc} onChange={set('inc')} className="field" /></div>
            <div><label className="label" htmlFor="prepaid">Prepaid rent</label><input id="prepaid" name="prepaid" type="number" step="0.01" min={0} value={v.pre} onChange={set('pre')} className="field" /></div>
          </div>
          <div><label className="label" htmlFor="notes">Notes</label><textarea id="notes" name="notes" rows={3} defaultValue={defaults.notes} className="field" /></div>
        </fieldset>

        {v.standard === 'asc842' && (
          <details className="card p-6"><summary className="cursor-pointer font-serif text-[22px]">ASC 842 classification helper</summary>
            <div className="mt-4 grid gap-3 text-[14px] sm:grid-cols-2">
              <label className="flex gap-2"><input type="checkbox" checked={ct.own} onChange={(e) => setCt({ ...ct, own: e.target.checked })} />Ownership transfers by end of term</label>
              <label className="flex gap-2"><input type="checkbox" checked={ct.opt} onChange={(e) => setCt({ ...ct, opt: e.target.checked })} />Purchase option reasonably certain</label>
              <label className="flex gap-2"><input type="checkbox" checked={ct.spec} onChange={(e) => setCt({ ...ct, spec: e.target.checked })} />Specialized asset, no alternative use</label>
              <div><label className="label" htmlFor="life">Economic life (years)</label><input id="life" type="number" className="field" value={ct.life} onChange={(e) => setCt({ ...ct, life: e.target.value })} /></div>
              <div><label className="label" htmlFor="fv">Fair value of asset</label><input id="fv" type="number" className="field" value={ct.fv} onChange={(e) => setCt({ ...ct, fv: e.target.value })} /></div>
            </div>
            <p className="mt-4 rounded-[8px] bg-sage-100 p-3 text-[14px]">Suggested classification: <b className="capitalize">{suggestion.classification}</b>{suggestion.reasons.length ? ` — ${suggestion.reasons.join('; ')}.` : ' — none of the five finance criteria are met.'} Review and set the classification above.</p>
          </details>
        )}

        {state?.error && <p role="alert" className="rounded-[8px] bg-red-50 px-4 py-3 text-[14px] text-red-800">{state.error}</p>}
        <div className="flex gap-3"><button disabled={pending} className="btn-dark px-6 py-3">{pending ? 'Saving…' : leaseId ? 'Save changes' : 'Create lease'}</button></div>
      </div>

      <aside className="xl:sticky xl:top-20 xl:self-start">
        <div className="card p-6">
          <h2 className="font-serif text-[22px]">Live calculation</h2>
          {preview.s ? (
            <dl className="mt-4 space-y-3 text-[14px]">
              {[['Initial lease liability', fmt(preview.s.initialLiability, v.cur)], ['Initial ROU asset', fmt(preview.s.initialRou, v.cur)], ['Total payments', fmt(preview.s.totalPayments, v.cur)], ['Periods', String(preview.s.periods.length)], ['Interest over term', fmt(preview.s.periods.reduce((a, p) => a + p.interest, 0), v.cur)], ['First-period cost', fmt(preview.s.periods[0].cost, v.cur)]].map(([k, val]) => <div key={k} className="flex justify-between border-b border-sage-100 pb-2"><dt className="text-sage-500">{k}</dt><dd className="font-medium">{val}</dd></div>)}
              <p className="text-[12px] text-sage-500">{preview.s.method}. Computed by the deterministic engine; saved leases regenerate the same figures.</p>
            </dl>
          ) : <p className="mt-3 text-[14px] text-sage-500">{preview.err}</p>}
        </div>
      </aside>
    </form>
  );
}

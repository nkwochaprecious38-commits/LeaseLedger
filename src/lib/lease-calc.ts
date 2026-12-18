/**
 * Deterministic lease accounting engine (lessee).
 * No AI is involved here: same inputs always produce the same outputs.
 *
 * Conventions (documented on the Methodology page):
 *  - Periodic discount rate = annual rate / periods per year.
 *  - Payments in advance are made at the start of each period; in arrears at the end.
 *  - Escalation steps up the payment by `escalationPct` every `escalationEveryMonths`.
 *  - Amounts are rounded to cents each period; the final period absorbs rounding residue.
 */

export type Frequency = 'monthly' | 'quarterly' | 'annual';
export type LeaseInput = {
  standard: 'asc842' | 'ifrs16';
  classification: 'operating' | 'finance';
  commencementDate: string; // YYYY-MM-DD
  termMonths: number;
  paymentAmount: number;
  frequency: Frequency;
  timing: 'advance' | 'arrears';
  escalationPct: number;
  escalationEveryMonths: number;
  discountRate: number; // annual %, e.g. 6.25
  initialDirectCosts: number;
  incentives: number;
  prepaid: number;
};

export type Period = {
  n: number; start: string; end: string; payment: number;
  openLiability: number; interest: number; principal: number; closeLiability: number;
  cost: number;          // total P&L lease cost for the period
  amortization: number;  // ROU reduction
  openRou: number; closeRou: number;
};
export type JournalLine = { account: string; debit: number; credit: number };
export type JournalEntry = { period: number; date: string; memo: string; lines: JournalLine[] };
export type Schedule = {
  periods: Period[]; initialLiability: number; initialRou: number; totalPayments: number;
  entries: JournalEntry[]; classification: 'operating' | 'finance'; method: string;
};

const FREQ_MONTHS: Record<Frequency, number> = { monthly: 1, quarterly: 3, annual: 12 };
export const freqMonths = (f: Frequency) => FREQ_MONTHS[f];
const r2 = (x: number) => Math.round((x + Number.EPSILON) * 100) / 100;

export function addMonths(iso: string, m: number): string {
  const [y, mo, d] = iso.split('-').map(Number);
  const total = mo - 1 + m;
  const ny = y + Math.floor(total / 12), nm = ((total % 12) + 12) % 12;
  const last = new Date(Date.UTC(ny, nm + 1, 0)).getUTCDate();
  return new Date(Date.UTC(ny, nm, Math.min(d, last))).toISOString().slice(0, 10);
}
export const addDays = (iso: string, d: number) => new Date(Date.parse(iso + 'T00:00:00Z') + d * 86400000).toISOString().slice(0, 10);

export function paymentFor(input: LeaseInput, index: number): number {
  const step = Math.floor((index * freqMonths(input.frequency)) / input.escalationEveryMonths);
  return r2(input.paymentAmount * Math.pow(1 + input.escalationPct / 100, step));
}

export function validateInput(i: LeaseInput): string[] {
  const e: string[] = [];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(i.commencementDate)) e.push('Commencement date is invalid.');
  if (!Number.isInteger(i.termMonths) || i.termMonths < 1 || i.termMonths > 600) e.push('Term must be between 1 and 600 months.');
  if (i.termMonths % freqMonths(i.frequency) !== 0) e.push(`Term must be a multiple of ${freqMonths(i.frequency)} months for ${i.frequency} payments.`);
  if (!(i.paymentAmount >= 0)) e.push('Payment must be zero or positive.');
  if (!(i.discountRate >= 0 && i.discountRate <= 100)) e.push('Discount rate must be between 0 and 100%.');
  return e;
}

export function buildSchedule(input: LeaseInput): Schedule {
  const errs = validateInput(input);
  if (errs.length) throw new Error(errs.join(' '));
  const fm = freqMonths(input.frequency);
  const n = input.termMonths / fm;
  const rate = input.discountRate / 100 / (12 / fm);
  const pays = Array.from({ length: n }, (_, i) => paymentFor(input, i));
  const advance = input.timing === 'advance';

  let pv = 0;
  pays.forEach((p, i) => { pv += p / Math.pow(1 + rate, advance ? i : i + 1); });
  const initialLiability = r2(pv);
  const initialRou = r2(initialLiability + input.initialDirectCosts + input.prepaid - input.incentives);
  const totalPayments = r2(pays.reduce((a, b) => a + b, 0));
  const slCost = (totalPayments + input.initialDirectCosts + input.prepaid - input.incentives) / n;
  const finance = input.classification === 'finance' || input.standard === 'ifrs16';

  const periods: Period[] = [];
  let liab = initialLiability, rou = initialRou, amortLeft = initialRou, costLeft = r2(totalPayments + input.initialDirectCosts + input.prepaid - input.incentives);
  for (let i = 0; i < n; i++) {
    const start = addMonths(input.commencementDate, i * fm);
    const end = addDays(addMonths(input.commencementDate, (i + 1) * fm), -1);
    const pay = pays[i];
    const last = i === n - 1;
    let interest: number;
    if (advance) interest = r2((liab - pay) * rate); else interest = r2(liab * rate);
    let close = r2(liab + interest - pay);
    if (last) { interest = r2(interest - close); close = 0; } // absorb rounding residue
    const principal = r2(pay - interest);

    let amort: number, cost: number;
    if (finance) {
      amort = last ? amortLeft : r2(initialRou / n);
      cost = r2(interest + amort);
    } else {
      cost = last ? costLeft : r2(slCost);
      amort = r2(cost - interest);
      if (last) amort = amortLeft;
    }
    amortLeft = r2(amortLeft - amort); costLeft = r2(costLeft - cost);
    const closeRou = r2(rou - amort);
    periods.push({ n: i + 1, start, end, payment: pay, openLiability: liab, interest, principal, closeLiability: close, cost, amortization: amort, openRou: rou, closeRou });
    liab = close; rou = closeRou;
  }

  return {
    periods, initialLiability, initialRou, totalPayments, classification: finance && input.standard === 'asc842' ? 'finance' : input.classification,
    method: finance ? 'Finance / IFRS 16: interest on liability + straight-line ROU amortization' : 'ASC 842 operating: single straight-line lease cost',
    entries: buildEntries(input, periods, initialLiability, initialRou, finance),
  };
}

function lines(...ls: [string, number][]): JournalLine[] {
  // positive = debit, negative = credit; zero lines dropped
  return ls.filter(([, a]) => Math.abs(a) >= 0.005).map(([account, a]) => (a >= 0 ? { account, debit: r2(a), credit: 0 } : { account, debit: 0, credit: r2(-a) }));
}

function buildEntries(input: LeaseInput, periods: Period[], liab0: number, rou0: number, finance: boolean): JournalEntry[] {
  const out: JournalEntry[] = [];
  out.push({
    period: 0, date: input.commencementDate, memo: 'Initial recognition of lease',
    lines: lines(['Right-of-use asset', rou0], ['Cash (incentives received)', input.incentives], ['Lease liability', -liab0], ['Cash (initial direct costs & prepayments)', -(input.initialDirectCosts + input.prepaid)]),
  });
  for (const p of periods) {
    if (finance) {
      out.push({
        period: p.n, date: p.end, memo: `Period ${p.n}: finance-type lease entries`,
        lines: lines(['Interest expense', p.interest], ['Lease liability', p.principal], ['Cash', -p.payment], [input.standard === 'ifrs16' ? 'Depreciation expense – ROU asset' : 'Amortization expense – ROU asset', p.amortization], ['Right-of-use asset', -p.amortization]),
      });
    } else {
      out.push({
        period: p.n, date: p.end, memo: `Period ${p.n}: operating lease cost`,
        lines: lines(['Operating lease expense', p.cost], ['Lease liability', p.principal], ['Cash', -p.payment], ['Right-of-use asset', -(p.cost - p.interest)]),
      });
    }
  }
  return out;
}

export const entryBalance = (e: JournalEntry) => r2(e.lines.reduce((a, l) => a + l.debit - l.credit, 0));

/** ASC 842-10-25-2 lessee classification tests. Returns finance if any criterion is met. */
export type ClassificationTests = {
  transfersOwnership: boolean; purchaseOptionReasonablyCertain: boolean; termMonths: number; economicLifeMonths?: number;
  presentValue: number; fairValue?: number; specializedAsset: boolean;
};
export function classifyAsc842(t: ClassificationTests) {
  const reasons: string[] = [];
  if (t.transfersOwnership) reasons.push('Ownership transfers to the lessee by the end of the term');
  if (t.purchaseOptionReasonablyCertain) reasons.push('Purchase option reasonably certain to be exercised');
  if (t.economicLifeMonths && t.termMonths / t.economicLifeMonths >= 0.75) reasons.push('Lease term is at least 75% of economic life');
  if (t.fairValue && t.presentValue / t.fairValue >= 0.9) reasons.push('Present value of payments is at least 90% of fair value');
  if (t.specializedAsset) reasons.push('Asset is specialized with no alternative use to the lessor');
  return { classification: (reasons.length ? 'finance' : 'operating') as 'finance' | 'operating', reasons };
}

/** Position at a reporting date (end-of-period balances for periods ended on or before asOf). */
export function positionAt(s: Schedule, asOf: string) {
  const done = s.periods.filter((p) => p.end <= asOf);
  const last = done[done.length - 1];
  const notStarted = s.periods.length && asOf < s.periods[0].start;
  if (notStarted) return { liability: 0, rou: 0, remainingPayments: s.totalPayments, remainingPeriods: s.periods.length, recognised: false };
  const liability = last ? last.closeLiability : s.initialLiability;
  const rou = last ? last.closeRou : s.initialRou;
  const remaining = s.periods.filter((p) => p.end > asOf);
  return { liability, rou, remainingPayments: r2(remaining.reduce((a, p) => a + p.payment, 0)), remainingPeriods: remaining.length, recognised: true };
}

export function maturityAnalysis(s: Schedule, asOf: string) {
  const remaining = s.periods.filter((p) => p.end > asOf);
  const buckets = [0, 0, 0, 0, 0, 0]; // years 1..5, thereafter
  for (const p of remaining) {
    const days = (Date.parse(p.end) - Date.parse(asOf)) / 86400000;
    const y = Math.min(5, Math.max(0, Math.ceil(days / 365.25) - 1));
    buckets[y] = r2(buckets[y] + p.payment);
  }
  return buckets;
}

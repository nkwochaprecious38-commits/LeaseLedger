import { safeSchedule, today, type Lease } from '@/lib/db';
import { addDays, addMonths, maturityAnalysis, positionAt } from '@/lib/lease-calc';

export function buildReport(leases: Lease[], asOf: string) {
  const start = addDays(addMonths(asOf, -12), 1);
  const rf = { openLiab: 0, additions: 0, interest: 0, payments: 0, closeLiab: 0, openRou: 0, addRou: 0, amort: 0, closeRou: 0 };
  const maturity = [0, 0, 0, 0, 0, 0];
  const byClass: Record<string, { count: number; liability: number; rou: number; cost: number }> = {};
  let wLiab = 0, wTerm = 0, wRate = 0, check = 0, skipped = 0;
  for (const l of leases.filter((x) => x.status === 'active' && x.commencement_date <= asOf)) {
    const s = safeSchedule(l); if (!s) { skipped++; continue; }
    const key = l.standard === 'ifrs16' ? 'IFRS 16' : `ASC 842 ${l.classification}`;
    const pos = positionAt(s, asOf); const open = positionAt(s, addDays(start, -1));
    const inWin = s.periods.filter((p) => p.end >= start && p.end <= asOf);
    const added = l.commencement_date >= start;
    const interest = inWin.reduce((a, p) => a + p.interest, 0), pay = inWin.reduce((a, p) => a + p.payment, 0), amort = inWin.reduce((a, p) => a + p.amortization, 0), cost = inWin.reduce((a, p) => a + p.cost, 0);
    rf.openLiab += added ? 0 : open.liability; rf.additions += added ? s.initialLiability : 0; rf.interest += interest; rf.payments += pay; rf.closeLiab += pos.liability;
    rf.openRou += added ? 0 : open.rou; rf.addRou += added ? s.initialRou : 0; rf.amort += amort; rf.closeRou += pos.rou;
    check += (added ? 0 : open.liability) + (added ? s.initialLiability : 0) + interest - pay - pos.liability;
    maturityAnalysis(s, asOf).forEach((v, i) => { maturity[i] += v; });
    const c = (byClass[key] ??= { count: 0, liability: 0, rou: 0, cost: 0 }); c.count++; c.liability += pos.liability; c.rou += pos.rou; c.cost += cost;
    wLiab += pos.liability; wTerm += pos.liability * (pos.remainingPeriods * (l.payment_frequency === 'monthly' ? 1 : l.payment_frequency === 'quarterly' ? 3 : 12) / 12); wRate += pos.liability * Number(l.discount_rate);
  }
  const undiscounted = maturity.reduce((a, b) => a + b, 0);
  return { start, rf, maturity, undiscounted, imputedInterest: undiscounted - rf.closeLiab, byClass, wTermYears: wLiab ? wTerm / wLiab : 0, wRate: wLiab ? wRate / wLiab : 0, rollCheck: Math.round(check * 100) / 100, skipped };
}
export const defaultAsOf = today;

import { buildSchedule, entryBalance, classifyAsc842, maturityAnalysis, positionAt, type LeaseInput } from '../src/lib/lease-calc';
let fails = 0;
const ok = (name: string, cond: boolean, extra = '') => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${name} ${extra}`); if (!cond) fails++; };
const near = (a: number, b: number, tol = 0.02) => Math.abs(a - b) <= tol;

const base: LeaseInput = { standard: 'ifrs16', classification: 'operating', commencementDate: '2026-01-01', termMonths: 60, paymentAmount: 100000, frequency: 'annual', timing: 'advance', escalationPct: 0, escalationEveryMonths: 12, discountRate: 6, initialDirectCosts: 0, incentives: 0, prepaid: 0 };

// 1. Known annuity-due value: 100,000 x 5 annual in advance @6% = 446,510.56
let s = buildSchedule(base);
ok('annuity-due PV = 446,510.56', near(s.initialLiability, 446510.56), String(s.initialLiability));
ok('liability fully amortizes to 0', s.periods.at(-1)!.closeLiability === 0);
ok('ROU fully amortizes to 0', s.periods.at(-1)!.closeRou === 0);
ok('sum principal = initial liability', near(s.periods.reduce((a, p) => a + p.principal, 0), s.initialLiability));
ok('all journal entries balance', s.entries.every((e) => Math.abs(entryBalance(e)) < 0.005));
ok('total cost = payments (no IDC)', near(s.periods.reduce((a, p) => a + p.cost, 0), s.totalPayments));

// 2. Arrears: 100,000 x 5 in arrears @6% = 421,236.38
s = buildSchedule({ ...base, timing: 'arrears' });
ok('annuity-immediate PV = 421,236.38', near(s.initialLiability, 421236.38), String(s.initialLiability));

// 3. ASC 842 operating monthly with escalation, IDC, incentives, prepaid
const op: LeaseInput = { ...base, standard: 'asc842', classification: 'operating', frequency: 'monthly', termMonths: 84, paymentAmount: 38400, escalationPct: 3, discountRate: 6.25, initialDirectCosts: 12000, incentives: 50000, prepaid: 38400 };
s = buildSchedule(op);
const cost = s.periods.map((p) => p.cost);
ok('operating cost is straight-line (spread <= 0.02 excl. last)', Math.max(...cost.slice(0, -1)) - Math.min(...cost.slice(0, -1)) <= 0.011);
ok('operating cost total = payments + IDC + prepaid - incentives', near(cost.reduce((a, b) => a + b, 0), s.totalPayments + 12000 + 38400 - 50000));
ok('operating ROU ends at 0', s.periods.at(-1)!.closeRou === 0 && s.periods.at(-1)!.closeLiability === 0);
ok('operating entries balance', s.entries.every((e) => Math.abs(entryBalance(e)) < 0.005));
ok('escalation applied at month 13', s.periods[12].payment > s.periods[11].payment && near(s.periods[12].payment, 38400 * 1.03, 0.01));
ok('initial ROU = liability + IDC + prepaid - incentives', near(s.initialRou, s.initialLiability + 12000 + 38400 - 50000));

// 4. finance lease front-loads expense
s = buildSchedule({ ...base, standard: 'asc842', classification: 'finance', frequency: 'monthly', termMonths: 60, paymentAmount: 5000 });
ok('finance: first-period cost > last-period cost', s.periods[0].cost > s.periods.at(-1)!.cost);

// 5. validation
let threw = false; try { buildSchedule({ ...base, termMonths: 7 }); } catch { threw = true; }
ok('rejects term not multiple of frequency', threw);

// 6. classification
ok('classification: 75% term -> finance', classifyAsc842({ transfersOwnership: false, purchaseOptionReasonablyCertain: false, termMonths: 90, economicLifeMonths: 100, presentValue: 1, specializedAsset: false }).classification === 'finance');
ok('classification: none -> operating', classifyAsc842({ transfersOwnership: false, purchaseOptionReasonablyCertain: false, termMonths: 36, economicLifeMonths: 120, presentValue: 50, fairValue: 100, specializedAsset: false }).classification === 'operating');

// 7. position + maturity
s = buildSchedule(base);
const pos = positionAt(s, '2027-12-31');
ok('position after 2 periods = period 2 close', pos.liability === s.periods[1].closeLiability);
const m = maturityAnalysis(s, '2026-12-31');
ok('maturity sums to remaining payments', near(m.reduce((a, b) => a + b, 0), positionAt(s, '2026-12-31').remainingPayments));

console.log(fails ? `\n${fails} FAILED` : '\nAll calculation tests passed');
process.exit(fails ? 1 : 0);

import { NextResponse } from 'next/server';
import { getProfile, leaseToInput, TABLES, type Lease } from '@/lib/db';
import { buildSchedule } from '@/lib/lease-calc';

const csv = (rows: (string | number)[][]) => rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { sb } = await getProfile();
  const { data: l } = await sb.from(TABLES.leases).select('*').eq('id', id).maybeSingle<Lease>();
  if (!l) return new NextResponse('Not found', { status: 404 });
  const s = buildSchedule(leaseToInput(l));
  const body = csv([
    ['Period', 'Start', 'End', 'Payment', 'Opening liability', 'Interest', 'Principal', 'Closing liability', 'Lease cost', 'ROU amortization', 'Closing ROU'],
    ...s.periods.map((p) => [p.n, p.start, p.end, p.payment, p.openLiability, p.interest, p.principal, p.closeLiability, p.cost, p.amortization, p.closeRou]),
  ]);
  return new NextResponse(body, { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="${l.name.replace(/[^\w.-]+/g, '_')}-schedule.csv"` } });
}

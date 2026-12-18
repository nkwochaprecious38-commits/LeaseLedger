import { NextResponse } from 'next/server';
import { getProfile, TABLES } from '@/lib/db';
export async function GET() {
  const { sb } = await getProfile();
  const { data } = await sb.from(TABLES.audit).select('created_at,action,entity,entity_id,detail').order('created_at', { ascending: false }).limit(5000);
  const q = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const body = ['timestamp,action,entity,entity_id,detail', ...(data ?? []).map((r: { created_at: string; action: string; entity: string; entity_id: string; detail: unknown }) => [r.created_at, r.action, r.entity, r.entity_id, JSON.stringify(r.detail ?? '')].map(q).join(','))].join('\n');
  return new NextResponse(body, { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="leaseledger-audit-log.csv"' } });
}

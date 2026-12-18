import Link from 'next/link';
import { PageTitle } from '@/components/app/Shell';
import { getProfile, money, TABLES } from '@/lib/db';
import type { JournalLine } from '@/lib/lease-calc';
export const metadata = { title: 'Journal entries' };
type Row = { id: string; lease_id: string; entry_date: string; memo: string; status: string; lines: JournalLine[]; ll_leases: { name: string; currency: string } | null };

export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status = 'posted' } = await searchParams;
  const { sb } = await getProfile();
  const { data } = await sb.from(TABLES.je).select('id,lease_id,entry_date,memo,status,lines,ll_leases(name,currency)').eq('status', status).order('entry_date', { ascending: false }).limit(300);
  const rows = (data ?? []) as unknown as Row[];
  const total = rows.reduce((a, r) => a + r.lines.reduce((x, l) => x + l.debit, 0), 0);
  return (
    <>
      <PageTitle title="Journal entries" sub={`${rows.length} ${status} entries · total debits ${money(total)} (mixed currencies shown at face value)`} action={<div className="flex gap-2">{['posted', 'void'].map((s) => <Link key={s} href={`?status=${s}`} className={status === s ? 'btn-dark' : 'btn-ghost'}>{s}</Link>)}</div>} />
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.id} className="card p-4"><div className="flex flex-wrap justify-between gap-2 text-[14px]"><b>{r.entry_date} · {r.memo}</b><Link href={`/app/leases/${r.lease_id}?tab=journal`} className="text-forest-700 underline">{r.ll_leases?.name ?? 'Lease'}</Link></div>
            <table className="mt-2 w-full text-[13px]"><tbody>{r.lines.map((l, i) => <tr key={i} className="border-t border-sage-100"><td className={`py-1.5 ${l.credit ? 'pl-8' : ''}`}>{l.account}</td><td className="w-32 text-right">{l.debit ? money(l.debit, r.ll_leases?.currency) : ''}</td><td className="w-32 text-right">{l.credit ? money(l.credit, r.ll_leases?.currency) : ''}</td></tr>)}</tbody></table></div>
        ))}
        {rows.length === 0 && <div className="card p-10 text-center text-sage-500">No {status} entries. Open a lease and post its entries from the Journal tab.</div>}
      </div>
    </>
  );
}

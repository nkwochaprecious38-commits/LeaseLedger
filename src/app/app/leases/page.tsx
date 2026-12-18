import Link from 'next/link';
import { Plus, Search } from 'lucide-react';
import { PageTitle } from '@/components/app/Shell';
import { getProfile, safeSchedule, money, today, TABLES, type Lease } from '@/lib/db';
import { addMonths, positionAt } from '@/lib/lease-calc';

export const metadata = { title: 'Leases' };

export default async function Leases({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const { q = '', status = 'all' } = await searchParams;
  const { sb, limits } = await getProfile();
  let query = sb.from(TABLES.leases).select('*').order('created_at', { ascending: false });
  if (status === 'active' || status === 'terminated') query = query.eq('status', status);
  if (q) query = query.ilike('name', `%${q.replace(/[%,]/g, '')}%`);
  const { data } = await query;
  const leases = (data ?? []) as Lease[];
  const t = today();
  return (
    <>
      <PageTitle title="Leases" sub={`${leases.length} shown · plan limit ${limits.leases}`} action={<Link href="/app/leases/new" className="btn-dark"><Plus size={16} />New lease</Link>} />
      <form className="mb-4 flex flex-wrap gap-3" role="search">
        <div className="relative"><Search size={15} className="absolute left-3 top-3.5 text-sage-500" /><input name="q" defaultValue={q} placeholder="Search leases" aria-label="Search leases" className="field !pl-9 sm:w-[280px]" /></div>
        <select name="status" defaultValue={status} aria-label="Status" className="field sm:w-[160px]"><option value="all">All statuses</option><option value="active">Active</option><option value="terminated">Terminated</option></select>
        <button className="btn-ghost">Filter</button>
      </form>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-[14px]">
          <thead><tr className="border-b border-sage-200 bg-sage-50 text-[12px] uppercase tracking-wide text-sage-500"><th className="p-4">Lease</th><th className="p-4">Standard</th><th className="p-4">Term</th><th className="p-4 text-right">Payment</th><th className="p-4 text-right">Liability today</th><th className="p-4">Status</th></tr></thead>
          <tbody>
            {leases.map((l) => {
              const s = safeSchedule(l); const pos = s ? positionAt(s, t) : null;
              return (
                <tr key={l.id} className="border-b border-sage-100 hover:bg-sage-50">
                  <td className="p-4"><Link href={`/app/leases/${l.id}`} className="font-medium text-forest-700 hover:underline">{l.name}</Link><div className="text-[12px] text-sage-500">{l.lessor || l.asset_class}</div></td>
                  <td className="p-4">{l.standard === 'ifrs16' ? 'IFRS 16' : `ASC 842 · ${l.classification}`}</td>
                  <td className="p-4">{l.commencement_date} → {addMonths(l.commencement_date, l.term_months)}</td>
                  <td className="p-4 text-right">{money(Number(l.payment_amount), l.currency)}<span className="text-sage-500"> /{l.payment_frequency.slice(0, 2)}</span></td>
                  <td className="p-4 text-right">{pos ? money(pos.liability, l.currency) : '—'}</td>
                  <td className="p-4"><span className={`rounded px-2 py-0.5 text-[12px] ${l.status === 'active' ? 'bg-lime-tag/60' : 'bg-sage-200'}`}>{l.status}</span></td>
                </tr>
              );
            })}
            {leases.length === 0 && <tr><td colSpan={6} className="p-10 text-center text-sage-500">No leases match. <Link href="/app/leases/new" className="text-forest-700 underline">Create one</Link> or <Link href="/app/extract" className="text-forest-700 underline">upload a lease document</Link>.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}

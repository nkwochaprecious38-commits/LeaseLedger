'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { LayoutDashboard, FileText, UploadCloud, BookOpenCheck, BarChart3, Bot, Bell, CreditCard, Settings, Menu, X, LogOut, ShieldCheck } from 'lucide-react';
import Logo from '@/components/Logo';

const ITEMS = [
  { href: '/app', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/app/leases', label: 'Leases', icon: FileText },
  { href: '/app/extract', label: 'Upload & extract', icon: UploadCloud },
  { href: '/app/journal', label: 'Journal entries', icon: BookOpenCheck },
  { href: '/app/reports', label: 'Reports', icon: BarChart3 },
  { href: '/app/assistant', label: 'Ledgi assistant', icon: Bot },
  { href: '/app/notifications', label: 'Notifications', icon: Bell },
];
const FOOT = [{ href: '/app/billing', label: 'Billing', icon: CreditCard }, { href: '/app/settings', label: 'Settings', icon: Settings }];

export default function Shell({ children, user, plan, used, limit, notifications, isAdmin }: { children: React.ReactNode; user: { name: string; email: string }; plan: string; used: number; limit: number; notifications: number; isAdmin: boolean }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const pct = Math.min(100, Math.round((used / Math.max(1, limit)) * 100));
  const link = (i: { href: string; label: string; icon: typeof FileText; exact?: boolean }) => {
    const active = i.exact ? path === i.href : path.startsWith(i.href);
    return (
      <Link key={i.href} href={i.href} onClick={() => setOpen(false)} aria-current={active ? 'page' : undefined}
        className={`flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-[14px] transition ${active ? 'bg-white font-medium shadow-sm' : 'text-[#46513f] hover:bg-white/60'}`}>
        <i.icon size={17} className={active ? 'text-forest-700' : 'text-sage-500'} />{i.label}
        {i.href === '/app/notifications' && notifications > 0 && <span className="ml-auto rounded-full bg-forest-700 px-1.5 text-[11px] text-white">{notifications}</span>}
      </Link>
    );
  };
  const side = (
    <div className="flex h-full flex-col">
      <div className="px-4 py-5"><Logo /></div>
      <nav className="flex-1 space-y-1 px-3" aria-label="App">{ITEMS.map(link)}</nav>
      <div className="space-y-1 border-t border-sage-300/60 px-3 py-3">
        {FOOT.map(link)}
        {isAdmin && link({ href: '/app/admin', label: 'Admin', icon: ShieldCheck })}
      </div>
      <div className="m-3 rounded-[10px] bg-white p-3 text-[12px]">
        <div className="mb-1 flex justify-between"><span className="font-medium capitalize">{plan} plan</span><span className="text-sage-500">{used}/{limit} AI credits</span></div>
        <div className="h-1.5 overflow-hidden rounded bg-sage-200"><div className={`h-full ${pct > 85 ? 'bg-orange-500' : 'bg-forest-700'}`} style={{ width: `${pct}%` }} /></div>
        <Link href="/app/billing" className="mt-2 inline-block text-forest-700 underline">Manage plan</Link>
      </div>
    </div>
  );
  return (
    <div className="min-h-screen bg-sage-50 lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="sticky top-0 hidden h-screen bg-sage-200 lg:block">{side}</aside>
      {open && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-50 w-[270px] bg-sage-200 transition-transform lg:hidden ${open ? 'translate-x-0' : '-translate-x-full'}`}>{side}</aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-sage-200 bg-white/90 px-4 backdrop-blur sm:px-8">
          <button className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
          <span className="hidden text-[13px] text-sage-500 lg:block">Workspace</span>
          <div className="flex items-center gap-3">
            <Link href="/app/notifications" aria-label="Notifications" className="relative text-sage-500 hover:text-ink"><Bell size={18} />{notifications > 0 && <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-orange-500" />}</Link>
            <div className="hidden text-right text-[12px] leading-[15px] sm:block"><b className="block">{user.name || user.email}</b><span className="text-sage-500">{user.email}</span></div>
            <form action="/auth/signout" method="post"><button className="flex items-center gap-1.5 rounded-[6px] border border-sage-300 px-2.5 py-1.5 text-[13px] hover:bg-sage-100"><LogOut size={14} />Log out</button></form>
          </div>
        </header>
        <main className="px-4 py-8 sm:px-8">{children}</main>
      </div>
    </div>
  );
}

export function PageTitle({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div><h1 className="font-serif text-[34px] leading-[1.1]">{title}</h1>{sub && <p className="mt-1 text-[15px] text-[#5b6557]">{sub}</p>}</div>
      {action}
    </div>
  );
}

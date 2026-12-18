'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from '@/components/Logo';
import { NAV, type NavGroup } from '@/lib/site';

function Dropdown({ g }: { g: NavGroup }) {
  const wide = !!g.columns;
  return (
    <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
      <div className={`rounded-[12px] border border-white/10 bg-forest-900 p-3 shadow-2xl ${wide ? 'w-[720px]' : 'w-[320px]'}`}>
        {g.columns ? (
          <div className="grid grid-cols-[1fr_1.2fr] gap-2">
            {g.columns.map((c) => (
              <div key={c.title}>
                <p className="px-3 pb-1 pt-2 text-[12px] uppercase tracking-wider text-sage-500">{c.title}</p>
                {c.items.map((i) => (
                  <Link key={i.href} href={i.href} className="block rounded-[8px] px-3 py-2 hover:bg-white/5">
                    <span className="block text-[14px] text-white">{i.label}</span>
                    {i.desc && <span className="block text-[12.5px] leading-[17px] text-sage-400">{i.desc}</span>}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        ) : (
          g.items!.map((i) => (
            <Link key={i.href} href={i.href} className="block rounded-[8px] px-3 py-2.5 hover:bg-white/5">
              <span className="block text-[14px] text-white">{i.label}</span>
              {i.desc && <span className="block text-[12.5px] leading-[17px] text-sage-400">{i.desc}</span>}
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  return (
    <header className="sticky top-0 z-50 bg-forest-900/95 text-white backdrop-blur">
      <div className="mx-auto flex h-[66px] max-w-[1440px] items-center justify-between px-5 sm:px-10">
        <Logo light />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((g) =>
            g.href ? (
              <Link key={g.label} href={g.href} className="rounded-md px-4 py-2 text-[14px] text-white/90 hover:text-white">{g.label}</Link>
            ) : (
              <div key={g.label} className="group relative">
                <button className="flex items-center gap-1 rounded-md px-4 py-2 text-[14px] text-white/90 hover:text-white">
                  {g.label} <ChevronDown size={13} className="opacity-60 transition group-hover:rotate-180" />
                </button>
                <Dropdown g={g} />
              </div>
            ),
          )}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/login" className="btn-ghost-dark">Log in</Link>
          <Link href="/book-a-demo" className="btn-light">Book a demo</Link>
        </div>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="max-h-[calc(100vh-66px)] overflow-y-auto border-t border-white/10 bg-forest-900 px-5 pb-8 pt-3 lg:hidden">
          {NAV.map((g) => {
            const items = g.items ?? g.columns?.flatMap((c) => c.items);
            return g.href ? (
              <Link key={g.label} href={g.href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 text-[17px]">{g.label}</Link>
            ) : (
              <div key={g.label} className="border-b border-white/10">
                <button className="flex w-full items-center justify-between py-4 text-[17px]" onClick={() => setSub(sub === g.label ? null : g.label)}>
                  {g.label} <ChevronDown size={16} className={sub === g.label ? 'rotate-180' : ''} />
                </button>
                {sub === g.label && (
                  <div className="pb-3">
                    {items!.map((i) => (
                      <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="block py-2 pl-3 text-[15px] text-sage-300">{i.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Link href="/login" className="btn-ghost-dark" onClick={() => setOpen(false)}>Log in</Link>
            <Link href="/book-a-demo" className="btn-light" onClick={() => setOpen(false)}>Book a demo</Link>
          </div>
        </div>
      )}
    </header>
  );
}

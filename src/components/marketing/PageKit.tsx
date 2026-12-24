'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Check, ChevronDown, Plus, Minus } from 'lucide-react';
import { ArrowLink, Section, Eyebrow } from '@/components/ui';
import { MOCKS, type MockKey } from './Mocks';

export type Block =
  | { k: 'statement'; title: string; body: string }
  | { k: 'features'; title: string; intro?: string; cols?: 2 | 3 | 4; items: { title: string; body: string; href?: string }[]; tone?: 'white' | 'sage' }
  | { k: 'split'; eyebrow?: string; title: string; body: string; bullets?: string[]; mock: MockKey; flip?: boolean; link?: [string, string] }
  | { k: 'steps'; title: string; items: { title: string; body: string }[] }
  | { k: 'stats'; title?: string; note?: string; items: { stat: string; label: string }[] }
  | { k: 'tabs'; title: string; intro?: string; items: { tab: string; title: string; body: string; bullets: string[] }[] }
  | { k: 'faq'; title: string; items: { q: string; a: string }[] }
  | { k: 'related'; title: string; items: { title: string; body: string; href: string }[] }
  | { k: 'dark'; eyebrow?: string; title: string; body: string; cta?: [string, string] };

export type PageSpec = {
  path: string; eyebrow: string; title: string; lead: string; mock?: MockKey; meta?: string;
  cta?: [string, string]; secondary?: [string, string]; blocks: Block[]; ctaTitle?: string; status?: 'live' | 'preview';
};

export function PageHero({ p }: { p: PageSpec }) {
  const Mock = p.mock ? MOCKS[p.mock] : null;
  return (
    <section className="relative overflow-hidden bg-forest-900 text-white">
      <div className="hero-noise absolute inset-0" />
      <div className={`container-page relative grid items-center gap-12 pb-16 pt-16 sm:pt-20 lg:pb-24 ${Mock ? 'lg:grid-cols-2' : ''}`}>
        <div className="fade-up">
          <p className="mb-5 flex items-center gap-3 text-[15px] text-sage-400">{p.eyebrow}{p.status === 'preview' && <span className="rounded-[4px] bg-lime-tag px-2 py-[3px] text-[12px] font-medium text-forest-950">Preview · in development</span>}</p>
          <h1 className="h-display max-w-[640px]">{p.title}</h1>
          <p className="mt-6 max-w-[540px] text-[18px] leading-[27px] text-sage-300">{p.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={p.cta?.[1] ?? '/signup'} className="btn-light">{p.cta?.[0] ?? 'Start free trial'}</Link>
            {p.secondary && <Link href={p.secondary[1]} className="btn-ghost-dark">{p.secondary[0]} →</Link>}
          </div>
        </div>
        {Mock && <div className="fade-up [animation-delay:150ms]"><div className="rounded-[14px] bg-sage-100 p-6 sm:p-10"><Mock /></div></div>}
      </div>
    </section>
  );
}

function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [o, setO] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-[820px] divide-y divide-sage-200 border-y border-sage-200">
      {items.map((f, i) => (
        <div key={f.q}>
          <button className="flex w-full items-center justify-between gap-6 py-6 text-left" onClick={() => setO(o === i ? null : i)} aria-expanded={o === i}>
            <span className="font-serif text-[22px] leading-[1.2]">{f.q}</span>
            {o === i ? <Minus size={18} /> : <Plus size={18} />}
          </button>
          {o === i && <p className="fade-up pb-6 pr-10 text-[16px] leading-[25px] text-[#4a5346]">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

function Tabs({ b }: { b: Extract<Block, { k: 'tabs' }> }) {
  const [i, setI] = useState(0);
  const t = b.items[i];
  return (
    <>
      <h2 className="h-section text-center">{b.title}</h2>
      {b.intro && <p className="lead mx-auto mt-5 max-w-[640px] text-center">{b.intro}</p>}
      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {b.items.map((x, n) => (
          <button key={x.tab} onClick={() => setI(n)} className={`rounded-[8px] px-5 py-2.5 text-[14px] font-medium transition ${n === i ? 'bg-forest-950 text-white' : 'border border-sage-300 bg-white hover:bg-sage-100'}`}>{x.tab}</button>
        ))}
      </div>
      <div className="card fade-up mx-auto mt-8 grid max-w-[980px] gap-8 p-8 sm:grid-cols-2 sm:p-12" key={t.tab}>
        <div><h3 className="font-serif text-[32px] leading-[1.1]">{t.title}</h3><p className="lead mt-4">{t.body}</p></div>
        <ul className="space-y-3">{t.bullets.map((x) => <li key={x} className="flex gap-3 text-[15px]"><Check size={18} className="mt-0.5 shrink-0 text-emerald-brand" />{x}</li>)}</ul>
      </div>
    </>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, idx) => {
        switch (b.k) {
          case 'statement':
            return <Section key={idx}><h2 className="h-section mx-auto max-w-[860px] text-center">{b.title}</h2><p className="lead mx-auto mt-6 max-w-[720px] text-center">{b.body}</p></Section>;
          case 'features': {
            const cols = b.cols ?? 3;
            const grid = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' }[cols];
            return (
              <Section key={idx} tone={b.tone ?? (idx % 2 ? 'sage' : 'white')}>
                <h2 className="h-section mx-auto max-w-[800px] text-center">{b.title}</h2>
                {b.intro && <p className="lead mx-auto mt-5 max-w-[680px] text-center">{b.intro}</p>}
                <div className={`mt-12 grid gap-4 ${grid}`}>
                  {b.items.map((it, n) => (
                    <div key={it.title} className="card flex flex-col p-7 transition-shadow hover:shadow-lg">
                      <span className="mb-5 flex h-9 w-9 items-center justify-center rounded-full bg-sage-100 font-serif text-[16px] text-forest-700">{n + 1}</span>
                      <h3 className="font-serif text-[24px] leading-[1.15]">{it.title}</h3>
                      <p className="mt-3 text-[15px] leading-[23px] text-[#4a5346]">{it.body}</p>
                      {it.href && <div className="mt-5"><ArrowLink href={it.href}>Learn more</ArrowLink></div>}
                    </div>
                  ))}
                </div>
              </Section>
            );
          }
          case 'split': {
            const Mock = MOCKS[b.mock];
            return (
              <Section key={idx}>
                <div className={`grid items-center gap-3 lg:grid-cols-2 ${b.flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  <div className="flex min-h-[340px] items-center justify-center rounded-[12px] bg-sage-100 p-6 sm:p-10"><div className="w-full"><Mock /></div></div>
                  <div className="card flex flex-col justify-center p-8 sm:p-14">
                    {b.eyebrow && <p className="mb-4 text-[15px] text-sage-500">{b.eyebrow}</p>}
                    <h3 className="h-card">{b.title}</h3>
                    <p className="lead mt-5">{b.body}</p>
                    {b.bullets && <ul className="mt-5 space-y-2.5">{b.bullets.map((x) => <li key={x} className="flex gap-3 text-[15px]"><Check size={18} className="mt-0.5 shrink-0 text-emerald-brand" />{x}</li>)}</ul>}
                    {b.link && <div className="mt-6"><ArrowLink href={b.link[1]}>{b.link[0]}</ArrowLink></div>}
                  </div>
                </div>
              </Section>
            );
          }
          case 'steps':
            return (
              <Section key={idx} tone="mist">
                <h2 className="h-section mx-auto max-w-[760px] text-center">{b.title}</h2>
                <ol className="mt-14 grid gap-6 md:grid-cols-3 lg:grid-cols-4">
                  {b.items.map((s, n) => (
                    <li key={s.title} className="relative border-t-2 border-forest-700 pt-5">
                      <span className="font-serif text-[40px] leading-none text-sage-400">0{n + 1}</span>
                      <h3 className="mt-3 font-serif text-[24px] leading-[1.15]">{s.title}</h3>
                      <p className="mt-2 text-[15px] leading-[23px] text-[#4a5346]">{s.body}</p>
                    </li>
                  ))}
                </ol>
              </Section>
            );
          case 'stats':
            return (
              <Section key={idx} tone="sage">
                {b.title && <h2 className="h-section mx-auto mb-12 max-w-[760px] text-center">{b.title}</h2>}
                <div className="grid gap-4 md:grid-cols-3">
                  {b.items.map((s) => <div key={s.stat} className="rounded-[12px] bg-white p-8 text-center"><p className="font-serif text-[64px] leading-none text-forest-700">{s.stat}</p><p className="mt-3 text-[15px] text-[#4a5346]">{s.label}</p></div>)}
                </div>
                {b.note && <p className="mt-4 text-center text-[12px] text-sage-500">{b.note}</p>}
              </Section>
            );
          case 'tabs':
            return <Section key={idx}><Tabs b={b} /></Section>;
          case 'faq':
            return <Section key={idx}><h2 className="h-section mb-12 text-center">{b.title}</h2><Faq items={b.items} /></Section>;
          case 'related':
            return (
              <Section key={idx} tone="mist">
                <h2 className="h-section mb-10 text-center">{b.title}</h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {b.items.map((r) => (
                    <Link key={r.href} href={r.href} className="card group p-6 transition hover:border-forest-700">
                      <h3 className="font-serif text-[22px]">{r.title}</h3>
                      <p className="mt-2 text-[14px] leading-[21px] text-[#4a5346]">{r.body}</p>
                      <span className="mt-5 inline-flex h-6 w-6 items-center justify-center rounded-[4px] bg-ink text-white transition group-hover:translate-x-1">→</span>
                    </Link>
                  ))}
                </div>
              </Section>
            );
          case 'dark':
            return (
              <section key={idx} className="container-page py-8">
                <div className="relative overflow-hidden rounded-[14px] bg-forest-950 p-10 text-white sm:p-16">
                  <div className="hero-noise absolute inset-0 opacity-70" />
                  <div className="relative max-w-[640px]">
                    {b.eyebrow && <p className="mb-4 text-[15px] text-sage-300">{b.eyebrow}</p>}
                    <h2 className="font-serif text-[34px] leading-[1.1] sm:text-[44px]">{b.title}</h2>
                    <p className="mt-5 text-[17px] leading-[26px] text-sage-300">{b.body}</p>
                    {b.cta && <Link href={b.cta[1]} className="btn-lime mt-8">{b.cta[0]}</Link>}
                  </div>
                </div>
              </section>
            );
        }
      })}
    </>
  );
}

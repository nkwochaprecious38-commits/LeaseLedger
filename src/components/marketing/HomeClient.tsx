'use client';
import { useState, useRef } from 'react';
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { ArrowLink } from '@/components/ui';
import { WorkflowMock } from './Mocks';
import { LogoMark } from '@/components/Logo';

export const ROLES = [
  { title: 'For Audit Teams', body: 'Scale audits without adding headcount. Automate data extraction and testing, increase capacity, and keep every conclusion fully traceable.', href: '/solutions/audit-teams' },
  { title: 'For Lease Accountants', body: 'Move from lease abstraction to journal entries in a single flow. Every ROU asset and liability balance ties back to a clause in the contract.', href: '/products/lease-accounting' },
  { title: 'For Internal Audit', body: 'Test full populations instead of samples, link evidence to procedures, and give the audit committee a defensible trail.', href: '/solutions/internal-audit' },
  { title: 'For Controllers', body: 'Close the books with confidence. Roll-forwards, disclosures and reconciliations are produced from one governed lease register.', href: '/solutions/finance-and-accounting' },
  { title: 'Finance Transformation', body: 'Replace spreadsheets and disconnected tools with a single platform for agents, workflows and institutional knowledge.', href: '/platform' },
];

export function RoleAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="grid gap-3 rounded-[14px] bg-sage-50 p-2 lg:grid-cols-[1fr_1.15fr]">
      <div className="space-y-2">
        {ROLES.map((r, i) => (
          <div key={r.title} className="rounded-[10px] bg-white p-5 shadow-[0_1px_0_rgba(0,0,0,.03)] sm:p-6">
            <button className="flex w-full items-center justify-between text-left" onClick={() => setOpen(i)} aria-expanded={open === i}>
              <span className="font-serif text-[22px] sm:text-[26px]">{r.title}</span>
              <span className={`flex h-8 w-8 items-center justify-center rounded-[5px] ${open === i ? 'border border-sage-300 text-forest-700' : 'bg-forest-700 text-white'}`}>
                {open === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </span>
            </button>
            {open === i && (
              <div className="fade-up mt-4">
                <p className="text-[15px] leading-[24px] text-[#4a5346]">{r.body}</p>
                <div className="mt-5"><ArrowLink href={r.href}>Learn more</ArrowLink></div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="hidden items-end justify-end overflow-hidden rounded-[10px] lg:flex">
        <div className="w-[92%] translate-x-4 translate-y-2"><WorkflowMock /></div>
      </div>
    </div>
  );
}

const QUOTES = [
  { q: 'Our lease abstracts used to take a week per quarter-end batch. I want every clause linked to a figure on the schedule.', who: 'Lease accountant', org: 'Multi-site retailer · representative need' },
  { q: 'Auditors ask the same twenty questions every year. We need the answer, the clause and the calculation in one place.', who: 'Corporate controller', org: 'Mid-market SaaS · representative need' },
  { q: 'Spreadsheets break at 300 leases. We need a modification workflow that remeasures liabilities without rework.', who: 'Director of finance', org: 'Healthcare group · representative need' },
  { q: 'AI is only useful to us if we can inspect it. Show the source text, show the math, let us override.', who: 'Internal audit lead', org: 'Logistics operator · representative need' },
];

export function QuoteCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const go = (d: number) => {
    const n = Math.max(0, Math.min(QUOTES.length - 1, i + d));
    setI(n);
    ref.current?.children[n]?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  };
  return (
    <div>
      <div className="mb-8 flex items-end justify-between">
        <h2 className="h-section">What lease teams ask for.</h2>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} disabled={i === 0} aria-label="Previous" className="flex h-11 w-14 items-center justify-center rounded-[8px] border border-sage-300 bg-white disabled:opacity-40"><ChevronLeft size={18} /></button>
          <button onClick={() => go(1)} disabled={i === QUOTES.length - 1} aria-label="Next" className="flex h-11 w-14 items-center justify-center rounded-[8px] border border-sage-300 bg-white disabled:opacity-40"><ChevronRight size={18} /></button>
        </div>
      </div>
      <div ref={ref} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto">
        {QUOTES.map((q) => (
          <figure key={q.q} className="flex min-h-[300px] w-[86%] shrink-0 snap-start flex-col justify-between rounded-[12px] bg-white p-8 sm:w-[560px]">
            <blockquote className="font-serif text-[22px] leading-[1.3] sm:text-[26px]">“{q.q}”</blockquote>
            <figcaption className="mt-8 flex items-end justify-between">
              <span><b className="block text-[15px]">{q.who}</b><span className="text-[13px] text-sage-500">{q.org}</span></span>
              <Quote size={34} className="fill-ink text-ink" />
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-4 text-[12px] text-sage-500">Representative needs gathered from lease-accounting workflows; not attributed customer testimonials.</p>
    </div>
  );
}

export function TourPanel() {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[6px] bg-white text-ink shadow-2xl">
      <div className="absolute inset-0 grid grid-cols-[1fr_1.4fr] gap-0">
        <div className="bg-sage-100 p-5 text-[12px]">
          <div className="mb-4 flex items-center gap-1.5 font-semibold"><LogoMark className="h-4" />LEASELEDGER</div>
          {['Lease register', 'Abstraction', 'Schedules', 'Journal entries', 'Disclosures'].map((s, i) => (
            <div key={s} className={`mb-1 rounded px-2 py-2 ${i === 1 ? 'bg-white shadow-sm' : ''}`}>{s}</div>
          ))}
        </div>
        <div className="p-5 text-[12px]">
          <p className="mb-3 font-medium">Abstract: Midtown HQ lease</p>
          {[['Commencement', 'Jan 1, 2026'], ['Term', '84 months'], ['Base rent', '$38,400 / mo'], ['Escalation', '3.0% annual'], ['Renewal option', '5 yrs, reasonably certain: No'], ['IBR', '6.25%']].map(([k, v], i) => (
            <div key={k} className="mb-1.5 flex justify-between rounded bg-sage-50 px-3 py-2"><span className="text-sage-500">{k}</span><span className={i < 3 ? 'rounded bg-[#9bf58a]/60 px-1' : ''}>{v}</span></div>
          ))}
        </div>
      </div>
    </div>
  );
}

import Link from 'next/link';
import { ArrowLink, Section, Eyebrow } from '@/components/ui';
import { ArrowDown } from 'lucide-react';
import { ExtractMock, ChatMock, WorkflowMock, KnowledgeMock, JournalMock } from '@/components/marketing/Mocks';
import { RoleAccordion, QuoteCarousel, TourPanel } from '@/components/marketing/HomeClient';
import { ARTICLES } from '@/lib/content/articles';

const STANDARDS = ['ASC 842', 'IFRS 16', 'GASB 87', 'FRS 102', 'ASPE 3065', 'IFRS for SMEs', 'SOX', 'PCAOB', 'ISA 540', 'COSO', 'NetSuite', 'SAP', 'Oracle', 'QuickBooks'];

const OUTCOMES = [
  { stat: '90', arrow: true, unit: 'less time', line: 'abstracting lease documents', scenario: 'Scenario: 200-lease portfolio, quarter-end batch', tone: 'text-[#0b5e4a]' },
  { stat: '50', arrow: true, unit: 'time', line: 'on manual testing and tick-and-tie', scenario: 'Scenario: year-end lease audit support', tone: 'text-[#8a5cf6]' },
  { stat: '30', arrow: false, unit: 'days saved', line: 'in annual lease accounting work', scenario: 'Scenario: multi-entity, multi-currency group', tone: 'text-[#e07a3d]' },
];

function Split({ eyebrow, title, body, links, mock, tint = 'bg-sage-100' }: { eyebrow: string; title: string; body: string; links: [string, string][]; mock: React.ReactNode; tint?: string }) {
  return (
    <div className="grid gap-3 lg:grid-cols-[1fr_1fr]">
      <div className={`flex min-h-[340px] items-center justify-center overflow-hidden rounded-[12px] p-6 sm:min-h-[430px] sm:p-10 ${tint}`}>{mock}</div>
      <div className="card flex flex-col justify-center p-8 sm:p-16">
        <p className="mb-4 text-[15px] text-sage-500">{eyebrow}</p>
        <h3 className="font-serif text-[36px] leading-[1.05] sm:text-[44px]">{title}</h3>
        <p className="lead mt-5 max-w-[420px]">{body}</p>
        <div className="mt-6 space-y-3">{links.map(([l, h]) => <div key={l}><ArrowLink href={h}>{l}</ArrowLink></div>)}</div>
      </div>
    </div>
  );
}

export default function Home() {
  const [feat, ...rest] = ARTICLES.filter((a) => ['eBooks', 'Blog'].includes(a.type));
  return (
    <>
      {/* 1 HERO */}
      <section className="relative overflow-hidden bg-forest-900 text-white">
        <div className="hero-noise absolute inset-0" />
        <div className="container-page relative grid items-center gap-12 pb-16 pt-16 sm:pt-20 lg:grid-cols-[1fr_1fr] lg:pb-24">
          <div className="fade-up">
            <p className="mb-5 text-[15px] text-sage-400">AI Lease Accounting Software</p>
            <h1 className="h-display max-w-[560px]">Auditable AI Built for Lease Accounting</h1>
            <p className="mt-6 max-w-[500px] text-[18px] leading-[27px] text-sage-300">LeaseLedger’s auditable AI extracts lease terms, computes ASC 842 and IFRS 16 schedules, and ties every number back to the clause it came from.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className="btn-light">Start free trial</Link>
              <Link href="/trusted-ai" className="btn-ghost-dark">Why auditable AI <span className="flex h-5 w-5 items-center justify-center rounded-[3px] bg-white text-forest-950">→</span></Link>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-9 gap-y-4 text-[22px] text-sage-300/80">
              {['ASC 842', 'IFRS 16', 'GASB 87'].map((s) => <span key={s} className="font-serif italic">{s}</span>)}
            </div>
          </div>
          <div className="fade-up [animation-delay:150ms]"><ExtractMock /></div>
        </div>
      </section>

      {/* 2 OUTCOMES */}
      <Section>
        <h2 className="h-section mx-auto max-w-[760px] text-center">Built for Lease Accounting and Audit Teams</h2>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {OUTCOMES.map((o) => (
            <div key={o.stat + o.unit} className="card overflow-hidden text-center">
              <div className="flex h-[210px] items-center justify-center bg-sage-100">
                <span className={`font-serif text-[88px] leading-none ${o.tone}`}>{o.stat}<span className="text-[40px]">{o.arrow ? '%' : ''}</span></span>
              </div>
              <div className="p-7">
                <p className="flex items-center justify-center gap-1 font-serif text-[24px]">{o.arrow && <ArrowDown size={18} />} {o.unit}</p>
                <p className="mt-1 text-[16px] text-[#5b6557]">{o.line}</p>
                <p className="mt-4 text-[12px] text-sage-500">{o.scenario}</p>
                <div className="mt-3 flex justify-center"><ArrowLink href="/customer-stories">Read the scenario</ArrowLink></div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-[12px] text-sage-500">Illustrative scenarios modelled on typical portfolios, not customer results.</p>

        {/* 3 STANDARDS GRID */}
        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:grid-cols-7">
          {STANDARDS.map((s) => <div key={s} className="text-center font-serif text-[22px] text-sage-400">{s}</div>)}
        </div>
      </Section>

      {/* 4 PLATFORM */}
      <Section className="!pt-4">
        <Eyebrow center>Auditable AI for Lease Accounting &amp; Audit</Eyebrow>
        <h2 className="h-section mx-auto mt-3 max-w-[820px] text-center">The AI Platform for the Next Generation of Accounting</h2>
        <p className="lead mx-auto mt-6 max-w-[680px] text-center">Powered by agentic AI, workflows and a deep knowledge layer, LeaseLedger brings structured and unstructured lease data together for finance and audit teams on a single, secure platform.</p>
        <div className="mt-16 space-y-3">
          <Split eyebrow="Ledgi Agents" title="Always-on agentic assistant" body="Ledgi is your newest team member, surfacing answers, spotting patterns and making sense of your lease data in seconds." links={[['Learn more', '/products/ledgi-agent']]} mock={<ChatMock />} />
          <Split eyebrow="Workflows" title="Streamlined workflows" body="AI-powered workflows built to automate lease accounting, financial statement review and substantive testing." links={[['For Lease Accounting', '/products/lease-accounting'], ['For Audit Firms', '/products/audit-suite']]} mock={<div className="w-full"><WorkflowMock /></div>} />
          <Split eyebrow="Knowledge" title="Grounded in data" body="Unify internal guidelines, external standards and institutional knowledge into a real-time knowledge layer that powers smarter outcomes." links={[['Learn more', '/products/knowledge-room']]} mock={<KnowledgeMock />} />
          <Split eyebrow="Financial Integrity" title="Trust, built in" body="Built on decades of accounting expertise, LeaseLedger embeds integrity and traceability into every step, keeping work consistent and aligned with trusted standards." links={[['Learn more', '/trusted-ai']]} mock={<div className="w-full"><JournalMock /></div>} />
        </div>
        <p className="lead mx-auto mt-24 max-w-[620px] text-center">In an era of generic AI tools and disconnected point solutions, lease accounting and audit teams need technology they can trust and actually use in practice.</p>
      </Section>

      {/* 5 WHY / MISSION */}
      <section className="container-page pb-16">
        <div className="relative overflow-hidden rounded-[14px] bg-forest-950 p-8 text-white sm:p-14">
          <div className="hero-noise absolute inset-0 opacity-70" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div className="flex h-full flex-col justify-between gap-10">
              <p className="text-[15px] text-sage-300">The AI Accounting Platform</p>
              <div>
                <h2 className="font-serif text-[30px] leading-[1.15] sm:text-[38px]">Why Teams Choose LeaseLedger</h2>
                <p className="mt-5 max-w-[460px] text-[17px] leading-[26px] text-sage-300">LeaseLedger is built by accountants and engineers who have lived the late nights, manual testing and endless spreadsheets. We help teams move faster, work smarter and focus on judgement, not busywork.</p>
                <Link href="/signup" className="btn-lime mt-8">Start free trial</Link>
              </div>
            </div>
            <TourPanel />
          </div>
        </div>
      </section>

      {/* 6 ROLES */}
      <Section>
        <Eyebrow center>AI for Lease Accounting &amp; Audit</Eyebrow>
        <h2 className="h-section mt-3 text-center">Moving Innovative Teams <span className="relative text-forest-700">Forward<span className="absolute -left-3 top-0 h-2 w-2 rounded-full bg-lime-cta" /></span></h2>
        <div className="mt-14"><RoleAccordion /></div>
      </Section>

      {/* 7 QUOTES */}
      <Section tone="sage"><QuoteCarousel /><div className="mt-8"><ArrowLink href="/customer-stories">Read customer scenarios</ArrowLink></div></Section>

      {/* 8 RESOURCES */}
      <Section>
        <h2 className="h-section mb-12">Resources</h2>
        <div className="grid gap-8 lg:grid-cols-2">
          <Link href={`/resources/${feat.slug}`} className="group">
            <div className="relative flex aspect-[1.6] items-center justify-center overflow-hidden rounded-[12px] bg-forest-800">
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(#a5b99f22 1px,transparent 1px),linear-gradient(90deg,#a5b99f22 1px,transparent 1px)', backgroundSize: '48px 48px' }} />
              <svg viewBox="0 0 200 120" className="relative h-[70%] transition-transform duration-500 group-hover:scale-105"><path d="M20 90 c10 -40 30 -30 25 -5 s20 20 30 -15 s25 5 40 -5" stroke="#7be0b0" fill="none" strokeWidth="1.8" /><path d="M60 80 L150 25 L160 33 L70 90 Z" fill="#a8f58a" /></svg>
            </div>
            <span className="tag mt-5">{feat.type}</span>
            <h3 className="mt-3 flex items-start justify-between gap-6 font-serif text-[26px] leading-[1.15]">{feat.title}<span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] bg-ink text-white">→</span></h3>
          </Link>
          <div className="border-t border-sage-200">
            {rest.slice(0, 3).map((a) => (
              <Link key={a.slug} href={`/resources/${a.slug}`} className="flex items-center justify-between gap-6 border-b border-sage-200 py-7 hover:bg-sage-50">
                <div><span className="tag">{a.type}</span><p className="mt-3 max-w-[460px] text-[17px] leading-[24px]">{a.title}</p></div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] bg-ink text-white">→</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-10"><ArrowLink href="/resources">View all resources</ArrowLink></div>
      </Section>
    </>
  );
}

import { Bot, FileText, BarChart3, ListChecks, Users, Settings, ScrollText, Check, Send, Plus, Maximize2, X, PanelLeft } from 'lucide-react';
import { LogoMark } from '@/components/Logo';

const SIDE = [FileText, BarChart3, ListChecks, ScrollText, Users, Settings];

/* Hero: "Extract data" window with highlighted source document */
export function ExtractMock() {
  const hl = [
    ['left-[22%] top-[34%] w-[26%]', 'bg-[#9bf58a]'],
    ['left-[48%] top-[47%] w-[22%]', 'bg-[#8fe3d6]'],
    ['left-[14%] top-[63%] w-[30%]', 'bg-[#d6b6ff]'],
    ['left-[52%] top-[75%] w-[24%]', 'bg-[#ffb48f]'],
  ];
  return (
    <div className="rounded-[14px] border-2 border-white/20 p-1.5 shadow-2xl">
      <div className="flex aspect-[1.55] overflow-hidden rounded-[10px] bg-white">
        <div className="flex w-9 flex-col items-center gap-3 bg-sage-100 py-3">
          <LogoMark className="h-4" />
          {SIDE.map((I, i) => <I key={i} size={13} className={i === 0 ? 'text-forest-700' : 'text-sage-500'} />)}
        </div>
        <div className="flex-1 bg-sage-50">
          <div className="border-b border-sage-200 bg-white px-4 py-2.5 text-[12px] font-medium">Extract data</div>
          <div className="flex gap-3 px-4 py-2.5">
            {['#2ca67b', '#e07a3d', '#8a5cf6', '#2ca67b'].map((c, i) => (
              <div key={i} className="flex flex-1 items-center gap-1.5 rounded bg-white p-1.5 shadow-sm">
                <span className="flex h-3 w-3 items-center justify-center rounded-[2px]" style={{ background: c }}><Check size={8} className="text-white" /></span>
                <span className="h-1.5 flex-1 rounded bg-sage-200" />
              </div>
            ))}
          </div>
          <div className="relative mx-4 h-[68%] rounded bg-white p-4 shadow-sm">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <div key={i} className="mb-[9px] h-1.5 rounded bg-sage-200" style={{ width: `${55 + ((i * 17) % 40)}%` }} />
            ))}
            {hl.map(([pos, bg], i) => (
              <span key={i} className={`absolute h-2.5 rounded-[2px] ${pos} ${bg} opacity-80 ring-1 ring-forest-700/30`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* Chat window (assistant card) */
export function ChatMock() {
  return (
    <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-[10px] bg-white shadow-xl">
      <div className="flex items-center justify-between bg-forest-800 px-4 py-3 text-white">
        <PanelLeft size={15} className="opacity-70" />
        <span className="font-serif text-[17px]">Ledgi</span>
        <span className="flex gap-3 opacity-80"><Maximize2 size={14} /><X size={15} /></span>
      </div>
      <div className="min-h-[250px] space-y-3 p-4 text-[13px]">
        <div className="flex items-start gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sage-100"><Bot size={14} className="text-forest-700" /></span>
          <div><p>Hi there, what can I help with?</p><p className="text-sage-400">You</p></div>
        </div>
        <div className="ml-8 rounded-lg bg-sage-100 p-3">Which leases expire within 12 months and what is the remaining liability?</div>
        <div className="flex items-start gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sage-100"><Bot size={14} className="text-forest-700" /></span>
          <p className="leading-[19px]">4 leases expire by Dec 2027 with a combined liability of <b>$412,860</b>. <span className="rounded bg-lime-tag px-1 text-[11px]">Lease #118 §4.2</span></p>
        </div>
      </div>
      <div className="m-3 rounded-lg border border-sage-300 p-2.5 text-[13px] text-sage-500">How can Ledgi help you today?
        <div className="mt-6 flex items-center justify-between text-sage-500"><span className="flex gap-3"><Plus size={14} /></span><Send size={14} /></div>
      </div>
    </div>
  );
}

/* Workflow table */
export function WorkflowMock() {
  const rows = [['Mar 01', '$25,000', 'Black Mesa'], ['Apr 01', '$120,000', 'Blue Cat Hotel'], ['Apr 15', '$140,000', 'Burns Industries'], ['Jun 01', '$28,800', 'Cyberdyne'], ['Jun 15', '$140,000', 'Delos, Inc.'], ['Jul 01', '$25,000', 'Duke'], ['Aug 01', '$80,000', 'E Corp'], ['Sep 01', '$72,000', 'Chi-Chi’s'], ['Sep 15', '$66,000', 'Witmark'], ['Oct 01', '$32,000', 'Nedick’s']];
  return (
    <div className="flex overflow-hidden rounded-[8px] bg-white shadow-lg">
      <div className="hidden w-[34%] shrink-0 bg-sage-200 p-3 text-[11px] sm:block">
        <div className="mb-3 flex items-center gap-1.5 font-semibold tracking-wide"><LogoMark className="h-3.5" />LEASELEDGER</div>
        <div className="mb-3 rounded border border-sage-300 bg-white px-2 py-1">Lease Workflow ⌄</div>
        {['Contracts', 'Reports', 'Recent', 'Audit log', 'Collaboration', 'Settings'].map((s, i) => (
          <div key={s} className={`rounded px-2 py-1.5 ${i === 0 ? 'bg-sage-300/70' : ''}`}>{s}</div>
        ))}
      </div>
      <div className="flex-1 overflow-hidden p-3 text-[11px]">
        <p className="mb-2 text-[13px] font-medium">Lease Workflow</p>
        <p className="mb-2 font-medium">Payment Details</p>
        <table className="w-full">
          <thead><tr className="bg-sage-100 text-left text-[10px] text-sage-500"><th className="p-1">Date</th><th className="p-1">Amount</th><th className="p-1">Lessor</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r[0] + r[2]} className="border-b border-sage-100">{r.map((c) => <td key={c} className="p-1">{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

/* Knowledge orbit */
export function KnowledgeMock() {
  const chips = [['top-[8%] left-[38%]', 'ORACLE'], ['top-[18%] right-[10%]', 'PDF'], ['top-[36%] left-[8%]', 'FASB'], ['top-[48%] right-[2%]', 'PCAOB'], ['top-[58%] left-[2%]', 'SOX'], ['bottom-[8%] right-[22%]', 'SAP'], ['bottom-[6%] left-[28%]', 'IFRS']];
  return (
    <div className="relative mx-auto aspect-[1.1] w-full max-w-[480px]">
      {chips.map(([p, t]) => <span key={t} className={`absolute ${p} rounded-[6px] border border-sage-300 bg-white/80 px-4 py-2.5 text-[13px] font-semibold text-sage-500 shadow-sm`}>{t}</span>)}
      <span className="floaty absolute left-1/2 top-1/2 flex h-[92px] w-[92px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[10px] border-2 border-white bg-white shadow-xl"><LogoMark className="h-10" /></span>
    </div>
  );
}

/* Journal entries table */
export function JournalMock() {
  const rows = Array.from({ length: 11 }, (_, i) => [`JE-${1040 + i}`, `Jan ${i + 1}, 2026`, i % 2 ? 'Lease expense' : 'ROU asset amortization', i % 2 ? '8,420.00' : '12,115.40', i % 2 ? '8,420.00' : '12,115.40']);
  return (
    <div className="overflow-hidden rounded-[8px] bg-white p-3 shadow-lg">
      <div className="mb-2 flex items-center justify-between text-[11px]"><b>Journal Entries</b><span className="text-sage-500">Posted · 2026</span></div>
      <table className="w-full text-[10px]">
        <thead><tr className="bg-sage-100 text-left text-sage-500"><th className="p-1">Entry</th><th className="p-1">Date</th><th className="p-1">Account</th><th className="p-1 text-right">Debit</th><th className="p-1 text-right">Credit</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]} className="border-b border-sage-100">{r.map((c, i) => <td key={i} className={`p-1 ${i > 2 ? 'text-right' : ''}`}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export const MOCKS = { extract: ExtractMock, chat: ChatMock, workflow: WorkflowMock, knowledge: KnowledgeMock, journal: JournalMock };
export type MockKey = keyof typeof MOCKS;

'use client';
import { useEffect, useRef, useState } from 'react';
import { Bot, Send, User } from 'lucide-react';

type Msg = { role: 'user' | 'assistant'; content: string };
const SUGGEST = ['Which leases end in the next 12 months?', 'What is my total lease liability today?', 'Which lease has the highest remaining payments?', 'Summarize my portfolio by standard and classification.'];

export default function Chat({ initial }: { initial: Msg[] }) {
  const [msgs, setMsgs] = useState<Msg[]>(initial);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, busy]);

  async function send(m: string) {
    if (!m.trim() || busy) return;
    setErr(''); setBusy(true); setText(''); setMsgs((x) => [...x, { role: 'user', content: m }]);
    const res = await fetch('/api/assistant', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: m }) });
    const j = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) { setErr(j.error || 'Something went wrong.'); return; }
    setMsgs((x) => [...x, { role: 'assistant', content: j.reply }]);
  }

  return (
    <div className="card flex h-[calc(100vh-230px)] min-h-[420px] flex-col overflow-hidden">
      <div className="flex-1 space-y-4 overflow-y-auto p-5" aria-live="polite">
        {msgs.length === 0 && (
          <div className="mx-auto max-w-[520px] pt-8 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-sage-100"><Bot className="text-forest-700" /></span>
            <h2 className="mt-3 font-serif text-[26px]">Hi there, what can I help with?</h2>
            <p className="lead mt-1">Ask about your leases. Answers cite the lease and field they come from.</p>
            <div className="mt-5 grid gap-2">{SUGGEST.map((s) => <button key={s} onClick={() => send(s)} className="rounded-[8px] border border-sage-300 px-4 py-2.5 text-left text-[14px] hover:bg-sage-100">{s}</button>)}</div>
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${m.role === 'user' ? 'bg-forest-800 text-white' : 'bg-sage-100 text-forest-700'}`}>{m.role === 'user' ? <User size={15} /> : <Bot size={16} />}</span>
            <div className={`max-w-[760px] whitespace-pre-wrap rounded-[12px] px-4 py-3 text-[15px] leading-[23px] ${m.role === 'user' ? 'bg-sage-100' : 'border border-sage-200'}`}>{m.content}</div>
          </div>
        ))}
        {busy && <p className="text-[14px] text-sage-500">Ledgi is thinking…</p>}
        <div ref={end} />
      </div>
      {err && <p role="alert" className="mx-4 mb-2 rounded-[8px] bg-red-50 px-3 py-2 text-[14px] text-red-800">{err}</p>}
      <form className="flex gap-2 border-t border-sage-200 p-3" onSubmit={(e) => { e.preventDefault(); void send(text); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} placeholder="How can Ledgi help you today?" aria-label="Message" className="field" />
        <button disabled={busy || !text.trim()} aria-label="Send" className="btn-dark px-4"><Send size={16} /></button>
      </form>
    </div>
  );
}

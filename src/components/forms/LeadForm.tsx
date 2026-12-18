'use client';
import { useState } from 'react';

export default function LeadForm({ kind, cta = 'Send message', fields = ['name', 'email', 'company', 'message'] as string[] }: { kind: 'demo' | 'contact'; cta?: string; fields?: string[] }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [err, setErr] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending'); setErr('');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const res = await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, kind }) });
    const j = await res.json().catch(() => ({}));
    if (res.ok) setState('done'); else { setState('error'); setErr(j.error || 'Something went wrong. Please try again.'); }
  }
  if (state === 'done') return <div className="card p-8"><h3 className="font-serif text-[28px]">Thank you.</h3><p className="lead mt-2">We received your request and will reply within one business day.</p></div>;
  return (
    <form onSubmit={submit} className="card space-y-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" required className="field" /></div>
        <div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" required className="field" /></div>
      </div>
      {fields.includes('company') && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label" htmlFor="company">Company</label><input id="company" name="company" className="field" /></div>
          <div><label className="label" htmlFor="size">Number of leases</label>
            <select id="size" name="size" className="field" defaultValue=""><option value="">Select</option><option>1–25</option><option>26–100</option><option>101–500</option><option>500+</option></select></div>
        </div>
      )}
      {fields.includes('message') && <div><label className="label" htmlFor="message">How can we help?</label><textarea id="message" name="message" rows={4} className="field" /></div>}
      {state === 'error' && <p role="alert" className="text-[14px] text-red-700">{err}</p>}
      <button disabled={state === 'sending'} className="btn-dark w-full sm:w-auto">{state === 'sending' ? 'Sending…' : cta}</button>
    </form>
  );
}

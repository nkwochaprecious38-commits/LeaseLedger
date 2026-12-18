'use client';
import { useActionState, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { deleteAllData, updateProfile, type FormState } from '@/app/app/actions';
import { ConfirmButton } from './Bits';

export function ProfileForm({ name, company, email }: { name: string; company: string; email: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(updateProfile, undefined);
  const [saved, setSaved] = useState(false);
  return (
    <form action={(fd) => { setSaved(false); action(fd); setSaved(true); }} className="card space-y-4 p-6">
      <h2 className="font-serif text-[22px]">Profile</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="full_name">Full name</label><input id="full_name" name="full_name" defaultValue={name} className="field" /></div>
        <div><label className="label" htmlFor="company">Company</label><input id="company" name="company" defaultValue={company} className="field" /></div>
        <div><label className="label" htmlFor="em">Email</label><input id="em" value={email} readOnly className="field bg-sage-50" /></div>
      </div>
      {state?.error && <p role="alert" className="text-[14px] text-red-700">{state.error}</p>}
      {saved && !pending && !state?.error && <p role="status" className="text-[14px] text-forest-700">Saved.</p>}
      <button disabled={pending} className="btn-dark">{pending ? 'Saving…' : 'Save profile'}</button>
    </form>
  );
}

export function PasswordForm() {
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  return (
    <form className="card space-y-4 p-6" onSubmit={async (e) => {
      e.preventDefault(); const f = new FormData(e.currentTarget); const p = String(f.get('password'));
      if (p.length < 8) return setMsg({ ok: false, t: 'Use at least 8 characters.' });
      if (p !== f.get('confirm')) return setMsg({ ok: false, t: 'Passwords do not match.' });
      const { error } = await supabaseBrowser().auth.updateUser({ password: p });
      setMsg(error ? { ok: false, t: error.message } : { ok: true, t: 'Password updated.' }); if (!error) (e.target as HTMLFormElement).reset();
    }}>
      <h2 className="font-serif text-[22px]">Change password</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="pw">New password</label><input id="pw" name="password" type="password" autoComplete="new-password" className="field" /></div><div><label className="label" htmlFor="pw2">Confirm</label><input id="pw2" name="confirm" type="password" autoComplete="new-password" className="field" /></div></div>
      {msg && <p role={msg.ok ? 'status' : 'alert'} className={`text-[14px] ${msg.ok ? 'text-forest-700' : 'text-red-700'}`}>{msg.t}</p>}
      <button className="btn-dark">Update password</button>
    </form>
  );
}

export function DangerZone() {
  return (
    <div className="card border-red-200 p-6"><h2 className="font-serif text-[22px]">Delete my data</h2>
      <p className="lead mt-1">Removes your leases, journal entries, uploaded documents and chat history, then signs you out. Billing records and the audit log are retained. To close the account itself, contact support.</p>
      <div className="mt-4"><ConfirmButton className="btn border border-red-300 text-red-700 hover:bg-red-50" label="Delete all my data" confirm="Permanently delete all your leases, entries and documents?" action={deleteAllData} /></div></div>
  );
}

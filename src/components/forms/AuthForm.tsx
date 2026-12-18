'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';

type Mode = 'login' | 'signup' | 'forgot' | 'reset';
const COPY: Record<Mode, { title: string; sub: string; cta: string }> = {
  login: { title: 'Welcome back', sub: 'Log in to your LeaseLedger workspace.', cta: 'Log in' },
  signup: { title: 'Start your free trial', sub: 'Five leases and five AI credits, free. No card required.', cta: 'Create account' },
  forgot: { title: 'Reset your password', sub: 'We will email you a link to choose a new password.', cta: 'Send reset link' },
  reset: { title: 'Choose a new password', sub: 'Use at least 8 characters.', cta: 'Update password' },
};

export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const sp = useSearchParams();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: 'err' | 'ok'; text: string } | null>(null);
  const c = COPY[mode];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setMsg(null);
    const f = new FormData(e.currentTarget);
    const email = String(f.get('email') || '').trim();
    const password = String(f.get('password') || '');
    const sb = supabaseBrowser();
    const origin = window.location.origin;
    try {
      if (mode === 'login') {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const next = sp.get('next');
        router.replace(next && next.startsWith('/app') ? next : '/app'); router.refresh();
      } else if (mode === 'signup') {
        if (password.length < 8) throw new Error('Password must be at least 8 characters.');
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get('name') || '') }, emailRedirectTo: `${origin}/auth/callback?next=/app` } });
        if (error) throw error;
        if (data.session) { router.replace('/app'); router.refresh(); }
        else setMsg({ kind: 'ok', text: 'Check your inbox to confirm your email, then log in.' });
      } else if (mode === 'forgot') {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setMsg({ kind: 'ok', text: 'If an account exists for that email, a reset link is on its way.' });
      } else {
        if (password.length < 8) throw new Error('Password must be at least 8 characters.');
        if (password !== String(f.get('confirm'))) throw new Error('Passwords do not match.');
        const { error } = await sb.auth.updateUser({ password });
        if (error) throw error;
        setMsg({ kind: 'ok', text: 'Password updated. Redirecting…' });
        setTimeout(() => { router.replace('/app'); router.refresh(); }, 900);
      }
    } catch (err) {
      setMsg({ kind: 'err', text: err instanceof Error ? err.message : 'Something went wrong.' });
    } finally { setBusy(false); }
  }

  return (
    <>
      <h1 className="font-serif text-[40px] leading-[1.05]">{c.title}</h1>
      <p className="lead mt-3">{c.sub}</p>
      <form onSubmit={submit} className="mt-8 space-y-4">
        {mode === 'signup' && <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" autoComplete="name" required className="field" /></div>}
        {mode !== 'reset' && <div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" autoComplete="email" required className="field" /></div>}
        {mode !== 'forgot' && (
          <div>
            <div className="flex items-center justify-between"><label className="label" htmlFor="password">{mode === 'reset' ? 'New password' : 'Password'}</label>
              {mode === 'login' && <Link href="/forgot-password" className="mb-1 text-[13px] text-forest-700 hover:underline">Forgot password?</Link>}</div>
            <input id="password" name="password" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required minLength={mode === 'login' ? 1 : 8} className="field" />
          </div>
        )}
        {mode === 'reset' && <div><label className="label" htmlFor="confirm">Confirm password</label><input id="confirm" name="confirm" type="password" required minLength={8} className="field" /></div>}
        {msg && <p role={msg.kind === 'err' ? 'alert' : 'status'} className={`rounded-[8px] px-3 py-2 text-[14px] ${msg.kind === 'err' ? 'bg-red-50 text-red-800' : 'bg-sage-100 text-forest-800'}`}>{msg.text}</p>}
        <button disabled={busy} className="btn-dark w-full py-3">{busy ? 'Please wait…' : c.cta}</button>
      </form>
      <p className="mt-6 text-[14px] text-[#5b6557]">
        {mode === 'login' && <>New to LeaseLedger? <Link href="/signup" className="font-medium text-forest-700 underline">Start free trial</Link></>}
        {mode === 'signup' && <>Already have an account? <Link href="/login" className="font-medium text-forest-700 underline">Log in</Link></>}
        {(mode === 'forgot' || mode === 'reset') && <Link href="/login" className="font-medium text-forest-700 underline">Back to log in</Link>}
      </p>
    </>
  );
}

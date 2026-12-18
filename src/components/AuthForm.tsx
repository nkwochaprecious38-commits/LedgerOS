'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';

type Mode = 'login' | 'signup' | 'forgot' | 'reset';
const copy = { login: ['Welcome back', 'Log in'], signup: ['Start your free trial', 'Create account'], forgot: ['Reset your password', 'Send reset link'], reset: ['Choose a new password', 'Update password'] } as const;

function Form({ mode }: { mode: Mode }) {
  const router = useRouter(); const sp = useSearchParams();
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const [info, setInfo] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(''); setInfo(''); setBusy(true);
    const f = new FormData(e.currentTarget); const email = String(f.get('email') ?? ''); const password = String(f.get('password') ?? '');
    const sb = supabaseBrowser(); const origin = window.location.origin;
    try {
      if (mode === 'login') {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        router.push(sp.get('next') && sp.get('next')!.startsWith('/app') ? sp.get('next')! : '/app'); router.refresh();
      } else if (mode === 'signup') {
        if (password.length < 8) throw new Error('Use at least 8 characters for your password.');
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get('name') ?? '') }, emailRedirectTo: `${origin}/auth/callback?next=/app` } });
        if (error) throw error;
        if (data.session) { router.push('/app'); router.refresh(); } else setInfo('Check your email to confirm your address, then log in.');
      } else if (mode === 'forgot') {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setInfo('If that email has an account, a reset link is on its way.');
      } else {
        if (password.length < 8) throw new Error('Use at least 8 characters for your password.');
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        setInfo('Password updated. Redirecting…'); setTimeout(() => router.push('/app'), 800);
      }
    } catch (x: any) { setErr(x?.message ?? 'Something went wrong.'); } finally { setBusy(false); }
  }
  return (
    <>
      <h1 className="h2 !text-[2.2rem]">{copy[mode][0]}</h1>
      {mode === 'signup' && <p className="mt-2 text-ink-600">Your workspace opens with sample data and a ready chart of accounts.</p>}
      <form onSubmit={submit} className="mt-8 space-y-4">
        {mode === 'signup' && <div><label className="label">Full name</label><input name="name" required className="field" autoComplete="name" /></div>}
        {mode !== 'reset' && <div><label className="label">Work email</label><input name="email" type="email" required className="field" autoComplete="email" /></div>}
        {mode !== 'forgot' && <div><div className="flex justify-between"><label className="label">{mode === 'reset' ? 'New password' : 'Password'}</label>{mode === 'login' && <Link href="/forgot-password" className="text-[13px] text-purple-500">Forgot?</Link>}</div><input name="password" type="password" required minLength={mode === 'login' ? 1 : 8} className="field" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></div>}
        {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{err}</p>}
        {info && <p role="status" className="rounded-xl bg-green-100 p-3 text-sm text-green-950">{info}</p>}
        <button disabled={busy} className="btn-purple w-full disabled:opacity-60">{busy ? 'Please wait…' : copy[mode][1]}</button>
      </form>
      <p className="mt-6 text-[14px] text-ink-600">
        {mode === 'login' && <>New to LedgerOS? <Link href="/signup" className="font-semibold text-purple-500">Start free trial</Link></>}
        {mode === 'signup' && <>Already have an account? <Link href="/login" className="font-semibold text-purple-500">Log in</Link></>}
        {(mode === 'forgot' || mode === 'reset') && <Link href="/login" className="font-semibold text-purple-500">Back to log in</Link>}
      </p>
    </>
  );
}
export default function AuthForm({ mode }: { mode: Mode }) { return <Suspense><Form mode={mode} /></Suspense>; }

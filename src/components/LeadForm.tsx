'use client';
import { useState } from 'react';
export default function LeadForm({ kind = 'demo', cta = 'Request a demo', extra = false }: { kind?: string; cta?: string; extra?: boolean }) {
  const [state, setState] = useState<'idle' | 'busy' | 'ok' | 'err'>('idle'); const [msg, setMsg] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState('busy');
    const body = Object.fromEntries(new FormData(e.currentTarget)); body.kind = kind;
    const r = await fetch('/api/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) { setState('ok'); (e.target as HTMLFormElement).reset(); } else { setState('err'); setMsg(j.error ?? 'Something went wrong.'); }
  }
  if (state === 'ok') return <div className="rounded-2xl bg-green-100 p-6 text-green-950"><div className="font-semibold">Thanks, we have your request.</div><p className="mt-1 text-[14px]">Someone will get back to you by email.</p></div>;
  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label">Full name</label><input name="name" required className="field" /></div><div><label className="label">Work email</label><input name="email" type="email" required className="field" /></div></div>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label">Company</label><input name="company" className="field" /></div><div><label className="label">Company size</label><select name="size" className="field"><option value="">Select</option><option>1-10</option><option>11-50</option><option>51-200</option><option>200+</option></select></div></div>
      {extra && <div><label className="label">Message</label><textarea name="message" rows={4} className="field" /></div>}
      {state === 'err' && <p className="text-sm text-red-600">{msg}</p>}
      <button disabled={state === 'busy'} className="btn-purple w-full disabled:opacity-60">{state === 'busy' ? 'Sending…' : cta}</button>
    </form>
  );
}

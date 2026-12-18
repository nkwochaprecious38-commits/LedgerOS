'use client';
import { useEffect, useRef, useState } from 'react';
import { postProposal } from '@/app/app/actions';
type Msg = { role: 'user' | 'assistant'; content: string; proposal?: any; error?: boolean };
const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
export default function AuraChat({ initial, used: u0, limit, initialQ }: { initial: Msg[]; used: number; limit: number; initialQ?: string }) {
  const [msgs, setMsgs] = useState<Msg[]>(initial); const [q, setQ] = useState(initialQ ?? ''); const [busy, setBusy] = useState(false); const [used, setUsed] = useState(u0);
  const end = useRef<HTMLDivElement>(null); useEffect(() => end.current?.scrollIntoView({ behavior: 'smooth' }), [msgs, busy]);
  async function send(text: string) {
    if (!text.trim() || busy) return; setBusy(true); setQ(''); setMsgs((m) => [...m, { role: 'user', content: text }]);
    try {
      const r = await fetch('/api/aura', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ message: text }) }); const j = await r.json();
      if (!r.ok) setMsgs((m) => [...m, { role: 'assistant', content: j.error ?? 'Something went wrong.', error: true }]);
      else { setMsgs((m) => [...m, { role: 'assistant', content: j.answer, proposal: j.proposal }]); setUsed(j.used); }
    } catch { setMsgs((m) => [...m, { role: 'assistant', content: 'Network error. Please try again.', error: true }]); } finally { setBusy(false); }
  }
  const suggestions = ['Who are my top outstanding customers?', 'What is my cash position and net income?', 'Which bills are past due?', 'Draft an entry: paid $1,200 for software subscriptions from cash'];
  return (
    <div className="flex h-[calc(100vh-190px)] min-h-[480px] flex-col rounded-2xl border border-line bg-white">
      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {!msgs.length && <div className="mx-auto max-w-md pt-10 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-purple-500 text-white">✦</div><h2 className="mt-4 text-xl font-semibold">Ask Aura about your books</h2><p className="mt-1 text-[14px] text-ink-600">Answers come from your live ledger. Entry drafts need your approval.</p>
          <div className="mt-5 grid gap-2">{suggestions.map((s) => <button key={s} onClick={() => send(s)} className="rounded-xl border border-line px-4 py-2.5 text-left text-[14px] hover:bg-beige-50">{s}</button>)}</div></div>}
        {msgs.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex'}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-[14px] leading-6 ${m.role === 'user' ? 'bg-purple-500 text-white' : m.error ? 'bg-red-50 text-red-800' : 'bg-beige-200'}`}>
              <div className="whitespace-pre-wrap">{m.content}</div>
              {m.proposal && (
                <div className="mt-3 rounded-xl bg-white p-3 text-ink-900"><div className="text-[12px] font-semibold uppercase text-ink-500">Draft entry · {m.proposal.date}</div><div className="mt-1 font-medium">{m.proposal.memo}</div>
                  <table className="mt-2 w-full text-[13px]"><tbody>{m.proposal.lines.map((l: any, j: number) => <tr key={j} className="border-t border-line"><td className="py-1.5">{l.code} · {l.name}</td><td className="w-24 text-right tabular-nums">{l.debit ? money(l.debit) : ''}</td><td className="w-24 text-right tabular-nums">{l.credit ? money(l.credit) : ''}</td></tr>)}</tbody></table>
                  <form action={postProposal} className="mt-3 flex gap-2"><input type="hidden" name="proposal" value={JSON.stringify({ memo: m.proposal.memo, date: m.proposal.date, lines: m.proposal.lines.map((l: any) => ({ account_id: l.account_id, debit: l.debit, credit: l.credit, description: l.description })) })} /><button name="intent" value="post" className="btn-purple !px-3 !py-2 !text-[13px]">Approve &amp; post</button><button name="intent" value="draft" className="btn-outline !px-3 !py-2 !text-[13px]">Save as draft</button></form></div>)}
            </div></div>))}
        {busy && <div className="flex"><div className="rounded-2xl bg-beige-200 px-4 py-3 text-[14px] text-ink-600">Aura is reading your ledger…</div></div>}
        <div ref={end} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(q); }} className="border-t border-line p-3"><div className="flex gap-2"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask a question or describe a transaction…" maxLength={2000} className="field" aria-label="Message Aura" /><button disabled={busy || !q.trim()} className="btn-purple disabled:opacity-50">Send</button></div><div className="mt-2 text-[12px] text-ink-500">{used} of {limit} requests used this month</div></form>
    </div>
  );
}

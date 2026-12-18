'use client';
import { useMemo, useState } from 'react';
import { createJournalEntry } from '@/app/app/actions';
type Acc = { id: string; code: string; name: string };
type Row = { account_id: string; debit: string; credit: string; description: string };
const blank = (): Row => ({ account_id: '', debit: '', credit: '', description: '' });
export default function JournalForm({ accounts, today }: { accounts: Acc[]; today: string }) {
  const [rows, setRows] = useState<Row[]>([blank(), blank()]);
  const set = (i: number, k: keyof Row, v: string) => setRows((r) => r.map((x, j) => (j === i ? { ...x, [k]: v, ...(k === 'debit' && v ? { credit: '' } : {}), ...(k === 'credit' && v ? { debit: '' } : {}) } : x)));
  const t = useMemo(() => { const d = rows.reduce((s, r) => s + Math.round((Number(r.debit) || 0) * 100), 0), c = rows.reduce((s, r) => s + Math.round((Number(r.credit) || 0) * 100), 0); return { d: d / 100, c: c / 100, ok: d === c && d > 0 }; }, [rows]);
  const lines = JSON.stringify(rows.filter((r) => r.account_id && (r.debit || r.credit)).map((r) => ({ account_id: r.account_id, debit: Number(r.debit) || 0, credit: Number(r.credit) || 0, description: r.description || undefined })));
  return (
    <form action={createJournalEntry} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-[180px_1fr]"><div><label className="label">Date</label><input type="date" name="date" defaultValue={today} className="field" required /></div><div><label className="label">Memo</label><input name="memo" maxLength={200} placeholder="What is this entry for?" className="field" /></div></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-[14px]"><thead><tr className="text-left text-[11px] uppercase text-ink-500"><th className="pb-2">Account</th><th className="pb-2">Description</th><th className="w-32 pb-2 text-right">Debit</th><th className="w-32 pb-2 text-right">Credit</th><th className="w-8" /></tr></thead>
        <tbody>{rows.map((r, i) => (
          <tr key={i}><td className="pr-2 pb-2"><select aria-label={`Account ${i + 1}`} value={r.account_id} onChange={(e) => set(i, 'account_id', e.target.value)} className="field !py-2"><option value="">Select account</option>{accounts.map((a) => <option key={a.id} value={a.id}>{a.code} · {a.name}</option>)}</select></td>
            <td className="pr-2 pb-2"><input value={r.description} onChange={(e) => set(i, 'description', e.target.value)} className="field !py-2" /></td>
            <td className="pr-2 pb-2"><input aria-label={`Debit ${i + 1}`} type="number" step="0.01" min="0" value={r.debit} onChange={(e) => set(i, 'debit', e.target.value)} className="field !py-2 text-right" /></td>
            <td className="pr-2 pb-2"><input aria-label={`Credit ${i + 1}`} type="number" step="0.01" min="0" value={r.credit} onChange={(e) => set(i, 'credit', e.target.value)} className="field !py-2 text-right" /></td>
            <td className="pb-2">{rows.length > 2 && <button type="button" aria-label="Remove line" onClick={() => setRows(rows.filter((_, j) => j !== i))} className="text-ink-500 hover:text-red-600">×</button>}</td></tr>))}</tbody>
        <tfoot><tr className="border-t border-line font-semibold"><td colSpan={2} className="pt-3"><button type="button" onClick={() => setRows([...rows, blank()])} className="text-[13px] font-medium text-purple-500">+ Add line</button></td><td className="pt-3 text-right tabular-nums">{t.d.toFixed(2)}</td><td className="pt-3 text-right tabular-nums">{t.c.toFixed(2)}</td><td /></tr></tfoot></table></div>
      <input type="hidden" name="lines" value={lines} />
      <div className={`rounded-xl px-4 py-2.5 text-[13px] ${t.ok ? 'bg-green-100 text-green-950' : 'bg-amber-100 text-amber-950'}`}>{t.ok ? 'Balanced. Ready to post.' : t.d === 0 && t.c === 0 ? 'Enter amounts to begin.' : `Out of balance by ${Math.abs(t.d - t.c).toFixed(2)}`}</div>
      <div className="flex gap-2"><button name="intent" value="post" disabled={!t.ok} className="btn-purple !py-2.5 disabled:opacity-50">Post entry</button><button name="intent" value="draft" className="btn-outline !py-2.5">Save as draft</button></div>
    </form>
  );
}

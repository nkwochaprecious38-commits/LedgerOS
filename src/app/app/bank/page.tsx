import type { Metadata } from 'next';
import { getCtx } from '@/lib/app';
import { toCents } from '@/lib/money';
import { Title, Panel, Stat, Flash, Table, Td, Badge, Money, Btn, Empty } from '@/components/app/bits';
import { importBankCsv, matchTxn, unmatchTxn, entryFromTxn } from '../actions';
export const metadata: Metadata = { title: 'Bank reconciliation' };
export default async function Bank({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const { sb, org } = await getCtx();
  const [{ data: banks }, { data: txns }, { data: accts }] = await Promise.all([
    sb.from('bank_accounts').select('id, name, gl_account_id').eq('org_id', org.id),
    sb.from('bank_transactions').select('id, txn_date, description, amount, status, matched_entry_id, journal_entries:matched_entry_id(memo)').eq('org_id', org.id).order('txn_date', { ascending: false }).limit(300),
    sb.from('accounts').select('id, code, name').eq('org_id', org.id).eq('is_active', true).order('code'),
  ]);
  const glIds = (banks ?? []).map((b: any) => b.gl_account_id);
  const { data: lines } = glIds.length ? await sb.from('journal_lines').select('entry_id, debit, credit, journal_entries!inner(id, memo, entry_date, status)').eq('org_id', org.id).in('account_id', glIds).in('journal_entries.status', ['posted']) : { data: [] as any[] };
  const used = new Set((txns ?? []).filter((t: any) => t.matched_entry_id).map((t: any) => t.matched_entry_id));
  const cand = (lines ?? []).filter((l: any) => !used.has(l.entry_id)).map((l: any) => ({ entry: l.entry_id, cents: toCents(l.debit) - toCents(l.credit), memo: l.journal_entries.memo, date: l.journal_entries.entry_date }));
  const un = (txns ?? []).filter((t: any) => t.status === 'unmatched'); const ma = (txns ?? []).filter((t: any) => t.status === 'matched');
  const sum = (a: any[]) => a.reduce((s, t) => s + Number(t.amount), 0);
  return (
    <>
      <Title title="Bank reconciliation" sub="Import statement lines, match them to ledger activity, or create the missing entry in one step." />
      <Flash sp={sp} />
      <div className="mb-6 grid gap-4 sm:grid-cols-3"><Stat label="Unmatched lines" value={un.length} sub={<Money v={sum(un)} />} /><Stat label="Matched lines" value={ma.length} /><Stat label="Bank accounts" value={banks?.length ?? 0} /></div>
      <Panel title="Import a statement (CSV)" className="mb-6"><form action={importBankCsv} className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div><label className="label">Bank account</label><select name="bank" className="field">{banks?.map((b: any) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></div>
        <div className="flex-1"><label className="label">CSV file (headers: Date, Description, Amount)</label><input type="file" name="file" accept=".csv,text/csv" required className="field !py-2" /></div><button className="btn-purple">Import</button></form></Panel>
      <Panel title="Needs reconciliation">{!un.length ? <Empty>Everything is matched. 🎉</Empty> : <Table head={['Date', 'Description', 'Amount', 'Resolve']} right={[2]}>
        {un.map((t: any) => { const sug = cand.filter((c) => c.cents === toCents(t.amount)); return (
          <tr key={t.id}><Td>{t.txn_date}</Td><Td>{t.description}</Td><Td right><Money v={t.amount} /></Td>
            <Td><div className="flex flex-wrap items-center gap-2">
              {sug.slice(0, 2).map((s) => <form key={s.entry} action={matchTxn}><input type="hidden" name="id" value={t.id} /><input type="hidden" name="entry" value={s.entry} /><Btn kind="purple" title={`${s.date}`}>Match “{(s.memo ?? 'entry').slice(0, 24)}”</Btn></form>)}
              <form action={entryFromTxn} className="flex gap-1"><input type="hidden" name="id" value={t.id} /><select name="account" aria-label="Offsetting account" className="field !w-40 !px-2 !py-1.5 !text-[12px]"><option value="">Offset account…</option>{accts?.filter((a: any) => !glIds.includes(a.id)).map((a: any) => <option key={a.id} value={a.id}>{a.code} · {a.name}</option>)}</select><Btn kind="outline">Create entry</Btn></form></div></Td></tr>); })}
      </Table>}</Panel>
      <Panel title="Matched" className="mt-6">{!ma.length ? <Empty>Nothing matched yet.</Empty> : <Table head={['Date', 'Description', 'Amount', 'Matched to', '']} right={[2]}>
        {ma.slice(0, 50).map((t: any) => <tr key={t.id}><Td>{t.txn_date}</Td><Td>{t.description}</Td><Td right><Money v={t.amount} /></Td><Td><Badge tone="green">{t.journal_entries?.memo ?? 'entry'}</Badge></Td><Td right><form action={unmatchTxn}><input type="hidden" name="id" value={t.id} /><Btn kind="outline">Unmatch</Btn></form></Td></tr>)}
      </Table>}</Panel>
    </>
  );
}

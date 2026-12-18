import type { Metadata } from 'next';
import { getCtx } from '@/lib/app';
import { today } from '@/lib/money';
import { Title, Panel, Flash, Badge, Money, Empty, Btn } from '@/components/app/bits';
import JournalForm from '@/components/app/JournalForm';
import { postEntry, reverseEntry, deleteDraft } from '../actions';
export const metadata: Metadata = { title: 'Journal' };
export default async function Journal({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const { sb, org } = await getCtx();
  const [{ data: accounts }, { data: entries }] = await Promise.all([
    sb.from('accounts').select('id, code, name').eq('org_id', org.id).eq('is_active', true).order('code'),
    sb.from('journal_entries').select('id, entry_date, memo, status, source, created_at, journal_lines(debit, credit, description, accounts(code, name))').eq('org_id', org.id).order('entry_date', { ascending: false }).order('created_at', { ascending: false }).limit(40),
  ]);
  return (
    <>
      <Title title="Journal" sub="Every posted entry balances. Corrections are made with linked reversing entries, never edits." />
      <Flash sp={sp} />
      <Panel title="New journal entry" className="mb-6"><JournalForm accounts={accounts ?? []} today={today()} /></Panel>
      <Panel title="Recent entries">
        {!entries?.length ? <Empty>No entries yet.</Empty> : <div className="space-y-4">{entries.map((e: any) => {
          const total = e.journal_lines.reduce((s: number, l: any) => s + Number(l.debit), 0);
          return (
            <div key={e.id} className="rounded-xl border border-line">
              <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3 text-[14px]"><span className="font-semibold">{e.memo || '(no memo)'}</span><span className="text-ink-500">{e.entry_date}</span><Badge tone={e.status === 'posted' ? 'green' : e.status === 'draft' ? 'amber' : 'gray'}>{e.status}</Badge><Badge tone="purple">{e.source}</Badge><span className="ml-auto font-semibold"><Money v={total} /></span>
                {e.status === 'draft' && <><form action={postEntry}><input type="hidden" name="id" value={e.id} /><Btn kind="purple">Post</Btn></form><form action={deleteDraft}><input type="hidden" name="id" value={e.id} /><Btn kind="outline">Delete</Btn></form></>}
                {e.status === 'posted' && <form action={reverseEntry}><input type="hidden" name="id" value={e.id} /><Btn kind="outline">Reverse</Btn></form>}</div>
              <table className="w-full text-[13px]"><tbody>{e.journal_lines.map((l: any, i: number) => <tr key={i} className="border-b border-line last:border-0"><td className="px-4 py-2">{l.accounts?.code} · {l.accounts?.name}{l.description ? <span className="text-ink-500"> — {l.description}</span> : null}</td><td className="w-32 px-4 py-2 text-right tabular-nums">{Number(l.debit) ? <Money v={l.debit} /> : ''}</td><td className="w-32 px-4 py-2 text-right tabular-nums">{Number(l.credit) ? <Money v={l.credit} /> : ''}</td></tr>)}</tbody></table>
            </div>);
        })}</div>}
      </Panel>
    </>
  );
}

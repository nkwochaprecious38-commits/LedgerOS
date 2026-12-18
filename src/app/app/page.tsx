import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { getCtx } from '@/lib/app';
import { normalise, cashBalance } from '@/lib/ledger';
import { fmt, fmtCompact, today, daysBetween, toCents, fromCents } from '@/lib/money';
import { Title, Panel, Stat, Flash, Empty } from '@/components/app/bits';
import { ActivityChart } from '@/components/app/Charts';
export const metadata: Metadata = { title: 'Dashboard' };

export default async function Dashboard({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const { sb, org, profile, limits, auraUsed } = await getCtx();
  const period = today().slice(0, 7);
  const [bal, mon, banks, inv, bills, tasks, unmatched, drafts] = await Promise.all([
    sb.rpc('account_balances', { p_org: org.id }), sb.rpc('monthly_activity', { p_org: org.id, p_months: 6 }),
    sb.from('bank_accounts').select('gl_account_id').eq('org_id', org.id),
    sb.from('invoices').select('amount, due_date').eq('org_id', org.id).eq('status', 'sent'),
    sb.from('bills').select('amount, due_date, status').eq('org_id', org.id).in('status', ['draft', 'approved']),
    sb.from('close_tasks').select('status').eq('org_id', org.id).eq('period', period),
    sb.from('bank_transactions').select('id', { count: 'exact', head: true }).eq('org_id', org.id).eq('status', 'unmatched'),
    sb.from('journal_entries').select('id', { count: 'exact', head: true }).eq('org_id', org.id).eq('status', 'draft'),
  ]);
  const balances = normalise(bal.data ?? []);
  const months = ((mon.data ?? []) as any[]).map((m: any) => ({ key: String(m.month).slice(0, 7), month: new Date(String(m.month) + 'T00:00:00Z').toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }), revenue: Number(m.revenue), expenses: Number(m.expenses), cash: Number(m.cash) }));
  const cur = months.find((m) => m.key === period); const prev = months[months.findIndex((m) => m.key === period) - 1] ?? (cur ? undefined : months[months.length - 1]);
  const revNow = cur?.revenue ?? 0; const delta = prev ? revNow - prev.revenue : null;
  const cash = cashBalance(balances, (banks.data ?? []).map((b: any) => b.gl_account_id));
  const sum = (rows: any[]) => fromCents(rows.reduce((s, r) => s + toCents(r.amount), 0));
  const arOpen = inv.data ?? []; const arOverdue = arOpen.filter((i: any) => i.due_date < today());
  const apOpen = (bills.data ?? []).filter((b: any) => b.status === 'approved'); const apOverdue = apOpen.filter((b: any) => b.due_date < today());
  const draftBills = (bills.data ?? []).filter((b: any) => b.status === 'draft').length;
  const t = tasks.data ?? []; const done = t.filter((x: any) => x.status === 'done').length; const pct = t.length ? Math.round((done / t.length) * 100) : 0;
  const needs: [string, number, string][] = [
    ['Bills to approve', draftBills, '/app/payables'], ['Bank transactions to reconcile', unmatched.count ?? 0, '/app/bank'], ['Invoices awaiting payment', arOpen.length, '/app/receivables'],
    ['Draft journal entries', drafts.count ?? 0, '/app/journal'], ['Close tasks remaining', t.length - done, '/app/close'],
  ];
  return (
    <>
      <Title title={`Good to see you, ${(profile?.full_name ?? '').split(' ')[0] || 'there'}`} sub={`${org.name} · ${new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' })}`} />
      <Flash sp={sp} />
      <form action="/app/aura" className="mb-6 flex items-center gap-3 rounded-full border border-line bg-white px-4 py-2 shadow-sm">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-purple-500 text-white">✦</span>
        <input name="q" placeholder="Ask Aura any question about your books…" className="min-w-0 flex-1 bg-transparent py-1.5 text-[15px] outline-none" />
        <button className="btn-purple !px-4 !py-2 !text-[13px]">Ask</button>
      </form>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Revenue this month" value={fmtCompact(revNow)} sub={delta === null ? 'No prior month' : `${delta >= 0 ? '+' : '-'}${fmtCompact(Math.abs(delta))} vs last month`} tone={delta !== null && delta >= 0 ? 'good' : 'bad'} />
        <Stat label="Cash balance" value={fmtCompact(cash)} sub={`${unmatched.count ?? 0} bank lines unreconciled`} />
        <Stat label="Outstanding AR" value={fmtCompact(sum(arOpen))} sub={`${fmtCompact(sum(arOverdue))} overdue · ${arOverdue.length} invoice${arOverdue.length === 1 ? '' : 's'}`} tone={arOverdue.length ? 'bad' : undefined} />
        <Stat label="Outstanding AP" value={fmtCompact(sum(apOpen))} sub={`${fmtCompact(sum(apOverdue))} overdue`} tone={apOverdue.length ? 'bad' : undefined} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Panel title="Revenue, expenses and cash — last 6 months"><ActivityChart data={months} /></Panel>
        <Panel title="Close checklist" right={<Link href="/app/close" className="text-[13px] text-purple-500">Open</Link>}>
          <div className="text-4xl font-semibold">{pct}%</div><div className="mt-2 h-2 rounded bg-beige-200"><div className="h-2 rounded bg-green-500" style={{ width: `${pct}%` }} /></div>
          <div className="mt-2 text-[13px] text-ink-500">{done} of {t.length} tasks complete for {period}</div>
          <div className="mt-6 rounded-xl bg-beige-50 p-3 text-[13px]">Aura AI this month: <b>{auraUsed}</b> / {limits.aura} requests</div>
        </Panel>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Needs action">
          <ul className="divide-y divide-line">{needs.map(([l, n, h]) => <li key={l}><Link href={h} className="flex items-center justify-between py-3 text-[14px] hover:text-purple-500"><span>{l}</span><span className="flex items-center gap-2"><span className={`rounded-md px-2 py-0.5 text-[12px] ${n ? 'bg-purple-100 text-purple-800' : 'bg-beige-200 text-ink-500'}`}>{n}</span><ArrowRight size={14} /></span></Link></li>)}</ul>
        </Panel>
        <Panel title="Pinned reports">
          {['Income statement', 'Balance sheet', 'Trial balance'].map((r) => <Link key={r} href={`/app/reports?r=${r.split(' ')[0].toLowerCase()}`} className="flex items-center justify-between border-b border-line py-3 text-[14px] last:border-0 hover:text-purple-500">{r}<ArrowRight size={14} /></Link>)}
          <Link href="/app/reports" className="flex items-center gap-2 pt-3 text-[14px] text-ink-500">+ Open all reports</Link>
        </Panel>
      </div>
      {!balances.some((b) => b.debit || b.credit) && <div className="mt-6"><Empty>Your ledger has no posted activity yet. <Link className="text-purple-500" href="/app/journal">Post your first entry</Link>.</Empty></div>}
      <p className="mt-6 text-[12px] text-ink-500">All figures are computed live from posted journal entries · total cash {fmt(cash)}.</p>
    </>
  );
}

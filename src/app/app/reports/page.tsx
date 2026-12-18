import type { Metadata } from 'next';
import Link from 'next/link';
import { getCtx } from '@/lib/app';
import { buildReport, type ReportKey } from '@/lib/reports';
import { today } from '@/lib/money';
import { Title, Panel, Table, Td, Money, Badge } from '@/components/app/bits';
export const metadata: Metadata = { title: 'Reports' };
const tabs: [ReportKey, string][] = [['income', 'Income statement'], ['balance', 'Balance sheet'], ['trial', 'Trial balance']];
export default async function Reports({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const { sb, org } = await getCtx();
  const r: ReportKey = (['income', 'balance', 'trial'] as const).find((k) => k === sp.r) ?? 'income';
  const from = sp.from || `${today().slice(0, 4)}-01-01`, to = sp.to || today();
  const rep = await buildReport(sb, org.id, r, from, to); const qs = `r=${r}&from=${from}&to=${to}`;
  const Rows = ({ rows }: { rows: any[] }) => <>{rows.map((a) => <tr key={a.account_id}><Td>{a.code}</Td><Td>{a.name}</Td><Td right><Money v={a.amount} /></Td></tr>)}</>;
  const Total = ({ l, v, strong }: { l: string; v: number; strong?: boolean }) => <tr className={`border-t-2 border-line ${strong ? 'bg-beige-50 font-semibold' : 'font-medium'}`}><Td /><Td>{l}</Td><Td right><Money v={v} /></Td></tr>;
  return (
    <>
      <Title title="Reports" sub="Generated live from posted journal entries. Presentation and disclosures remain your accountant’s responsibility.">
        <a href={`/app/reports/export?${qs}`} className="btn-outline !px-3.5 !py-2 !text-[13px]">Export CSV</a>
      </Title>
      <div className="mb-4 flex flex-wrap gap-2">{tabs.map(([k, l]) => <Link key={k} href={`?r=${k}&from=${from}&to=${to}`} className={`rounded-full border px-4 py-1.5 text-[14px] ${k === r ? 'border-purple-500 bg-purple-100 text-purple-800' : 'border-line bg-white'}`}>{l}</Link>)}</div>
      <form className="mb-5 flex flex-wrap items-end gap-3"><input type="hidden" name="r" value={r} />
        {r === 'income' && <div><label className="label">From</label><input type="date" name="from" defaultValue={from} className="field !w-auto" /></div>}<div><label className="label">{r === 'income' ? 'To' : 'As of'}</label><input type="date" name="to" defaultValue={to} className="field !w-auto" /></div><button className="btn-black !py-3">Run report</button></form>
      <Panel title={tabs.find(([k]) => k === r)![1]} right={rep.kind === 'balance' ? <Badge tone={rep.balanced ? 'green' : 'red'}>{rep.balanced ? 'Balanced' : 'Out of balance'}</Badge> : rep.kind === 'trial' ? <Badge tone={rep.balanced ? 'green' : 'red'}>{rep.balanced ? 'Debits = credits' : 'Out of balance'}</Badge> : undefined}>
        {rep.kind === 'income' && <Table head={['Code', 'Account', 'Amount']} right={[2]}><tr><Td className="font-semibold" /><Td className="font-semibold">Revenue</Td><Td /></tr><Rows rows={rep.revenue} /><Total l="Total revenue" v={rep.totalRevenue} /><tr><Td /><Td className="font-semibold">Expenses</Td><Td /></tr><Rows rows={rep.expenses} /><Total l="Total expenses" v={rep.totalExpenses} /><Total l="Net income" v={rep.netIncome} strong /></Table>}
        {rep.kind === 'balance' && <Table head={['Code', 'Account', 'Amount']} right={[2]}><tr><Td /><Td className="font-semibold">Assets</Td><Td /></tr><Rows rows={rep.assets} /><Total l="Total assets" v={rep.totalAssets} strong /><tr><Td /><Td className="font-semibold">Liabilities</Td><Td /></tr><Rows rows={rep.liabilities} /><Total l="Total liabilities" v={rep.totalLiabilities} /><tr><Td /><Td className="font-semibold">Equity</Td><Td /></tr><Rows rows={rep.equity} /><tr><Td /><Td>Current earnings</Td><Td right><Money v={rep.currentEarnings} /></Td></tr><Total l="Total equity" v={rep.totalEquity} /><Total l="Liabilities + equity" v={rep.totalLiabilities + rep.totalEquity} strong /></Table>}
        {rep.kind === 'trial' && <Table head={['Code', 'Account', 'Type', 'Debit', 'Credit']} right={[3, 4]}>{rep.rows.map((a) => <tr key={a.account_id}><Td>{a.code}</Td><Td>{a.name}</Td><Td><Badge tone="purple">{a.type}</Badge></Td><Td right>{a.debit ? <Money v={a.debit} /> : ''}</Td><Td right>{a.credit ? <Money v={a.credit} /> : ''}</Td></tr>)}<tr className="border-t-2 border-line bg-beige-50 font-semibold"><Td /><Td>Total</Td><Td /><Td right><Money v={rep.debit} /></Td><Td right><Money v={rep.credit} /></Td></tr></Table>}
      </Panel>
    </>
  );
}

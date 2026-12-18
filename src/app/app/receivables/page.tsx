import type { Metadata } from 'next';
import { getCtx } from '@/lib/app';
import { today, addDays, daysBetween, toCents, fromCents } from '@/lib/money';
import { Title, Panel, Stat, Flash, Table, Td, Badge, Money, Btn, Field, Empty } from '@/components/app/bits';
import { addCustomer, createInvoice, payInvoice, voidInvoice } from '../actions';
export const metadata: Metadata = { title: 'Receivables' };
export default async function Receivables({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const { sb, org } = await getCtx();
  const [{ data: customers }, { data: invoices }, { data: banks }] = await Promise.all([
    sb.from('customers').select('id, name, email, terms_days').eq('org_id', org.id).order('name'),
    sb.from('invoices').select('id, number, issue_date, due_date, amount, status, paid_date, customers(name)').eq('org_id', org.id).order('issue_date', { ascending: false }).limit(100),
    sb.from('bank_accounts').select('id, name').eq('org_id', org.id),
  ]);
  const open = (invoices ?? []).filter((i: any) => i.status === 'sent'); const t = today();
  const buckets = { Current: 0, '1–30': 0, '31–60': 0, '61–90': 0, '90+': 0 } as Record<string, number>;
  open.forEach((i: any) => { const late = daysBetween(i.due_date, t); const k = late <= 0 ? 'Current' : late <= 30 ? '1–30' : late <= 60 ? '31–60' : late <= 90 ? '61–90' : '90+'; buckets[k] += toCents(i.amount); });
  return (
    <>
      <Title title="Receivables" sub="Issuing an invoice posts Dr Accounts receivable / Cr Subscription revenue. Recording payment clears it against cash." />
      <Flash sp={sp} />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{Object.entries(buckets).map(([k, v]) => <Stat key={k} label={`Aging · ${k}`} value={<Money v={fromCents(v)} />} tone={k !== 'Current' && v ? 'bad' : undefined} />)}</div>
      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <Panel title="Invoices">
          {!invoices?.length ? <Empty>No invoices yet.</Empty> : <Table head={['Invoice', 'Customer', 'Due', 'Amount', 'Status', '']} right={[3]}>
            {invoices.map((i: any) => (
              <tr key={i.id}><Td className="font-medium">{i.number}</Td><Td>{i.customers?.name}</Td><Td>{i.due_date}</Td><Td right><Money v={i.amount} /></Td>
                <Td><Badge tone={i.status === 'paid' ? 'green' : i.status === 'void' ? 'gray' : i.due_date < t ? 'red' : 'amber'}>{i.status === 'sent' && i.due_date < t ? 'overdue' : i.status}</Badge></Td>
                <Td right>{i.status === 'sent' && <div className="flex justify-end gap-2">
                  <form action={payInvoice} className="flex gap-1"><input type="hidden" name="id" value={i.id} /><select name="bank" aria-label="Deposit to" className="field !w-auto !px-2 !py-1.5 !text-[12px]">{banks?.map((b: any) => <option key={b.id} value={b.id}>{b.name}</option>)}</select><Btn kind="purple">Record payment</Btn></form>
                  <form action={voidInvoice}><input type="hidden" name="id" value={i.id} /><Btn kind="outline">Void</Btn></form></div>}</Td></tr>))}
          </Table>}
        </Panel>
        <div className="space-y-6">
          <Panel title="New invoice"><form action={createInvoice} className="space-y-3">
            <Field label="Customer"><select name="customer" required className="field"><option value="">Select</option>{customers?.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
            <div className="grid grid-cols-2 gap-3"><Field label="Number"><input name="number" required className="field" defaultValue={`INV-${1000 + (invoices?.length ?? 0) + 1}`} /></Field><Field label="Amount"><input name="amount" type="number" step="0.01" min="0.01" required className="field" /></Field></div>
            <div className="grid grid-cols-2 gap-3"><Field label="Issued"><input name="issue" type="date" defaultValue={t} className="field" /></Field><Field label="Due"><input name="due" type="date" defaultValue={addDays(t, 30)} className="field" /></Field></div>
            <Field label="Memo"><input name="memo" className="field" /></Field><button className="btn-purple w-full">Issue invoice</button></form></Panel>
          <Panel title="Customers"><ul className="mb-4 divide-y divide-line text-[14px]">{customers?.map((c: any) => <li key={c.id} className="py-2">{c.name}<div className="text-[12px] text-ink-500">{c.email}</div></li>)}</ul>
            <form action={addCustomer} className="space-y-2"><input name="name" required placeholder="Customer name" className="field" /><input name="email" type="email" placeholder="Email (optional)" className="field" /><input type="hidden" name="terms" value="30" /><button className="btn-outline w-full">Add customer</button></form></Panel>
        </div>
      </div>
    </>
  );
}

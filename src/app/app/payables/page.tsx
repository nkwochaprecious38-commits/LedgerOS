import type { Metadata } from 'next';
import { getCtx } from '@/lib/app';
import { today, addDays, toCents, fromCents } from '@/lib/money';
import { Title, Panel, Stat, Flash, Table, Td, Badge, Money, Btn, Field, Empty } from '@/components/app/bits';
import { addVendor, createBill, approveBill, payBill } from '../actions';
export const metadata: Metadata = { title: 'Payables' };
export default async function Payables({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const { sb, org, limits } = await getCtx(); const t = today();
  const [{ data: vendors }, { data: bills }, { data: expAccts }, { data: banks }] = await Promise.all([
    sb.from('vendors').select('id, name, email').eq('org_id', org.id).order('name'),
    sb.from('bills').select('id, number, bill_date, due_date, amount, status, document_path, vendors(name), accounts:expense_account_id(name)').eq('org_id', org.id).order('bill_date', { ascending: false }).limit(100),
    sb.from('accounts').select('id, code, name').eq('org_id', org.id).eq('type', 'expense').eq('is_active', true).order('code'),
    sb.from('bank_accounts').select('id, name').eq('org_id', org.id),
  ]);
  const sum = (f: (b: any) => boolean) => fromCents((bills ?? []).filter(f).reduce((s: number, b: any) => s + toCents(b.amount), 0));
  return (
    <>
      <Title title="Payables" sub="Draft → approved → paid. Approving posts Dr Expense / Cr Accounts payable; paying clears it against cash." />
      <Flash sp={sp} />
      <div className="mb-6 grid gap-4 sm:grid-cols-3"><Stat label="Awaiting approval" value={<Money v={sum((b) => b.status === 'draft')} />} /><Stat label="Approved, unpaid" value={<Money v={sum((b) => b.status === 'approved')} />} /><Stat label="Overdue" value={<Money v={sum((b) => b.status === 'approved' && b.due_date < t)} />} tone={sum((b) => b.status === 'approved' && b.due_date < t) ? 'bad' : undefined} /></div>
      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <Panel title="Bills">{!bills?.length ? <Empty>No bills yet.</Empty> : <Table head={['Bill', 'Vendor', 'Due', 'Amount', 'Status', '']} right={[3]}>
          {bills.map((b: any) => (
            <tr key={b.id}><Td className="font-medium">{b.number}{b.document_path && <span title="Document attached"> 📎</span>}<div className="text-[12px] font-normal text-ink-500">{b.accounts?.name}</div></Td><Td>{b.vendors?.name}</Td><Td>{b.due_date}</Td><Td right><Money v={b.amount} /></Td>
              <Td><Badge tone={b.status === 'paid' ? 'green' : b.status === 'approved' ? (b.due_date < t ? 'red' : 'purple') : 'amber'}>{b.status}</Badge></Td>
              <Td right>{b.status === 'draft' && <form action={approveBill}><input type="hidden" name="id" value={b.id} /><Btn kind="purple">Approve</Btn></form>}
                {b.status === 'approved' && <form action={payBill} className="flex justify-end gap-1"><input type="hidden" name="id" value={b.id} /><select name="bank" aria-label="Pay from" className="field !w-auto !px-2 !py-1.5 !text-[12px]">{banks?.map((x: any) => <option key={x.id} value={x.id}>{x.name}</option>)}</select><Btn kind="purple">Mark paid</Btn></form>}</Td></tr>))}
        </Table>}</Panel>
        <div className="space-y-6">
          <Panel title="New bill"><form action={createBill} className="space-y-3">
            <Field label="Vendor"><select name="vendor" required className="field"><option value="">Select</option>{vendors?.map((v: any) => <option key={v.id} value={v.id}>{v.name}</option>)}</select></Field>
            <Field label="Expense account"><select name="account" required className="field"><option value="">Select</option>{expAccts?.map((a: any) => <option key={a.id} value={a.id}>{a.code} · {a.name}</option>)}</select></Field>
            <div className="grid grid-cols-2 gap-3"><Field label="Number"><input name="number" required className="field" defaultValue={`BILL-${200 + (bills?.length ?? 0) + 1}`} /></Field><Field label="Amount"><input name="amount" type="number" step="0.01" min="0.01" required className="field" /></Field></div>
            <div className="grid grid-cols-2 gap-3"><Field label="Bill date"><input name="date" type="date" defaultValue={t} className="field" /></Field><Field label="Due"><input name="due" type="date" defaultValue={addDays(t, 30)} className="field" /></Field></div>
            <Field label="Memo"><input name="memo" className="field" /></Field>
            {limits.documents ? <Field label="Attach document (PDF, image, CSV, XLSX · 5 MB)"><input name="file" type="file" accept=".pdf,.png,.jpg,.jpeg,.csv,.xlsx" className="field !py-2 text-[13px]" /></Field> : <p className="text-[12px] text-ink-500">Document attachments are available on Growth and Scale.</p>}
            <button className="btn-purple w-full">Save bill</button></form></Panel>
          <Panel title="Vendors"><ul className="mb-4 divide-y divide-line text-[14px]">{vendors?.map((v: any) => <li key={v.id} className="py-2">{v.name}<div className="text-[12px] text-ink-500">{v.email}</div></li>)}</ul>
            <form action={addVendor} className="space-y-2"><input name="name" required placeholder="Vendor name" className="field" /><input name="email" type="email" placeholder="Email (optional)" className="field" /><button className="btn-outline w-full">Add vendor</button></form></Panel>
        </div>
      </div>
    </>
  );
}

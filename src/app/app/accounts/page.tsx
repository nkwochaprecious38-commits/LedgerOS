import type { Metadata } from 'next';
import { getCtx } from '@/lib/app';
import { normalise, natural, type Balance } from '@/lib/ledger';
import { fromCents } from '@/lib/money';
import { Title, Panel, Flash, Table, Td, Badge, Money, Btn, Field } from '@/components/app/bits';
import { addAccount, toggleAccount } from '../actions';
export const metadata: Metadata = { title: 'Chart of accounts' };
export default async function Accounts({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const { sb, org } = await getCtx();
  const [{ data: accs }, { data: bal }] = await Promise.all([sb.from('accounts').select('id, code, name, type, is_active').eq('org_id', org.id).order('code'), sb.rpc('account_balances', { p_org: org.id })]);
  const balances = new Map<string, Balance>(normalise(bal ?? []).map((b) => [b.account_id, b]));
  return (
    <>
      <Title title="Chart of accounts" sub="Assets, liabilities, equity, revenue and expenses." />
      <Flash sp={sp} />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Panel title="Accounts"><Table head={['Code', 'Name', 'Type', 'Balance', '']} right={[3]}>
          {(accs ?? []).map((a: any) => { const b = balances.get(a.id); return (
            <tr key={a.id} className={a.is_active ? '' : 'opacity-50'}><Td>{a.code}</Td><Td>{a.name}</Td><Td><Badge tone="purple">{a.type}</Badge></Td><Td right><Money v={b ? fromCents(natural(b)) : 0} /></Td>
              <Td right><form action={toggleAccount}><input type="hidden" name="id" value={a.id} /><input type="hidden" name="active" value={a.is_active ? '0' : '1'} /><Btn kind="outline">{a.is_active ? 'Deactivate' : 'Activate'}</Btn></form></Td></tr>); })}
        </Table></Panel>
        <Panel title="Add account"><form action={addAccount} className="space-y-4">
          <Field label="Code"><input name="code" required className="field" placeholder="6500" /></Field><Field label="Name"><input name="name" required className="field" /></Field>
          <Field label="Type"><select name="type" className="field">{['asset', 'liability', 'equity', 'revenue', 'expense'].map((t) => <option key={t}>{t}</option>)}</select></Field>
          <button className="btn-purple w-full">Add account</button></form></Panel>
      </div>
    </>
  );
}

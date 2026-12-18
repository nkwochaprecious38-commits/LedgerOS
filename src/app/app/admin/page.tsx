import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCtx } from '@/lib/app';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { Title, Panel, Flash, Table, Td, Badge, Btn } from '@/components/app/bits';
import { adminSetPlan } from '../actions';
export const metadata: Metadata = { title: 'Admin' };
export default async function Admin({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const c = await getCtx(); if (!c.isAdmin) notFound();
  let rows: any[] = [], leads: any[] = [], problem = '';
  try { const db = supabaseAdmin(); rows = (await db.from('subscriptions').select('org_id, plan, status, activated_by, updated_at, organizations(name)').order('updated_at', { ascending: false }).limit(100)).data ?? []; leads = (await db.from('leads').select('kind, name, email, company, created_at').order('created_at', { ascending: false }).limit(20)).data ?? []; }
  catch (e: any) { problem = e.message; }
  return (<><Title title="Admin" sub="Manual subscription activation (trusted administrators only) and recent leads." /><Flash sp={sp} />
    {problem && <p className="mb-4 rounded-xl bg-amber-100 p-4 text-[14px]">{problem}</p>}
    <Panel title="Subscriptions"><Table head={['Organisation', 'Plan', 'Status', 'By', 'Set']}>{rows.map((r) => <tr key={r.org_id}><Td>{r.organizations?.name}<div className="text-[11px] text-ink-500">{r.org_id}</div></Td><Td>{r.plan}</Td><Td><Badge tone={r.status === 'active' ? 'green' : 'amber'}>{r.status}</Badge></Td><Td>{r.activated_by ?? '—'}</Td>
      <Td><form action={adminSetPlan} className="flex gap-1"><input type="hidden" name="org" value={r.org_id} /><select name="plan" defaultValue={r.plan} className="field !w-auto !px-2 !py-1.5 !text-[12px]">{['trial', 'starter', 'growth', 'scale'].map((p) => <option key={p}>{p}</option>)}</select><select name="status" defaultValue={r.status} className="field !w-auto !px-2 !py-1.5 !text-[12px]">{['trialing', 'active', 'past_due', 'canceled'].map((p) => <option key={p}>{p}</option>)}</select><Btn kind="outline">Save</Btn></form></Td></tr>)}</Table></Panel>
    <Panel title="Recent leads" className="mt-6"><Table head={['Type', 'Name', 'Email', 'Company', 'Date']}>{leads.map((l, i) => <tr key={i}><Td>{l.kind}</Td><Td>{l.name}</Td><Td>{l.email}</Td><Td>{l.company}</Td><Td>{String(l.created_at).slice(0, 10)}</Td></tr>)}</Table></Panel></>);
}

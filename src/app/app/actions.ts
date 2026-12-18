'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { getCtx } from '@/lib/app';
import { toCents, today, addDays } from '@/lib/money';
import { parseBankCsv } from '@/lib/csv';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { monthStart } from '@/lib/plans';

type Ctx = Awaited<ReturnType<typeof getCtx>>;
async function run(path: string, ok: string, fn: (c: Ctx) => Promise<void | string>) {
  const c = await getCtx(); let kind = 'ok', msg = ok;
  try { const r = await fn(c); if (typeof r === 'string') msg = r; } catch (e: any) { kind = 'err'; msg = e?.message ?? 'Something went wrong'; }
  revalidatePath('/app', 'layout');
  redirect(`${path}${path.includes('?') ? '&' : '?'}${kind}=${encodeURIComponent(msg)}`);
}
const must = <T extends { error: any }>(r: T): T => { if (r.error) throw new Error(r.error.message); return r; };
const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const num = (f: FormData, k: string) => Number(str(f, k).replace(/,/g, ''));

// ---------- Workspace ----------
export async function switchOrg(f: FormData) {
  const id = str(f, 'org'); const back = str(f, 'back') || '/app';
  await run(back, 'Switched organisation', async (c) => { if (!c.orgs.some((o) => o.id === id)) throw new Error('Not a member of that organisation'); must(await c.sb.from('profiles').update({ current_org: id }).eq('id', c.user.id)); });
}
export async function createOrg(f: FormData) {
  await run('/app/settings', 'Organisation created', async (c) => {
    const name = z.string().min(2).max(80).parse(str(f, 'name'));
    const owned = c.orgs.filter((o) => o.role === 'owner').length;
    if (owned >= c.limits.orgs) throw new Error(`Your ${c.limits.name} plan allows ${c.limits.orgs} organisation${c.limits.orgs > 1 ? 's' : ''}. Upgrade on the Billing page to add more.`);
    must(await c.sb.rpc('create_organization', { p_name: name, p_sample: f.get('sample') === 'on' }));
  });
}
export async function renameOrg(f: FormData) { await run('/app/settings', 'Organisation updated', async (c) => { must(await c.sb.from('organizations').update({ name: z.string().min(2).max(80).parse(str(f, 'name')) }).eq('id', c.org.id)); }); }
export async function updateProfile(f: FormData) { await run('/app/settings', 'Profile updated', async (c) => { must(await c.sb.from('profiles').update({ full_name: z.string().min(1).max(80).parse(str(f, 'name')) }).eq('id', c.user.id)); }); }
export async function markNotificationsRead() { await run('/app/notifications', 'All caught up', async (c) => { must(await c.sb.from('notifications').update({ read: true }).eq('org_id', c.org.id).eq('read', false)); }); }

// ---------- General ledger ----------
export async function addAccount(f: FormData) {
  await run('/app/accounts', 'Account added', async (c) => {
    const v = z.object({ code: z.string().regex(/^[0-9A-Za-z.-]{1,12}$/, 'Use a short alphanumeric code'), name: z.string().min(2).max(80), type: z.enum(['asset', 'liability', 'equity', 'revenue', 'expense']) }).parse({ code: str(f, 'code'), name: str(f, 'name'), type: str(f, 'type') });
    const r = await c.sb.from('accounts').insert({ ...v, org_id: c.org.id }); if (r.error?.code === '23505') throw new Error('That account code already exists'); must(r);
  });
}
export async function toggleAccount(f: FormData) { await run('/app/accounts', 'Account updated', async (c) => { must(await c.sb.from('accounts').update({ is_active: str(f, 'active') === '1' }).eq('id', str(f, 'id'))); }); }

const lineSchema = z.object({ account_id: z.string().uuid(), debit: z.number().min(0), credit: z.number().min(0), description: z.string().max(200).optional() });
export async function createJournalEntry(f: FormData) {
  const post = str(f, 'intent') === 'post';
  await run('/app/journal', post ? 'Entry posted' : 'Draft saved', async (c) => {
    const lines = z.array(lineSchema).min(2, 'Add at least two lines').parse(JSON.parse(str(f, 'lines') || '[]')).filter((l) => l.debit > 0 || l.credit > 0);
    if (lines.length < 2) throw new Error('Add at least two lines with amounts');
    if (lines.some((l) => l.debit > 0 && l.credit > 0)) throw new Error('A line cannot have both a debit and a credit');
    const d = lines.reduce((s, l) => s + toCents(l.debit), 0), cr = lines.reduce((s, l) => s + toCents(l.credit), 0);
    if (d !== cr) throw new Error(`Entry is out of balance by ${Math.abs(d - cr) / 100}. Debits must equal credits.`);
    must(await c.sb.rpc('create_journal_entry', { p_org: c.org.id, p_date: str(f, 'date') || today(), p_memo: str(f, 'memo').slice(0, 200) || null, p_lines: lines, p_post: post, p_source: str(f, 'source') || 'manual' }));
  });
}
export async function postEntry(f: FormData) { await run('/app/journal', 'Entry posted', async (c) => { must(await c.sb.rpc('post_entry', { p_entry: str(f, 'id') })); }); }
export async function reverseEntry(f: FormData) { await run('/app/journal', 'Entry reversed with a linked correcting entry', async (c) => { must(await c.sb.rpc('reverse_entry', { p_entry: str(f, 'id') })); }); }
export async function deleteDraft(f: FormData) { await run('/app/journal', 'Draft deleted', async (c) => { must(await c.sb.from('journal_entries').delete().eq('id', str(f, 'id')).eq('status', 'draft')); }); }

// ---------- Receivables ----------
export async function addCustomer(f: FormData) {
  await run('/app/receivables', 'Customer added', async (c) => {
    const v = z.object({ name: z.string().min(2).max(120), email: z.string().email().optional().or(z.literal('')), terms: z.number().int().min(0).max(365) }).parse({ name: str(f, 'name'), email: str(f, 'email'), terms: num(f, 'terms') || 30 });
    must(await c.sb.from('customers').insert({ org_id: c.org.id, name: v.name, email: v.email || null, terms_days: v.terms }));
  });
}
export async function createInvoice(f: FormData) {
  await run('/app/receivables', 'Invoice issued and posted to the ledger', async (c) => {
    const v = z.object({ customer: z.string().uuid('Choose a customer'), number: z.string().min(1).max(40), issue: z.string(), due: z.string(), amount: z.number().positive('Amount must be greater than zero').max(1e9), memo: z.string().max(200) })
      .parse({ customer: str(f, 'customer'), number: str(f, 'number'), issue: str(f, 'issue') || today(), due: str(f, 'due') || addDays(today(), 30), amount: num(f, 'amount'), memo: str(f, 'memo') });
    const r = await c.sb.rpc('create_invoice', { p_org: c.org.id, p_customer: v.customer, p_number: v.number, p_issue: v.issue, p_due: v.due, p_amount: v.amount, p_memo: v.memo || null });
    if (r.error?.code === '23505') throw new Error('That invoice number is already in use'); must(r);
  });
}
export async function payInvoice(f: FormData) { await run('/app/receivables', 'Payment recorded and posted', async (c) => { must(await c.sb.rpc('pay_invoice', { p_invoice: str(f, 'id'), p_bank_account: str(f, 'bank'), p_date: str(f, 'date') || today() })); }); }
export async function voidInvoice(f: FormData) { await run('/app/receivables', 'Invoice voided and its entry reversed', async (c) => { must(await c.sb.rpc('void_invoice', { p_invoice: str(f, 'id') })); }); }

// ---------- Payables ----------
export async function addVendor(f: FormData) {
  await run('/app/payables', 'Vendor added', async (c) => {
    const v = z.object({ name: z.string().min(2).max(120), email: z.string().email().optional().or(z.literal('')) }).parse({ name: str(f, 'name'), email: str(f, 'email') });
    must(await c.sb.from('vendors').insert({ org_id: c.org.id, name: v.name, email: v.email || null }));
  });
}
const ALLOWED = ['application/pdf', 'image/png', 'image/jpeg', 'text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
async function storeFile(c: Ctx, file: File, linked?: { type: string; id: string }) {
  if (!c.limits.documents) throw new Error('Document storage is not included in your plan. Upgrade on the Billing page.');
  if (file.size > 5 * 1024 * 1024) throw new Error('Files must be 5 MB or smaller');
  if (!ALLOWED.includes(file.type)) throw new Error('Allowed file types: PDF, PNG, JPG, CSV, XLSX');
  const safe = file.name.replace(/[^A-Za-z0-9._-]/g, '_').slice(-80); const path = `${c.org.id}/${crypto.randomUUID()}-${safe}`;
  must(await c.sb.storage.from('ledgeros-documents').upload(path, file, { contentType: file.type }));
  must(await c.sb.from('documents').insert({ org_id: c.org.id, path, name: file.name, size: file.size, mime: file.type, linked_type: linked?.type ?? null, linked_id: linked?.id ?? null, created_by: c.user.id }));
  return path;
}
export async function createBill(f: FormData) {
  await run('/app/payables', 'Bill saved as a draft. Approve it to post to the ledger.', async (c) => {
    const v = z.object({ vendor: z.string().uuid('Choose a vendor'), number: z.string().min(1).max(40), date: z.string(), due: z.string(), amount: z.number().positive('Amount must be greater than zero').max(1e9), account: z.string().uuid('Choose an expense account'), memo: z.string().max(200) })
      .parse({ vendor: str(f, 'vendor'), number: str(f, 'number'), date: str(f, 'date') || today(), due: str(f, 'due') || addDays(today(), 30), amount: num(f, 'amount'), account: str(f, 'account'), memo: str(f, 'memo') });
    const r = await c.sb.from('bills').insert({ org_id: c.org.id, vendor_id: v.vendor, number: v.number, bill_date: v.date, due_date: v.due, amount: v.amount, expense_account_id: v.account, memo: v.memo || null }).select('id').single();
    if (r.error?.code === '23505') throw new Error('That bill number is already in use'); must(r);
    const file = f.get('file'); if (file instanceof File && file.size > 0) { const path = await storeFile(c, file, { type: 'bill', id: r.data!.id }); must(await c.sb.from('bills').update({ document_path: path }).eq('id', r.data!.id)); }
  });
}
export async function approveBill(f: FormData) { await run('/app/payables', 'Bill approved and posted to the ledger', async (c) => { must(await c.sb.rpc('approve_bill', { p_bill: str(f, 'id') })); }); }
export async function payBill(f: FormData) { await run('/app/payables', 'Payment recorded and posted', async (c) => { must(await c.sb.rpc('pay_bill', { p_bill: str(f, 'id'), p_bank_account: str(f, 'bank'), p_date: str(f, 'date') || today() })); }); }

// ---------- Bank reconciliation ----------
export async function importBankCsv(f: FormData) {
  await run('/app/bank', 'Statement imported', async (c) => {
    const file = f.get('file'); const bank = str(f, 'bank'); if (!bank) throw new Error('Choose a bank account');
    if (!(file instanceof File) || file.size === 0) throw new Error('Choose a CSV file'); if (file.size > 2 * 1024 * 1024) throw new Error('CSV must be 2 MB or smaller');
    const { rows, skipped } = parseBankCsv(await file.text()); if (!rows.length) throw new Error('No valid transactions found in the file');
    if (rows.length > 2000) throw new Error('Import up to 2,000 rows at a time');
    must(await c.sb.from('bank_transactions').insert(rows.map((r) => ({ ...r, org_id: c.org.id, bank_account_id: bank }))));
    return `Imported ${rows.length} transaction${rows.length === 1 ? '' : 's'}${skipped.length ? `; skipped ${skipped.length} invalid row${skipped.length === 1 ? '' : 's'} (lines ${skipped.slice(0, 5).join(', ')}${skipped.length > 5 ? '…' : ''})` : ''}`;
  });
}
export async function matchTxn(f: FormData) { await run('/app/bank', 'Transaction matched', async (c) => { must(await c.sb.from('bank_transactions').update({ status: 'matched', matched_entry_id: str(f, 'entry') }).eq('id', str(f, 'id')).eq('status', 'unmatched')); }); }
export async function unmatchTxn(f: FormData) { await run('/app/bank', 'Match removed', async (c) => { must(await c.sb.from('bank_transactions').update({ status: 'unmatched', matched_entry_id: null }).eq('id', str(f, 'id'))); }); }
export async function entryFromTxn(f: FormData) {
  await run('/app/bank', 'Entry created from the bank line and matched', async (c) => {
    const t: any = must(await c.sb.from('bank_transactions').select('*, bank_accounts(gl_account_id)').eq('id', str(f, 'id')).eq('status', 'unmatched').single()).data; if (!t) throw new Error('That line is no longer unmatched');
    const acct = z.string().uuid('Choose the offsetting account').parse(str(f, 'account')); const amt = Math.abs(Number(t.amount)); const gl = t.bank_accounts.gl_account_id;
    const lines = Number(t.amount) > 0 ? [{ account_id: gl, debit: amt, credit: 0 }, { account_id: acct, debit: 0, credit: amt }] : [{ account_id: acct, debit: amt, credit: 0 }, { account_id: gl, debit: 0, credit: amt }];
    const r = must(await c.sb.rpc('create_journal_entry', { p_org: c.org.id, p_date: t.txn_date, p_memo: t.description, p_lines: lines, p_post: true, p_source: 'bank' }));
    must(await c.sb.from('bank_transactions').update({ status: 'matched', matched_entry_id: r.data }).eq('id', t.id));
  });
}

// ---------- Close ----------
export async function cycleTask(f: FormData) { const next = ({ todo: 'review', review: 'done', done: 'todo' } as any)[str(f, 'status')] ?? 'todo'; await run(str(f, 'back') || '/app/close', 'Task updated', async (c) => { must(await c.sb.from('close_tasks').update({ status: next }).eq('id', str(f, 'id'))); }); }
export async function addTask(f: FormData) { await run('/app/close', 'Task added', async (c) => { const t = z.string().min(2).max(120).parse(str(f, 'title')); must(await c.sb.from('close_tasks').insert({ org_id: c.org.id, period: str(f, 'period'), title: t, position: 100 })); }); }
export async function startPeriod(f: FormData) {
  await run('/app/close', 'Checklist created for the new period', async (c) => {
    const period = z.string().regex(/^\d{4}-\d{2}$/).parse(str(f, 'period'));
    const { data: prev } = must(await c.sb.from('close_tasks').select('title, position').eq('org_id', c.org.id).order('period', { ascending: false }).limit(40));
    const titles = [...new Map((prev ?? []).map((t: any) => [t.title, t])).values()].sort((a: any, b: any) => a.position - b.position);
    if (!titles.length) throw new Error('No earlier checklist to copy from');
    must(await c.sb.from('close_tasks').insert(titles.map((t: any) => ({ org_id: c.org.id, period, title: t.title, position: t.position }))));
  });
}

// ---------- Documents, integrations ----------
export async function uploadDocument(f: FormData) {
  await run('/app/documents', 'File uploaded', async (c) => { const file = f.get('file'); if (!(file instanceof File) || file.size === 0) throw new Error('Choose a file to upload'); await storeFile(c, file); });
}
export async function deleteDocument(f: FormData) {
  await run('/app/documents', 'File deleted', async (c) => {
    const d: any = must(await c.sb.from('documents').select('path').eq('id', str(f, 'id')).single()).data;
    must(await c.sb.storage.from('ledgeros-documents').remove([d.path])); must(await c.sb.from('documents').delete().eq('id', str(f, 'id')));
  });
}
export async function requestIntegration(f: FormData) {
  await run('/app/integrations', 'Request recorded. We will notify you when it ships.', async (c) => {
    const r = await c.sb.from('integration_requests').insert({ org_id: c.org.id, user_id: c.user.id, slug: z.string().max(60).parse(str(f, 'slug')) });
    if (r.error && r.error.code !== '23505') must(r);
  });
}

// ---------- Aura proposals ----------
export async function postProposal(f: FormData) {
  await run('/app/aura', 'Aura draft posted to the ledger', async (c) => {
    const p = z.object({ memo: z.string().max(200), date: z.string(), lines: z.array(lineSchema).min(2) }).parse(JSON.parse(str(f, 'proposal')));
    const d = p.lines.reduce((s, l) => s + toCents(l.debit), 0), cr = p.lines.reduce((s, l) => s + toCents(l.credit), 0); if (d !== cr || d === 0) throw new Error('Draft is not balanced');
    must(await c.sb.rpc('create_journal_entry', { p_org: c.org.id, p_date: p.date || today(), p_memo: p.memo, p_lines: p.lines, p_post: str(f, 'intent') === 'post', p_source: 'ai' }));
    return str(f, 'intent') === 'post' ? 'Entry posted from Aura draft' : 'Aura draft saved to Journal as a draft';
  });
}

// ---------- Admin (service role) ----------
export async function adminSetPlan(f: FormData) {
  await run('/app/admin', 'Subscription updated', async (c) => {
    if (!c.isAdmin) throw new Error('Not authorised');
    const v = z.object({ org: z.string().uuid(), plan: z.enum(['trial', 'starter', 'growth', 'scale']), status: z.enum(['trialing', 'active', 'past_due', 'canceled']) }).parse({ org: str(f, 'org'), plan: str(f, 'plan'), status: str(f, 'status') });
    must(await supabaseAdmin().from('subscriptions').update({ plan: v.plan, status: v.status, activated_by: `admin:${c.user.email}`, updated_at: new Date().toISOString() }).eq('org_id', v.org));
  });
}
void monthStart;

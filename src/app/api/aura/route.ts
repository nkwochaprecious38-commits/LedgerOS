import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase/server';
import { normalise, trialBalance, incomeStatement, natural } from '@/lib/ledger';
import { limitsFor, monthStart } from '@/lib/plans';
import { today, daysBetween, fromCents } from '@/lib/money';
import { auraOut, responseSchema, SYSTEM, validateProposal } from '@/lib/aura';

export const maxDuration = 60;
const body = z.object({ message: z.string().min(1).max(2000) });

export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Type a question first.' }, { status: 400 });
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 });
  const { data: profile } = await sb.from('profiles').select('current_org').eq('id', user.id).maybeSingle();
  const { data: mem } = await sb.from('memberships').select('org_id').eq('user_id', user.id);
  const orgId = mem?.find((m: any) => m.org_id === profile?.current_org)?.org_id ?? mem?.[0]?.org_id;
  if (!orgId) return NextResponse.json({ error: 'No organisation found.' }, { status: 403 });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: 'Aura AI is not configured on this server yet (GEMINI_API_KEY is missing). Ask your administrator to add it.' }, { status: 503 });

  const { data: sub } = await sb.from('subscriptions').select('plan, status').eq('org_id', orgId).maybeSingle();
  const limits = limitsFor(sub);
  const { data: usage } = await sb.from('usage_events').select('units').eq('org_id', orgId).eq('kind', 'aura').gte('created_at', monthStart());
  const used = (usage ?? []).reduce((s: number, r: any) => s + r.units, 0);
  if (used >= limits.aura) return NextResponse.json({ error: `You have used all ${limits.aura} Aura requests included in your ${limits.name} plan this month. Upgrade on the Billing page for more.`, used, limit: limits.aura }, { status: 429 });

  // ----- Deterministic context (computed in code, never by the model) -----
  const [bal, chart, inv, bills, ents, hist] = await Promise.all([
    sb.rpc('account_balances', { p_org: orgId }),
    sb.from('accounts').select('id, code, name, type').eq('org_id', orgId).eq('is_active', true).order('code'),
    sb.from('invoices').select('number, amount, due_date, status, customers(name)').eq('org_id', orgId).eq('status', 'sent').limit(40),
    sb.from('bills').select('number, amount, due_date, status, vendors(name)').eq('org_id', orgId).in('status', ['draft', 'approved']).limit(40),
    sb.from('journal_entries').select('entry_date, memo, source, status').eq('org_id', orgId).order('entry_date', { ascending: false }).limit(15),
    sb.from('aura_messages').select('role, content').eq('org_id', orgId).eq('user_id', user.id).order('created_at', { ascending: false }).limit(6),
  ]);
  const balances = normalise(bal.data ?? []); const t = today();
  const ctx = {
    today: t, currency: 'USD',
    trial_balance: trialBalance(balances).rows.map((b) => ({ code: b.code, name: b.name, type: b.type, balance: fromCents(natural(b)) })),
    income_statement_all_time: (({ totalRevenue, totalExpenses, netIncome }) => ({ totalRevenue, totalExpenses, netIncome }))(incomeStatement(balances)),
    open_invoices: (inv.data ?? []).map((i: any) => ({ number: i.number, customer: i.customers?.name, amount: Number(i.amount), due: i.due_date, days_overdue: Math.max(0, daysBetween(i.due_date, t)) })),
    open_bills: (bills.data ?? []).map((b: any) => ({ number: b.number, vendor: b.vendors?.name, amount: Number(b.amount), due: b.due_date, status: b.status, days_overdue: b.status === 'approved' ? Math.max(0, daysBetween(b.due_date, t)) : 0 })),
    recent_entries: ents.data ?? [],
    chart_of_accounts: (chart.data ?? []).map((a: any) => ({ code: a.code, name: a.name, type: a.type })),
  };
  const history = (hist.data ?? []).reverse().map((m: any) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));

  const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
  let out: any;
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, signal: AbortSignal.timeout(45000),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents: [...history, { role: 'user', parts: [{ text: `ledger context (JSON):\n${JSON.stringify(ctx)}\n\nUser request:\n${parsed.data.message}` }] }],
        generationConfig: { temperature: 0.2, responseMimeType: 'application/json', responseSchema, maxOutputTokens: 1500 },
      }),
    });
    if (!res.ok) { const e = await res.text(); console.error('gemini error', res.status, e.slice(0, 300)); return NextResponse.json({ error: res.status === 429 ? 'The AI service is busy. Try again in a moment.' : 'The AI service returned an error. Your usage was not counted.' }, { status: 502 }); }
    const j = await res.json(); const text = j?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join('') ?? '';
    out = auraOut.parse(JSON.parse(text));
  } catch (e: any) {
    console.error('aura failure', e?.message);
    return NextResponse.json({ error: 'Aura could not produce a valid answer. Your usage was not counted. Try rephrasing.' }, { status: 502 });
  }

  let proposal: any = null; let note = '';
  if (out.proposal) { const v = validateProposal(out.proposal, chart.data ?? [], t); if ('proposal' in v) proposal = v.proposal; else note = `\n\n(Aura’s draft entry was discarded because it was invalid: ${v.error}.)`; }
  const answer = out.answer + note;
  await sb.from('aura_messages').insert([{ org_id: orgId, user_id: user.id, role: 'user', content: parsed.data.message }, { org_id: orgId, user_id: user.id, role: 'assistant', content: answer, proposal }]);
  await sb.from('usage_events').insert({ org_id: orgId, user_id: user.id, kind: 'aura', units: 1 });
  return NextResponse.json({ answer, proposal, used: used + 1, limit: limits.aura });
}

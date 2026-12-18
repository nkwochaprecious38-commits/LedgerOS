import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
const schema = z.object({ kind: z.string().max(30), name: z.string().min(1).max(120), email: z.string().email().max(200), company: z.string().max(160).optional(), size: z.string().max(20).optional(), message: z.string().max(4000).optional() });
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Please check the form and try again.' }, { status: 400 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.json({ error: 'Lead capture is not configured.' }, { status: 503 });
  const sb = createClient(url, key, { auth: { persistSession: false }, db: { schema: 'ledgeros' } });
  const { error } = await sb.from('leads').insert({ ...parsed.data, company: parsed.data.company || null, size: parsed.data.size || null, message: parsed.data.message || null });
  if (error) { console.error('lead insert failed', error.message); return NextResponse.json({ error: 'We could not save your request. Please email us instead.' }, { status: 502 }); }
  return NextResponse.json({ ok: true });
}

import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { plans } from '@/content/site';

export const runtime = 'nodejs';

/** Verifies Stripe's signature (HMAC-SHA256 over `${timestamp}.${rawBody}`) without needing the Stripe SDK. */
function verify(raw: string, header: string | null, secret: string, toleranceSec = 300) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(',').map((p) => { const i = p.indexOf('='); return [p.slice(0, i), p.slice(i + 1)]; }));
  const t = Number(parts['t']); if (!t || Math.abs(Date.now() / 1000 - t) > toleranceSec) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${parts['t']}.${raw}`).digest('hex');
  return header.split(',').filter((p) => p.startsWith('v1=')).some((p) => { const sig = p.slice(3); return sig.length === expected.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected)); });
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get('stripe-signature'), secret)) return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  const event = JSON.parse(raw); const o = event.data?.object ?? {}; const db = supabaseAdmin();

  try {
    if (event.type === 'checkout.session.completed') {
      const org = o.client_reference_id as string | undefined;
      if (!org || !/^[0-9a-f-]{36}$/i.test(org)) return NextResponse.json({ ok: true, ignored: 'no organisation reference' });
      if (o.payment_status !== 'paid' && o.payment_status !== 'no_payment_required') return NextResponse.json({ ok: true, ignored: 'not paid' });
      const plan = plans.find((p) => p.price * 100 === o.amount_total);
      if (!plan) { await db.from('notifications').insert({ org_id: org, title: 'Payment received, plan pending', body: 'We received a payment but could not match it to a plan automatically. An administrator will activate it shortly.' }); return NextResponse.json({ ok: true, ignored: 'unknown amount' }); }
      const { error } = await db.from('subscriptions').update({ plan: plan.id, status: 'active', stripe_customer: o.customer ?? null, stripe_subscription: o.subscription ?? null, stripe_session: o.id, activated_by: 'stripe', updated_at: new Date().toISOString() }).eq('org_id', org);
      if (error) throw error;
      await db.from('notifications').insert({ org_id: org, title: `${plan.name} plan activated`, body: 'Thanks! Your payment was confirmed by Stripe and your plan is now active.' });
    } else if (event.type === 'customer.subscription.deleted' && o.customer) {
      await db.from('subscriptions').update({ status: 'canceled', updated_at: new Date().toISOString() }).eq('stripe_customer', o.customer);
    } else if (event.type === 'invoice.payment_failed' && o.customer) {
      await db.from('subscriptions').update({ status: 'past_due', updated_at: new Date().toISOString() }).eq('stripe_customer', o.customer);
    } else if (event.type === 'invoice.paid' && o.customer) {
      await db.from('subscriptions').update({ status: 'active', updated_at: new Date().toISOString() }).eq('stripe_customer', o.customer).in('status', ['past_due']);
    }
  } catch (e: any) { console.error('stripe webhook error', e?.message); return NextResponse.json({ error: 'Processing failed' }, { status: 500 }); }
  return NextResponse.json({ received: true });
}

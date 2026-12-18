import type { Metadata } from 'next';
import { getCtx } from '@/lib/app';
import { plans } from '@/content/site';
import { Title, Panel, Flash, Badge } from '@/components/app/bits';
import { Check2 } from '@/components/ui';
export const metadata: Metadata = { title: 'Billing' };
export default async function Billing({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const { org, user, sub, limits, auraUsed } = await getCtx();
  const pct = Math.min(100, Math.round((auraUsed / limits.aura) * 100));
  const active = sub?.status === 'active';
  const link = (base: string) => { if (!base) return ''; const u = new URL(base); u.searchParams.set('client_reference_id', org.id); if (user.email) u.searchParams.set('prefilled_email', user.email); return u.toString(); };
  return (
    <>
      <Title title="Billing" sub="Plans are activated only after Stripe confirms your payment." />
      <Flash sp={sp} />
      {sp.paid && <p role="status" className="mb-5 rounded-xl border border-amber-300 bg-amber-100 p-4 text-[14px]">Thanks! We are waiting for Stripe to confirm your payment. This page updates automatically once it does; refresh in a minute. A redirect alone does not activate a plan.</p>}
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Current plan"><div className="text-3xl font-semibold">{limits.name}</div><div className="mt-2"><Badge tone={active ? 'green' : sub?.status === 'past_due' ? 'red' : 'amber'}>{sub?.status ?? 'trialing'}</Badge></div>
          {sub?.activated_by && <p className="mt-3 text-[12px] text-ink-500">Activated via {sub.activated_by.startsWith('admin') ? 'administrator' : 'Stripe'}</p>}</Panel>
        <Panel title="Aura AI usage this month"><div className="text-3xl font-semibold">{auraUsed}<span className="text-lg font-normal text-ink-500"> / {limits.aura}</span></div><div className="mt-3 h-2 rounded bg-beige-200"><div className={`h-2 rounded ${pct > 85 ? 'bg-red-500' : 'bg-purple-500'}`} style={{ width: `${pct}%` }} /></div><p className="mt-2 text-[12px] text-ink-500">Resets on the 1st of each month (UTC).</p></Panel>
        <Panel title="Plan limits"><ul className="space-y-1 text-[14px]"><li>Organisations: <b>{limits.orgs}</b></li><li>Seats: <b>{limits.seats}</b></li><li>Document storage: <b>{limits.documents ? 'Included' : 'Not included'}</b></li></ul></Panel>
      </div>
      <h2 className="mb-4 mt-10 text-xl font-semibold">Choose a plan</h2>
      <div className="grid gap-5 md:grid-cols-3">{plans.map((p) => { const current = active && sub?.plan === p.id; const href = link(p.link); return (
        <div key={p.id} className={`flex flex-col rounded-2xl border p-6 ${p.popular ? 'border-purple-500 ring-2 ring-purple-500/20' : 'border-line'} bg-white`}>
          <div className="flex items-center justify-between"><h3 className="text-lg font-semibold">{p.name}</h3>{p.popular && <Badge tone="purple">Most popular</Badge>}</div>
          <div className="mt-3"><span className="display text-4xl">${p.price}</span><span className="text-[13px] text-ink-500"> / month</span></div>
          <ul className="mt-5 flex-1 space-y-2.5">{p.features.map((f) => <Check2 key={f}>{f}</Check2>)}</ul>
          {current ? <div className="btn-outline mt-6 cursor-default !text-green-800">Current plan</div> : href ? <a href={href} className="btn-purple mt-6">{active ? 'Switch to' : 'Upgrade to'} {p.name}</a> : <div className="btn-outline mt-6 cursor-not-allowed opacity-60">Payment link not configured</div>}
        </div>); })}</div>
      <p className="mt-6 text-[13px] text-ink-500">You will be taken to Stripe Checkout. Use the same email as your account. To cancel or change plans, use the link in your Stripe receipt or contact support.</p>
    </>
  );
}

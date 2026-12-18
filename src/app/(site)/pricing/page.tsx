import type { Metadata } from 'next';
import Link from 'next/link';
import { plans } from '@/content/site';
import { Check2, Faq, CtaBlock } from '@/components/ui';
export const metadata: Metadata = { title: 'Pricing' };
export default function Pricing() {
  return (<>
    <section className="bg-beige-200"><div className="wrap pb-16 pt-14 text-center"><h1 className="h1">Simple pricing for serious books</h1><p className="mx-auto mt-5 max-w-xl text-[17px] text-ink-700">Start with a free trial workspace. Upgrade when you are ready. Billed monthly, cancel any time.</p></div></section>
    <section className="wrap -mt-8 pb-16"><div className="grid gap-5 md:grid-cols-3">
      {plans.map((p) => (<div key={p.id} className={`flex flex-col rounded-3xl p-8 ${p.popular ? 'bg-purple-500 text-white' : 'border border-line bg-white'}`}>
        <div className="flex items-center justify-between"><h2 className="text-xl font-semibold">{p.name}</h2>{p.popular && <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px]">Most popular</span>}</div>
        <p className={`mt-2 text-[14px] ${p.popular ? 'text-white/85' : 'text-ink-600'}`}>{p.blurb}</p>
        <div className="mt-6"><span className="display text-5xl">${p.price}</span><span className="ml-1 text-[14px] opacity-80">/ month</span></div>
        <Link href={`/signup?plan=${p.id}`} className={`${p.popular ? 'btn-white' : 'btn-black'} mt-6`}>Start free trial</Link>
        <ul className={`mt-8 space-y-3 ${p.popular ? '[&_svg]:!text-green-300' : ''}`}>{p.features.map((f) => <Check2 key={f}>{f}</Check2>)}</ul>
      </div>))}</div>
      <p className="mt-6 text-center text-[13px] text-ink-500">Paid plans are activated after Stripe confirms your payment. Prices in USD.</p></section>
    <Faq title="Pricing FAQs" items={[{ q: 'How does the trial work?', a: 'Create an account and you get a workspace with sample data and a small allowance of Aura AI requests.' }, { q: 'How do I upgrade?', a: 'Open Billing inside the app and choose a plan. You will pay through Stripe; your plan activates once Stripe confirms the payment.' }, { q: 'Can I cancel?', a: 'Yes, manage or cancel your subscription any time from the Stripe receipt or by contacting support.' }]} />
    <CtaBlock /></>);
}

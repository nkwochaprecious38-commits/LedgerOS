import type { Metadata } from 'next';
import { CtaBlock, SectionHead } from '@/components/ui';
export const metadata: Metadata = { title: 'Customer success' };
export default function CS() {
  const s = [['Onboarding', 'Your workspace is seeded with a chart of accounts and close checklist; import your data by CSV.'], ['Guidance', 'Help-center articles walk through every workflow.'], ['Support', 'Email support on every plan, prioritised on Growth and Scale.']];
  return (<><section className="bg-beige-200"><div className="wrap py-16"><h1 className="h1">A team built to get you there</h1></div></section><section className="wrap py-16"><SectionHead title="How we help" /><div className="mt-12 grid gap-6 md:grid-cols-3">{s.map(([t, b]) => <div key={t} className="rounded-3xl bg-beige-50 p-7"><h3 className="text-xl font-semibold">{t}</h3><p className="mt-3 text-ink-600">{b}</p></div>)}</div></section><CtaBlock /></>);
}

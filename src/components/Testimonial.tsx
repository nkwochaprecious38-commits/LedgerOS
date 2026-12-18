import Link from 'next/link';
import { Paint } from './ui';
import { scenarios } from '@/content/site';
export function ScenarioCard({ index = 0 }: { index?: number }) {
  const s = scenarios[index % scenarios.length];
  return (
    <section className="wrap py-16">
      <h2 className="h2 mb-10">How teams could use it</h2>
      <Link href={`/customers/case-studies/${s.slug}`} className="grid overflow-hidden rounded-3xl bg-beige-200 md:grid-cols-[1.2fr_1fr]">
        <div className="p-8 md:p-10"><div className="font-semibold">{s.company}</div><div className="mt-1 text-[12px] text-ink-500">Illustrative scenario &middot; not a real customer</div><div className="my-4 text-5xl leading-none text-purple-500">“</div><p className="text-2xl font-semibold leading-9">{s.quote}</p><div className="mt-10 text-[14px]">{s.role} <span className="ml-4 font-medium underline">Read the scenario &rarr;</span></div></div>
        <Paint color={s.paint} className="min-h-64"><div className="grid h-full place-items-center p-6 text-center text-white"><div><div className="display text-5xl">{s.metric}</div><div className="mt-2 text-sm">{s.metricLabel}</div></div></div></Paint>
      </Link>
    </section>
  );
}

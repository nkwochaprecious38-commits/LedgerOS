import { notFound } from 'next/navigation';
import { scenarios, scenarioBySlug } from '@/content/site';
import { Paint, CtaBlock } from '@/components/ui';
export const generateStaticParams = () => scenarios.map((s) => ({ slug: s.slug }));
export default async function Scenario({ params }: { params: Promise<{ slug: string }> }) {
  const s = scenarioBySlug((await params).slug); if (!s) notFound();
  return (<>
    <section className="bg-beige-200"><div className="wrap grid gap-10 py-16 md:grid-cols-2"><div><div className="eyebrow">Illustrative scenario</div><h1 className="h1 mt-3 !text-[clamp(2rem,4vw,3.2rem)]">{s.title}</h1></div><Paint color={s.paint} className="rounded-3xl"><div className="grid h-64 place-items-center text-center text-white"><div><div className="display text-6xl">{s.metric}</div><div className="mt-2">{s.metricLabel}</div></div></div></Paint></div></section>
    <article className="wrap max-w-3xl py-16 text-[17px] leading-8"><p className="mb-6 rounded-xl bg-amber-100 p-4 text-[14px]">This is a fictional example created to illustrate the product. {s.company} is not a real customer and figures are modelled, not measured.</p>
      <blockquote className="mb-8 text-2xl font-semibold leading-9">“{s.quote}” <span className="block text-base font-normal text-ink-500">{s.role}, {s.company}</span></blockquote>{s.body.map((b, i) => <p key={i} className="mb-5 text-ink-700">{b}</p>)}</article>
    <CtaBlock /></>);
}

import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { solutions, solutionBySlug } from '@/content/solutions';
import { PageHero, Benefits, Faq, CtaBlock, Paint, SectionHead } from '@/components/ui';
import { DashboardMock } from '@/components/visuals';
import { ScenarioCard } from '@/components/Testimonial';

export const generateStaticParams = () => solutions.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = solutionBySlug((await params).slug); return s ? { title: `${s.name} solutions`, description: s.sub } : {};
}
export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = solutionBySlug((await params).slug); if (!s) notFound();
  return (
    <>
      <PageHero eyebrow={s.kind === 'role' ? `For ${s.name}` : s.name} title={s.h1} sub={s.sub} art={<Paint color={s.paint} className="rounded-3xl"><div className="p-6 md:p-10"><DashboardMock compact /></div></Paint>} />
      <Benefits items={s.benefits} color={s.paint} />
      <section className="wrap py-10"><div className="divide-y divide-line border-y border-line">
        {s.rows.map((r, i) => (
          <div key={r.label} className="grid items-center gap-8 py-10 md:grid-cols-2">
            <div className={i % 2 ? 'md:order-2' : ''}><span className="pill">{r.label}</span><h3 className="h3 mt-5 !text-[clamp(1.5rem,2.4vw,2.1rem)]">{r.title}</h3><p className="mt-4 max-w-md text-[15px] leading-6 text-ink-600">{r.body}</p></div>
            <Paint color={s.paint} className="rounded-3xl"><div className="p-5"><DashboardMock compact /></div></Paint>
          </div>))}
      </div></section>
      <ScenarioCard index={solutions.indexOf(s)} />
      <section className="wrap py-16"><SectionHead title={`Signs you’ve outgrown your current setup`} />
        <div className="mt-12 grid gap-8 md:grid-cols-3">{s.signs.map((x) => <div key={x.title}><h3 className="text-[17px] font-semibold">{x.title}</h3><p className="mt-2 text-[15px] leading-6 text-ink-600">{x.body}</p></div>)}</div></section>
      <Faq items={s.faqs} />
      <section className="wrap pb-6"><h2 className="h3 mb-6">More solutions</h2><div className="flex flex-wrap gap-2">{solutions.filter((x) => x.slug !== s.slug).map((x) => <Link key={x.slug} href={`/solutions/${x.slug}`} className="btn-outline !py-2">{x.name}</Link>)}</div></section>
      <CtaBlock />
    </>
  );
}

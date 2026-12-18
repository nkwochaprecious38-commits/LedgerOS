import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { compares, compareBySlug } from '@/content/compare';
import { PageHero, Faq, CtaBlock, Paint, SectionHead } from '@/components/ui';
import { Check } from 'lucide-react';

export const generateStaticParams = () => compares.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = compareBySlug((await params).slug); return c ? { title: `LedgerOS vs. ${c.name}` } : {};
}
export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = compareBySlug((await params).slug); if (!c) notFound();
  const stats: [string, string][] = [['Minutes', 'to a seeded workspace'], ['3', 'transparent monthly plans'], ['100%', 'balanced entries, DB-enforced'], ['CSV', 'bulk import for every object']];
  return (
    <>
      <PageHero eyebrow="Compare" title={`LedgerOS vs. ${c.name}`} sub={c.blurb}
        art={<Paint color="purple" className="rounded-3xl"><div className="grid grid-cols-2 gap-3 p-6">{stats.map(([n, l]) => <div key={l} className="rounded-xl bg-white p-4"><div className="display text-2xl">{n}</div><div className="mt-1 text-[12px] text-ink-600">{l}</div></div>)}</div></Paint>} />
      <section className="wrap py-16">
        <SectionHead eyebrow="Compare" title="How they compare" sub={`Statements about ${c.name} are general and may vary by edition. Always confirm current capabilities with the vendor.`} />
        <div className="mt-12 overflow-x-auto"><table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
          <thead><tr><th className="w-1/4" /><th className="rounded-t-2xl bg-purple-500 p-4 text-white">LedgerOS</th><th className="p-4">{c.name}</th></tr></thead>
          <tbody>{c.rows.map(([k, a, b]) => <tr key={k} className="border-b border-line"><td className="py-4 pr-4 font-semibold">{k}</td><td className="bg-purple-100/50 p-4"><span className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-green-800" />{a}</span></td><td className="p-4 text-ink-700">{b}</td></tr>)}</tbody>
        </table></div>
      </section>
      <section className="wrap py-6"><div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-green-500 p-8 md:flex-row md:items-center"><div><div className="text-2xl font-semibold">Move forward with confidence.</div><p className="mt-2">Run a real month of your data through a free trial before you decide.</p></div><a href="/signup" className="btn-black">Start free trial</a></div></section>
      <section className="wrap py-16"><SectionHead title={`Signs you’ve outgrown ${c.name}`} /><div className="mt-12 grid gap-8 md:grid-cols-3">{c.signs.map((x) => <div key={x.title}><h3 className="text-[17px] font-semibold">{x.title}</h3><p className="mt-2 text-[15px] leading-6 text-ink-600">{x.body}</p></div>)}</div></section>
      <Faq items={[{ q: `Can I import data from ${c.name}?`, a: 'Export your chart of accounts, customers, vendors and open items as CSV and bulk-import them into LedgerOS.' }, { q: 'Is there a trial?', a: 'Yes. A new workspace includes sample data and a small allowance of Aura AI requests.' }]} />
      <CtaBlock />
    </>
  );
}

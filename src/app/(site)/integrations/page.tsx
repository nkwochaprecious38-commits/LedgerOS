import Link from 'next/link';
import type { Metadata } from 'next';
import { integrations, integrationCategories } from '@/content/integrations';
import { PageHero, CtaBlock } from '@/components/ui';
import { IntegrationOrbit } from '@/components/visuals';
import { Paint } from '@/components/ui';
export const metadata: Metadata = { title: 'Integrations' };
export default async function Integrations({ searchParams }: { searchParams: Promise<{ q?: string; c?: string }> }) {
  const { q = '', c = '' } = await searchParams;
  const list = integrations.filter((i) => (!q || i.name.toLowerCase().includes(q.toLowerCase())) && (!c || i.category === c));
  return (
    <>
      <PageHero eyebrow="Integrations" title="Integrations built for reliability." sub="Live today: CSV import, document storage and Gemini-powered Aura. Everything else below is on the connector roadmap and labelled as such." art={<Paint color="purple" className="rounded-3xl"><div className="p-6"><IntegrationOrbit /></div></Paint>} />
      <section className="wrap py-12">
        <form className="mb-8 flex flex-col gap-3 md:flex-row">
          <input name="q" defaultValue={q} placeholder="Search for a tool" className="field md:max-w-md" />
          <select name="c" defaultValue={c} className="field md:max-w-xs"><option value="">All categories</option>{integrationCategories.map((x) => <option key={x}>{x}</option>)}</select>
          <button className="btn-black">Filter</button>
        </form>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((i) => (
            <Link key={i.slug} href={`/integrations/${i.slug}`} className="rounded-2xl bg-beige-50 p-5 transition hover:bg-beige-200">
              <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl font-bold text-white" style={{ background: i.color }}>{i.name[0]}</span><span className="font-semibold">{i.name}</span><span className={`ml-auto rounded px-1.5 py-0.5 text-[10px] ${i.status === 'Live' ? 'bg-green-100 text-green-800' : 'bg-beige-300 text-ink-700'}`}>{i.status}</span></div>
              <div className="mt-1 text-[11px] text-ink-500">{i.category}</div>
              <p className="mt-3 text-[13px] leading-5 text-ink-600">{i.blurb}</p>
            </Link>))}
          {!list.length && <p className="col-span-full text-ink-600">No integrations match your filter.</p>}
        </div>
      </section>
      <CtaBlock />
    </>
  );
}

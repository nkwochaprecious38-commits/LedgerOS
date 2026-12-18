import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { products, productBySlug } from '@/content/products';
import { PageHero, Benefits, Faq, CtaBlock, Paint, IconTile, Arrow } from '@/components/ui';
import { DashboardMock, AuraReasoning, IntegrationOrbit } from '@/components/visuals';
import { ScenarioCard } from '@/components/Testimonial';

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = productBySlug((await params).slug); return p ? { title: p.name, description: p.sub } : {};
}
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = productBySlug((await params).slug); if (!p) notFound();
  const idx = products.indexOf(p);
  const art = <Paint color={p.paint} className="rounded-3xl"><div className="p-5 md:p-8"><DashboardMock compact /></div></Paint>;
  const more = products.filter((x) => x.slug !== p.slug).slice(idx % 4, (idx % 4) + 4);
  return (
    <>
      <PageHero eyebrow={p.name} title={p.h1} sub={p.sub} art={art}>{p.slug === 'aura-ai' && <Link href="/public-demo" className="btn-ghost">See it in action</Link>}</PageHero>
      <Benefits items={p.benefits} color={p.paint} />
      <section className="wrap py-16">
        <div className="mx-auto max-w-3xl text-center"><h2 className="h2">{p.sectionTitle}</h2><p className="mt-4 text-[17px] text-ink-700">{p.sectionSub}</p></div>
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-2">
          <div className="space-y-2">{p.features.map((f, i) => (
            <div key={f.title} className={`rounded-2xl p-5 ${i === 0 ? 'bg-beige-200' : 'border border-transparent'}`}>
              <div className="flex items-center gap-3"><IconTile name={p.icon} color={p.paint} /><h3 className="text-[18px] font-semibold">{f.title}</h3></div>
              <p className="mt-3 text-[15px] leading-6 text-ink-600">{f.body}</p>
            </div>))}
          </div>
          <div className="rounded-3xl bg-beige-200 p-4 md:p-6">{p.slug === 'aura-ai' ? <AuraReasoning /> : p.group === 'Platform' ? <IntegrationOrbit /> : <DashboardMock />}</div>
        </div>
      </section>
      <ScenarioCard index={idx} />
      <Faq items={p.faqs} />
      <section className="wrap pb-10"><h2 className="h2 mb-8">Explore more LedgerOS features</h2>
        <div className="grid gap-4 md:grid-cols-4">{more.map((m) => (
          <Link key={m.slug} href={`/product/${m.slug}`} className="group"><Paint color={m.paint} className="rounded-3xl"><div className="flex h-56 items-end p-3"><div className="w-full rounded-2xl bg-white p-4"><IconTile name={m.icon} color={m.paint} /><div className="mt-4 text-[14px] font-semibold">{m.name}</div><div className="mt-3 flex items-center justify-between text-[12px] text-ink-600"><span>{m.tag}</span><Arrow /></div></div></div></Paint></Link>))}
        </div>
      </section>
      <CtaBlock />
    </>
  );
}

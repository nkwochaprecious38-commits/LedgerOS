import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { integrations, integrationBySlug } from '@/content/integrations';
import { PageHero, SectionHead, CtaBlock, Faq } from '@/components/ui';
export const generateStaticParams = () => integrations.map((i) => ({ slug: i.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const i = integrationBySlug((await params).slug); return i ? { title: `${i.name} integration` } : {}; }
export default async function IntegrationPage({ params }: { params: Promise<{ slug: string }> }) {
  const i = integrationBySlug((await params).slug); if (!i) notFound();
  const live = i.status === 'Live';
  return (
    <>
      <PageHero eyebrow={`${i.category} · ${i.status}`} title={`LedgerOS + ${i.name}`} sub={i.blurb} art={<div className="grid place-items-center rounded-3xl bg-white p-12"><div className="flex items-center gap-6"><span className="grid h-24 w-24 place-items-center rounded-3xl text-4xl font-bold text-white" style={{ background: i.color }}>{i.name[0]}</span><span className="text-2xl">⇄</span><img src="/brand/logo-mark.png" alt="" className="h-24" /></div></div>} />
      <section className="wrap py-16"><SectionHead eyebrow="How it works" title={live ? 'Available now' : 'On the connector roadmap'} sub={live ? 'This capability is implemented and usable from your workspace today.' : 'This connector is not yet available. Tell us you need it and we will notify you when it ships. Meanwhile you can export from the tool as CSV and bulk-import into LedgerOS.'} />
        <div className="mt-12 grid gap-8 md:grid-cols-3">{[['01', 'Connect', `Authorise ${i.name} (or export a file) from the Integrations page in your workspace.`], ['02', 'Map', 'Choose how its records map to your chart of accounts.'], ['03', 'Post', 'Balanced entries land in the ledger for review.']].map(([n, t, b]) => <div key={n} className="border-t border-line pt-5"><div className="display text-3xl text-purple-500">{n}</div><h3 className="mt-3 font-semibold">{t}</h3><p className="mt-2 text-[15px] text-ink-600">{b}</p></div>)}</div>
        <div className="mt-12 text-center"><Link href={live ? '/signup' : `/app/integrations?want=${i.slug}`} className="btn-purple">{live ? 'Start free trial' : 'Request this connector'}</Link></div></section>
      <Faq items={[{ q: `Is ${i.name} supported today?`, a: live ? 'Yes.' : 'Not yet. It is on the roadmap and clearly marked as such. CSV import is available as a workaround.' }]} />
      <CtaBlock />
    </>
  );
}

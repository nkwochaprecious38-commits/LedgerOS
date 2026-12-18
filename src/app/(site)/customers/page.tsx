import Link from 'next/link';
import type { Metadata } from 'next';
import { scenarios } from '@/content/site';
import { Paint, CtaBlock, SectionHead, Arrow } from '@/components/ui';
import { StatsBand } from '@/components/visuals';
export const metadata: Metadata = { title: 'Customers' };
export default function Customers() {
  return (
    <>
      <section className="bg-beige-200"><div className="wrap pb-16 pt-14"><h1 className="h1">Customer stories</h1><p className="mt-5 max-w-2xl text-ink-700">LedgerOS is new, so we do not publish customer testimonials we do not have. These are clearly labelled illustrative scenarios showing how teams could use the product. Real stories will appear here as customers agree to share them.</p></div></section>
      <StatsBand stats={[['100%', 'Posted entries balanced'], ['4', 'Core ledgers in one workspace'], ['< 1 min', 'To draft an entry with Aura']]} />
      <section className="bg-purple-500 py-20"><div className="wrap"><h2 className="h2 text-center text-white">Illustrative scenarios of accounting transformation</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">{scenarios.map((s) => (
          <Link key={s.slug} href={`/customers/case-studies/${s.slug}`} className="group rounded-3xl bg-purple-950 p-7 text-white"><div className="text-[12px] text-white/70">{s.company} &middot; Illustrative</div><h3 className="mt-4 min-h-24 text-2xl font-medium leading-8">{s.title}</h3><div className="mt-6 flex items-center justify-between"><div className="text-sm">{s.role}</div><Arrow /></div></Link>))}</div></div></section>
      <CtaBlock />
    </>
  );
}

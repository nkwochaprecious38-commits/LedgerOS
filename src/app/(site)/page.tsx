import Link from 'next/link';
import { Carousel, AuraTabs } from '@/components/Interactive';
import { DashboardMock, LogoStrip, StatsBand, IntegrationOrbit, WordStrip } from '@/components/visuals';
import { Paint, Arrow, IconTile } from '@/components/ui';
import { products } from '@/content/products';
import { solutions } from '@/content/solutions';
import { scenarios } from '@/content/site';
import { ShieldCheck } from 'lucide-react';

const segments = solutions.filter((s) => s.kind === 'industry').slice(0, 10);
const cards = [
  { t: 'A live GL with the rigor CPAs expect', b: 'A double-entry ledger where every posted entry must balance, enforced in the database itself.', href: '/product/continuous-close-ledger', paint: 'purple' as const },
  { t: 'Continuous close for month-end certainty', b: 'Checklists and reconciliations run through the month so the close is a review, not a scramble.', href: '/product/bank-reconciliation', paint: 'green' as const },
  { t: 'Every entry coded to post correctly', b: 'Invoices, bills and payments create their own balanced entries against the right accounts.', href: '/product/accounts-receivable', paint: 'cyan' as const },
  { t: 'Investor metrics generated on the go', b: 'Revenue, cash, receivables and payables update the moment the ledger does.', href: '/product/saas-reporting', paint: 'amber' as const },
];

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className="mt-2 bg-beige-200 pb-24 pt-14 md:pt-16">
        <div className="wrap text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] shadow-sm"><ShieldCheck size={16} className="text-green-800" /> Row Level Security on every table</span>
          <p className="mt-10 text-[clamp(1.5rem,3vw,2.2rem)] font-medium">The home of the</p>
          <h1 className="display mt-2 text-[clamp(2.2rem,6.7vw,6.4rem)] leading-[.95]">CONTINUOUS CLOSE</h1>
          <p className="mx-auto mt-8 max-w-2xl text-[clamp(1.1rem,2vw,1.5rem)] leading-8">Finance teams use LedgerOS to close faster, report in real time and move their business forward.</p>
          <Link href="/talk-to-sales" className="btn-purple mt-8 !px-7 !py-3.5">Request a demo</Link>
        </div>
        <div className="wrap relative mt-16">
          <div className="rounded-[28px] bg-beige-300/50 p-3 md:p-4"><div className="rounded-[20px] bg-beige-50 p-3 md:p-6"><DashboardMock /></div></div>
          <div className="absolute inset-x-0 top-[26%] hidden border-y border-black bg-white md:block"><WordStrip /></div>
        </div>
      </section>

      {/* 2. Built for */}
      <section className="wrap py-20">
        <h2 className="h2 max-w-2xl">Finance teams of every shape run their books on LedgerOS.</h2>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-5">
          {segments.map((s) => <Link key={s.slug} href={`/solutions/${s.slug}`} className="group grid h-28 place-items-center rounded-2xl border border-line px-3 text-center font-display text-lg transition hover:border-purple-500 hover:bg-beige-50 md:h-44" style={{ fontStretch: '115%', fontWeight: 700 }}>{s.name}</Link>)}
          <div className="col-span-2 grid h-24 place-items-center rounded-2xl border border-line text-[15px] text-ink-600 md:col-span-5">Backed by 40+ catalogued integrations and a growing connector roadmap</div>
        </div>
      </section>

      {/* 3. Less time closing */}
      <section className="wrap py-20">
        <h2 className="h2 text-center">Less time closing.<br />More time building.</h2>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {cards.map((c, i) => (
            <div key={c.t} className="card group grid overflow-hidden sm:grid-cols-[1fr_.9fr]">
              <div className="flex flex-col justify-between p-7"><div><h3 className="text-[22px] font-medium leading-7">{c.t}</h3><p className="mt-4 text-[15px] leading-6 text-ink-600">{c.b}</p></div>{c.href && <Link href={c.href} className="group mt-6 inline-flex items-center gap-2 text-[15px] font-medium">Learn more <Arrow /></Link>}</div>
              <Paint color={c.paint} className="min-h-48"><div className="p-4"><DashboardMock compact /></div></Paint>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Aura */}
      <AuraTabs />

      {/* 5. Integrations */}
      <section className="py-24">
        <div className="wrap text-center">
          <h2 className="h2 mx-auto max-w-4xl">Every tool you need connects natively, intelligently, and reliably.</h2>
          <p className="mx-auto mt-5 max-w-xl text-[17px]">Entries post correctly, coded to the right account, and your data stays in sync without manual cleanup or reconciliation.</p>
        </div>
        <div className="my-14"><LogoStrip /></div>
        <div className="grid place-items-center md:hidden"><IntegrationOrbit /></div>
        <div className="text-center"><Link href="/integrations" className="btn-black">See all integrations</Link></div>
      </section>

      {/* 6. Stats */}
      <StatsBand stats={[['100%', 'Posted entries balanced, enforced by the database'], ['4', 'Core ledgers: GL, AR, AP and bank'], ['40+', 'Integrations catalogued, CSV import live today']]} />

      {/* 7. Scenarios */}
      <Carousel title="See how finance teams could run on LedgerOS" cta={<Link href="/customers" className="btn-black">See all scenarios</Link>}>
        {scenarios.map((s) => (
          <Link href={`/customers/case-studies/${s.slug}`} key={s.slug} className="grid min-w-[85%] snap-start overflow-hidden rounded-3xl bg-beige-200 md:min-w-[78%] md:grid-cols-[1.1fr_1fr]">
            <div className="flex flex-col justify-between p-8"><div><div className="font-semibold">{s.company}</div><div className="mt-1 text-[12px] text-ink-500">Illustrative scenario &middot; not a real customer</div><div className="my-4 text-5xl leading-none text-purple-500">“</div><p className="text-[clamp(1.25rem,2vw,1.6rem)] font-semibold leading-8">{s.quote}</p></div><div className="mt-10"><div>{s.role}</div></div></div>
            <Paint color={s.paint} className="min-h-64"><div className="grid h-full place-items-center p-6 text-center text-white"><div><div className="display text-5xl">{s.metric}</div><div className="mt-2 text-sm">{s.metricLabel}</div></div></div></Paint>
          </Link>
        ))}
      </Carousel>

      {/* 8. Modules carousel */}
      <Carousel title="Built by accountants who’ve untangled the close.">
        {products.slice(0, 11).map((p, i) => (
          <Link href={`/product/${p.slug}`} key={p.slug} className="group min-w-[78%] snap-start sm:min-w-[40%] lg:min-w-[30%]">
            <Paint color={p.paint} className="rounded-3xl"><div className="flex h-[320px] items-end p-4"><div className="w-full rounded-2xl bg-white p-5"><IconTile name={p.icon} color={p.paint} /><div className="mt-5 text-[15px] font-semibold">{p.name}</div><div className="mt-6 flex items-center justify-between text-[14px] text-ink-700"><span>{p.tag}</span><Arrow /></div></div></div></Paint>
          </Link>
        ))}
      </Carousel>
    </>
  );
}

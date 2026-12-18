import type { Metadata } from 'next';
import { Paint, CtaBlock, SectionHead } from '@/components/ui';
import { StatsBand } from '@/components/visuals';
import { solutions } from '@/content/solutions';
export const metadata: Metadata = { title: 'About' };
const vals = [['01', 'Accountants in the room', 'Accounting rules are designed first and engineered second.', 'purple'], ['02', 'Every number traceable', 'Each figure links back to the entries that produced it.', 'green'], ['03', 'Agents propose, people approve', 'AI drafts the work; people sign it off.', 'cyan'], ['04', 'Take the month out of month-end', 'We measure ourselves by days removed from the close.', 'amber']] as const;
export default function About() {
  return (<>
    <section className="bg-beige-200"><div className="wrap grid gap-10 pb-20 pt-14 md:grid-cols-2"><div><h1 className="h1">No more reporting 10 days after quarter end</h1><p className="mt-5 text-[17px]">At LedgerOS we want a continuous close to be the default, so businesses can make decisions based on numbers that are current.</p></div><Paint color="purple" className="rounded-3xl"><div className="h-72" /></Paint></div></section>
    <StatsBand stats={[['4', 'Core ledgers in one workspace'], ['100%', 'Balanced posted entries'], ['0', 'Posting by AI without approval']]} />
    <section className="wrap grid gap-10 py-20 md:grid-cols-2"><div><div className="eyebrow">Our story</div><h2 className="h2 mt-3">We rebuilt the ledger around the close.</h2></div><div className="space-y-4 text-[15px] leading-7 text-ink-700"><p>LedgerOS is a young product built around one idea: the books should be ready when the month ends, not assembled afterwards. We started from the ledger itself, enforcing double-entry rules in the database, and built receivables, payables, reconciliation, close tracking and reporting on top.</p><p>AI is part of the product, but a bounded one. Totals are computed in code, proposals are validated, and a person approves everything that posts.</p></div></section>
    <section className="bg-beige-200 py-20"><div className="wrap"><SectionHead eyebrow="How we work" title="Built by people who know a trial balance" />
      <div className="mt-12 grid gap-4 md:grid-cols-4">{vals.map(([n, t, b, c]) => <Paint key={n} color={c} className="rounded-3xl"><div className="flex h-80 items-end p-3"><div className="w-full rounded-2xl bg-white p-5"><div className="display text-3xl">{n}</div><div className="mt-3 font-semibold">{t}</div><p className="mt-1 text-[13px] text-ink-600">{b}</p></div></div></Paint>)}</div></div></section>
    <section className="wrap py-20"><SectionHead eyebrow="Who we serve" title="Teams across industries" /><div className="mt-10 flex flex-wrap justify-center gap-2">{solutions.map((s) => <a key={s.slug} href={`/solutions/${s.slug}`} className="btn-outline !py-2">{s.name}</a>)}</div></section>
    <CtaBlock /></>);
}

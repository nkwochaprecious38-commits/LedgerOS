import type { Metadata } from 'next';
import { CtaBlock, SectionHead, PageHero, Paint } from '@/components/ui';
export const metadata: Metadata = { title: 'Implementation' };
export default function Impl() {
  const steps = [['01', 'Map', 'Review your current chart of accounts and decide what to keep.'], ['02', 'Import', 'Bulk-load accounts, customers, vendors and open items.'], ['03', 'Reconcile', 'Tie opening balances to your last closed period.'], ['04', 'Go live', 'Run your first close on LedgerOS.']];
  return (<><PageHero eyebrow="Implementation" title="A guided path from spreadsheet to ledger" sub="Most teams can import their structure and open balances in a day or two. We provide the template and checklists; partners can help with larger migrations." art={<Paint color="cyan" className="rounded-3xl"><div className="h-64" /></Paint>} />
    <section className="wrap py-16"><SectionHead title="Four steps to go live" /><div className="mt-12 grid gap-6 md:grid-cols-4">{steps.map(([n, t, b]) => <div key={n} className="border-t border-line pt-5"><div className="display text-3xl text-purple-500">{n}</div><h3 className="mt-3 font-semibold">{t}</h3><p className="mt-2 text-[15px] text-ink-600">{b}</p></div>)}</div></section><CtaBlock /></>);
}

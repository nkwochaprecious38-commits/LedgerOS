import type { Metadata } from 'next';
import LeadForm from '@/components/LeadForm';
import { CtaBlock, SectionHead } from '@/components/ui';
export const metadata: Metadata = { title: 'Become a partner' };
export default function Partner() {
  const t = [['accounting', 'Accounting & advisory', 'Firms that implement and support finance systems.'], ['technology', 'Technology', 'Tools that integrate with the ledger.'], ['pe', 'Private equity & VC', 'Investors who want consistent portfolio reporting.']];
  return (<><section className="bg-beige-200"><div className="wrap py-16"><h1 className="h1">Grow with LedgerOS</h1><p className="mt-5 max-w-xl text-[17px]">Partner with us to bring modern finance infrastructure to your clients.</p></div></section>
    <section className="wrap py-16"><SectionHead title="Partnership types" /><div className="mt-10 grid gap-5 md:grid-cols-3">{t.map(([id, h, b]) => <div id={id} key={id} className="rounded-3xl bg-beige-50 p-7"><h3 className="text-xl font-semibold">{h}</h3><p className="mt-3 text-ink-600">{b}</p></div>)}</div></section>
    <section className="wrap max-w-2xl pb-20"><LeadForm kind="partner" cta="Apply to partner" extra /></section><CtaBlock /></>);
}

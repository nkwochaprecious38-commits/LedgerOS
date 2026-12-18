import type { Metadata } from 'next';
import LeadForm from '@/components/LeadForm';
import { CtaBlock, Paint } from '@/components/ui';
export const metadata: Metadata = { title: 'Community' };
export default function Community() {
  return (<><section className="bg-beige-200"><div className="wrap grid gap-10 py-16 md:grid-cols-2"><div><h1 className="h1">A community for people who run the close</h1><p className="mt-5 text-[17px]">Swap checklists, share what works and learn from peers.</p></div><Paint color="purple" className="rounded-3xl"><div className="h-60" /></Paint></div></section>
    <section id="close-club" className="wrap grid gap-10 py-20 md:grid-cols-2"><div><div className="eyebrow">Close Club</div><h2 className="h2 mt-3">Monthly finance-ops meetup</h2><p className="mt-4 text-ink-700">A relaxed monthly session for controllers and finance leads to compare close processes. Join the list for invitations.</p></div><div className="rounded-3xl bg-beige-50 p-8"><LeadForm kind="community" cta="Join the list" /></div></section><CtaBlock /></>);
}

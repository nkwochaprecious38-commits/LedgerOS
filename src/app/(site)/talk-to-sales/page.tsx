import type { Metadata } from 'next';
import LeadForm from '@/components/LeadForm';
import { Paint } from '@/components/ui';
import { Check } from 'lucide-react';
export const metadata: Metadata = { title: 'Talk to sales' };
export default function Demo() {
  return (<section className="bg-beige-200"><div className="wrap grid gap-12 py-16 md:grid-cols-2 md:py-24"><div><h1 className="h1">Talk to our team</h1><p className="mt-5 max-w-md text-[17px] text-ink-700">Tell us about your team and we will walk you through the ledger, close tracking and Aura AI.</p>
    <ul className="mt-8 space-y-3">{['A walkthrough of the ledger and close', 'Sample company with live data', 'Answers on migration and pricing'].map((t) => <li key={t} className="flex gap-2"><Check className="text-green-800" /> {t}</li>)}</ul>
    <Paint color="purple" className="mt-10 hidden rounded-3xl md:block"><div className="h-48" /></Paint></div>
    <div className="rounded-3xl bg-white p-6 md:p-10"><LeadForm kind="sales" extra /></div></div></section>);
}

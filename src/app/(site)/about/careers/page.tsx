import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBlock, Paint } from '@/components/ui';
export const metadata: Metadata = { title: 'Careers' };
export default function Careers() {
  return (<><section className="bg-beige-200"><div className="wrap grid gap-10 py-16 md:grid-cols-2"><div><h1 className="h1">Build the finance stack we wish we had</h1><p className="mt-5 text-[17px]">We hire accountants and engineers in equal measure, and hold the product to the standard of a year-end audit.</p></div><Paint color="green" className="rounded-3xl"><div className="h-64" /></Paint></div></section>
    <section className="wrap py-20"><h2 className="h2">Open roles</h2><div className="mt-8 rounded-3xl border border-line p-10 text-center"><p className="text-[17px]">There are no open roles listed right now.</p><p className="mt-2 text-ink-600">Introduce yourself and we will keep your details on file.</p><Link href="/contact-us" className="btn-black mt-6">Get in touch</Link></div></section><CtaBlock /></>);
}

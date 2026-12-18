import type { Metadata } from 'next';
import Link from 'next/link';
import { DashboardMock } from '@/components/visuals';
import { CtaBlock } from '@/components/ui';
export const metadata: Metadata = { title: 'Public demo' };
export default function PublicDemo() {
  return (<><section className="bg-beige-200"><div className="wrap py-14 text-center"><h1 className="h1">Explore LedgerOS yourself</h1><p className="mx-auto mt-4 max-w-xl text-[17px]">Create a free workspace and it opens pre-loaded with sample customers, vendors, invoices, bills and a close checklist.</p><div className="mt-8 flex justify-center gap-3"><Link href="/signup" className="btn-purple">Open the sample workspace</Link><Link href="/talk-to-sales" className="btn-outline">Book a guided demo</Link></div></div></section>
    <section className="wrap py-16"><DashboardMock /></section><CtaBlock /></>);
}

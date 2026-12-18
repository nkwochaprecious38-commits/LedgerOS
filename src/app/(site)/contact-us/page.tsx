import type { Metadata } from 'next';
import Link from 'next/link';
import LeadForm from '@/components/LeadForm';
export const metadata: Metadata = { title: 'Contact us' };
export default function Contact() {
  return (<><section className="bg-beige-200"><div className="wrap py-14"><h1 className="h1">Contact us</h1>
    <div className="mt-10 grid gap-5 md:grid-cols-2"><div className="rounded-3xl bg-purple-500 p-8 text-white"><h2 className="text-2xl font-semibold">Talk to a member of our sales team.</h2><p className="mt-3 text-sm text-white/90">Interested in learning more about LedgerOS? Chat with our team about your finance workflow.</p><Link href="/talk-to-sales" className="btn-white mt-6">Talk to sales</Link></div>
      <div className="rounded-3xl bg-cyan-300 p-8"><h2 className="text-2xl font-semibold">Have an inquiry or want to say hi?</h2><p className="mt-3 text-sm">For any other inquiry, send us a note below and we will be in touch.</p></div></div></div></section>
    <section className="wrap max-w-2xl py-16"><LeadForm kind="contact" cta="Send message" extra /></section></>);
}

import type { Metadata } from 'next';
import LeadForm from '@/components/LeadForm';
import { CtaBlock } from '@/components/ui';
export const metadata: Metadata = { title: 'Webinars' };
export default function W() { return (<><section className="bg-beige-200"><div className="wrap py-16"><h1 className="h1">Webinars</h1><p className="mt-4 text-[17px]">No sessions are scheduled yet. Leave your email to hear when the first one is announced.</p></div></section><section className="wrap max-w-xl py-16"><LeadForm kind="webinar" cta="Notify me" /></section><CtaBlock /></>); }

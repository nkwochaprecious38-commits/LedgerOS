import type { Metadata } from 'next';
import { CtaBlock } from '@/components/ui';
export const metadata: Metadata = { title: 'Partner library' };
export default function PL() { return (<><section className="bg-beige-200"><div className="wrap py-16"><h1 className="h1">Partner library</h1></div></section><section className="wrap py-16"><div className="rounded-3xl border border-line p-10 text-center text-ink-600">Partner enablement material (decks, checklists and migration guides) will be published here as the partner programme launches.</div></section><CtaBlock /></>); }

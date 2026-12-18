import type { Metadata } from 'next';
import { helpArticles } from '@/content/site';
import { CtaBlock } from '@/components/ui';
export const metadata: Metadata = { title: 'Help center' };
export default function Help() { return (<><section className="bg-beige-200"><div className="wrap py-16"><h1 className="h1">Help center</h1><p className="mt-4 text-[17px]">Guides for every workflow in LedgerOS.</p></div></section><section className="wrap grid gap-6 py-16 md:grid-cols-2 lg:grid-cols-3">{helpArticles.map((g) => <div key={g.cat} className="rounded-3xl border border-line p-7"><h2 className="text-xl font-semibold">{g.cat}</h2><ul className="mt-4 space-y-2.5 text-ink-700">{g.items.map((i) => <li key={i}>&rarr; {i}</li>)}</ul></div>)}</section><CtaBlock /></>); }

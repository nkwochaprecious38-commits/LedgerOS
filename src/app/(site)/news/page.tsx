import Link from 'next/link';
import type { Metadata } from 'next';
import { posts } from '@/content/blog';
import { CtaBlock } from '@/components/ui';
export const metadata: Metadata = { title: 'News' };
export default function News() { const n = posts.filter((p) => p.category === 'Product updates'); return (<><section className="bg-beige-200"><div className="wrap py-16"><h1 className="h1">News</h1></div></section><section className="wrap py-16 space-y-4">{n.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="block rounded-2xl border border-line p-6 hover:bg-beige-50"><div className="eyebrow">{p.date}</div><div className="mt-1 text-xl font-semibold">{p.title}</div><p className="mt-2 text-ink-600">{p.excerpt}</p></Link>)}</section><CtaBlock /></>); }

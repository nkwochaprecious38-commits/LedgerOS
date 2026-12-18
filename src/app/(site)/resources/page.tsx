import Link from 'next/link';
import type { Metadata } from 'next';
import { posts } from '@/content/blog';
import { Paint, CtaBlock } from '@/components/ui';
export const metadata: Metadata = { title: 'Resources' };
export default function Res() {
  const hubs = [['Blog', '/blog', 'Guides and product thinking', 'purple'], ['Help center', '/help-center', 'Step-by-step product help', 'green'], ['Webinars', '/resource/webinars', 'Sessions on close and AI', 'cyan'], ['News', '/news', 'Company announcements', 'amber']] as const;
  return (<><section className="bg-beige-200"><div className="wrap py-16"><h1 className="h1">Resources hub</h1></div></section><section className="wrap grid gap-4 py-16 md:grid-cols-4">{hubs.map(([t, h, b, c]) => <Link key={t} href={h}><Paint color={c} className="rounded-3xl"><div className="flex h-60 items-end p-3"><div className="w-full rounded-2xl bg-white p-4"><div className="font-semibold">{t}</div><div className="text-[13px] text-ink-600">{b}</div></div></div></Paint></Link>)}</section>
    <section className="wrap pb-16"><h2 className="h3 mb-6">Latest from the blog</h2><div className="grid gap-4 md:grid-cols-3">{posts.slice(0, 3).map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="rounded-2xl border border-line p-5 hover:bg-beige-50"><div className="eyebrow">{p.category}</div><div className="mt-2 font-semibold">{p.title}</div></Link>)}</div></section><CtaBlock /></>);
}

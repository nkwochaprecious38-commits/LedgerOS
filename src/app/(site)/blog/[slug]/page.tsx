import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { posts, postBySlug } from '@/content/blog';
import { Paint, CtaBlock } from '@/components/ui';
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const p = postBySlug((await params).slug); return p ? { title: p.title, description: p.excerpt } : {}; }
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const p = postBySlug((await params).slug); if (!p) notFound();
  return (<><section className="bg-beige-200"><div className="wrap max-w-3xl py-14"><Link href="/blog" className="text-[14px] text-ink-600">&larr; Blog</Link><div className="eyebrow mt-6">{p.category}</div><h1 className="h1 mt-3 !text-[clamp(2rem,4.4vw,3.4rem)]">{p.title}</h1><p className="mt-4 text-ink-600">{p.author} &middot; {p.date}</p></div></section>
    <article className="wrap max-w-3xl py-14"><Paint color={p.paint} className="mb-10 rounded-3xl"><div className="h-56" /></Paint>{p.body.map((b, i) => <p key={i} className="mb-6 text-[18px] leading-8 text-ink-700">{b}</p>)}</article><CtaBlock /></>);
}

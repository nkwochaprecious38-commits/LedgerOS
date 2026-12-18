import Link from 'next/link';
import type { Metadata } from 'next';
import { posts } from '@/content/blog';
import { Paint, CtaBlock } from '@/components/ui';
export const metadata: Metadata = { title: 'Blog' };
export default async function Blog({ searchParams }: { searchParams: Promise<{ q?: string; c?: string }> }) {
  const { q = '', c = '' } = await searchParams;
  const cats = [...new Set(posts.map((p) => p.category))];
  const list = posts.filter((p) => (!q || (p.title + p.excerpt).toLowerCase().includes(q.toLowerCase())) && (!c || p.category === c));
  const f = posts[0];
  return (<><section className="bg-beige-200"><div className="wrap grid gap-6 pb-12 pt-14 md:grid-cols-2"><h1 className="h1">Ideas for finance teams building what’s next</h1><p className="self-end text-ink-700">Guides, product thinking and release notes from the LedgerOS team.</p></div></section>
    <section className="wrap -mt-4 py-8"><Link href={`/blog/${f.slug}`}><Paint color={f.paint} className="rounded-3xl"><div className="p-4 md:p-10"><div className="max-w-xl rounded-2xl bg-white p-7"><div className="eyebrow">Featured &middot; {f.category}</div><div className="h3 mt-3 !text-[clamp(1.4rem,2.4vw,2rem)]">{f.title}</div><span className="btn-black mt-6">Read article</span></div></div></Paint></Link></section>
    <section className="wrap py-8"><form className="mb-8 flex flex-col gap-3 md:flex-row"><input name="q" defaultValue={q} placeholder="Search" className="field md:max-w-md" /><select name="c" defaultValue={c} className="field md:max-w-xs"><option value="">All categories</option>{cats.map((x) => <option key={x}>{x}</option>)}</select><button className="btn-black">Filter</button></form>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{list.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`}><Paint color={p.paint} className="rounded-3xl"><div className="flex h-80 items-end p-3"><div className="w-full rounded-2xl bg-white p-4"><div className="text-[11px] text-purple-800">{p.category}</div><div className="mt-2 text-[15px] font-semibold leading-5">{p.title}</div><div className="mt-4 text-[12px] text-ink-500">{p.author} &middot; {p.date}</div></div></div></Paint></Link>)}</div></section><CtaBlock /></>);
}

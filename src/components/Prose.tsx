import { CtaBlock } from './ui';
export function Legal({ title, updated = 'December 2026', sections }: { title: string; updated?: string; sections: [string, string][] }) {
  return (<><section className="bg-beige-200"><div className="wrap py-14"><h1 className="h1">{title}</h1><p className="mt-3 text-[14px] text-ink-500">Last updated {updated}</p></div></section>
    <article className="wrap max-w-3xl py-14"><p className="mb-8 rounded-xl bg-amber-100 p-4 text-[14px]">This is a starter template provided for convenience. It is not legal advice; have qualified counsel review and adapt it before you rely on it.</p>
      {sections.map(([h, b]) => <section key={h} className="mb-8"><h2 className="mb-2 text-xl font-semibold">{h}</h2><p className="leading-7 text-ink-700">{b}</p></section>)}</article><CtaBlock /></>);
}

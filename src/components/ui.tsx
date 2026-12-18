import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Sparkles, Receipt, Wallet, Landmark, DollarSign, Layers, BarChart3, Gauge, ShieldCheck, Globe, Zap, BookOpen, CircleDot, Check } from 'lucide-react';

export const icons: Record<string, any> = { ring: CircleDot, spark: Sparkles, receipt: Receipt, wallet: Wallet, bank: Landmark, dollar: DollarSign, layers: Layers, chart: BarChart3, gauge: Gauge, shield: ShieldCheck, globe: Globe, bolt: Zap, book: BookOpen };
export const IconTile = ({ name, color = 'purple' }: { name: string; color?: 'purple' | 'green' | 'cyan' | 'amber' }) => {
  const I = icons[name] ?? Sparkles;
  const cls = { purple: 'bg-purple-100 text-purple-500', green: 'bg-green-100 text-green-800', cyan: 'bg-cyan-100 text-cyan-700', amber: 'bg-amber-100 text-amber-600' }[color];
  return <span className={`grid h-9 w-9 place-items-center rounded-lg ${cls}`}><I size={18} /></span>;
};
/** Horizontal lockup built from the supplied logo: mark + wordmark. */
export const Logo = ({ h = 34 }: { h?: number }) => (
  <span className="inline-flex items-center" style={{ gap: h * 0.22 }} role="img" aria-label="LedgerOS">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/brand/logo-mark.png" alt="" style={{ height: h }} className="w-auto" />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/brand/logo-word.png" alt="" style={{ height: h * 0.42 }} className="w-auto" />
  </span>
);
export const Arrow = () => <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />;

export const Paint = ({ color = 'purple', className = '', children }: { color?: 'purple' | 'green' | 'cyan' | 'amber'; className?: string; children?: ReactNode }) => (
  <div className={`paint-${color} ${className}`}><div className="relative z-10 h-full">{children}</div></div>
);

export const CtaBlock = ({ title = 'ACCOUNT FOR WHAT\u2019S NEXT', sub = 'See how you can have a faster close, fewer spreadsheets, and real-time data.' }: { title?: string; sub?: string }) => (
  <section className="wrap py-10">
    <div className="rounded-[28px] bg-purple-500 p-6 text-white md:p-12">
      <h2 className="display text-[clamp(2.4rem,7.4vw,6.2rem)] leading-[.92]">{title.split(' ').reduce<string[]>((acc, w, i, a) => { if (i === Math.ceil(a.length / 2)) acc.push('\n'); acc.push(w); return acc; }, []).join(' ').split('\n').map((l, i) => <span key={i} className="block">{l.trim()}</span>)}</h2>
      <p className="mt-8 text-xl">{sub}</p>
      <Link href="/talk-to-sales" className="btn-black mt-8">Request a demo</Link>
    </div>
  </section>
);

export const SectionHead = ({ eyebrow, title, sub, center = true }: { eyebrow?: string; title: string; sub?: string; center?: boolean }) => (
  <div className={`mx-auto max-w-3xl ${center ? 'text-center' : 'text-left'}`}>
    {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
    <h2 className="h2">{title}</h2>
    {sub && <p className="mt-4 text-[17px] text-ink-700">{sub}</p>}
  </div>
);

export const Benefits = ({ items, color = 'purple' }: { items: { title: string; body: string }[]; color?: any }) => (
  <section className="wrap py-16">
    <div className="grid gap-10 md:grid-cols-3">
      {items.map((b, i) => (
        <div key={b.title}>
          <IconTile name={['shield', 'layers', 'gauge'][i % 3]} color={color} />
          <h3 className="mt-6 text-[17px] font-semibold">{b.title}</h3>
          <p className="mt-2 text-[15px] leading-6 text-ink-600">{b.body}</p>
        </div>
      ))}
    </div>
  </section>
);

export const Faq = ({ items, title = 'FAQs' }: { items: { q: string; a: string }[]; title?: string }) => (
  <section className="wrap grid gap-8 py-20 md:grid-cols-[1fr_1.4fr]">
    <h2 className="h2">{title}</h2>
    <div className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer items-center justify-between gap-6 text-[17px] font-medium">{f.q}<svg className="chev h-4 w-4 shrink-0 transition-transform" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 6l5 5 5-5" /></svg></summary>
          <p className="mt-3 max-w-2xl text-[15px] leading-6 text-ink-600">{f.a}</p>
        </details>
      ))}
    </div>
  </section>
);

export const Check2 = ({ children }: { children: ReactNode }) => <li className="flex gap-2.5 text-[15px]"><Check size={18} className="mt-0.5 shrink-0 text-green-800" />{children}</li>;

export const PageHero = ({ eyebrow, title, sub, children, cta = true, art }: { eyebrow?: string; title: string; sub?: string; children?: ReactNode; cta?: boolean; art?: ReactNode }) => (
  <section className="bg-beige-200">
    <div className="wrap grid items-center gap-10 pb-16 pt-14 md:grid-cols-2 md:pb-20 md:pt-20">
      <div>
        {eyebrow && <div className="eyebrow mb-4">{eyebrow}</div>}
        <h1 className="h1">{title}</h1>
        {sub && <p className="mt-6 max-w-xl text-[17px] leading-7 text-ink-700">{sub}</p>}
        {cta && <div className="mt-8 flex flex-wrap gap-3"><Link href="/talk-to-sales" className="btn-purple">Request a demo</Link>{children}</div>}
      </div>
      {art && <div>{art}</div>}
    </div>
  </section>
);

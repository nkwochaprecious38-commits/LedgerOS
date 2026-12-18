'use client';
import Link from 'next/link';
import { useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AuraReasoning } from './visuals';

export function Carousel({ title, children, cta }: { title: string; children: ReactNode; cta?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * (ref.current.clientWidth * 0.7), behavior: 'smooth' });
  return (
    <section className="wrap py-16">
      <div className="mb-8 flex items-end justify-between gap-6">
        <h2 className="h2 max-w-xl">{title}</h2>
        <div className="flex gap-2">{[-1, 1].map((d) => <button key={d} aria-label={d < 0 ? 'Previous' : 'Next'} onClick={() => go(d)} className="grid h-10 w-10 place-items-center rounded-lg border border-line hover:bg-beige-50">{d < 0 ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}</button>)}</div>
      </div>
      <div ref={ref} className="no-scrollbar -mx-6 flex scroll-pl-6 snap-x gap-4 overflow-x-auto px-6">{children}</div>
      {cta && <div className="mt-10 text-center">{cta}</div>}
    </section>
  );
}

const tabs = [
  { k: 'Ask', t: 'Ask your ledger anything.', b: 'Ask about vendors, accounts, balances, or any cut of your data. Get back numbers you can trust, computed from your own books.' },
  { k: 'Find', t: 'Find trends and anomalies instantly.', b: 'Spot movements and outliers across revenue, spend and cash without jumping between reports.' },
  { k: 'Automate', t: 'Draft entries from a sentence.', b: 'Describe a transaction and review a balanced journal entry before it posts. Nothing is posted without a person.' },
  { k: 'Control', t: 'Built with guardrails.', b: 'Deterministic maths, schema validation, usage limits and an audit trail wrap every AI action.' },
];
export function AuraTabs() {
  const [i, setI] = useState(0);
  return (
    <section className="bg-purple-950 text-white">
      <div className="wrap py-20">
        <div className="text-center"><h2 className="h2">Meet Aura AI</h2><p className="mt-3">The assistant that reasons like an accountant</p></div>
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-2">
          <div>
            {tabs.map((t, n) => (
              <button key={t.k} onClick={() => setI(n)} className="block w-full border-t border-white/25 py-6 text-left first:border-t-0">
                <span className={`inline-block rounded-full px-3 py-1 text-[13px] font-semibold ${n === i ? 'bg-purple-300 text-purple-950' : 'bg-purple-500/40 text-white/90'}`}>{t.k}</span>
                <div className={`mt-4 text-2xl transition ${n === i ? 'opacity-100' : 'opacity-60'}`}>{t.t}</div>
                {n === i && <div className="mt-3 max-w-md text-[15px] leading-6 text-white/90">{t.b}<Link href="/product/aura-ai" className="mt-4 block font-medium underline-offset-4 hover:underline">Explore Aura AI</Link></div>}
              </button>
            ))}
          </div>
          <div className="rounded-3xl bg-beige-200 p-3"><AuraReasoning /></div>
        </div>
        <div className="mt-14 text-center"><Link href="/product/aura-ai" className="btn-white">Explore Aura AI</Link></div>
      </div>
    </section>
  );
}

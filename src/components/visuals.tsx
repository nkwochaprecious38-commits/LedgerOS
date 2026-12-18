import Link from 'next/link';
import { integrations } from '@/content/integrations';
import { Logo } from './ui';

/** Recreation of the product "Snapshot / Needs action / Close checklist" screen, used in hero + product art. */
export function DashboardMock({ compact = false }: { compact?: boolean }) {
  const bars = [30, 34, 38, 42, 47, 52, 58, 63, 70, 78, 86, 96];
  return (
    <div className={`rounded-2xl bg-white shadow-sm ${compact ? 'p-3 text-[9px]' : 'p-5 text-[11px] md:p-8'}`}>
      {!compact && (
        <div className="mx-auto mb-5 max-w-xl text-center">
          <div className="text-xl font-semibold md:text-2xl">Rise and reconcile.</div>
          <div className="mt-3 flex items-center gap-2 rounded-full border border-line px-3 py-2 text-left text-ink-500 shadow-sm">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-purple-500 text-[10px] text-white">✦</span> Ask Aura any question or create an entry
          </div>
        </div>
      )}
      <div className={`grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line ${compact ? '' : 'md:grid-cols-4'}`}>
        <div className="col-span-1 bg-white p-3">
          <div className="text-ink-500">DEC REVENUE</div>
          <div className={`${compact ? 'text-base' : 'text-xl md:text-3xl'} font-semibold`}>$134K</div>
          <div className="text-green-800">+$3.9K vs Nov</div>
          <div className="mt-2 flex h-10 items-end gap-0.5">{bars.map((b, i) => <div key={i} style={{ height: `${b}%` }} className="flex-1 rounded-sm bg-green-500" />)}</div>
        </div>
        <div className="bg-white p-3">
          <div className="text-ink-500">CASH BALANCE</div>
          <div className={`${compact ? 'text-base' : 'text-xl md:text-3xl'} font-semibold`}>$297K</div>
          <div className="mx-auto mt-2 grid h-14 w-14 place-items-center rounded-full" style={{ background: 'conic-gradient(#02d170 0 82%, #d8d9ce 82% 94%, #8123ff 94% 100%)' }}><div className="grid h-10 w-10 place-items-center rounded-full bg-white font-semibold">26K</div></div>
        </div>
        {!compact && <><div className="bg-white p-3"><div className="text-ink-500">OUTSTANDING AR</div><div className="text-lg font-semibold md:text-2xl">$73.2K</div><div className="mt-2 h-1.5 rounded bg-beige-200"><div className="h-1.5 w-3/4 rounded bg-purple-500" /></div><div className="mt-3 text-ink-500">OVERDUE</div><div className="text-lg font-semibold">$7.2K</div></div>
        <div className="bg-white p-3"><div className="text-ink-500">OUTSTANDING AP</div><div className="text-lg font-semibold md:text-2xl">$46.2K</div><div className="mt-2 h-1.5 rounded bg-beige-200"><div className="h-1.5 w-2/3 rounded bg-purple-500" /></div><div className="mt-3 text-ink-500">DEC CLOSE</div><div className="text-lg font-semibold">31/36</div></div></>}
      </div>
      {!compact && (
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div><div className="mb-2 text-ink-500">NEEDS ACTION</div>{[['Approvals', 15], ['Cash transactions to reconcile', 26], ['Invoices to be sent', 9], ['Bills to be approved', 7]].map(([l, n]) => <div key={l as string} className="flex items-center justify-between py-1.5"><span>{l}</span><span className="rounded bg-purple-100 px-1.5 text-purple-800">{n}</span></div>)}</div>
          <div><div className="mb-2 text-ink-500">CLOSE CHECKLIST</div><div className="text-2xl font-semibold">86%</div><div className="my-2 h-1.5 rounded bg-beige-200"><div className="h-1.5 w-[86%] rounded bg-green-500" /></div>{['Reconcile bank accounts', 'Review AR aging', 'Accrue payroll'].map((t, i) => <div key={t} className="flex items-center justify-between py-1.5"><span>○ {t}</span><span className="rounded bg-beige-200 px-1.5 text-ink-600">{i ? 'To do' : 'Needs review'}</span></div>)}</div>
          <div><div className="mb-2 text-ink-500">PINNED REPORTS</div>{['Income Statement', 'Balance Sheet', 'Cash Flow Statement', '+ Create custom report'].map((t) => <div key={t} className="border-b border-line py-1.5 last:border-0">{t}</div>)}</div>
        </div>
      )}
    </div>
  );
}

export function AuraReasoning() {
  const Box = ({ k, t, s, c }: { k: string; t: string; s?: string; c?: string }) => (
    <div className="rounded-xl border border-line bg-white p-3 text-[11px] text-black shadow-sm"><div className={`mb-1 text-[10px] font-semibold ${c ?? 'text-purple-500'}`}>✦ {k}</div><div className="font-medium">{t}</div>{s && <div className="text-ink-500">{s}</div>}</div>
  );
  return (
    <div className="rounded-3xl bg-beige-200 p-4 text-black md:p-6">
      <div className="rounded-2xl bg-white p-4 md:p-6">
        <div className="text-[11px] text-ink-500">← Back to Aura</div><div className="mb-4 font-semibold">Reasoning</div>
        <div className="mx-auto max-w-sm"><Box k="INPUT" t="What do we owe Northwind Supply, and how much is past due?" c="text-cyan-700" /></div>
        <div className="mx-auto my-2 h-4 w-px bg-line" />
        <div className="grid gap-3 sm:grid-cols-2"><Box k="AGENT" t="Ran AP aging for the vendor" s="6 open bills · LedgerOS" /><Box k="AGENT" t="Traced bills to the ledger" s="2100 Accounts payable" /></div>
        <div className="mx-auto my-2 h-4 w-px bg-line" />
        <div className="mx-auto max-w-sm"><Box k="OUTPUT" t="$386,750.00 is open across 6 bills. $88,300.00 is past due, the oldest by 41 days." c="text-green-800" /></div>
      </div>
    </div>
  );
}

export function IntegrationOrbit() {
  const items = integrations.slice(3, 15);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden">
      {[1, .72, .44].map((s) => <div key={s} className="absolute rounded-full border border-purple-500/30" style={{ inset: `${(1 - s) * 50}%` }} />)}
      <div className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl bg-white shadow-lg"><Logo h={52} /></div>
      {items.map((it, i) => {
        const a = (i / items.length) * Math.PI * 2, r = i % 2 ? 34 : 42;
        return <div key={it.slug} title={it.name} className="absolute grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl text-[13px] font-bold text-white shadow" style={{ left: `${50 + Math.cos(a) * r}%`, top: `${50 + Math.sin(a) * r}%`, background: it.color }}>{it.name[0]}</div>;
      })}
    </div>
  );
}

export function LogoStrip() {
  const row = integrations.filter((i) => i.slug !== 'csv-import');
  const tiles = [...row, ...row];
  return (
    <div className="overflow-hidden py-6">
      <div className="marquee-track gap-6">
        {tiles.map((it, i) => <Link href={`/integrations/${it.slug}`} key={i} className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-xl font-bold text-white" style={{ background: it.color }} title={it.name}>{it.name[0]}</Link>)}
      </div>
    </div>
  );
}

const words = ['General ledger', 'Receivables', 'Payables', 'Bank reconciliation', 'Close checklist', 'Reports', 'Aura AI', 'CSV import', 'Multi-entity', 'Audit trail'];
export function WordStrip() {
  const tiles = [...words, ...words];
  return (<div className="overflow-hidden py-4"><div className="marquee-track items-center gap-14">{tiles.map((w, i) => <span key={i} className="display shrink-0 text-lg" style={{ fontStretch: '115%', fontWeight: 700 }}>{w}</span>)}</div></div>);
}

export const StatsBand = ({ stats }: { stats: [string, string][] }) => (
  <section className="bg-green-500 text-purple-950"><div className="wrap py-6 md:py-10">
    {stats.map(([n, l], i) => (
      <div key={l} className={`flex flex-col items-start justify-between gap-2 py-6 md:flex-row md:items-center ${i ? 'border-t border-purple-950/15' : ''}`}>
        <div className="display text-[clamp(3rem,9vw,7.5rem)] leading-none">{n}</div>
        <div className="text-xl font-semibold md:text-[26px]">{l}</div>
      </div>
    ))}
  </div></section>
);

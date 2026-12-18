import type { ReactNode } from 'react';
import { fmt } from '@/lib/money';
export const Title = ({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-[26px] font-semibold leading-8 tracking-tight">{title}</h1>{sub && <p className="mt-1 text-[14px] text-ink-600">{sub}</p>}</div><div className="flex gap-2">{children}</div></div>
);
export const Panel = ({ title, children, right, className = '' }: { title?: string; children: ReactNode; right?: ReactNode; className?: string }) => (
  <section className={`rounded-2xl border border-line bg-white ${className}`}>{(title || right) && <div className="flex items-center justify-between border-b border-line px-5 py-3.5"><h2 className="text-[14px] font-semibold">{title}</h2>{right}</div>}<div className="p-5">{children}</div></section>
);
export const Stat = ({ label, value, sub, tone }: { label: string; value: ReactNode; sub?: ReactNode; tone?: 'good' | 'bad' }) => (
  <div className="rounded-2xl border border-line bg-white p-5"><div className="text-[11px] font-medium uppercase tracking-wide text-ink-500">{label}</div><div className="mt-2 text-[28px] font-semibold leading-8">{value}</div>{sub && <div className={`mt-1 text-[13px] ${tone === 'good' ? 'text-green-800' : tone === 'bad' ? 'text-red-600' : 'text-ink-500'}`}>{sub}</div>}</div>
);
export const Flash = ({ sp }: { sp: { ok?: string; err?: string } }) => sp.ok || sp.err ? (
  <div role={sp.err ? 'alert' : 'status'} className={`mb-5 rounded-xl border px-4 py-3 text-[14px] ${sp.err ? 'border-red-200 bg-red-50 text-red-800' : 'border-green-300 bg-green-100 text-green-950'}`}>{sp.err ?? sp.ok}</div>
) : null;
export const Empty = ({ children }: { children: ReactNode }) => <div className="rounded-xl border border-dashed border-line p-8 text-center text-[14px] text-ink-500">{children}</div>;
export const Table = ({ head, children, right = [] }: { head: string[]; children: ReactNode; right?: number[] }) => (
  <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-[14px]"><thead><tr className="border-b border-line text-[11px] uppercase tracking-wide text-ink-500">{head.map((h, i) => <th key={h + i} className={`px-3 py-2.5 font-medium ${right.includes(i) ? 'text-right' : ''}`}>{h}</th>)}</tr></thead><tbody className="divide-y divide-line">{children}</tbody></table></div>
);
export const Td = ({ children, right, className = '' }: { children?: ReactNode; right?: boolean; className?: string }) => <td className={`px-3 py-3 align-middle ${right ? 'text-right tabular-nums' : ''} ${className}`}>{children}</td>;
export const Badge = ({ children, tone = 'gray' }: { children: ReactNode; tone?: 'gray' | 'green' | 'amber' | 'purple' | 'red' }) => (
  <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${{ gray: 'bg-beige-200 text-ink-700', green: 'bg-green-100 text-green-800', amber: 'bg-amber-100 text-amber-600', purple: 'bg-purple-100 text-purple-800', red: 'bg-red-50 text-red-700' }[tone]}`}>{children}</span>
);
export const Money = ({ v }: { v: unknown }) => <span className="tabular-nums">{fmt(v)}</span>;
export const Btn = ({ children, kind = 'black', ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { kind?: 'black' | 'purple' | 'outline' }) => <button {...p} className={`${kind === 'black' ? 'btn-black' : kind === 'purple' ? 'btn-purple' : 'btn-outline'} !px-3.5 !py-2 !text-[13px] ${p.className ?? ''}`}>{children}</button>;
export const Field = ({ label, children }: { label: string; children: ReactNode }) => <div><label className="label">{label}</label>{children}</div>;

'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { LayoutDashboard, BookOpen, ListTree, Receipt, Wallet, Landmark, CheckSquare, BarChart3, Sparkles, FileText, Plug, CreditCard, Settings, Bell, Menu, X, Shield } from 'lucide-react';
import { Logo } from '../ui';

const nav = [
  ['/app', 'Dashboard', LayoutDashboard], ['/app/journal', 'Journal', BookOpen], ['/app/accounts', 'Chart of accounts', ListTree], ['/app/receivables', 'Receivables', Receipt], ['/app/payables', 'Payables', Wallet],
  ['/app/bank', 'Bank reconciliation', Landmark], ['/app/close', 'Close checklist', CheckSquare], ['/app/reports', 'Reports', BarChart3], ['/app/aura', 'Aura AI', Sparkles], ['/app/documents', 'Documents', FileText],
  ['/app/integrations', 'Integrations', Plug], ['/app/billing', 'Billing', CreditCard], ['/app/settings', 'Settings', Settings],
] as const;

export default function Shell({ children, orgs, orgId, userName, email, unread, planName, isAdmin }: { children: React.ReactNode; orgs: { id: string; name: string }[]; orgId: string; userName: string; email: string; unread: number; planName: string; isAdmin: boolean }) {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const Side = (
    <nav className="flex h-full flex-col gap-0.5 p-3">
      <Link href="/" className="mb-4 px-3 pt-2"><Logo h={32} /></Link>
      {nav.map(([href, label, Icon]) => {
        const active = href === '/app' ? path === '/app' : path.startsWith(href);
        return <Link key={href} href={href} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] ${active ? 'bg-purple-100 font-semibold text-purple-800' : 'text-ink-700 hover:bg-beige-50'}`}><Icon size={17} />{label}</Link>;
      })}
      {isAdmin && <Link href="/app/admin" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] text-ink-700 hover:bg-beige-50"><Shield size={17} />Admin</Link>}
      <div className="mt-auto rounded-2xl bg-beige-200 p-4 text-[13px]"><div className="font-semibold">{planName}</div><Link href="/app/billing" className="mt-1 block text-purple-500">Manage plan &rarr;</Link></div>
    </nav>
  );
  return (
    <div className="min-h-screen bg-beige-50 lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="sticky top-0 hidden h-screen border-r border-line bg-white lg:block">{Side}</aside>
      {open && <div className="fixed inset-0 z-50 lg:hidden"><div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} /><aside className="absolute inset-y-0 left-0 w-72 overflow-y-auto bg-white">{Side}</aside></div>}
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-white/90 px-4 py-3 backdrop-blur md:px-8">
          <button aria-label="Open menu" className="lg:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
          <form action="/app/switch" method="get" className="min-w-0">
            <OrgSelect orgs={orgs} orgId={orgId} back={path} />
          </form>
          <div className="ml-auto flex items-center gap-2">
            <Link href="/app/notifications" aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-xl hover:bg-beige-50"><Bell size={18} />{unread > 0 && <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-purple-500 px-1 text-[10px] text-white">{unread}</span>}</Link>
            <div className="hidden text-right sm:block"><div className="text-[13px] font-semibold leading-4">{userName}</div><div className="text-[11px] text-ink-500">{email}</div></div>
            <form action="/auth/signout" method="post"><button className="btn-outline !px-3 !py-2 !text-[13px]">Sign out</button></form>
          </div>
        </header>
        <main className="mx-auto max-w-[1280px] p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
function OrgSelect({ orgs, orgId, back }: { orgs: { id: string; name: string }[]; orgId: string; back: string }) {
  return (
    <select aria-label="Organisation" defaultValue={orgId} className="field !w-auto max-w-[220px] !py-2 !text-[14px]"
      onChange={(e) => { window.location.href = `/app/switch?org=${e.target.value}&back=${encodeURIComponent(back)}`; }}>
      {orgs.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
    </select>
  );
}

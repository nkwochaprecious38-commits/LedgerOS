import type { Metadata } from 'next';
import { getCtx } from '@/lib/app';
import Shell from '@/components/app/Shell';
export const metadata: Metadata = { title: { default: 'App', template: '%s | LedgerOS' }, robots: { index: false } };
export const dynamic = 'force-dynamic';
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const c = await getCtx();
  return <Shell orgs={c.orgs.map((o) => ({ id: o.id, name: o.name }))} orgId={c.org.id} userName={c.profile?.full_name ?? c.user.email ?? ''} email={c.user.email ?? ''} unread={c.unread} planName={c.limits.name} isAdmin={c.isAdmin}>{children}</Shell>;
}

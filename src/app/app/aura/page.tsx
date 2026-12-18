import type { Metadata } from 'next';
import { getCtx } from '@/lib/app';
import { Title, Flash } from '@/components/app/bits';
import AuraChat from '@/components/app/AuraChat';
export const metadata: Metadata = { title: 'Aura AI' };
export default async function Aura({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const { sb, org, user, auraUsed, limits } = await getCtx();
  const { data } = await sb.from('aura_messages').select('role, content, proposal, created_at').eq('org_id', org.id).eq('user_id', user.id).order('created_at', { ascending: false }).limit(20);
  const initial = (data ?? []).reverse().map((m: any) => ({ role: m.role, content: m.content, proposal: m.proposal ?? undefined }));
  return (<><Title title="Aura AI" sub="Grounded in your live ledger. Totals are computed by software; Aura explains and drafts, and you approve." /><Flash sp={sp} /><AuraChat initial={initial} used={auraUsed} limit={limits.aura} initialQ={typeof sp.q === 'string' ? sp.q : undefined} /></>);
}

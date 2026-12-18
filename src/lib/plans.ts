import { plans, TRIAL_AURA_LIMIT } from '@/content/site';
export type Sub = { plan: string; status: string } | null;
export function limitsFor(sub: Sub) {
  const active = sub?.status === 'active' || sub?.status === 'past_due';
  const p = active ? plans.find((x) => x.id === sub!.plan) : undefined;
  return { name: p?.name ?? 'Free trial', aura: p?.auraLimit ?? TRIAL_AURA_LIMIT, orgs: p?.entities ?? 1, seats: p?.seats ?? 1, paid: !!p && sub!.status === 'active', documents: !p || p.id !== 'starter' };
}
export const monthStart = () => { const d = new Date(); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString(); };

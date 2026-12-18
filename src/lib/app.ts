import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { supabaseServer } from './supabase/server';
import { limitsFor, monthStart } from './plans';

export const getCtx = cache(async () => {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');
  const load = () => sb.from('memberships').select('org_id, role, organizations(id, name, base_currency)').eq('user_id', user.id);
  let { data: mems } = await load();
  if (!mems?.length) {
    // First visit: create the workspace once (ensure_workspace is idempotent and serialised per user).
    const { error } = await sb.rpc('ensure_workspace', { p_name: 'My Company', p_sample: true });
    if (error) throw new Error('Database is not set up yet. Run supabase/migrations/0001_init.sql. (' + error.message + ')');
    for (let i = 0; i < 4 && !mems?.length; i++) { if (i) await new Promise((r) => setTimeout(r, 400)); ({ data: mems } = await load()); }
    if (!mems?.length) throw new Error('Your workspace was created but could not be loaded yet. Please refresh.');
  }
  const orgs = (mems ?? []).map((m: any) => ({ id: m.org_id as string, name: m.organizations?.name as string, currency: (m.organizations?.base_currency ?? 'USD') as string, role: m.role as string }));
  const { data: profile } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  const org = orgs.find((o) => o.id === profile?.current_org) ?? orgs[0];
  const { data: sub } = await sb.from('subscriptions').select('*').eq('org_id', org.id).maybeSingle();
  const { data: usage } = await sb.from('usage_events').select('units').eq('org_id', org.id).eq('kind', 'aura').gte('created_at', monthStart());
  const auraUsed = (usage ?? []).reduce((s: number, r: any) => s + r.units, 0);
  const limits = limitsFor(sub);
  const { count: unread } = await sb.from('notifications').select('id', { count: 'exact', head: true }).eq('org_id', org.id).eq('read', false);
  const isAdmin = (process.env.ADMIN_EMAILS ?? '').toLowerCase().split(',').map((s) => s.trim()).filter(Boolean).includes((user.email ?? '').toLowerCase());
  return { sb, user, profile, orgs, org, sub, limits, auraUsed, unread: unread ?? 0, isAdmin };
});

import type { Metadata } from 'next';
import { getCtx } from '@/lib/app';
import { Title, Panel, Flash, Field, Badge } from '@/components/app/bits';
import { updateProfile, renameOrg, createOrg } from '../actions';
export const metadata: Metadata = { title: 'Settings' };
export default async function Settings({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const { sb, org, orgs, profile, user, limits } = await getCtx();
  const { data: members } = await sb.from('memberships').select('user_id, role').eq('org_id', org.id);
  return (<><Title title="Settings" sub="Your profile, this organisation and your workspaces." /><Flash sp={sp} />
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel title="Profile"><form action={updateProfile} className="space-y-4"><Field label="Full name"><input name="name" defaultValue={profile?.full_name ?? ''} required className="field" /></Field><Field label="Email"><input value={user.email ?? ''} disabled className="field bg-beige-50" /></Field><button className="btn-purple">Save profile</button></form></Panel>
      <Panel title="Organisation"><form action={renameOrg} className="space-y-4"><Field label="Name"><input name="name" defaultValue={org.name} required className="field" /></Field><p className="text-[13px] text-ink-500">Role: {org.role} · {members?.length ?? 1} member{(members?.length ?? 1) === 1 ? '' : 's'} · seat limit {limits.seats}</p><button className="btn-purple">Save organisation</button></form></Panel>
      <Panel title="Your organisations"><ul className="mb-4 divide-y divide-line text-[14px]">{orgs.map((o) => <li key={o.id} className="flex items-center justify-between py-2">{o.name}<Badge tone={o.id === org.id ? 'purple' : 'gray'}>{o.id === org.id ? 'current' : o.role}</Badge></li>)}</ul>
        <form action={createOrg} className="space-y-3"><Field label="New organisation"><input name="name" required placeholder="Company name" className="field" /></Field><label className="flex items-center gap-2 text-[13px]"><input type="checkbox" name="sample" /> Include sample data</label><button className="btn-outline">Create organisation</button><p className="text-[12px] text-ink-500">Your {limits.name} plan allows {limits.orgs} organisation{limits.orgs > 1 ? 's' : ''}.</p></form></Panel>
      <Panel title="Team"><p className="text-[14px] text-ink-600">Team invitations are not available yet. Seat limits are shown above and will be enforced when invitations ship.</p></Panel>
    </div></>);
}

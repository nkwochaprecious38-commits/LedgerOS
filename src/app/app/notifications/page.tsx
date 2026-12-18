import type { Metadata } from 'next';
import { getCtx } from '@/lib/app';
import { Title, Panel, Flash, Btn, Empty } from '@/components/app/bits';
import { markNotificationsRead } from '../actions';
export const metadata: Metadata = { title: 'Notifications' };
export default async function Notifications({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const { sb, org } = await getCtx();
  const { data } = await sb.from('notifications').select('id, title, body, read, created_at').eq('org_id', org.id).order('created_at', { ascending: false }).limit(50);
  return (<><Title title="Notifications"><form action={markNotificationsRead}><Btn kind="outline">Mark all read</Btn></form></Title><Flash sp={sp} />
    <Panel>{!data?.length ? <Empty>You are all caught up.</Empty> : <ul className="divide-y divide-line">{data.map((n: any) => <li key={n.id} className="py-3"><div className="flex items-center gap-2 text-[14px] font-semibold">{!n.read && <span className="h-2 w-2 rounded-full bg-purple-500" />}{n.title}<span className="ml-auto text-[12px] font-normal text-ink-500">{String(n.created_at).slice(0, 10)}</span></div><p className="mt-1 text-[14px] text-ink-600">{n.body}</p></li>)}</ul>}</Panel></>);
}

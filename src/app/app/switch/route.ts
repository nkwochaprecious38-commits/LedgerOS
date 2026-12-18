import { NextResponse } from 'next/server';
import { getCtx } from '@/lib/app';
export async function GET(req: Request) {
  const u = new URL(req.url); const c = await getCtx(); const org = u.searchParams.get('org') ?? ''; const back = u.searchParams.get('back') ?? '/app';
  if (c.orgs.some((o) => o.id === org)) await c.sb.from('profiles').update({ current_org: org }).eq('id', c.user.id);
  return NextResponse.redirect(new URL(back.startsWith('/app') ? back : '/app', u.origin));
}

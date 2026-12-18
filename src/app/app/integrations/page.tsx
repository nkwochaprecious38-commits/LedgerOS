import type { Metadata } from 'next';
import { getCtx } from '@/lib/app';
import { integrations } from '@/content/integrations';
import { Title, Panel, Flash, Badge, Btn } from '@/components/app/bits';
import { requestIntegration } from '../actions';
export const metadata: Metadata = { title: 'Integrations' };
export default async function Integrations({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const { sb, org } = await getCtx();
  const { data: reqs } = await sb.from('integration_requests').select('slug').eq('org_id', org.id); const asked = new Set((reqs ?? []).map((r: any) => r.slug));
  return (
    <>
      <Title title="Integrations" sub="Live today: CSV import (Bank, Payables, Receivables), document storage and Gemini-powered Aura. Everything else is on the roadmap; request what you need." />
      <Flash sp={sp} />
      {sp.want && <p className="mb-4 rounded-xl bg-purple-100 p-3 text-[14px]">You came here to request <b>{sp.want}</b>. Use the button on its card below.</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{integrations.map((i) => (
        <Panel key={i.slug}><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl font-bold text-white" style={{ background: i.color }}>{i.name[0]}</span><div><div className="font-semibold">{i.name}</div><div className="text-[12px] text-ink-500">{i.category}</div></div><span className="ml-auto"><Badge tone={i.status === 'Live' ? 'green' : 'gray'}>{i.status}</Badge></span></div>
          <p className="mt-3 min-h-10 text-[13px] text-ink-600">{i.blurb}</p>
          {i.status === 'Roadmap' && (asked.has(i.slug) ? <div className="mt-3 text-[13px] text-green-800">✓ Requested</div> : <form action={requestIntegration} className="mt-3"><input type="hidden" name="slug" value={i.slug} /><Btn kind="outline">Request this connector</Btn></form>)}</Panel>))}</div>
    </>
  );
}

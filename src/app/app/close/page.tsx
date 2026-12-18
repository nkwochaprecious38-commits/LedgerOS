import type { Metadata } from 'next';
import { getCtx } from '@/lib/app';
import { Title, Panel, Flash, Badge, Btn, Empty } from '@/components/app/bits';
import { cycleTask, addTask, startPeriod } from '../actions';
export const metadata: Metadata = { title: 'Close checklist' };
const nextPeriod = (p: string) => { const [y, m] = p.split('-').map(Number); return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`; };
export default async function Close({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const { sb, org } = await getCtx();
  const { data: all } = await sb.from('close_tasks').select('id, period, title, status, position').eq('org_id', org.id).order('period', { ascending: false }).order('position');
  const periods = [...new Set((all ?? []).map((t: any) => t.period))]; const period = sp.p && periods.includes(sp.p) ? sp.p : periods[0] ?? new Date().toISOString().slice(0, 7);
  const tasks = (all ?? []).filter((t: any) => t.period === period); const done = tasks.filter((t: any) => t.status === 'done').length; const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const tone = { todo: 'gray', review: 'amber', done: 'green' } as const; const label = { todo: 'To do', review: 'Needs review', done: 'Done' } as const;
  return (
    <>
      <Title title="Close checklist" sub="Click a task's status to move it from To do → Needs review → Done.">
        {periods.length > 0 && <form action={startPeriod}><input type="hidden" name="period" value={nextPeriod(periods[0] as string)} /><Btn kind="outline">Start {nextPeriod(periods[0] as string)}</Btn></form>}
      </Title>
      <Flash sp={sp} />
      {periods.length > 1 && <div className="mb-4 flex flex-wrap gap-2">{periods.map((p) => <a key={p as string} href={`?p=${p}`} className={`rounded-full border px-3 py-1 text-[13px] ${p === period ? 'border-purple-500 bg-purple-100 text-purple-800' : 'border-line bg-white'}`}>{p as string}</a>)}</div>}
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <Panel title={`${period} close`}>{!tasks.length ? <Empty>No tasks for this period.</Empty> : <ul className="divide-y divide-line">{tasks.map((t: any) => (
          <li key={t.id} className="flex items-center justify-between gap-4 py-3"><span className={`text-[15px] ${t.status === 'done' ? 'text-ink-500 line-through' : ''}`}>{t.title}</span>
            <form action={cycleTask}><input type="hidden" name="id" value={t.id} /><input type="hidden" name="status" value={t.status} /><input type="hidden" name="back" value={`/app/close?p=${period}`} /><button aria-label={`Status: ${label[t.status as keyof typeof label]}. Click to advance`}><Badge tone={tone[t.status as keyof typeof tone]}>{label[t.status as keyof typeof label]}</Badge></button></form></li>))}</ul>}</Panel>
        <div className="space-y-6"><Panel title="Progress"><div className="text-5xl font-semibold">{pct}%</div><div className="mt-3 h-2 rounded bg-beige-200"><div className="h-2 rounded bg-green-500" style={{ width: `${pct}%` }} /></div><div className="mt-2 text-[13px] text-ink-500">{done} of {tasks.length} complete</div></Panel>
          <Panel title="Add a task"><form action={addTask} className="space-y-3"><input type="hidden" name="period" value={period} /><input name="title" required placeholder="e.g. Review intercompany balances" className="field" /><button className="btn-outline w-full">Add task</button></form></Panel></div>
      </div>
    </>
  );
}

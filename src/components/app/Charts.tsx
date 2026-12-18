'use client';
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
const k = (v: number) => (Math.abs(v) >= 1000 ? `${(v / 1000).toFixed(0)}K` : `${v}`);
export function ActivityChart({ data }: { data: { month: string; revenue: number; expenses: number; cash: number }[] }) {
  if (!data.length) return <div className="grid h-64 place-items-center text-sm text-ink-500">No posted activity yet.</div>;
  return (
    <div className="h-72 w-full" role="img" aria-label="Monthly revenue, expenses and net cash movement">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ left: -10, right: 8, top: 8 }}>
          <CartesianGrid stroke="#e4e4e7" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#727272' }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={k} tick={{ fontSize: 12, fill: '#727272' }} axisLine={false} tickLine={false} />
          <Tooltip formatter={(v: any) => '$' + Number(v).toLocaleString()} cursor={{ fill: '#f6f6f3' }} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="revenue" name="Revenue" fill="#02d170" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expenses" name="Expenses" fill="#8123ff" radius={[4, 4, 0, 0]} />
          <Bar dataKey="cash" name="Net cash movement" fill="#bcb2ff" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
export function TrendLine({ data }: { data: { month: string; value: number }[] }) {
  return (<div className="h-40 w-full"><ResponsiveContainer><LineChart data={data}><XAxis dataKey="month" hide /><YAxis hide /><Tooltip /><Line dataKey="value" stroke="#8123ff" strokeWidth={2} dot={false} /></LineChart></ResponsiveContainer></div>);
}

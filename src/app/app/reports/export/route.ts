import { getCtx } from '@/lib/app';
import { buildReport, toCsv, type ReportKey } from '@/lib/reports';
import { today } from '@/lib/money';
export async function GET(req: Request) {
  const u = new URL(req.url); const { sb, org } = await getCtx();
  const r = (['income', 'balance', 'trial'] as const).find((k) => k === u.searchParams.get('r')) as ReportKey | undefined ?? 'income';
  const rep = await buildReport(sb, org.id, r, u.searchParams.get('from'), u.searchParams.get('to') || today());
  return new Response(toCsv(rep), { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="ledgeros-${r}-${today()}.csv"` } });
}

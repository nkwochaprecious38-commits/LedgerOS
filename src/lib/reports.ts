import { normalise, trialBalance, incomeStatement, balanceSheet } from './ledger';
export type ReportKey = 'income' | 'balance' | 'trial';
export async function buildReport(sb: any, org: string, r: ReportKey, from: string | null, to: string | null) {
  // Income statement covers a range; balance sheet and trial balance are cumulative up to `to`.
  const args = r === 'income' ? { p_org: org, p_from: from, p_to: to } : { p_org: org, p_from: null, p_to: to };
  const { data, error } = await sb.rpc('account_balances', args); if (error) throw new Error(error.message);
  const bs = normalise(data ?? []);
  return r === 'income' ? { kind: 'income' as const, ...incomeStatement(bs) } : r === 'balance' ? { kind: 'balance' as const, ...balanceSheet(bs) } : { kind: 'trial' as const, ...trialBalance(bs) };
}
export function toCsv(rep: Awaited<ReturnType<typeof buildReport>>): string {
  const q = (v: any) => `"${String(v).replace(/"/g, '""')}"`; const L: string[][] = [];
  if (rep.kind === 'income') { L.push(['Section', 'Code', 'Account', 'Amount']); rep.revenue.forEach((a) => L.push(['Revenue', a.code, a.name, a.amount.toFixed(2)])); L.push(['', '', 'Total revenue', rep.totalRevenue.toFixed(2)]); rep.expenses.forEach((a) => L.push(['Expense', a.code, a.name, a.amount.toFixed(2)])); L.push(['', '', 'Total expenses', rep.totalExpenses.toFixed(2)], ['', '', 'Net income', rep.netIncome.toFixed(2)]); }
  else if (rep.kind === 'balance') { L.push(['Section', 'Code', 'Account', 'Amount']); rep.assets.forEach((a) => L.push(['Asset', a.code, a.name, a.amount.toFixed(2)])); L.push(['', '', 'Total assets', rep.totalAssets.toFixed(2)]); rep.liabilities.forEach((a) => L.push(['Liability', a.code, a.name, a.amount.toFixed(2)])); L.push(['', '', 'Total liabilities', rep.totalLiabilities.toFixed(2)]); rep.equity.forEach((a) => L.push(['Equity', a.code, a.name, a.amount.toFixed(2)])); L.push(['Equity', '', 'Current earnings', rep.currentEarnings.toFixed(2)], ['', '', 'Total equity', rep.totalEquity.toFixed(2)]); }
  else { L.push(['Code', 'Account', 'Type', 'Debit', 'Credit']); rep.rows.forEach((a) => L.push([a.code, a.name, a.type, a.debit.toFixed(2), a.credit.toFixed(2)])); L.push(['', 'Total', '', rep.debit.toFixed(2), rep.credit.toFixed(2)]); }
  return L.map((r) => r.map(q).join(',')).join('\n');
}

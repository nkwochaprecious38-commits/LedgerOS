import { toCents, fromCents } from './money';
export type Balance = { account_id: string; code: string; name: string; type: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense'; debit: number; credit: number };
export const normalise = (rows: any[]): Balance[] => (rows ?? []).map((r) => ({ ...r, debit: Number(r.debit), credit: Number(r.credit) }));

/** Natural balance in cents: assets/expenses are debit-normal, the rest credit-normal. */
export const natural = (b: Balance) => (b.type === 'asset' || b.type === 'expense' ? toCents(b.debit) - toCents(b.credit) : toCents(b.credit) - toCents(b.debit));

export function trialBalance(bs: Balance[]) {
  const rows = bs.filter((b) => b.debit !== 0 || b.credit !== 0);
  const d = rows.reduce((s, b) => s + toCents(b.debit), 0), c = rows.reduce((s, b) => s + toCents(b.credit), 0);
  return { rows, debit: fromCents(d), credit: fromCents(c), balanced: d === c };
}
export function incomeStatement(bs: Balance[]) {
  const rev = bs.filter((b) => b.type === 'revenue' && natural(b) !== 0), exp = bs.filter((b) => b.type === 'expense' && natural(b) !== 0);
  const r = rev.reduce((s, b) => s + natural(b), 0), e = exp.reduce((s, b) => s + natural(b), 0);
  return { revenue: rev.map((b) => ({ ...b, amount: fromCents(natural(b)) })), expenses: exp.map((b) => ({ ...b, amount: fromCents(natural(b)) })), totalRevenue: fromCents(r), totalExpenses: fromCents(e), netIncome: fromCents(r - e) };
}
export function balanceSheet(bs: Balance[]) {
  const sect = (t: Balance['type']) => bs.filter((b) => b.type === t && natural(b) !== 0).map((b) => ({ ...b, amount: fromCents(natural(b)) }));
  const a = sect('asset'), l = sect('liability'), q = sect('equity');
  const net = incomeStatement(bs).netIncome; // current earnings not yet closed to equity
  const ta = a.reduce((s, x) => s + toCents(x.amount), 0), tl = l.reduce((s, x) => s + toCents(x.amount), 0), te = q.reduce((s, x) => s + toCents(x.amount), 0) + toCents(net);
  return { assets: a, liabilities: l, equity: q, currentEarnings: net, totalAssets: fromCents(ta), totalLiabilities: fromCents(tl), totalEquity: fromCents(te), balanced: ta === tl + te };
}
export const cashBalance = (bs: Balance[], glIds: string[]) => fromCents(bs.filter((b) => glIds.includes(b.account_id)).reduce((s, b) => s + natural(b), 0));

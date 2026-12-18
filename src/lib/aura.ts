import { z } from 'zod';
import { toCents } from './money';

export const auraOut = z.object({
  answer: z.string().min(1).max(4000),
  proposal: z.object({
    memo: z.string().max(200), date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
    lines: z.array(z.object({ account_code: z.string(), debit: z.number().min(0), credit: z.number().min(0), description: z.string().max(200).nullable().optional() })).min(2).max(20),
  }).nullable().optional(),
});
export type AuraOut = z.infer<typeof auraOut>;

/** Validate a model proposal against the real chart of accounts and double-entry rules. Returns null + reason if unusable. */
export function validateProposal(p: NonNullable<AuraOut['proposal']>, chart: { id: string; code: string; name: string }[], fallbackDate: string) {
  const byCode = new Map(chart.map((a) => [a.code, a]));
  const lines: { account_id: string; code: string; name: string; debit: number; credit: number; description?: string }[] = [];
  for (const l of p.lines) {
    const a = byCode.get(l.account_code); if (!a) return { error: `unknown account ${l.account_code}` };
    if (l.debit > 0 && l.credit > 0) return { error: 'a line has both debit and credit' };
    if (l.debit === 0 && l.credit === 0) continue;
    lines.push({ account_id: a.id, code: a.code, name: a.name, debit: Math.round(l.debit * 100) / 100, credit: Math.round(l.credit * 100) / 100, description: l.description ?? undefined });
  }
  if (lines.length < 2) return { error: 'fewer than two non-zero lines' };
  const d = lines.reduce((s, l) => s + toCents(l.debit), 0), c = lines.reduce((s, l) => s + toCents(l.credit), 0);
  if (d !== c) return { error: `debits ${d / 100} and credits ${c / 100} differ` };
  return { proposal: { memo: p.memo, date: p.date || fallbackDate, lines } };
}

export const responseSchema = {
  type: 'OBJECT',
  properties: {
    answer: { type: 'STRING', description: 'Plain-language answer or explanation for the user. Use only figures present in the provided context.' },
    proposal: {
      type: 'OBJECT', nullable: true, description: 'Include ONLY when the user asks to record, book or draft a transaction.',
      properties: {
        memo: { type: 'STRING' }, date: { type: 'STRING', nullable: true, description: 'YYYY-MM-DD' },
        lines: { type: 'ARRAY', items: { type: 'OBJECT', properties: { account_code: { type: 'STRING' }, debit: { type: 'NUMBER' }, credit: { type: 'NUMBER' }, description: { type: 'STRING', nullable: true } }, required: ['account_code', 'debit', 'credit'] } },
      }, required: ['memo', 'lines'],
    },
  }, required: ['answer'],
};

export const SYSTEM = `You are Aura, the accounting assistant inside LedgerOS.
Rules:
- Answer ONLY from the JSON "ledger context" provided. Never invent balances, vendors, customers or dates. If the data is not in the context, say so.
- All totals in the context were computed by software. Quote them exactly; do not recalculate or round differently.
- If the user asks you to record, book or draft a transaction, return a "proposal" using ONLY account codes from the chart of accounts. Debits must equal credits. Otherwise omit "proposal".
- You never post anything yourself; a person reviews and posts proposals.
- Be concise and professional. Currency is USD unless stated.`;

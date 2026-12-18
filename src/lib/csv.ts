export function parseCsv(text: string): string[][] {
  const rows: string[][] = []; let row: string[] = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); cell = ''; if (row.some((c) => c.trim() !== '')) rows.push(row); row = []; }
    else cell += ch;
  }
  row.push(cell); if (row.some((c) => c.trim() !== '')) rows.push(row);
  return rows;
}
export const normDate = (s: string): string | null => {
  const t = s.trim(); let m = t.match(/^(\d{4})-(\d{2})-(\d{2})/); if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  m = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); if (m) return `${m[3]}-${m[1].padStart(2, '0')}-${m[2].padStart(2, '0')}`;
  return null;
};
export const parseAmount = (s: string): number | null => {
  let t = s.trim(); if (!t) return null; const neg = /^\(.*\)$/.test(t) || /^[$£€]?\s*-/.test(t); t = t.replace(/[()$,\s-]/g, ''); const n = Number(t); return Number.isFinite(n) ? (neg ? -n : n) : null;
};
/** Accepts headers: date | description/memo/details | amount (or debit+credit columns). */
export function parseBankCsv(text: string) {
  const rows = parseCsv(text); if (rows.length < 2) throw new Error('The file needs a header row and at least one transaction.');
  const h = rows[0].map((x) => x.trim().toLowerCase());
  const di = h.findIndex((x) => x.includes('date')), ni = h.findIndex((x) => /desc|memo|detail|narrat|payee|name/.test(x));
  const ai = h.findIndex((x) => x === 'amount' || x.includes('amount')), dbi = h.findIndex((x) => x.includes('debit') || x.includes('withdraw')), cri = h.findIndex((x) => x.includes('credit') || x.includes('deposit'));
  if (di < 0 || ni < 0 || (ai < 0 && dbi < 0 && cri < 0)) throw new Error('Could not find date, description and amount columns. Expected headers like: Date, Description, Amount.');
  const out: { txn_date: string; description: string; amount: number }[] = []; const bad: number[] = [];
  rows.slice(1).forEach((r, i) => {
    const d = normDate(r[di] ?? ''); let a: number | null = null;
    if (ai >= 0) a = parseAmount(r[ai] ?? ''); else { const dr = parseAmount(r[dbi] ?? '') ?? 0, cr = parseAmount(r[cri] ?? '') ?? 0; a = cr - Math.abs(dr); }
    if (!d || a === null || a === 0 || !(r[ni] ?? '').trim()) { bad.push(i + 2); return; }
    out.push({ txn_date: d, description: r[ni].trim().slice(0, 200), amount: Math.round(a * 100) / 100 });
  });
  return { rows: out, skipped: bad };
}

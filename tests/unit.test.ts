import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { parseBankCsv, parseCsv, normDate, parseAmount } from '../src/lib/csv';
import { trialBalance, incomeStatement, balanceSheet, natural, type Balance } from '../src/lib/ledger';
import { validateProposal, auraOut } from '../src/lib/aura';
import { limitsFor } from '../src/lib/plans';
import { verifyStripeSignature } from '../src/lib/stripe';
import { toCents, fmt, addDays, daysBetween } from '../src/lib/money';

const b = (code: string, type: Balance['type'], debit: number, credit: number): Balance => ({ account_id: code, code, name: code, type, debit, credit });

test('csv: quoted fields, CRLF, embedded commas and quotes', () => {
  const rows = parseCsv('a,b\r\n"x, y","say ""hi"""\r\n');
  assert.deepEqual(rows, [['a', 'b'], ['x, y', 'say "hi"']]);
});
test('csv: bank import with amount column, skips bad rows', () => {
  const r = parseBankCsv('Date,Description,Amount\n2026-12-01,Deposit,"1,200.50"\n12/02/2026,Fee,(15.00)\nnotadate,Oops,5\n2026-12-03,Zero,0');
  assert.equal(r.rows.length, 2); assert.equal(r.rows[0].amount, 1200.5); assert.equal(r.rows[1].amount, -15); assert.equal(r.rows[1].txn_date, '2026-12-02'); assert.deepEqual(r.skipped, [4, 5]);
});
test('csv: debit/credit columns', () => {
  const r = parseBankCsv('Date,Details,Debit,Credit\n2026-01-05,Rent,500,\n2026-01-06,Sale,,750');
  assert.deepEqual(r.rows.map((x) => x.amount), [-500, 750]);
});
test('csv: rejects files without recognisable headers', () => { assert.throws(() => parseBankCsv('foo,bar\n1,2'), /Could not find/); });
test('csv: helpers', () => { assert.equal(normDate('3/4/2026'), '2026-03-04'); assert.equal(parseAmount('$-1,000.25'), -1000.25); assert.equal(parseAmount('abc'), null); });

test('ledger: trial balance balances and uses cents (no float drift)', () => {
  const tb = trialBalance([b('1000', 'asset', 0.1 + 0.2, 0), b('4000', 'revenue', 0, 0.3)]);
  assert.equal(tb.balanced, true); assert.equal(tb.debit, 0.3);
});
test('ledger: income statement and balance sheet tie out', () => {
  const bs = [b('1000', 'asset', 150000, 0), b('1200', 'asset', 51700, 0), b('3000', 'equity', 0, 150000), b('4000', 'revenue', 0, 51700), b('6100', 'expense', 3200, 0), b('2000', 'liability', 0, 3200)];
  const is = incomeStatement(bs); assert.equal(is.totalRevenue, 51700); assert.equal(is.totalExpenses, 3200); assert.equal(is.netIncome, 48500);
  const sheet = balanceSheet(bs); assert.equal(sheet.totalAssets, 201700); assert.equal(sheet.totalLiabilities, 3200); assert.equal(sheet.totalEquity, 198500); assert.equal(sheet.balanced, true);
  assert.equal(natural(bs[3]), 5170000);
});

const chart = [{ id: 'id-cash', code: '1000', name: 'Cash' }, { id: 'id-sw', code: '6100', name: 'Software' }];
test('aura: valid balanced proposal is accepted and mapped to account ids', () => {
  const v: any = validateProposal({ memo: 'Software', date: null, lines: [{ account_code: '6100', debit: 1200, credit: 0 }, { account_code: '1000', debit: 0, credit: 1200 }] }, chart, '2026-12-18');
  assert.equal(v.proposal.date, '2026-12-18'); assert.equal(v.proposal.lines[0].account_id, 'id-sw');
});
test('aura: unbalanced, unknown-account and one-line proposals are rejected', () => {
  assert.match((validateProposal({ memo: 'x', lines: [{ account_code: '6100', debit: 10, credit: 0 }, { account_code: '1000', debit: 0, credit: 9.99 }] }, chart, 'd') as any).error, /differ/);
  assert.match((validateProposal({ memo: 'x', lines: [{ account_code: '9999', debit: 10, credit: 0 }, { account_code: '1000', debit: 0, credit: 10 }] }, chart, 'd') as any).error, /unknown account/);
  assert.match((validateProposal({ memo: 'x', lines: [{ account_code: '6100', debit: 10, credit: 10 }, { account_code: '1000', debit: 0, credit: 0 }] }, chart, 'd') as any).error, /both debit and credit/);
});
test('aura: model output schema validation', () => {
  assert.ok(auraOut.safeParse({ answer: 'ok' }).success); assert.ok(!auraOut.safeParse({ answer: '' }).success); assert.ok(!auraOut.safeParse({ proposal: null }).success);
  assert.ok(!auraOut.safeParse({ answer: 'x', proposal: { memo: 'm', lines: [{ account_code: '1', debit: -5, credit: 0 }, { account_code: '2', debit: 0, credit: 5 }] } }).success);
});

test('plans: trial vs paid limits', () => {
  assert.equal(limitsFor(null).aura, 10); assert.equal(limitsFor({ plan: 'growth', status: 'trialing' }).aura, 10);
  assert.equal(limitsFor({ plan: 'growth', status: 'active' }).aura, 250); assert.equal(limitsFor({ plan: 'starter', status: 'active' }).documents, false);
  assert.equal(limitsFor({ plan: 'scale', status: 'canceled' }).aura, 10); assert.equal(limitsFor({ plan: 'scale', status: 'active' }).orgs, 10);
});

test('stripe: signature verification', () => {
  const secret = 'whsec_test', body = '{"id":"evt_1"}', t = Math.floor(Date.now() / 1000);
  const sig = crypto.createHmac('sha256', secret).update(`${t}.${body}`).digest('hex');
  assert.equal(verifyStripeSignature(body, `t=${t},v1=${sig}`, secret), true);
  assert.equal(verifyStripeSignature(body + ' ', `t=${t},v1=${sig}`, secret), false, 'tampered body');
  assert.equal(verifyStripeSignature(body, `t=${t},v1=${sig}`, 'whsec_other'), false, 'wrong secret');
  const old = t - 3600, oldSig = crypto.createHmac('sha256', secret).update(`${old}.${body}`).digest('hex');
  assert.equal(verifyStripeSignature(body, `t=${old},v1=${oldSig}`, secret), false, 'replay outside tolerance');
  assert.equal(verifyStripeSignature(body, null, secret), false);
});
test('money helpers', () => { assert.equal(toCents(19.99), 1999); assert.equal(fmt(1234.5), '$1,234.50'); assert.equal(addDays('2026-12-30', 3), '2027-01-02'); assert.equal(daysBetween('2026-12-01', '2026-12-18'), 17); });

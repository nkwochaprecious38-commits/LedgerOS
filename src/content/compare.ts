export type Compare = { slug: string; name: string; blurb: string; signs: { title: string; body: string }[]; rows: [string, string, string][] };
const rows = (c: string, o: Partial<Record<number, string>> = {}): [string, string, string][] => [
  ['Setup', 'Workspace ready in minutes with seeded chart and checklist', o[0] ?? 'Typically configured by an administrator or partner'],
  ['Data migration', 'Bulk CSV import for every object', o[1] ?? 'Often a scoped migration project'],
  ['Architecture', 'Single double-entry ledger with DB-enforced balance', o[2] ?? 'Varies by edition and modules'],
  ['AI assistance', 'Aura AI grounded in your live ledger, with approval', o[3] ?? 'Check current vendor roadmap'],
  ['Close tracking', 'Built-in checklist and progress', o[4] ?? 'Varies; often a separate module or add-on'],
  ['Pricing model', 'Three transparent monthly plans', o[5] ?? 'Quote-based or tiered; confirm with the vendor'],
  ['Audit trail', 'Immutable posting, linked corrections', o[6] ?? 'Available; depends on configuration'],
  ['Multi-entity', 'Organisations and entities in one login', o[7] ?? 'Available in many editions; confirm scope'],
  ['Bank reconciliation', 'CSV import with match suggestions', o[8] ?? 'Available; automation level varies'],
  ['Reporting', 'Live statements with CSV export', o[9] ?? 'Available; often needs configuration'],
  ['Developer access', 'Supabase-backed, server-side APIs', o[10] ?? 'APIs available; confirm limits'],
  ['Best for', 'Lean teams that want a modern ledger fast', o[11] ?? `Teams already invested in ${c}`],
];
const signs = (c: string) => [
  { title: `Your ${c} setup needs a dedicated admin`, body: 'If routine changes wait on a specialist, the system is slowing the team down.' },
  { title: 'Rollouts keep slipping', body: 'Long implementations delay value; a lighter system can be productive in days.' },
  { title: 'Close still takes weeks', body: 'If the close has not shortened despite the tooling, the workflow is the problem.' },
];
const c = (slug: string, name: string, blurb: string): Compare => ({ slug, name, blurb, signs: signs(name), rows: rows(name) });
export const compares: Compare[] = [
  c('netsuite', 'NetSuite', 'A broad ERP suite. LedgerOS is a focused, faster-to-adopt ledger for teams that do not need the full suite.'),
  c('quickbooks', 'QuickBooks', 'Familiar small-business bookkeeping. LedgerOS adds a stricter ledger, close tracking and AI grounded in your data.'),
  c('sage-intacct', 'Sage Intacct', 'A mature financial platform. LedgerOS targets teams that want a lighter setup and transparent pricing.'),
  c('sap', 'SAP', 'Enterprise-scale ERP. LedgerOS is built for lean finance teams that want speed over breadth.'),
  c('oracle-fusion', 'Oracle Fusion', 'A large enterprise cloud suite. LedgerOS focuses on the core ledger and a faster path to a clean close.'),
  c('campfire', 'Campfire', 'Another modern accounting platform. Compare ledger rigour, AI approach and pricing side by side.'),
];
export const compareBySlug = (s: string) => compares.find((x) => x.slug === s);

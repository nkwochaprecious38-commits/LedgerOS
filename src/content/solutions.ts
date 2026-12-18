export type Solution = {
  slug: string; name: string; kind: 'role' | 'industry'; h1: string; sub: string; paint: 'purple' | 'green' | 'cyan' | 'amber';
  benefits: { title: string; body: string }[]; rows: { label: string; title: string; body: string }[];
  signs: { title: string; body: string }[]; faqs: { q: string; a: string }[];
};
type S = Omit<Solution, 'paint' | 'rows' | 'signs' | 'faqs'> & { paint?: Solution['paint']; focus: string };
const make = (s: S): Solution => ({
  ...s, paint: s.paint ?? 'purple',
  rows: [
    { label: 'Close', title: `A close that fits ${s.focus}.`, body: 'Checklist-driven close with progress anyone on the team can see, so month-end stops depending on one person\u2019s memory.' },
    { label: 'Reporting', title: 'Numbers you can show without a rebuild.', body: 'Income statement, balance sheet and trial balance come straight from posted entries and export in a click.' },
    { label: 'Aura AI', title: 'Ask the ledger, review the answer.', body: 'Ask questions in plain language and get figures computed from your own data, with drafts waiting for approval.' },
  ],
  signs: [
    { title: 'Month-end takes longer every quarter', body: 'Reconciliations and accruals pile up because they only happen at close.' },
    { title: 'Reports live in spreadsheets', body: 'Every board pack means re-pulling data and hoping it still ties out.' },
    { title: 'Only one person knows how it works', body: 'Process knowledge sits in a head rather than in a system with a trail.' },
  ],
  faqs: [
    { q: `Is LedgerOS a fit for ${s.focus}?`, a: 'LedgerOS gives you a double-entry ledger, receivables, payables, bank reconciliation, close tracking and reporting in one workspace. Start with the sample data to see whether the workflow fits.' },
    { q: 'How long does setup take?', a: 'A new workspace is seeded with a chart of accounts and close checklist immediately, so you can post your first entry in minutes.' },
  ],
});
export const solutions: Solution[] = [
  make({ slug: 'cfo', name: 'CFO', kind: 'role', focus: 'a finance leader', h1: 'Board-ready numbers, any day of the month', sub: 'Keep every entry, reconciliation and statement current so you walk into the room with numbers you already trust.',
    benefits: [{ title: 'See the close as it happens', body: 'Progress, exceptions and balances update continuously.' }, { title: 'Consolidate without waiting', body: 'One ledger, no end-of-month stitching.' }, { title: 'Metrics that tie to the books', body: 'Investor numbers and GAAP numbers share a source.' }] }),
  make({ slug: 'controller', name: 'Controller', kind: 'role', focus: 'a controller', paint: 'green', h1: 'Control the close instead of chasing it', sub: 'Replace the spreadsheet checklist with a system that tracks tasks, reconciliations and review in one place.',
    benefits: [{ title: 'A close that runs itself', body: 'Tasks and status are visible to the whole team.' }, { title: 'Reconciliations in the flow', body: 'Match bank lines as they arrive.' }, { title: 'Clean audit trail', body: 'Posted entries are immutable; corrections are linked.' }] }),
  make({ slug: 'accounting-firms', name: 'Accounting firms', kind: 'role', focus: 'an accounting firm', paint: 'cyan', h1: 'Serve more clients with one platform', sub: 'Manage multiple client organisations with isolated data, consistent templates and shared tooling.',
    benefits: [{ title: 'Many clients, one login', body: 'Switch organisations in a click.' }, { title: 'Standard setup', body: 'Every client starts from the same chart and checklist.' }, { title: 'Advisory time back', body: 'Spend less time on mechanics and more with clients.' }] }),
  make({ slug: 'private-equity', name: 'Private equity', kind: 'role', focus: 'a portfolio', paint: 'amber', h1: 'One standard across the portfolio', sub: 'Give portfolio companies a consistent, modern ledger and gain faster, cleaner reporting.',
    benefits: [{ title: 'Consistent reporting', body: 'The same statements across every company.' }, { title: 'Faster onboarding', body: 'Seeded templates shorten time to first close.' }, { title: 'Diligence-ready books', body: 'A traceable ledger makes reviews straightforward.' }] }),
  make({ slug: 'financial-transformation', name: 'Finance Transformation', kind: 'role', focus: 'a transformation programme', h1: 'Modernise finance without a multi-year project', sub: 'Move off spreadsheets and legacy tooling in stages, starting with the workflows that hurt most.',
    benefits: [{ title: 'Start where it hurts', body: 'Adopt receivables, payables or reconciliation first.' }, { title: 'Import, do not retype', body: 'Bulk-load existing data from files.' }, { title: 'Visible progress', body: 'Track adoption through the close checklist.' }] }),
  make({ slug: 'saas', name: 'Tech & Software', kind: 'industry', focus: 'a software company', h1: 'Finance for recurring revenue businesses', sub: 'Subscription billing, deferred revenue and investor metrics, handled in one ledger.',
    benefits: [{ title: 'Recurring revenue, tracked', body: 'Invoices and recognition stay in step.' }, { title: 'Deferred revenue clarity', body: 'Billing ahead of service is visible.' }, { title: 'Investor-ready reporting', body: 'Live revenue and cash snapshot.' }] }),
  make({ slug: 'financial-services', name: 'Financial Services', kind: 'industry', focus: 'a financial services firm', paint: 'green', h1: 'Rigorous books for regulated teams', sub: 'Controls, traceability and clean reporting for firms that answer to regulators.',
    benefits: [{ title: 'Strong controls', body: 'Balanced entries enforced at the database.' }, { title: 'Complete trail', body: 'Know who did what and when.' }, { title: 'Segregated data', body: 'Row-level security by organisation.' }] }),
  make({ slug: 'healthcare', name: 'Healthcare', kind: 'industry', focus: 'a healthcare organisation', paint: 'cyan', h1: 'Accounting for complex healthcare operations', sub: 'Track receivables, vendors and multi-site activity with clarity.',
    benefits: [{ title: 'Receivables visibility', body: 'Aging by customer or payer.' }, { title: 'Multi-site structure', body: 'Separate entities for each location.' }, { title: 'Audit support', body: 'Documents linked to the entries they support.' }] }),
  make({ slug: 'logistics', name: 'Logistics', kind: 'industry', focus: 'a logistics business', paint: 'amber', h1: 'Keep pace with high-volume operations', sub: 'Handle heavy transaction flow and tight margins with automated posting and live reporting.',
    benefits: [{ title: 'Volume-ready', body: 'Bulk imports for high transaction counts.' }, { title: 'Margin visibility', body: 'Revenue and cost by account, always current.' }, { title: 'Cash focus', body: 'Reconcile bank activity continuously.' }] }),
  make({ slug: 'professional-services', name: 'Professional Services', kind: 'industry', focus: 'a services firm', h1: 'Bill accurately, close quickly', sub: 'Invoice clients, track receivables and report utilisation-adjacent financials without extra tools.',
    benefits: [{ title: 'Faster invoicing', body: 'Create invoices that post themselves.' }, { title: 'Collections focus', body: 'Overdue balances surface automatically.' }, { title: 'Partner-ready reports', body: 'Clean P&L by period.' }] }),
  make({ slug: 'media-entertainment', name: 'Media & Entertainment', kind: 'industry', focus: 'a media company', paint: 'green', h1: 'Finance for royalties, rights and revenue streams', sub: 'Organise many revenue sources and vendors in a single, clear ledger.',
    benefits: [{ title: 'Many revenue streams', body: 'Dedicated revenue accounts for each.' }, { title: 'Vendor management', body: 'Track talent and supplier bills.' }, { title: 'Project clarity', body: 'Use account structure to follow each project.' }] }),
  make({ slug: 'hospitality', name: 'Hospitality', kind: 'industry', focus: 'a hospitality group', paint: 'cyan', h1: 'Multi-location finance, simplified', sub: 'Bring every property into one ledger with consistent reporting.',
    benefits: [{ title: 'Location-level entities', body: 'Report by property or combined.' }, { title: 'Daily cash discipline', body: 'Reconcile frequently, not monthly.' }, { title: 'Supplier tracking', body: 'Keep payables under control.' }] }),
  make({ slug: 'real-estate', name: 'Real Estate', kind: 'industry', focus: 'a real estate business', paint: 'amber', h1: 'Entity-heavy finance, made manageable', sub: 'Separate each property or fund as its own entity and consolidate when you need to.',
    benefits: [{ title: 'Property-level books', body: 'An entity per asset or fund.' }, { title: 'Intercompany clarity', body: 'Track balances between entities.' }, { title: 'Lender-ready reporting', body: 'Statements exported on demand.' }] }),
  make({ slug: 'manufacturing-hardware', name: 'Manufacturing & Hardware', kind: 'industry', focus: 'a manufacturer', h1: 'Costs and cash under control', sub: 'Keep supplier bills, receivables and cost accounts organised as you scale production.',
    benefits: [{ title: 'Supplier payables', body: 'Approval workflow for bills.' }, { title: 'Cost visibility', body: 'Cost of goods tracked by account.' }, { title: 'Working capital view', body: 'AR, AP and cash in one snapshot.' }] }),
  make({ slug: 'crypto', name: 'Crypto', kind: 'industry', focus: 'a digital-asset business', paint: 'green', h1: 'A ledger flexible enough for digital assets', sub: 'Create the accounts you need and import activity in bulk.',
    benefits: [{ title: 'Flexible chart', body: 'Add asset and liability accounts as needed.' }, { title: 'Bulk import', body: 'Load high-volume activity from files.' }, { title: 'Clear audit trail', body: 'Every entry is traceable.' }] }),
  make({ slug: 'nonprofit', name: 'Nonprofit', kind: 'industry', focus: 'a nonprofit', paint: 'cyan', h1: 'Transparent books for mission-driven teams', sub: 'Track funds, donors and grants with clean reporting for boards and funders.',
    benefits: [{ title: 'Fund tracking', body: 'Use accounts to separate restricted funds.' }, { title: 'Board reporting', body: 'Exportable statements.' }, { title: 'Lean pricing', body: 'A plan sized for small teams.' }] }),
  make({ slug: 'ecommerce', name: 'Ecommerce & Marketplaces', kind: 'industry', focus: 'an ecommerce business', paint: 'amber', h1: 'High-volume sales, clean books', sub: 'Import sales and payout data in bulk and reconcile it against the bank.',
    benefits: [{ title: 'Bulk sales import', body: 'Load order data from files.' }, { title: 'Payout reconciliation', body: 'Match payouts to bank lines.' }, { title: 'Margin reporting', body: 'Revenue and cost by account.' }] }),
];
export const solutionBySlug = (s: string) => solutions.find((x) => x.slug === s);

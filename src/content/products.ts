export type Feature = { title: string; body: string };
export type Product = {
  slug: string; name: string; tag: string; icon: string; paint: 'purple' | 'green' | 'cyan' | 'amber';
  h1: string; sub: string; benefits: Feature[]; sectionTitle: string; sectionSub: string; features: Feature[];
  faqs: { q: string; a: string }[]; group: 'General ledger' | 'Advanced accounting' | 'Platform';
};

export const products: Product[] = [
  {
    slug: 'continuous-close-ledger', name: 'Continuous Close ledger', tag: 'AI-native close architecture', icon: 'ring', paint: 'purple', group: 'General ledger',
    h1: 'Your accounting on auto-pilot',
    sub: 'Stop spending the first week of every month chasing manual work. LedgerOS posts, reconciles and drafts as transactions arrive, so close day is a review, not a scramble.',
    benefits: [
      { title: 'Win back days every month', body: 'Recurring entries, accruals and reconciliations run in the background instead of waiting for the last week of the month.' },
      { title: 'One source of truth', body: 'GAAP statements and investor metrics read from the same ledger, so the numbers agree by construction rather than by reconciliation.' },
      { title: 'Spend time where judgement matters', body: 'Let the system handle the mechanical work and keep your team focused on analysis, review and the business.' },
    ],
    sectionTitle: 'Built for the messy reality of accounting', sectionSub: 'Schedules, integrations, bulk data and infrastructure designed for modern finance teams.',
    features: [
      { title: 'Connected to your stack', body: 'Data from your billing, banking and payroll tools is ingested automatically, routed for approval where you want a human check, and posted to the ledger.' },
      { title: 'Native schedules', body: 'Invoices, contracts and bills generate their own journal entries and fill built-in schedules: revenue waterfall, deferred revenue, prepaids and fixed assets.' },
      { title: 'Bulk upload for every object', body: 'Create or update accounts, customers, vendors, invoices and bank lines in bulk from a file, or push data in through the API.' },
      { title: 'Designed for volume', body: 'Double-entry rules are enforced in the database, so high transaction volumes never trade away accuracy for speed.' },
    ],
    faqs: [
      { q: 'What is a Continuous Close ledger?', a: 'A ledger that processes each transaction as it arrives, so books are reviewable at any point in the month instead of only after a batch close.' },
      { q: 'How is it different from a batch close?', a: 'A batch close holds work until period end. Continuous close spreads reconciliations, accruals and flux review across the month, so the final close is short.' },
      { q: 'What does close day look like?', a: 'You work through a checklist that is already mostly complete: approve the exceptions, review the flux summaries, and lock the period.' },
    ],
  },
  {
    slug: 'aura-ai', name: 'Aura AI', tag: 'AI that acts on your live ledger', icon: 'spark', paint: 'purple', group: 'Platform',
    h1: 'Offload the busy work. Keep the control.',
    sub: 'Not a chatbot. Aura is an accounting assistant grounded in your own ledger: it answers questions with sourced numbers and proposes entries you approve.',
    benefits: [
      { title: 'Grounded in your live GL', body: 'Every answer is computed from your current ledger data, never from a stale export or a guess.' },
      { title: 'Specialised for accounting', body: 'Prompts, schemas and guardrails are built around double-entry bookkeeping, not general conversation.' },
      { title: 'You stay in control', body: 'Aura proposes; you approve. Every action is reviewable and every answer is logged with its usage.' },
    ],
    sectionTitle: 'Aura, the AI that learns your books', sectionSub: 'Aura reads your chart of accounts, balances and recent activity so it answers the way a member of your team would.',
    features: [
      { title: 'Ask your GL anything', body: 'Ask in plain language about vendors, accounts, balances or any slice of your data and get back figures traced to the ledger.' },
      { title: 'Draft entries from a sentence', body: 'Describe a transaction and Aura returns a balanced, validated journal entry proposal for you to review before it posts.' },
      { title: 'Always-on review', body: 'Aura summarises what changed since last period and highlights unusual movements worth a look before close.' },
      { title: 'Usage you can see', body: 'Every request is metered against your plan so there are no surprises, and limits are enforced server-side.' },
    ],
    faqs: [
      { q: 'What can Aura do in LedgerOS?', a: 'Answer questions about your ledger, receivables, payables and cash, explain period-over-period changes, and propose balanced journal entries.' },
      { q: 'How are approvals handled?', a: 'Aura never posts on its own. Proposed entries appear as drafts that a person reviews and posts.' },
      { q: 'Are the numbers calculated by the model?', a: 'No. Totals and balances are computed deterministically in code; the model explains and structures, it does not do the arithmetic.' },
    ],
  },
  {
    slug: 'accounts-receivable', name: 'Accounts receivable', tag: 'Automated invoicing & contract management', icon: 'receipt', paint: 'green', group: 'General ledger',
    h1: 'Invoice faster. Collect sooner.',
    sub: 'Create invoices, track what is owed and post the accounting automatically the moment cash arrives.',
    benefits: [
      { title: 'Invoices that post themselves', body: 'Issuing an invoice creates the receivable entry; recording payment clears it. No double entry by hand.' },
      { title: 'Always-current aging', body: 'See who owes what, and how late, from the same ledger your statements come from.' },
      { title: 'Fewer chasing emails', body: 'Overdue invoices surface in your action list so follow-ups happen on time.' },
    ],
    sectionTitle: 'Receivables without the spreadsheet', sectionSub: 'From first invoice to cash application, every step lands in the ledger.',
    features: [
      { title: 'Customer records', body: 'Keep customer details, terms and balances together, with every invoice linked to its journal entry.' },
      { title: 'Invoice lifecycle', body: 'Draft, send, part-pay and settle invoices with status that always matches the books.' },
      { title: 'Aging at a glance', body: 'Current, 30, 60 and 90+ day buckets are computed live, not typed in.' },
      { title: 'Cash application', body: 'Record a payment once and both the invoice and the ledger update together.' },
    ],
    faqs: [
      { q: 'Does an invoice create a journal entry?', a: 'Yes. Issuing debits accounts receivable and credits revenue; payment debits cash and credits receivable.' },
      { q: 'Can I see overdue balances?', a: 'The receivables page and dashboard both show outstanding and overdue totals computed from open invoices.' },
    ],
  },
  {
    slug: 'accounts-payable', name: 'Accounts payable', tag: 'Auto-categorisation & expense recognition', icon: 'wallet', paint: 'green', group: 'General ledger',
    h1: 'Pay bills with the books already done',
    sub: 'Capture vendor bills, route them for approval and keep expense recognition accurate without re-keying.',
    benefits: [
      { title: 'Capture once', body: 'Enter a bill or upload the document and the expense and payable are recorded together.' },
      { title: 'Approval before payment', body: 'Bills move from draft to approved to paid, so nothing goes out unreviewed.' },
      { title: 'Accurate cutoff', body: 'Expenses land in the period they belong to, which keeps month-end honest.' },
    ],
    sectionTitle: 'Payables built for finance teams', sectionSub: 'A clear path from received bill to cleared cash.',
    features: [
      { title: 'Vendor records', body: 'Maintain vendors with terms and a complete bill history.' },
      { title: 'Expense coding', body: 'Choose an expense account per bill and let the ledger handle the debit and credit.' },
      { title: 'Document attachments', body: 'Attach the source document to the bill and keep it in secure storage.' },
      { title: 'Payables aging', body: 'Know what is due this week and what is overdue, straight from open bills.' },
    ],
    faqs: [
      { q: 'What happens when I approve a bill?', a: 'LedgerOS debits the chosen expense account and credits accounts payable.' },
      { q: 'And when I mark it paid?', a: 'It debits accounts payable and credits cash.' },
    ],
  },
  {
    slug: 'bank-reconciliation', name: 'Bank reconciliation', tag: 'Transactions matched in seconds', icon: 'bank', paint: 'cyan', group: 'General ledger',
    h1: 'Reconcile in minutes, not days',
    sub: 'Import bank lines, see suggested matches against your ledger and clear differences with a click.',
    benefits: [
      { title: 'Import from a CSV', body: 'Bring in statement lines from any bank export and let LedgerOS parse them.' },
      { title: 'Smart match suggestions', body: 'Amounts and dates are compared against ledger cash activity to propose the likely match.' },
      { title: 'A clear unmatched list', body: 'What is left is exactly what needs a human decision.' },
    ],
    sectionTitle: 'Cash you can trust', sectionSub: 'Reconciliation that is part of the workflow instead of a month-end project.',
    features: [
      { title: 'Multiple bank accounts', body: 'Track each account separately with its own statement lines and status.' },
      { title: 'Match or create', body: 'Match a line to an existing entry or create the missing entry directly.' },
      { title: 'Reconciled vs. waiting', body: 'See reconciled, waiting and unmatched totals in one view.' },
      { title: 'Audit trail', body: 'Every match records who made it and when.' },
    ],
    faqs: [
      { q: 'Which file formats are supported?', a: 'CSV with date, description and amount columns.' },
      { q: 'Does matching change my ledger?', a: 'Matching only links a bank line to an existing entry. Creating a new entry from a line posts a real journal entry.' },
    ],
  },
  {
    slug: 'advanced-revenue-recognition', name: 'Advanced revenue recognition', tag: 'Complex revenue models', icon: 'dollar', paint: 'green', group: 'Advanced accounting',
    h1: 'Revenue recognition that follows the contract',
    sub: 'Model subscriptions, milestones and usage so revenue lands in the right period every time.',
    benefits: [
      { title: 'Schedules, generated', body: 'Recognition schedules are produced from the contract rather than rebuilt in a spreadsheet each month.' },
      { title: 'Deferred revenue, tracked', body: 'Billing ahead of service sits in deferred revenue and releases as it is earned.' },
      { title: 'Audit-friendly', body: 'Every recognised dollar traces back to a contract and a schedule line.' },
    ],
    sectionTitle: 'Built for ASC 606 workflows', sectionSub: 'Flexible enough for real contracts, strict enough for auditors.',
    features: [
      { title: 'Ratable recognition', body: 'Spread a contract value evenly across its service period.' },
      { title: 'Deferred and unbilled', body: 'Track contract assets and liabilities as billing and delivery diverge.' },
      { title: 'Waterfall reporting', body: 'See recognised and remaining revenue by month in one view.' },
      { title: 'Adjustments with history', body: 'Changes are posted as new entries, never silent edits.' },
    ],
    faqs: [
      { q: 'Does LedgerOS replace my revenue policy?', a: 'No. It automates the mechanics of your policy; your accountants still decide the policy.' },
      { q: 'Can I handle usage-based billing?', a: 'Usage can be loaded in bulk and recognised in the period it is delivered.' },
    ],
  },
  {
    slug: 'multi-entity-accounting', name: 'Multi-entity accounting', tag: 'Multi-currency and intercompany', icon: 'layers', paint: 'purple', group: 'Advanced accounting',
    h1: 'A global footprint in one ledger',
    sub: 'Run every entity from one place, with intercompany activity and consolidation handled by design.',
    benefits: [
      { title: 'All entities together', body: 'Switch between entities or view them combined, without maintaining separate systems.' },
      { title: 'Intercompany, simplified', body: 'Mirror entries keep both sides of an intercompany transaction in step.' },
      { title: 'Consolidated reporting', body: 'Roll up results across entities with eliminations accounted for.' },
    ],
    sectionTitle: 'Structure that scales with you', sectionSub: 'Add an entity without adding a new process.',
    features: [
      { title: 'Shared chart, local detail', body: 'Keep a consistent chart of accounts across entities with room for local needs.' },
      { title: 'Entity-level close', body: 'Close each entity on its own checklist and see overall progress.' },
      { title: 'Elimination entries', body: 'Intercompany balances are surfaced so you can eliminate them cleanly.' },
      { title: 'Role-based access', body: 'Control who can see and post in each entity.' },
    ],
    faqs: [
      { q: 'How many entities can I run?', a: 'Entity limits depend on your plan; see the pricing page.' },
      { q: 'Is multi-currency supported?', a: 'Amounts carry a currency code; foreign-currency translation workflows are on the roadmap.' },
    ],
  },
  {
    slug: 'flexible-gaap-reporting', name: 'Flexible GAAP reporting', tag: 'Customised reports for any audience', icon: 'chart', paint: 'amber', group: 'Advanced accounting',
    h1: 'Reports for every audience, from one ledger',
    sub: 'Income statement, balance sheet and trial balance are generated live and exportable in a click.',
    benefits: [
      { title: 'Always current', body: 'Reports read directly from posted entries, so there is nothing to refresh or reconcile.' },
      { title: 'Date-range control', body: 'Choose any period and see results instantly.' },
      { title: 'Export anywhere', body: 'Download CSVs for auditors, boards and lenders.' },
    ],
    sectionTitle: 'Reporting without the rebuild', sectionSub: 'Statements that tie out by construction.',
    features: [
      { title: 'Income statement', body: 'Revenue, cost and expense by account for any period.' },
      { title: 'Balance sheet', body: 'Assets, liabilities and equity as of any date, always balanced.' },
      { title: 'Trial balance', body: 'Debits and credits by account, with a built-in balance check.' },
      { title: 'Drill to entries', body: 'Move from a total to the journal entries behind it.' },
    ],
    faqs: [
      { q: 'Are reports GAAP-compliant?', a: 'They are prepared from double-entry data on an accrual basis. Presentation and disclosures remain your accountants\u2019 responsibility.' },
      { q: 'Can I export?', a: 'Yes, every report exports to CSV.' },
    ],
  },
  {
    slug: 'saas-reporting', name: 'Real-time reporting', tag: 'Investor-ready metrics & executive P&L', icon: 'gauge', paint: 'cyan', group: 'Advanced accounting',
    h1: 'Investor metrics without the Excel layer',
    sub: 'Revenue, cash, receivables and payables update the moment the ledger does.',
    benefits: [
      { title: 'A live snapshot', body: 'Your dashboard shows revenue, cash, AR and AP computed from the ledger on every load.' },
      { title: 'Trends, not just totals', body: 'Monthly revenue and cash movement are charted so direction is obvious.' },
      { title: 'One version of the truth', body: 'Board numbers and accounting numbers come from the same place.' },
    ],
    sectionTitle: 'Know where the business stands today', sectionSub: 'Executive-ready views built on posted data.',
    features: [
      { title: 'Revenue & cash', body: 'Month-to-date and trailing views of revenue and cash balance.' },
      { title: 'Receivables & payables', body: 'Outstanding and overdue totals with aging buckets.' },
      { title: 'Close progress', body: 'Checklist completion shown next to your financial snapshot.' },
      { title: 'Pinned reports', body: 'Keep the reports you open every week one click away.' },
    ],
    faqs: [
      { q: 'Are metrics stored or calculated?', a: 'Calculated live from posted journal entries.' },
      { q: 'Can I share a report?', a: 'Export to CSV today; shareable links are on the roadmap.' },
    ],
  },
  {
    slug: 'audit-compliance', name: 'Audit & Compliance', tag: 'Audit-ready data with a trail', icon: 'shield', paint: 'purple', group: 'Platform',
    h1: 'Audit-ready, every day of the year',
    sub: 'Immutable posting, role-based access and a full activity trail make audit requests a lookup instead of a project.',
    benefits: [
      { title: 'Posted means posted', body: 'Posted entries are not edited; corrections are new, linked entries.' },
      { title: 'Row-level security', body: 'Your data is isolated per organisation at the database layer.' },
      { title: 'Traceable by default', body: 'Who created, approved and posted each record is stored with it.' },
    ],
    sectionTitle: 'Controls that are built in', sectionSub: 'Compliance as a property of the system, not a checklist after the fact.',
    features: [
      { title: 'Balanced-entry enforcement', body: 'The database rejects any entry whose debits and credits differ.' },
      { title: 'Period locks', body: 'Lock closed periods so history stays put.' },
      { title: 'Activity log', body: 'See notable actions across the workspace with timestamps.' },
      { title: 'Document storage', body: 'Keep source documents in private storage linked to records.' },
    ],
    faqs: [
      { q: 'Can entries be deleted?', a: 'Draft entries can be removed. Posted entries are reversed, not deleted.' },
      { q: 'Where is data stored?', a: 'In your Supabase-managed PostgreSQL database with row-level security.' },
    ],
  },
  {
    slug: 'multi-currency-accounting-software', name: 'Multi-currency accounting', tag: 'Global books, one ledger', icon: 'globe', paint: 'cyan', group: 'Advanced accounting',
    h1: 'Accounting that speaks every currency',
    sub: 'Record transactions in the currency they happened in and keep the base-currency picture clear.',
    benefits: [
      { title: 'Transaction currency', body: 'Entries carry a currency code so the original amount is never lost.' },
      { title: 'Base-currency reporting', body: 'Statements present in your reporting currency.' },
      { title: 'Fewer manual conversions', body: 'Stop converting in spreadsheets before you book.' },
    ],
    sectionTitle: 'Built for international teams', sectionSub: 'Handle global customers and vendors without a parallel process.',
    features: [
      { title: 'Currency on every record', body: 'Invoices, bills and bank accounts each carry a currency.' },
      { title: 'Consistent presentation', body: 'Choose the reporting currency for your organisation.' },
      { title: 'Roadmap: revaluation', body: 'Automated FX revaluation is planned and not yet available.' },
    ],
    faqs: [
      { q: 'Does LedgerOS revalue foreign balances?', a: 'Not yet. Currency is tracked on records; automated revaluation is on the roadmap.' },
    ],
  },
  {
    slug: 'accounting-automation', name: 'Accounting automation', tag: 'Close faster with fewer clicks', icon: 'bolt', paint: 'green', group: 'Platform',
    h1: 'Automate the work, not the judgement',
    sub: 'Repeatable accounting tasks run on rules and schedules so your team reviews outcomes instead of producing them.',
    benefits: [
      { title: 'Rules over repetition', body: 'Define the pattern once and apply it every period.' },
      { title: 'Exceptions only', body: 'You see what needs a decision, not everything that happened.' },
      { title: 'Consistent by design', body: 'Automation removes the variance that comes from manual keying.' },
    ],
    sectionTitle: 'Automation across the close', sectionSub: 'Where LedgerOS removes manual steps.',
    features: [
      { title: 'Auto-posting', body: 'Invoices, bills and payments post their own entries.' },
      { title: 'Checklist tracking', body: 'Close tasks are tracked and progress is visible to everyone.' },
      { title: 'Bulk imports', body: 'Load large sets of records from files in one step.' },
      { title: 'AI drafting', body: 'Aura drafts entries from descriptions for your approval.' },
    ],
    faqs: [
      { q: 'Is anything posted without approval?', a: 'System-generated entries from invoices and bills post as part of those workflows; AI-drafted entries always wait for a person.' },
    ],
  },
  {
    slug: 'ai-accounting-software', name: 'AI accounting software', tag: 'AI with accounting-grade guardrails', icon: 'spark', paint: 'purple', group: 'Platform',
    h1: 'AI accounting you can actually trust',
    sub: 'Guardrails first: structured outputs, deterministic maths and human approval around every AI action.',
    benefits: [
      { title: 'Structured, validated output', body: 'AI responses are parsed against a schema and rejected if they do not balance.' },
      { title: 'Deterministic numbers', body: 'Calculations happen in code, never in the model.' },
      { title: 'Metered and logged', body: 'Every AI request is counted against your plan.' },
    ],
    sectionTitle: 'The difference between demo AI and production AI', sectionSub: 'What we put around the model matters as much as the model.',
    features: [
      { title: 'Grounded context', body: 'Only your organisation\u2019s data is provided as context.' },
      { title: 'Schema validation', body: 'Entry proposals are validated before they reach you.' },
      { title: 'Human in the loop', body: 'Drafts need approval to post.' },
      { title: 'Graceful limits', body: 'Clear errors when a limit is reached or the AI service is unavailable.' },
    ],
    faqs: [
      { q: 'Which AI provider is used?', a: 'Google Gemini, configured by the workspace operator through a server-side API key.' },
    ],
  },
  {
    slug: 'ai-bookkeeping-software', name: 'AI bookkeeping software', tag: 'Bookkeeping that keeps up', icon: 'book', paint: 'amber', group: 'Platform',
    h1: 'Bookkeeping that keeps itself current',
    sub: 'Describe a transaction in plain language and review a ready-to-post entry.',
    benefits: [
      { title: 'From sentence to entry', body: 'Aura turns a description into a balanced draft.' },
      { title: 'Categorised consistently', body: 'Entries use your chart of accounts, not generic labels.' },
      { title: 'Reviewed, then posted', body: 'Nothing posts until you say so.' },
    ],
    sectionTitle: 'Bookkeeping, minus the backlog', sectionSub: 'Keep up with day-to-day activity in minutes.',
    features: [
      { title: 'Plain-language capture', body: 'Type what happened and get a proposed entry.' },
      { title: 'Chart-aware', body: 'Suggestions only use accounts that exist in your chart.' },
      { title: 'Easy corrections', body: 'Edit the draft before posting.' },
    ],
    faqs: [
      { q: 'Can small teams use this?', a: 'Yes. The Starter plan is built for lean finance teams.' },
    ],
  },
  {
    slug: 'accounting-software-multiple-businesses', name: 'Accounting for multiple businesses', tag: 'Many companies, one workspace', icon: 'layers', paint: 'green', group: 'Advanced accounting',
    h1: 'Run every business from one place',
    sub: 'Operators and accounting firms can manage several companies without juggling logins.',
    benefits: [
      { title: 'One login, many companies', body: 'Create and switch between organisations from one account.' },
      { title: 'Isolated data', body: 'Each organisation is separated by row-level security.' },
      { title: 'Consistent setup', body: 'Every new organisation starts from a ready chart of accounts.' },
    ],
    sectionTitle: 'Built for portfolios and firms', sectionSub: 'Manage growth without multiplying tools.',
    features: [
      { title: 'Organisation switcher', body: 'Move between companies from the app header.' },
      { title: 'Standard templates', body: 'Seeded chart of accounts and close checklist.' },
      { title: 'Team access', body: 'Invite colleagues to the organisations they need.' },
    ],
    faqs: [
      { q: 'Can one user belong to several organisations?', a: 'Yes. Membership is stored per organisation.' },
    ],
  },
];
export const productBySlug = (s: string) => products.find((p) => p.slug === s);

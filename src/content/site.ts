export const SITE = { name: 'LedgerOS', url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000', tagline: 'The ledger operating system for modern finance teams' };

export type Plan = { id: 'starter' | 'growth' | 'scale'; name: string; price: number; blurb: string; link: string; auraLimit: number; entities: number; seats: number; features: string[]; popular?: boolean };
export const plans: Plan[] = [
  { id: 'starter', name: 'Starter', price: 47, blurb: 'For lean teams moving off spreadsheets.', link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER ?? '', auraLimit: 50, entities: 1, seats: 2,
    features: ['1 organisation', '2 team seats', 'General ledger, AR and AP', 'Bank reconciliation (CSV)', 'Close checklist', 'Standard reports with CSV export', '50 Aura AI requests / month'] },
  { id: 'growth', name: 'Growth', price: 57, blurb: 'For growing teams that close every month.', link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH ?? '', auraLimit: 250, entities: 3, seats: 5, popular: true,
    features: ['3 organisations', '5 team seats', 'Everything in Starter', 'Document storage', 'Priority email support', '250 Aura AI requests / month'] },
  { id: 'scale', name: 'Scale', price: 97, blurb: 'For multi-entity teams and firms.', link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE ?? '', auraLimit: 1000, entities: 10, seats: 15,
    features: ['10 organisations', '15 team seats', 'Everything in Growth', 'Audit activity log', 'Onboarding session', '1,000 Aura AI requests / month'] },
];
export const TRIAL_AURA_LIMIT = 10;

export const navProduct = [
  { heading: 'General ledger', items: [['continuous-close-ledger', 'Continuous Close ledger', 'AI-native close architecture'], ['accounts-receivable', 'Accounts receivable', 'Automated invoicing & contracts'], ['accounts-payable', 'Accounts payable', 'Auto-categorisation & expense recognition'], ['bank-reconciliation', 'Bank reconciliation', 'Transactions matched in seconds']] },
  { heading: 'Advanced accounting', items: [['advanced-revenue-recognition', 'Advanced revenue recognition', 'Complex revenue models'], ['multi-entity-accounting', 'Multi-entity accounting', 'Multi-currency and intercompany'], ['flexible-gaap-reporting', 'Flexible GAAP reporting', 'Customised reports for any audience'], ['saas-reporting', 'Real-time reporting', 'Investor-ready metrics & executive P&L']] },
  { heading: 'Platform', items: [['aura-ai', 'Aura AI', 'AI that acts on your live ledger'], ['audit-compliance', 'Audit & Compliance', 'Audit-ready data with a trail']] },
];
export const faqsHome = [
  { q: 'What is LedgerOS?', a: 'LedgerOS is a cloud ledger for finance teams: general ledger, receivables, payables, bank reconciliation, close tracking, reporting and an AI assistant grounded in your own data.' },
  { q: 'Is Aura AI safe to use on real books?', a: 'Aura never posts on its own. It answers from deterministic figures computed in code and returns draft entries that must balance and that a person approves.' },
  { q: 'How is my data protected?', a: 'Data lives in PostgreSQL with Row Level Security so each organisation can only see its own records.' },
];

export type Scenario = { slug: string; company: string; role: string; title: string; quote: string; metric: string; metricLabel: string; paint: 'purple' | 'green' | 'cyan' | 'amber'; body: string[] };
export const scenarios: Scenario[] = [
  { slug: 'subscription-software-close', company: 'Northwind Analytics', role: 'Controller', title: 'A subscription software team shortens its close', metric: '5 \u2192 2', metricLabel: 'days to close (modelled)', paint: 'purple',
    quote: 'We want invoices, deferred revenue and bank lines to stop living in three different files.',
    body: ['This is an illustrative scenario, not a real customer story. It shows how a fictional software company might use LedgerOS.', 'The team issues invoices in LedgerOS so receivables and revenue post together. Bank lines are imported weekly and matched. The close checklist replaces a shared spreadsheet.'] },
  { slug: 'multi-location-group', company: 'Harbor & Pine Hospitality', role: 'Finance Lead', title: 'A multi-location group moves to one ledger', metric: '4 \u2192 1', metricLabel: 'systems consolidated (modelled)', paint: 'green',
    quote: 'Each property should have its own books, and we should still see the group on one page.',
    body: ['Illustrative scenario with a fictional company.', 'Each property is its own organisation with a seeded chart of accounts and checklist. Payables are approved per property.'] },
  { slug: 'bookkeeping-firm', company: 'Lantern Advisory', role: 'Partner', title: 'An advisory firm standardises client setups', metric: '1 login', metricLabel: 'for many clients (modelled)', paint: 'cyan',
    quote: 'Every client should start from the same clean chart and checklist.',
    body: ['Illustrative scenario with a fictional firm.', 'The firm creates one organisation per client from the same seeded template and invites client contacts where needed.'] },
  { slug: 'nonprofit-board-reporting', company: 'Riverbend Foundation', role: 'Operations Manager', title: 'A small nonprofit produces board reports in minutes', metric: '< 10 min', metricLabel: 'to export statements (modelled)', paint: 'amber',
    quote: 'Our board wants a clean P&L and balance sheet without a week of prep.',
    body: ['Illustrative scenario with a fictional organisation.', 'Statements are read live from posted entries and exported to CSV for the board pack.'] },
];
export const scenarioBySlug = (s: string) => scenarios.find((x) => x.slug === s);

export const helpArticles = [
  { cat: 'Getting started', items: ['Create your workspace', 'Understand the seeded chart of accounts', 'Post your first journal entry', 'Invite a teammate'] },
  { cat: 'Receivables & payables', items: ['Create a customer and invoice', 'Record a payment', 'Add a vendor and bill', 'Approve and pay a bill'] },
  { cat: 'Bank reconciliation', items: ['Import a bank CSV', 'Match a bank line', 'Create an entry from a bank line'] },
  { cat: 'Aura AI', items: ['Ask a question about your ledger', 'Draft an entry with Aura', 'How Aura usage is counted'] },
  { cat: 'Billing', items: ['Choose a plan', 'How subscriptions are activated', 'Change or cancel your plan'] },
];

import type { Metadata } from 'next';
import { Legal } from '@/components/Prose';
export const metadata: Metadata = { title: 'Security' };
export default function P() { return <Legal title="Security" sections={[['Data isolation','Every table is protected by Row Level Security keyed to organisation membership.'],['Ledger integrity','Debits must equal credits on posted entries, enforced by database constraints.'],['Secrets','Service keys and API keys are server-side only and never exposed to the browser.'],['Reporting','Report vulnerabilities through the contact page.']]} />; }

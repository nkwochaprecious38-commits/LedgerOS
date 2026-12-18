import type { Metadata } from 'next';
import { Legal } from '@/components/Prose';
export const metadata: Metadata = { title: 'Data Processing Addendum' };
export default function P() { return <Legal title="Data Processing Addendum" sections={[['Roles','You are the controller of your financial data; LedgerOS acts as processor.'],['Processing','Only on your documented instructions to deliver the service.'],['Security measures','Encryption in transit, Row Level Security and access controls.']]} />; }

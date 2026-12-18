import type { Metadata } from 'next';
import { Legal } from '@/components/Prose';
export const metadata: Metadata = { title: 'Master Services Agreement' };
export default function P() { return <Legal title="Master Services Agreement" sections={[['Scope','Template terms governing enterprise use of LedgerOS.'],['Fees','As set out in your order form.'],['Term','Renews monthly unless cancelled.'],['Confidentiality','Each party protects the other\u2019s confidential information.']]} />; }

import type { Metadata } from 'next';
import { Legal } from '@/components/Prose';
export const metadata: Metadata = { title: 'Terms of Use' };
export default function P() { return <Legal title="Terms of Use" sections={[['Using the service','You may use LedgerOS in accordance with these terms and applicable law. You are responsible for the accuracy of the data you enter.'],['Accounts','Keep your credentials secure. You are responsible for activity under your account.'],['Subscriptions','Paid plans are billed monthly through Stripe and activate after payment is confirmed.'],['AI features','Aura AI output is generated automatically and must be reviewed by you before you rely on it or post it.'],['Liability','The service is provided as is to the extent permitted by law.']]} />; }

import type { Metadata } from 'next';
import { Legal } from '@/components/Prose';
export const metadata: Metadata = { title: 'Sub-processor list' };
export default function P() { return <Legal title="Sub-processor list" sections={[['Supabase','Database, authentication and file storage.'],['Stripe','Payment processing.'],['Google (Gemini)','AI processing when Aura AI is used.'],['Hostinger','Application hosting.']]} />; }

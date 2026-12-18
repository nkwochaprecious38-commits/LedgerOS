import type { Metadata } from 'next';
import { Legal } from '@/components/Prose';
export const metadata: Metadata = { title: 'Cookie Policy' };
export default function P() { return <Legal title="Cookie Policy" sections={[['What we use','Essential cookies keep you signed in. We do not use advertising cookies.'],['Managing cookies','You can clear or block cookies in your browser; signing in requires essential cookies.']]} />; }

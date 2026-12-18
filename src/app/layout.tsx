import type { Metadata } from 'next';
import './globals.css';
import { SITE } from '@/content/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'LedgerOS | The ledger operating system for modern finance teams', template: '%s | LedgerOS' },
  description: 'General ledger, receivables, payables, bank reconciliation, close tracking and Aura AI in one modern finance workspace.',
  icons: { icon: '/icon.png' },
  openGraph: { title: 'LedgerOS', description: SITE.tagline, type: 'website' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}

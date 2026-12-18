import type { Metadata } from 'next';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/newsreader';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'LeaseLedger | Lease Accounting Software with Auditable AI', template: '%s | LeaseLedger' },
  description: 'LeaseLedger automates ASC 842, IFRS 16, GASB 87 and FRS 102 lease accounting with AI extraction, deterministic calculations and a full audit trail.',
  icons: { icon: '/icon.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

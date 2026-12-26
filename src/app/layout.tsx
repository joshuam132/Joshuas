import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Joshua Mutinda · Aspiring Financial Analyst",
  description: "Portfolio of Joshua Mutinda: Bachelor of Commerce (Accounting Option, First Class Honours), CPA candidate, Erasmus+ scholar. Finance, data analysis and reporting.",
  openGraph: { title: "Joshua Mutinda · Aspiring Financial Analyst", description: "Portfolio of Joshua Mutinda: Bachelor of Commerce (Accounting Option, First Class Honours), CPA candidate, Erasmus+ scholar. Finance, data analysis and reporting.", url: 'https://joshua-mutinda.vercel.app/', type: 'website' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#14684e' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

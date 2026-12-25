import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Joshua Mutinda · Financial & Business Analyst',
  description:
    'Portfolio of Joshua Mutinda — Bachelor of Commerce (Accounting) graduate, CPA candidate, and Financial & Business Analyst based in Nairobi, Kenya.',
  openGraph: {
    title: 'Joshua Mutinda · Financial & Business Analyst',
    description:
      'Financial analysis, corporate accounting, business intelligence, and strategic advisory.',
    url: 'https://joshua-mutinda.vercel.app/',
    siteName: 'Joshua Mutinda',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} dark`} suppressHydrationWarning>
      <body className="bg-[#F8FAFC] text-[#334155] dark:bg-[#0B1120] dark:text-[#94A3B8] antialiased transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}

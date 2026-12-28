import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://joshua-mutinda.vercel.app'),
  title: 'Joshua Mutinda · Accounting & Finance Graduate',
  description:
    'Portfolio of Joshua Mutinda — Bachelor of Commerce (Accounting) graduate, CPA Post Advanced Level candidate based in Nairobi, Kenya.',
  openGraph: {
    title: 'Joshua Mutinda · Accounting & Finance Graduate',
    description:
      'Accounting, reconciliations, reporting and Excel data analysis.',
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

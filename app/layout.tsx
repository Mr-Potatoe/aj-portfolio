import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';
import { profile } from '@/lib/portfolio';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description:
    'Portfolio of AJ Arns Jayme, a junior web developer building billing, payroll, civic, and operations systems with Next.js, TypeScript, MySQL, and PHP.',
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description: 'Full-stack web developer portfolio with live demos and public GitHub repositories.',
    url: 'https://aj-portfolio-uonz.vercel.app',
    siteName: profile.name,
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-white text-slate-900 antialiased`}>{children}</body>
    </html>
  );
}

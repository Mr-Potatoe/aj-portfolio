import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AJ Arns Jayme | Web Developer',
  description: 'BS Information Systems graduate and junior web developer specializing in React, Next.js, TypeScript, and modern web technologies. Building clean, functional, and responsive interfaces.',
  openGraph: {
    title: 'AJ Arns Jayme | Web Developer',
    description: 'Junior web developer focused on clean interfaces and seamless user experiences.',
    url: 'https://aj-portfolio-omega.vercel.app',
    siteName: 'AJ Arns Jayme',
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
      <body className={`${inter.className} bg-white text-slate-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';
import { IBM_Plex_Mono, IBM_Plex_Sans, Pixelify_Sans } from 'next/font/google';
import { profile } from '@/lib/portfolio';

const sans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });
const pixel = Pixelify_Sans({ subsets: ['latin'], variable: '--font-pixel' });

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
      <body className={`${sans.variable} ${mono.variable} ${pixel.variable} ${sans.className} bg-white text-ink antialiased`}>
        {children}
      </body>
    </html>
  );
}

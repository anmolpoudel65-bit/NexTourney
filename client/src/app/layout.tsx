import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'NexTourney — Real-Time Esports Tournament Platform',
    template: '%s | NexTourney',
  },
  description:
    'Unifying dynamic bracket orchestration, live match streaming & synchronized watch parties, automated proof verification, and eSewa/Khalti reconciliation.',
};

interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col bg-[#0F172A] text-slate-50 selection:bg-[#2563EB]/40 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

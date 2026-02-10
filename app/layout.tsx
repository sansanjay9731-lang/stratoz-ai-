import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans, Orbitron } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-heading',
  subsets: ['latin'],
});

const orbitron = Orbitron({
  variable: '--font-logo',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Stratoz AI | Global Compliance & Governance Consulting',
  description: 'Proactive DPDP compliance, DPO-as-a-Service, and AI-enabled governance for global enterprises.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${plusJakarta.variable} ${orbitron.variable} antialiased bg-[#FAFAFA] text-[#111827] min-h-screen flex flex-col font-sans`}
        suppressHydrationWarning
      >
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

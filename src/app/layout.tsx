import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { Header } from '@/components/layout/Header';
import { TopBanner } from '@/components/layout/TopBanner';
import { siteConfig } from '@/data/site-config';
import { getDestinations } from '@/lib/data';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const destinations = getDestinations();

  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-canvas text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-peacock focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <TopBanner />
        <Header destinations={destinations} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer destinations={destinations} />
        <FloatingActions />
      </body>
    </html>
  );
}

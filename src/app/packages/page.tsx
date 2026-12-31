import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { AllPackagesClient } from '@/components/packages/AllPackagesClient';
import { getAllPackages, getDestinations } from '@/lib/data';
import { getDestinationImage } from '@/lib/destination-images';
import { siteConfig } from '@/data/site-config';
import heroBg from '@/images/destinations/himachal.webp';

export const metadata: Metadata = {
  title: `All Tour Packages | ${siteConfig.name}`,
  description: `Explore all curated India tour packages by ${siteConfig.name} across Himachal, Spiti, Leh Ladakh, Kashmir, Uttarakhand, Rajasthan, Kerala, and Goa.`,
};

interface PackagesPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function PackagesPage({ searchParams }: PackagesPageProps) {
  const { q = '' } = await searchParams;
  const packages = getAllPackages();
  const destinations = getDestinations();

  const fallbackImages: Record<string, string> = {};
  for (const dest of destinations) {
    fallbackImages[dest.slug] = getDestinationImage(dest.slug);
  }

  return (
    <div className="bg-canvas pb-16">
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden bg-[#082E36] py-14 text-white sm:py-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${heroBg.src}')` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071C24]/85 via-[#071C24]/60 to-[#071C24]/35"
        />

        <div className="relative z-10 mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-white/80"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-white">All Packages</span>
          </nav>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            All Tour Packages
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Browse all {packages.length} customised holiday &amp; spiritual tour packages across{' '}
            {destinations.length} destinations in India — with verified stays, private cabs, and
            transparent pricing.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
            <span className="tabular-nums">{packages.length}</span>
            <span>Curated Packages Available</span>
          </div>
        </div>
      </section>

      <AllPackagesClient
        packages={packages}
        destinations={destinations}
        fallbackImages={fallbackImages}
        initialQuery={q}
      />
    </div>
  );
}

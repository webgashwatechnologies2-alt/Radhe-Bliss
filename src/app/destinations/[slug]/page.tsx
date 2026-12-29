import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { DestinationPackagesClient } from '@/components/destination/DestinationPackagesClient';
import { getAllPackages, getDestinationBySlug, getDestinations } from '@/lib/data';
import { getDestinationImage } from '@/lib/destination-images';

interface DestinationPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getDestinations().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: DestinationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) {
    return { title: 'Destination Not Found' };
  }
  return {
    title: `${destination.name} Tour Packages`,
    description: `Explore curated ${destination.name} holiday packages with private transfers, verified stays, and customisable itineraries.`,
  };
}

export default async function DestinationPage({ params }: DestinationPageProps) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const destPackages = getAllPackages().filter(
    (pkg) => pkg.destinationSlug === destination.slug
  );

  return (
    <div className="bg-canvas pb-16">
      {/* Destination Hero Banner */}
      <section className="relative overflow-hidden bg-[#082E36] py-14 text-white sm:py-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${getDestinationImage(destination.slug)}')` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071C24]/60 via-[#071C24]/0 to-[#071C24]/0"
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
            <span className="text-white">{destination.name}</span>
          </nav>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {destination.name} Tour Packages
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Handpicked {destination.name} itineraries featuring verified stays, private cab
            transfers, flexible sightseeing, and transparent pricing.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
            <span className="tabular-nums">{destPackages.length}</span>
            <span>Curated Packages Available</span>
          </div>
        </div>
      </section>

      {/* Packages Filter Bar & Grid */}
      <DestinationPackagesClient
        destination={destination}
        packages={destPackages}
      />
    </div>
  );
}

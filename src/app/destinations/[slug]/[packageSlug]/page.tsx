import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PackageDetailClient } from '@/components/package/PackageDetailClient';
import { PACKAGE_OVERRIDES } from '@/data/package-overrides';
import { getAllPackages, getDestinationBySlug, getPackageBySlug } from '@/lib/data';

interface DestinationPackageDetailPageProps {
  params: Promise<{ slug: string; packageSlug: string }>;
}

export async function generateStaticParams() {
  return getAllPackages().map((pkg) => ({
    slug: pkg.destinationSlug,
    packageSlug: pkg.slug,
  }));
}

export async function generateMetadata({
  params,
}: DestinationPackageDetailPageProps): Promise<Metadata> {
  const { slug, packageSlug } = await params;
  const pkg = getPackageBySlug(packageSlug);
  if (!pkg || pkg.destinationSlug !== slug) {
    return { title: 'Package Not Found' };
  }
  const override = PACKAGE_OVERRIDES[packageSlug];
  const title = override?.title ?? pkg.title;
  const route = override?.route ?? pkg.route;
  const days = override?.itinerary?.length ?? pkg.duration.days;
  const nights = override?.itinerary?.length
    ? Math.max(1, days - 1)
    : pkg.duration.nights;
  const durationLabel = override?.duration?.label ?? `${nights}N/${days}D`;
  return {
    title: `${title} (${durationLabel})`,
    description: `Explore ${title} covering ${route}. Customisable stays, private transfers, and guided sightseeing.`,
  };
}

export default async function DestinationPackageDetailPage({
  params,
}: DestinationPackageDetailPageProps) {
  const { slug, packageSlug } = await params;
  const pkg = getPackageBySlug(packageSlug);

  if (!pkg || pkg.destinationSlug !== slug) {
    notFound();
  }

  const override = PACKAGE_OVERRIDES[packageSlug];
  const mergedPkg = override ? { ...pkg, ...override } : pkg;

  if (override?.itinerary?.length && !override.duration) {
    const days = override.itinerary.length;
    const nights = Math.max(1, days - 1);
    mergedPkg.duration = {
      nights,
      days,
      label: `${nights}N/${days}D`,
    };
  }

  const destination = getDestinationBySlug(pkg.destinationSlug);
  const destinationName = destination?.name ?? pkg.destinationSlug;

  const relatedPackages = getAllPackages()
    .filter(
      (item) =>
        item.slug !== pkg.slug && item.destinationSlug === pkg.destinationSlug
    )
    .slice(0, 4);

  return (
    <PackageDetailClient
      pkg={mergedPkg}
      destinationName={destinationName}
      relatedPackages={relatedPackages}
    />
  );
}

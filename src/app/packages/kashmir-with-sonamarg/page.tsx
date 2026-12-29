import type { Metadata } from 'next';
import { PackageDetailClient } from '@/components/package/PackageDetailClient';
import { getAllPackages, getDestinationBySlug, getPackageBySlug } from '@/lib/data';

// Import this package's own unique local image here
import packageHeroImg from '@/images/destinations/kashmir.webp';

const PACKAGE_SLUG = 'trails-of-kashmir';

export const metadata: Metadata = {
  title: 'Trails of Kashmir | Shikara Rides, Glaciers & Meadows',
  description:
    'Explore Trails of Kashmir | Shikara Rides, Glaciers & Meadows with customisable stays, private transfers, and guided sightseeing.',
};

export default function KashmirWithSonamargPage() {
  const pkg = getPackageBySlug(PACKAGE_SLUG);
  if (!pkg) return null;

  // Customize title, route, price, itinerary, inclusions, etc. for this package here
  const customPkg = {
    ...pkg,
    image: packageHeroImg.src,
  };

  const destination = getDestinationBySlug(pkg.destinationSlug);
  const destinationName = destination?.name ?? 'kashmir';

  const relatedPackages = getAllPackages()
    .filter(
      (item) =>
        item.slug !== pkg.slug && item.destinationSlug === pkg.destinationSlug
    )
    .slice(0, 3);

  return (
    <PackageDetailClient
      pkg={customPkg}
      destinationName={destinationName}
      relatedPackages={relatedPackages}
    />
  );
}

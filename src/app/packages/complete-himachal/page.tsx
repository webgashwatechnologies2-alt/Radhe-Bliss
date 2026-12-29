import type { Metadata } from 'next';
import { PackageDetailClient } from '@/components/package/PackageDetailClient';
import { getAllPackages, getDestinationBySlug, getPackageBySlug } from '@/lib/data';

// Import this package's own unique local image here
import packageHeroImg from '@/images/destinations/himachal.webp';

const PACKAGE_SLUG = 'shimla-manali-dalhousie-package';

export const metadata: Metadata = {
  title: 'Shimla Manali Dalhousie Package From Delhi',
  description:
    'Explore Shimla Manali Dalhousie Package From Delhi with customisable stays, private transfers, and guided sightseeing.',
};

export default function CompleteHimachalPage() {
  const pkg = getPackageBySlug(PACKAGE_SLUG);
  if (!pkg) return null;

  // Customize title, route, price, itinerary, inclusions, etc. for this package here
  const customPkg = {
    ...pkg,
    image: packageHeroImg.src,
  };

  const destination = getDestinationBySlug(pkg.destinationSlug);
  const destinationName = destination?.name ?? 'himachal';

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

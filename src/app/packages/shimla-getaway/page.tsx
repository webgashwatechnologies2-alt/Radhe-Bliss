import type { Metadata } from 'next';
import { PackageDetailClient } from '@/components/package/PackageDetailClient';
import { getAllPackages, getDestinationBySlug, getPackageBySlug } from '@/lib/data';

import packageHeroImg from '@/images/destinations/himachal.webp';
import galleryImg1 from '@/images/destinations/himachal.webp';
import galleryImg2 from '@/images/destinations/himachal.webp';
import galleryImg3 from '@/images/destinations/himachal.webp';
import galleryImg4 from '@/images/destinations/himachal.webp';
import transferImg from '@/images/destinations/himachal.webp';
import activityImg1 from '@/images/destinations/himachal.webp';
import activityImg2 from '@/images/destinations/himachal.webp';
import activityImg3 from '@/images/destinations/himachal.webp';
import hotelImg1 from '@/images/destinations/himachal.webp';
import hotelImg2 from '@/images/destinations/himachal.webp';
import hotelImg3 from '@/images/destinations/himachal.webp';

const PACKAGE_SLUG = 'manalichandratal-kaza';

export const metadata: Metadata = {
  title: 'manali-chandratal-kaza',
  description:
    'Explore manali-chandratal-kaza with customisable stays, private transfers, and guided sightseeing.',
};

export default function ShimlaGetawayPage() {
  const pkg = getPackageBySlug(PACKAGE_SLUG);
  if (!pkg) return null;

  const customPkg = {
    ...pkg,
    image: packageHeroImg.src,
    gallery: [
      galleryImg1.src,
      galleryImg2.src,
      galleryImg3.src,
      galleryImg4.src,
    ],
    // Har day ki alag itinerary aur images yahan set / change karein
    itinerary: pkg.itinerary.map((day) => ({
      ...day,
      image: packageHeroImg.src,
      transferImage: transferImg.src,
      activityImages: [activityImg1.src, activityImg2.src, activityImg3.src],
      hotelImages: [hotelImg1.src, hotelImg2.src, hotelImg3.src],
      highlightImages: [
        activityImg1.src,
        activityImg2.src,
        activityImg3.src,
        galleryImg1.src,
        galleryImg2.src,
      ],
    })),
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

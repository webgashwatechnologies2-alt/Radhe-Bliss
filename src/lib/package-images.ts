import { PACKAGE_OVERRIDES } from '@/data/package-overrides';
import { getDestinationImage } from './destination-images';

/**
 * Returns the unique image for a package slug from `src/data/package-overrides.ts`
 * if configured, otherwise falls back to the destination's default image.
 */
export function getPackageImage(packageSlug: string, destinationSlug: string): string {
  return PACKAGE_OVERRIDES[packageSlug]?.image ?? getDestinationImage(destinationSlug);
}

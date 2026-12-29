import type { TravelPackage } from '@/types/travel';
import { PACKAGES_DATA } from './packages-data';

export interface PackageOverride extends Partial<TravelPackage> {
  image?: string;
}

export const PACKAGE_OVERRIDES: Record<string, PackageOverride> = PACKAGES_DATA;

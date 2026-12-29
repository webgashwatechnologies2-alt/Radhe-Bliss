import { packages } from '@/data/packages';
import type { PackageFilters, PaginatedPackages, TravelPackage } from '@/types/travel';

export function getAllPackages(): TravelPackage[] {
  return packages;
}

export function getPackageBySlug(slug: string): TravelPackage | undefined {
  return packages.find((p) => p.slug === slug);
}

export function getPackagesByDestination(destinationSlug: string): TravelPackage[] {
  return packages.filter((p) => p.destinationSlug === destinationSlug);
}

export function getTrendingPackages(limit = 6): TravelPackage[] {
  return packages.filter((p) => p.isTrending).slice(0, limit);
}

export function getRelatedPackages(pkg: TravelPackage, limit = 3): TravelPackage[] {
  return packages
    .filter((p) => p.slug !== pkg.slug && p.destinationSlug === pkg.destinationSlug)
    .slice(0, limit);
}

export function filterPackages(filters: PackageFilters = {}): PaginatedPackages {
  const { destination, theme, duration, page = 1, limit = 9 } = filters;

  const filtered = packages.filter((pkg) => {
    if (destination && pkg.destinationSlug !== destination) return false;
    if (theme && !pkg.themes.some((t) => t.toLowerCase() === theme.toLowerCase())) {
      return false;
    }
    if (duration === 'short' && pkg.duration.days > 4) return false;
    if (duration === 'medium' && (pkg.duration.days < 5 || pkg.duration.days > 7)) return false;
    if (duration === 'long' && pkg.duration.days < 8) return false;
    return true;
  });

  const safeLimit = Math.max(1, limit);
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * safeLimit;

  return {
    items: filtered.slice(start, start + safeLimit),
    total,
    page: safePage,
    totalPages,
  };
}

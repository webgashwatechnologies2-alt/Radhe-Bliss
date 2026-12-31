'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock, MapPin, Search, X } from 'lucide-react';
import { getPackageImage } from '@/lib/package-images';
import type { Destination, TravelPackage } from '@/types/travel';

interface AllPackagesClientProps {
  packages: TravelPackage[];
  destinations: Destination[];
  fallbackImages: Record<string, string>;
  initialQuery?: string;
}

type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'duration-asc';

export function AllPackagesClient({
  packages,
  destinations,
  fallbackImages,
  initialQuery = '',
}: AllPackagesClientProps) {
  const [selectedDest, setSelectedDest] = useState<string>('all');
  const [query, setQuery] = useState<string>(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');

  const destinationNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const d of destinations) {
      map[d.slug] = d.name;
    }
    return map;
  }, [destinations]);

  const filteredPackages = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = packages.filter((pkg) => {
      if (selectedDest !== 'all' && pkg.destinationSlug !== selectedDest) {
        return false;
      }
      if (!q) return true;
      const destName = (destinationNameMap[pkg.destinationSlug] ?? '').toLowerCase();
      return (
        pkg.title.toLowerCase().includes(q) ||
        pkg.route.toLowerCase().includes(q) ||
        destName.includes(q) ||
        pkg.themes.some((t) => t.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort(
        (a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER)
      );
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    }
    if (sortBy === 'duration-asc') {
      return [...list].sort((a, b) => a.duration.days - b.duration.days);
    }
    return list;
  }, [packages, selectedDest, query, sortBy, destinationNameMap]);

  return (
    <section className="mx-auto max-w-[1480px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Controls Bar: Search + Sort */}
      <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destination, package, route..."
              aria-label="Search packages"
              className="h-11 w-full rounded-xl border border-border bg-canvas/60 pl-10 pr-9 text-sm text-ink placeholder:text-muted focus:border-[#E11D2E] focus:bg-surface focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:bg-canvas hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 md:justify-end">
            <p className="text-xs font-medium text-muted sm:text-sm">
              Showing{' '}
              <span className="font-bold tabular-nums text-ink">
                {filteredPackages.length}
              </span>{' '}
              of <span className="tabular-nums">{packages.length}</span> packages
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort packages"
              className="h-10 rounded-xl border border-border bg-surface px-3 text-xs font-semibold text-ink focus:border-[#E11D2E] focus:outline-none sm:text-sm"
            >
              <option value="recommended">Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="duration-asc">Duration: Short First</option>
            </select>
          </div>
        </div>

        {/* Destination Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter packages by destination"
          className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDest === 'all'}
            onClick={() => setSelectedDest('all')}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              selectedDest === 'all'
                ? 'border-ink bg-ink text-white'
                : 'border-border bg-surface text-muted hover:border-ink/30 hover:text-ink'
            }`}
          >
            All Destinations ({packages.length})
          </button>
          {destinations.map((dest) => {
            const count = packages.filter((p) => p.destinationSlug === dest.slug).length;
            const isActive = selectedDest === dest.slug;
            return (
              <button
                key={dest.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedDest(dest.slug)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? 'border-[#E11D2E] bg-[#E11D2E] text-white'
                    : 'border-border bg-surface text-muted hover:border-[#E11D2E]/40 hover:text-ink'
                }`}
              >
                {dest.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Packages Grid */}
      {filteredPackages.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center">
          <p className="text-lg font-bold text-ink">No matching packages found</p>
          <p className="mt-1.5 text-sm text-muted">
            Try clearing your search or choosing another destination.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedDest('all');
            }}
            className="mt-5 inline-flex h-10 items-center justify-center rounded-full bg-[#E11D2E] px-5 text-xs font-bold text-white hover:bg-[#C81827]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPackages.map((pkg) => {
            const imageSrc =
              getPackageImage(pkg.slug, pkg.destinationSlug) ||
              fallbackImages[pkg.destinationSlug];
            const destName = destinationNameMap[pkg.destinationSlug] ?? pkg.destinationSlug;
            const href = `/destinations/${pkg.destinationSlug}/${pkg.slug}`;

            return (
              <article
                key={`${pkg.destinationSlug}-${pkg.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(30,36,40,0.09)]"
              >
                <Link
                  href={href}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-canvas"
                >
                  {imageSrc && (
                    <img
                      src={imageSrc}
                      alt={pkg.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-ink shadow-xs">
                    {destName}
                  </span>
                  {pkg.isTrending && (
                    <span className="absolute right-3 top-3 rounded-full bg-[#E11D2E] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-xs">
                      Trending
                    </span>
                  )}
                  <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                    <Clock className="h-3 w-3" />
                    {pkg.duration.label}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center gap-1 text-xs text-muted">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E11D2E]" />
                      <span className="truncate">{pkg.route}</span>
                    </div>
                    <h2 className="mt-1.5 line-clamp-2 text-base font-bold leading-snug text-ink">
                      <Link href={href} className="hover:text-[#E11D2E]">
                        {pkg.title}
                      </Link>
                    </h2>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/80 pt-3.5">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                        Starting from
                      </p>
                      <p className="text-lg font-extrabold tabular-nums text-ink">
                        {pkg.price ? `₹${pkg.price.toLocaleString('en-IN')}` : 'On Request'}
                      </p>
                    </div>
                    <Link
                      href={href}
                      className="inline-flex h-9 items-center gap-1 rounded-full bg-ink px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#E11D2E]"
                    >
                      View
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

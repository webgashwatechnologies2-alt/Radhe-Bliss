'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Car,
  ChevronRight,
  Hotel,
  MapPin,
  MessageCircle,
  SlidersHorizontal,
  Sparkles,
  Star,
  Utensils,
} from 'lucide-react';
import type { Destination, TravelPackage, TravelTheme } from '@/types/travel';
import { getPackageImage } from '@/lib/package-images';

interface DestinationPackagesClientProps {
  destination: Destination;
  packages: TravelPackage[];
}

type SortKey = 'default' | 'price-asc' | 'price-desc' | 'duration-asc';
type DurationFilter = 'all' | 'short' | 'medium' | 'long';
type BudgetFilter = 'all' | 'under-20k' | '20k-30k' | 'above-30k';

function getPackagePrice(pkg: TravelPackage) {
  return pkg.price ?? 12900 + pkg.duration.nights * 2200;
}

export function DestinationPackagesClient({
  destination,
  packages,
}: DestinationPackagesClientProps) {
  const [sortBy, setSortBy] = useState<SortKey>('default');
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('all');
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilter>('all');
  const [selectedThemes, setSelectedThemes] = useState<TravelTheme[]>([]);

  const toggleTheme = (theme: TravelTheme) => {
    setSelectedThemes((prev) =>
      prev.includes(theme) ? prev.filter((t) => t !== theme) : [...prev, theme]
    );
  };

  const resetFilters = () => {
    setDurationFilter('all');
    setBudgetFilter('all');
    setSelectedThemes([]);
    setSortBy('default');
  };

  const filteredPackages = useMemo(() => {
    let list = [...packages];

    if (durationFilter === 'short') {
      list = list.filter((p) => p.duration.days <= 4);
    } else if (durationFilter === 'medium') {
      list = list.filter((p) => p.duration.days >= 5 && p.duration.days <= 7);
    } else if (durationFilter === 'long') {
      list = list.filter((p) => p.duration.days >= 8);
    }

    if (budgetFilter === 'under-20k') {
      list = list.filter((p) => getPackagePrice(p) < 20000);
    } else if (budgetFilter === '20k-30k') {
      list = list.filter(
        (p) => getPackagePrice(p) >= 20000 && getPackagePrice(p) <= 30000
      );
    } else if (budgetFilter === 'above-30k') {
      list = list.filter((p) => getPackagePrice(p) > 30000);
    }

    if (selectedThemes.length > 0) {
      list = list.filter((p) =>
        selectedThemes.some((theme) => p.themes.includes(theme))
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => getPackagePrice(a) - getPackagePrice(b));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => getPackagePrice(b) - getPackagePrice(a));
    } else if (sortBy === 'duration-asc') {
      list.sort((a, b) => a.duration.nights - b.duration.nights);
    }

    return list;
  }, [packages, durationFilter, budgetFilter, selectedThemes, sortBy]);

  return (
    <section className="mx-auto max-w-[1480px] px-4 pt-8 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted"
      >
        <Link href="/" className="text-peacock hover:underline">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href="/packages" className="text-peacock hover:underline">
          Holidays
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="text-ink">{destination.name} Tour Packages</span>
      </nav>

      <div className="grid items-start gap-7 lg:grid-cols-12">
        <aside className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm lg:sticky lg:top-24 lg:col-span-3">
          <div className="flex items-center justify-between bg-peacock px-4 py-3.5 text-white">
            <span className="inline-flex items-center gap-2 text-sm font-bold">
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>Sort &amp; Filter</span>
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-[#F6D7A3] hover:underline"
            >
              Reset
            </button>
          </div>

          <div className="divide-y divide-border p-4">
            <div className="pb-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink">
                Duration
              </h3>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'all', label: 'All Days' },
                    { id: 'short', label: '2–4 Days' },
                    { id: 'medium', label: '5–7 Days' },
                    { id: 'long', label: '8+ Days' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDurationFilter(item.id)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      durationFilter === item.id
                        ? 'border-peacock bg-peacock-tint text-peacock'
                        : 'border-border bg-canvas/50 text-ink hover:border-peacock/40'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="py-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink">
                Price Range
              </h3>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'all', label: 'All Budgets' },
                    { id: 'under-20k', label: 'Under ₹20k' },
                    { id: '20k-30k', label: '₹20k – ₹30k' },
                    { id: 'above-30k', label: '₹30k+' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBudgetFilter(item.id)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      budgetFilter === item.id
                        ? 'border-peacock bg-peacock-tint text-peacock'
                        : 'border-border bg-canvas/50 text-ink hover:border-peacock/40'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="py-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink">
                Travel Theme
              </h3>
              <div className="mt-2.5 space-y-2">
                {(['Family', 'Adventure', 'Honeymoon', 'Spiritual'] as const).map(
                  (theme) => (
                    <label
                      key={theme}
                      className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-ink"
                    >
                      <input
                        type="checkbox"
                        checked={selectedThemes.includes(theme)}
                        onChange={() => toggleTheme(theme)}
                        className="h-4 w-4 rounded border-border accent-peacock"
                      />
                      <span>{theme}</span>
                    </label>
                  )
                )}
              </div>
            </div>

            <div className="py-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink">
                Depart Between
              </h3>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <input
                  type="date"
                  aria-label="Departure start date"
                  className="h-9 rounded-lg border border-border bg-canvas/50 px-2 text-[11px] text-ink focus-visible:outline-2 focus-visible:outline-peacock"
                />
                <input
                  type="date"
                  aria-label="Departure end date"
                  className="h-9 rounded-lg border border-border bg-canvas/50 px-2 text-[11px] text-ink focus-visible:outline-2 focus-visible:outline-peacock"
                />
              </div>
            </div>

            <div className="py-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink">
                Departure Month
              </h3>
              <div className="mt-2.5 space-y-2">
                {['April 2026', 'May 2026', 'June 2026', 'October 2026'].map((m) => (
                  <label
                    key={m}
                    className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-muted"
                  >
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-border accent-peacock"
                    />
                    <span>{m}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink">
                Departure City
              </h3>
              <div className="mt-2.5 space-y-2">
                {['New Delhi', 'Chandigarh', 'Mumbai', 'Bengaluru'].map((city) => (
                  <label
                    key={city}
                    className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-muted"
                  >
                    <input
                      type="checkbox"
                      defaultChecked={city === 'New Delhi'}
                      className="h-4 w-4 rounded border-border accent-peacock"
                    />
                    <span>{city}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface px-5 py-4 shadow-xs">
            <div>
              <h2 className="text-lg font-bold text-ink sm:text-xl">
                {destination.name} Holiday Packages{' '}
                <span className="text-sm font-semibold text-muted">
                  ({filteredPackages.length} Tours)
                </span>
              </h2>
              <p className="text-xs text-muted">
                Customisable itineraries · Private cab &amp; verified stays
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="dest-sort" className="text-xs font-bold text-ink">
                Sort By:
              </label>
              <select
                id="dest-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="h-9 rounded-lg border border-border bg-canvas px-3 text-xs font-medium text-ink focus-visible:outline-2 focus-visible:outline-peacock"
              >
                <option value="default">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="duration-asc">Duration: Short to Long</option>
              </select>
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredPackages.map((pkg, idx) => {
              const displayPrice = getPackagePrice(pkg);
              const emiPrice = Math.round(displayPrice / 12);
              const rating = (4.7 + ((idx * 2) % 3) * 0.1).toFixed(1);

              return (
                <article
                  key={pkg.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-peacock/35 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-peacock">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      style={{
                        backgroundImage: `url('${getPackageImage(pkg.slug, destination.slug)}')`,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#071C24]/0 via-transparent to-transparent"
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2 p-3">
                      {pkg.isTrending ? (
                        <span className="rounded bg-saffron px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow">
                          Best Seller
                        </span>
                      ) : (
                        <span className="rounded bg-white/95 px-2 py-0.5 text-[10px] font-bold text-ink shadow">
                          {pkg.themes[0] ?? 'Holiday'}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded bg-white/95 px-2 py-0.5 text-[10px] font-bold tabular-nums text-ink shadow">
                        <Star
                          className="h-3 w-3 fill-[#15803D] text-[#15803D]"
                          aria-hidden="true"
                        />
                        {rating}
                      </span>
                    </div>

                    <div className="absolute bottom-2.5 left-3 right-3 z-10 flex items-center justify-between text-[11px] font-bold text-white">
                      <span className="rounded bg-black/60 px-2 py-0.5 tabular-nums backdrop-blur-sm">
                        {pkg.duration.label}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-black/60 px-2 py-0.5 backdrop-blur-sm">
                        <MapPin
                          className="h-3 w-3 text-[#F6D7A3]"
                          aria-hidden="true"
                        />
                        <span>{destination.name}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <Link href={`/destinations/${pkg.destinationSlug}/${pkg.slug}`}>
                      <h3 className="text-[15px] font-bold leading-snug text-ink transition-colors group-hover:text-peacock">
                        {pkg.title}
                      </h3>
                    </Link>
                    <p className="mt-1 truncate text-xs text-muted">{pkg.route}</p>

                    <div className="mt-3 border-y border-border py-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                        Tour Includes
                      </p>
                      <div className="mt-1.5 flex items-center justify-between text-peacock">
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink">
                          <Hotel className="h-3.5 w-3.5 text-peacock" aria-hidden="true" />
                          Hotel
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink">
                          <Utensils className="h-3.5 w-3.5 text-peacock" aria-hidden="true" />
                          Meals
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink">
                          <Sparkles className="h-3.5 w-3.5 text-peacock" aria-hidden="true" />
                          Sightseeing
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink">
                          <Car className="h-3.5 w-3.5 text-peacock" aria-hidden="true" />
                          Cab
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-medium uppercase text-muted">
                          Starts From
                        </p>
                        <p className="text-xl font-extrabold tabular-nums text-ink">
                          ₹{displayPrice.toLocaleString('en-IN')}*
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-muted">EMI from</p>
                        <p className="text-xs font-bold tabular-nums text-peacock">
                          ₹{emiPrice.toLocaleString('en-IN')}/mo
                        </p>
                      </div>
                    </div>

                    <div className="mt-3.5 grid grid-cols-2 gap-2">
                      <Link
                        href={`/destinations/${pkg.destinationSlug}/${pkg.slug}`}
                        className="inline-flex h-9 items-center justify-center rounded-lg border border-peacock text-xs font-bold text-peacock transition-colors hover:bg-peacock-tint"
                      >
                        View Tour
                      </Link>
                      <Link
                        href="/bookings"
                        className="inline-flex h-9 items-center justify-center rounded-lg bg-peacock text-xs font-bold text-white transition-colors hover:bg-peacock-hover"
                      >
                        Book Online
                      </Link>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5 text-[11px] font-semibold text-muted">
                      <Link
                        href="/contact#enquiry"
                        className="inline-flex items-center gap-1 hover:text-peacock"
                      >
                        <MessageCircle className="h-3 w-3 text-[#15803D]" aria-hidden="true" />
                        <span>Request Callback</span>
                      </Link>
                      <Link
                        href={`/destinations/${pkg.destinationSlug}/${pkg.slug}`}
                        className="hover:text-peacock"
                      >
                        Get Itinerary &rarr;
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

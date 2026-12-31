'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import type { Destination } from '@/types/travel';
import { getDestinationImage } from '@/lib/destination-images';

interface NationalDestinationsMenuProps {
  destinations: Destination[];
  inverted?: boolean;
}

const POPULAR_LINKS = [
  { label: 'Ladakh Tour Packages', href: '/destinations/leh-ladakh' },
  { label: 'Spiti Tour Packages', href: '/destinations/spiti' },
  { label: 'Kashmir Tour Packages', href: '/destinations/kashmir' },
  { label: 'Kerala Tour Packages', href: '/destinations/kerala' },
  { label: 'Rajasthan Tour Packages', href: '/destinations/rajasthan' },
  { label: 'Himachal Tour Packages', href: '/destinations/himachal' },
  { label: 'Uttarakhand Tour Packages', href: '/destinations/uttarakhand' },
  { label: 'Goa Tour Packages', href: '/destinations/goa' },
];

const HONEYMOON_LINKS = [
  { label: 'Shimla Kullu Manali Honeymoon Package', href: '/destinations/himachal/shimla-kullu-manali-honeymoon-package' },
  { label: 'Manali Shimla Honeymoon Package', href: '/destinations/himachal/manali-shimla-honeymoon-tour-package' },
  { label: 'Spiti Honeymoon Special', href: '/destinations/spiti/spiti-honeymoon-special' },
  { label: 'Ladakh Family & Couple Escape', href: '/destinations/leh-ladakh/ladakh-family-couple-escape' },
  { label: 'Udaipur Mount Abu Romantic Rajasthan', href: '/destinations/rajasthan/udaipur-mount-abu-romantic-rajasthan' },
  { label: 'Royal Rajasthan Luxury Honeymoon', href: '/destinations/rajasthan/royal-rajasthan' },
  { label: 'Kerala Honeymoon Sojourn', href: '/destinations/kerala/kerala-honeymoon-hills-backwaters-beaches' },
  { label: 'Goa Romantic Coastal Haven', href: '/destinations/goa/goa-romantic-honeymoon-beach-haven' },
];

const FAMILY_LINKS = [
  { label: 'Shimla Kullu Manali Honeymoon Package', href: '/destinations/himachal/shimla-kullu-manali-honeymoon-package' },
  { label: 'Spiti Family Tour', href: '/destinations/spiti/spiti-family-tour' },
  { label: 'Ladakh Family & Couple Escape', href: '/destinations/leh-ladakh/ladakh-family-couple-escape' },
  { label: 'Gulmarg Family Tour Package', href: '/destinations/kashmir/gulmarg-family-tour' },
  { label: 'Grand Royal Rajasthan Heritage Circuit', href: '/destinations/rajasthan/royal-rajasthan-grand-circuit' },
  { label: 'Udaipur Mount Abu Romantic Rajasthan', href: '/destinations/rajasthan/udaipur-mount-abu-romantic-rajasthan' },
  { label: 'Kerala Honeymoon Sojourn', href: '/destinations/kerala/kerala-honeymoon-hills-backwaters-beaches' },
  { label: 'Goa Ultimate Family Beach Holiday', href: '/destinations/goa/goa-ultimate-family-coastal-holiday' },
];

const TRENDING_LINKS = [
  { label: 'Ladakh Bike Trip Packages', href: '/destinations/leh-ladakh/leh-ladakh-pangong-lake-tour' },
  { label: 'Kinnaur Spiti Road Trip Packages', href: '/destinations/spiti/kinnaur-spiti-road-trip' },
  { label: 'Haridwar Rishikesh Spiritual Retreat Packages', href: '/destinations/uttarakhand/haridwar-rishikesh-spiritual-retreat' },
  { label: 'Kashmir Classic Packages', href: '/destinations/kashmir/majestic-kashmir-escape' },
  { label: 'Shimla Manali Tour Packages', href: '/destinations/himachal/shimla-kullu-manali-honeymoon-package' },
];

const TOP_PICKS = [
  {
    name: 'Himachal',
    slug: 'himachal',
    price: '₹16,880',
    href: '/destinations/himachal',
  },
  {
    name: 'Kashmir',
    slug: 'kashmir',
    price: '₹21,499',
    href: '/destinations/kashmir',
  },
  {
    name: 'Spiti Valley',
    slug: 'spiti',
    price: '₹19,999',
    href: '/destinations/spiti',
  },
];

export function NationalDestinationsMenu({
  destinations,
  inverted = false,
}: NationalDestinationsMenuProps) {
  const [open, setOpen] = useState(false);
  const [topPickIndex, setTopPickIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const handleMouseEnter = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 180);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const currentPick = TOP_PICKS[topPickIndex];

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
          inverted
            ? 'text-white hover:bg-white/10 hover:text-[#F6D7A3]'
            : 'text-ink hover:bg-peacock-tint hover:text-peacock'
        }`}
      >
        <span>National Destinations</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="region"
          aria-label="National destinations mega menu"
          className="fixed left-1/2 top-[74px] z-50 w-[min(1180px,95vw)] -translate-x-1/2 overflow-hidden rounded-3xl border border-border/70 bg-surface text-ink shadow-[0_32px_80px_-20px_rgba(7,28,36,0.28)]"
        >
          <div className="h-[3px] w-full bg-gradient-to-r from-peacock via-[#1B6B7A] to-saffron" />

          <div className="grid lg:grid-cols-12">
            {/* Column 1: Popular Destinations Rail with Mini Thumbnails */}
            <div className="bg-gradient-to-b from-[#F4F8F9] to-white p-5 lg:col-span-3 lg:border-r lg:border-border/60">
              <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-peacock text-white shadow-sm">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink">
                    Popular Destinations
                  </h3>
                </div>
              </div>
              <ul className="mt-3 space-y-1">
                {destinations.map((dest) => (
                  <li key={dest.slug}>
                    <Link
                      href={`/destinations/${dest.slug}`}
                      onClick={() => setOpen(false)}
                      className="group flex items-center gap-2.5 rounded-xl px-2 py-1.5 -mx-2 transition-all duration-150 hover:bg-white hover:shadow-[0_4px_14px_-4px_rgba(7,28,36,0.12)]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-7 w-7 shrink-0 rounded-lg bg-cover bg-center ring-1 ring-black/5 transition-transform duration-200 group-hover:scale-105"
                        style={{
                          backgroundImage: `url('${getDestinationImage(dest.slug)}')`,
                        }}
                      />
                      <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-ink/85 transition-colors group-hover:text-peacock">
                        {dest.name}
                      </span>
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-peacock opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2 & 3: Curated Honeymoon & Family Packages */}
            <div className="grid gap-6 p-6 sm:grid-cols-2 lg:col-span-6">
              {/* Honeymoon */}
              <div>
                <div className="flex items-center gap-2 border-b border-border/60 pb-2.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-rose-50 text-rose-600 ring-1 ring-rose-100">
                    <Heart className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink">
                    Honeymoon Tour Packages
                  </h3>
                </div>
                <ul className="mt-3 space-y-0.5">
                  {HONEYMOON_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 -mx-2.5 text-[12.5px] font-medium leading-snug text-ink/75 transition-all duration-150 hover:bg-rose-50/70 hover:text-rose-700"
                      >
                        <span>{item.label}</span>
                        <ChevronRight
                          className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-rose-500 opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Family */}
              <div>
                <div className="flex items-center gap-2 border-b border-border/60 pb-2.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-saffron-tint text-saffron ring-1 ring-saffron/20">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink">
                    Family Tour Packages
                  </h3>
                </div>
                <ul className="mt-3 space-y-0.5">
                  {FAMILY_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 -mx-2.5 text-[12.5px] font-medium leading-snug text-ink/75 transition-all duration-150 hover:bg-saffron-tint/70 hover:text-saffron"
                      >
                        <span>{item.label}</span>
                        <ChevronRight
                          className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-saffron opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Column 4: Editorial Top Pick Card + Trending */}
            <div className="flex flex-col justify-between gap-4 bg-[#FAF9F7] p-5 lg:col-span-3 lg:border-l lg:border-border/60">
              {/* Top Picks Featured Card */}
              <div>
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-peacock">
                    <Sparkles className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
                    <span>Top Picks</span>
                  </p>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        setTopPickIndex(
                          (prev) => (prev - 1 + TOP_PICKS.length) % TOP_PICKS.length
                        )
                      }
                      aria-label="Previous top pick"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border bg-white text-ink/70 transition-colors hover:border-peacock hover:text-peacock"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setTopPickIndex((prev) => (prev + 1) % TOP_PICKS.length)
                      }
                      aria-label="Next top pick"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border bg-white text-ink/70 transition-colors hover:border-peacock hover:text-peacock"
                    >
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <Link
                  href={currentPick.href}
                  onClick={() => setOpen(false)}
                  className="group relative mt-2.5 block aspect-[16/10] overflow-hidden rounded-2xl bg-peacock shadow-lg ring-1 ring-black/5"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage: `url('${getDestinationImage(currentPick.slug)}')`,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#071C24]/92 via-[#071C24]/25 to-transparent"
                  />
                  <div className="absolute right-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold tabular-nums text-[#1E2428] backdrop-blur-sm">
                    From {currentPick.price}
                  </div>
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-white/75">
                        Featured Escape
                      </p>
                      <p className="text-lg font-extrabold leading-tight">
                        {currentPick.name}
                      </p>
                    </div>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors group-hover:bg-saffron">
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>

                <div className="mt-2 flex items-center justify-center gap-1.5">
                  {TOP_PICKS.map((pick, idx) => (
                    <button
                      key={pick.slug}
                      type="button"
                      onClick={() => setTopPickIndex(idx)}
                      aria-label={`View ${pick.name}`}
                      className={`h-1.5 rounded-full transition-all duration-200 ${
                        idx === topPickIndex
                          ? 'w-5 bg-peacock'
                          : 'w-1.5 bg-border hover:bg-peacock/40'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Trending This Month */}
              <div className="rounded-2xl border border-saffron/15 bg-gradient-to-br from-[#FFF9F2] to-[#FFF1E3] p-3.5">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-saffron">
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Trending This Month</span>
                </p>
                <ul className="mt-2 space-y-1">
                  {TRENDING_LINKS.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-start gap-2 py-0.5 text-[12px] font-medium leading-snug text-ink/80 transition-colors hover:text-saffron"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron/50 transition-colors group-hover:bg-saffron"
                        />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 bg-white px-6 py-3">
            <p className="flex items-center gap-2 text-xs font-medium text-muted">
              <Sparkles className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
              <span>Handcrafted India holidays with private cabs, curated stays &amp; 24×7 support.</span>
            </p>
            <Link
              href="/packages"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-peacock px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-peacock/90"
            >
              <span>Explore All Packages</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}

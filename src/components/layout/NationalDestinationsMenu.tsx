'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  TrendingUp,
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
  { label: 'Munnar & Vagamon Rolling Tea Hills Scenic Retreat Packages', href: '/destinations/kerala/munnar-vagamon-tea-hills-retreat' },
  { label: 'Kashmir Bliss Getaway Packages', href: '/destinations/kashmir/kashmir-bliss-getaway' },
  { label: 'Manali Honeymoon Packages', href: '/destinations/himachal/spiti-valley-tour-package-from-manali' },
  { label: 'Udaipur Honeymoon Packages', href: '/destinations/rajasthan/udaipur-mount-abu-romantic-rajasthan' },
  { label: 'Goa Ultimate Family Beach Holiday & Dolphin Cruise Packages', href: '/destinations/goa/goa-ultimate-family-coastal-holiday' },
  { label: 'Munnar Honeymoon Packages', href: '/destinations/kerala/kerala-backwaters-tea-plantations' },
  { label: 'Nainital Honeymoon Packages', href: '/destinations/uttarakhand/uttarakhand-char-dham-spiritual-journey-tour-package' },
  { label: 'Srinagar Honeymoon Packages', href: '/destinations/kashmir/vaishnodevi-darshan-kashmir-classic-tour' },
];

const FAMILY_LINKS = [
  { label: 'Kerala Family Packages', href: '/destinations/kerala/alleppey-kollam-backwaters-houseboat-cruise' },
  { label: 'Kashmir Family Packages', href: '/destinations/kashmir/majestic-kashmir-escape' },
  { label: 'Rajasthan Family Packages', href: '/destinations/royal-rajasthan-luxury-honeymoon' },
  { label: 'Himachal Family Packages', href: '/destinations/himachal/shimla-manali-dalhousie-package' },
  { label: 'Shimla Manali Family Packages', href: '/destinations/himachal/shimla-kullu-manali-honeymoon-package' },
  { label: 'Uttarakhand Family Packages', href: '/destinations/uttarakhand/haridwar-rishikesh-spiritual-retreat' },
  { label: 'Goa Family Packages', href: '/destinations/goa/goa-ultimate-family-coastal-holiday' },
  { label: 'Leh Ladakh Family Packages', href: '/destinations/leh-ladakh/best-ladakh-tour-package' },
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
          className="fixed left-1/2 top-[74px] z-50 w-[min(1120px,95vw)] -translate-x-1/2 rounded-2xl border border-border bg-surface p-6 text-ink shadow-2xl"
        >
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Column 1: Popular Destinations */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink">
                Popular Destinations
              </h3>
              <ul className="mt-3 space-y-2">
                {destinations.map((dest) => (
                  <li key={dest.slug}>
                    <Link
                      href={`/destinations/${dest.slug}`}
                      onClick={() => setOpen(false)}
                      className="block text-xs font-medium text-muted transition-colors hover:text-peacock"
                    >
                      {dest.name} Tour Packages
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Honeymoon Tour Packages */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink">
                Honeymoon Tour Packages
              </h3>
              <ul className="mt-3 space-y-2">
                {HONEYMOON_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block text-xs font-medium text-muted transition-colors hover:text-peacock"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Family Tour Packages */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink">
                Family Tour Packages
              </h3>
              <ul className="mt-3 space-y-2">
                {FAMILY_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block text-xs font-medium text-muted transition-colors hover:text-peacock"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Trending This Month + Top Picks */}
            <div className="space-y-4 lg:col-span-3">
              <div className="rounded-xl bg-[#FFF6EE] p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold text-saffron">
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Trending This Month</span>
                </p>
                <ul className="mt-2.5 space-y-2">
                  {TRENDING_LINKS.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block text-xs font-medium text-ink/85 transition-colors hover:text-saffron"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Top Picks Mini Carousel */}
              <div>
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-saffron">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Top Picks</span>
                  </p>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setTopPickIndex(
                          (prev) => (prev - 1 + TOP_PICKS.length) % TOP_PICKS.length
                        )
                      }
                      aria-label="Previous top pick"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-saffron/40 text-saffron hover:bg-saffron-tint"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setTopPickIndex((prev) => (prev + 1) % TOP_PICKS.length)
                      }
                      aria-label="Next top pick"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-saffron/40 text-saffron hover:bg-saffron-tint"
                    >
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <Link
                  href={currentPick.href}
                  onClick={() => setOpen(false)}
                  className="group relative mt-2 block aspect-[16/9] overflow-hidden rounded-xl bg-peacock shadow-sm"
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
                    className="absolute inset-0 bg-gradient-to-t from-[#071C24]/90 via-[#071C24]/30 to-transparent"
                  />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2 text-white">
                    <div>
                      <p className="text-[11px] font-medium text-white/85">Explore</p>
                      <p className="text-base font-extrabold leading-tight">
                        {currentPick.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-white/80">Starts @</p>
                      <span className="inline-block rounded bg-[#F5C542] px-2 py-0.5 text-xs font-extrabold tabular-nums text-[#1E2428]">
                        {currentPick.price}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Star,
} from 'lucide-react';

// Replace each import below with its own unique local package image
import recKashmirGulmargImg from '@/images/destinations/kashmir.webp';
import recShimlaManaliImg from '@/images/destinations/himachal.webp';
import recSpitiCircuitImg from '@/images/destinations/spiti.webp';
import recRoyalRajasthanImg from '@/images/destinations/rajasthan.webp';
import recKeralaBackwatersImg from '@/images/destinations/kerala.webp';
import recUttarakhandYatraImg from '@/images/destinations/uttarakhand.webp';

interface RecommendedCard {
  id: string;
  title: string;
  destination: string;
  image: string;
  duration: string;
  route: string;
  price: string;
  rating: string;
  href: string;
  tag: string;
  gradientClass: string;
}

const RECOMMENDED_STATS = [
  { value: '45+', label: 'Curated India Packages' },
  { value: '8+', label: 'Iconic Destinations' },
  { value: '3,000+', label: 'Trusted Hotels' },
];

const RECOMMENDED_PACKAGES: RecommendedCard[] = [
  {
    id: 'kashmir-gulmarg',
    title: 'Exotic Kashmir With Gulmarg',
    destination: 'Kashmir',
    image: recKashmirGulmargImg.src,
    duration: '5N / 6D',
    route: 'Srinagar – Gulmarg – Pahalgam',
    price: '₹ 42,800',
    rating: '4.9',
    href: '/destinations/kashmir/majestic-kashmir-escape',
    tag: 'Bestseller',
    gradientClass: 'from-[#071C24]/15 via-[#071C24]/0 to-[#071C24]/72',
  },
  {
    id: 'shimla-kullu-manali-honeymoon-package',
    title: 'Shimla Kullu Manali Honeymoon Package Escape',
    destination: 'Himachal',
    image: recShimlaManaliImg.src,
    duration: '5N / 6D',
    route: 'Shimla – Kullu – Manali',
    price: '₹ 18,900',
    rating: '4.8',
    href: '/destinations/himachal/shimla-kullu-manali-honeymoon-package',
    tag: 'Family Favourite',
    gradientClass: 'from-[#F70207]/25 via-[#F70207]/30 to-[#071C24]/92',
  },
  {
    id: 'kinnaur-spiti-road-trip',
    title: 'Spiti Valley Full Circuit',
    destination: 'Spiti',
    image: recSpitiCircuitImg.src,
    duration: '9N / 10D',
    route: 'Shimla – Kinnaur – Kaza – Manali',
    price: '₹ 34,500',
    rating: '4.9',
    href: '/destinations/spiti/kinnaur-spiti-road-trip',
    tag: 'Adventure Pick',
    gradientClass: 'from-[#3E3A36]/25 via-[#3E3A36]/0 to-[#0F0E0D]/92',
  },
  {
    id: 'royal-rajasthan',
    title: 'Royal Rajasthan Luxury Honeymoon Heritage Tour',
    destination: 'Rajasthan',
    image: recRoyalRajasthanImg.src,
    duration: '6N / 7D',
    route: 'Jaipur – Jodhpur – Udaipur',
    price: '₹ 29,400',
    rating: '4.8',
    href: '/destinations/rajasthan/jaipur-pushkar-ajmer-heritage-tour',
    tag: 'Cultural',
    gradientClass: 'from-[#7D4A0C]/25 via-[#7D4A0C]/30 to-[#1A0F03]/92',
  },
  {
    id: 'kerala-backwaters',
    title: 'Serene Kerala With Munnar',
    destination: 'Kerala',
    image: recKeralaBackwatersImg.src,
    duration: '5N / 6D',
    route: 'Munnar – Thekkady – Alleppey',
    price: '₹ 26,500',
    rating: '4.8',
    href: '/destinations/kerala/alleppey-kollam-backwaters-houseboat-cruise',
    tag: 'Honeymoon',
    gradientClass: 'from-[#14453D]/25 via-[#14453D]/30 to-[#071A17]/92',
  },
  {
    id: 'uttarakhand-yatra',
    title: 'Sacred Uttarakhand Do Dham',
    destination: 'Uttarakhand',
    image: recUttarakhandYatraImg.src,
    duration: '6N / 7D',
    route: 'Haridwar – Kedarnath – Badrinath',
    price: '₹ 24,900',
    rating: '4.9',
    href: '/destinations/uttarakhand/nainital-ranikhet-kausani-hill-tour-package',
    tag: 'Spiritual',
    gradientClass: 'from-[#F70207]/15 via-[#F70207]/0 to-[#071C24]/22',
  },
];

export function RecommendedPackages() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  const scrollByCard = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollAmount = Math.max(300, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-labelledby="recommended-packages-heading"
      className="bg-surface py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Heading & Modern Stat Cards */}
          <div className="lg:col-span-4">
            <span className="inline-flex items-center rounded-full bg-saffron-tint px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-saffron">
              Curated Journeys
            </span>

            <h2
              id="recommended-packages-heading"
              className="mt-3 text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-[2.35rem]"
            >
              Recommended
              <br />
              Packages
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              Handpicked itineraries designed for comfort, scenic routes, and transparent
              pricing.
            </p>

            {/* Modern Stat Tiles */}
            <dl className="mt-7 grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-3">
              {RECOMMENDED_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col justify-between rounded-xl border border-border bg-canvas/70 px-4 py-3 lg:flex-row lg:items-center"
                >
                  <dt className="text-xl font-extrabold tracking-tight tabular-nums text-peacock sm:text-2xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-ink lg:mt-0">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Controls + View All */}
            <div className="mt-7 flex items-center justify-between gap-4">
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 text-sm font-bold text-peacock transition-colors hover:text-peacock-hover"
              >
                <span>Explore all packages</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollByCard('left')}
                  disabled={!canScrollLeft}
                  aria-label="Scroll to previous packages"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink shadow-xs transition-colors hover:border-peacock hover:text-peacock disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard('right')}
                  disabled={!canScrollRight}
                  aria-label="Scroll to next packages"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink shadow-xs transition-colors hover:border-peacock hover:text-peacock disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Modern Full-Bleed Editorial Cards */}
          <div className="lg:col-span-8">
            <div
              ref={scrollRef}
              onScroll={updateScrollButtons}
              className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {RECOMMENDED_PACKAGES.map((pkg) => (
                <Link
                  key={pkg.id}
                  href={pkg.href}
                  className="group relative flex aspect-[4/4.9] w-[82%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl bg-peacock p-5 text-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl sm:w-[calc((100%-2.5rem)/3)]"
                >
                  {/* Full-Bleed Background Image */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{
                      backgroundImage: `url('${pkg.image}')`,
                    }}
                  />
                  {/* Rich Gradient Overlay */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-gradient-to-b ${pkg.gradientClass}`}
                  />

                  {/* Top Row: Tag + Rating */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-ink shadow-sm">
                      {pkg.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#071C24]/70 px-2.5 py-1 text-[11px] font-bold tabular-nums text-white backdrop-blur-md">
                      <Star
                        className="h-3 w-3 fill-[#F5C542] text-[#F5C542]"
                        aria-hidden="true"
                      />
                      <span>{pkg.rating}</span>
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="relative z-10">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-white/85">
                      <MapPin
                        className="h-3.5 w-3.5 shrink-0 text-[#F6D7A3]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{pkg.route}</span>
                    </div>

                    <h3 className="mt-1.5 text-lg font-bold leading-snug text-white">
                      {pkg.title}
                    </h3>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/20 pt-3.5">
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-wider text-white/75">
                          {pkg.duration} · From
                        </p>
                        <p className="text-lg font-extrabold tabular-nums text-white">
                          {pkg.price}
                        </p>
                      </div>

                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-md transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#F6D7A3]">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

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
    gradientClass: 'from-[#071C24]/10 via-[#071C24]/15 to-[#071C24]/92',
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
    gradientClass: 'from-[#071C24]/10 via-[#071C24]/15 to-[#071C24]/92',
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
    gradientClass: 'from-[#071C24]/10 via-[#071C24]/15 to-[#071C24]/92',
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
    gradientClass: 'from-[#071C24]/10 via-[#071C24]/15 to-[#071C24]/92',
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
    gradientClass: 'from-[#071C24]/10 via-[#071C24]/15 to-[#071C24]/92',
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
    gradientClass: 'from-[#071C24]/10 via-[#071C24]/15 to-[#071C24]/92',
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
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-surface to-surface py-16 sm:py-10"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-saffron/20 bg-saffron-tint/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-saffron">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-saffron" />
              Curated Journeys
            </span>
            <h2
              id="recommended-packages-heading"
              className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-[2.5rem]"
            >
              Recommended
              <br />
              <span className="text-peacock">Packages</span>
            </h2>
            <p className="mt-3.5 max-w-sm text-[15px] leading-relaxed text-muted">
              Handpicked itineraries designed for comfort, scenic routes, and transparent
              pricing.
            </p>
            <dl className="mt-7 grid grid-cols-3 gap-2.5 lg:grid-cols-1 lg:gap-2.5">
              {RECOMMENDED_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-white px-4 py-3 shadow-[0_6px_20px_-10px_rgba(7,28,36,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-peacock/35 lg:flex-row lg:items-center"
                >
                  <dt className="text-xl font-extrabold tracking-tight tabular-nums text-peacock sm:text-2xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-ink/80 lg:mt-0">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex items-center justify-between gap-4">
              <Link
                href="/packages"
                className="group inline-flex items-center gap-2 rounded-full bg-peacock px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-peacock-hover hover:shadow-md"
              >
                <span>Explore all packages</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollByCard('left')}
                  disabled={!canScrollLeft}
                  aria-label="Scroll to previous packages"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-ink shadow-xs transition-all hover:border-peacock hover:bg-peacock-tint/60 hover:text-peacock disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard('right')}
                  disabled={!canScrollRight}
                  aria-label="Scroll to next packages"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-ink shadow-xs transition-all hover:border-peacock hover:bg-peacock-tint/60 hover:text-peacock disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <div
              ref={scrollRef}
              onScroll={updateScrollButtons}
              className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {RECOMMENDED_PACKAGES.map((pkg) => (
                <Link
                  key={pkg.id}
                  href={pkg.href}
                  className="group relative flex aspect-[4/5] w-[82%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[26px] bg-peacock p-5 text-white shadow-[0_14px_38px_-14px_rgba(7,28,36,0.28)] ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-16px_rgba(7,28,36,0.36)] sm:w-[calc((100%-2.5rem)/3)]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{
                      backgroundImage: `url('${pkg.image}')`,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-gradient-to-b ${pkg.gradientClass}`}
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-ink shadow-sm backdrop-blur-sm">
                      {pkg.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#071C24]/75 px-2.5 py-1 text-[11px] font-bold tabular-nums text-white backdrop-blur-md">
                      <Star
                        className="h-3 w-3 fill-[#F5C542] text-[#F5C542]"
                        aria-hidden="true"
                      />
                      <span>{pkg.rating}</span>
                    </span>
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-white/90">
                      <MapPin
                        className="h-3.5 w-3.5 shrink-0 text-[#F6D7A3]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{pkg.route}</span>
                    </div>
                    <h3 className="mt-1.5 text-[19px] font-bold leading-snug tracking-tight text-white drop-shadow-sm">
                      {pkg.title}
                    </h3>
                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/25 pt-3.5">
                      <div>
                        <span className="inline-block rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur-sm">
                          {pkg.duration}
                        </span>
                        <p className="mt-1 text-xl font-extrabold tabular-nums text-white drop-shadow-sm">
                          {pkg.price}
                        </p>
                      </div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-md transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#F5C542]">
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

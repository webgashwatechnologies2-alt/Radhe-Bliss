'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Calendar,
  Compass,
  Heart,
  MapPin,
  Mountain,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';

import type { Destination, TravelTheme } from '@/types/travel';

import hero1 from '@/images/hero/Incredible.png';
import hero2 from '@/images/hero/herobner4.png';
import hero3 from '@/images/hero/nattour.png';
import hero4 from '@/images/hero/acac.png';
import hero5 from '@/images/hero/nt.png';


interface HeroBannerProps {
  destinations: Destination[];
}

interface HeroSlide {
  label: string;
  subtitle: string;
  image: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    label: 'Himachal',
    subtitle:
      'Misty cedar valleys, serene hill towns, and peaceful mountain mornings crafted for families and couples.',
    image: hero1.src,
  },
  {
    label: 'Kashmir',
    subtitle:
      'Calm shikara mornings on Dal Lake, pine-lined meadows in Pahalgam, and snow-dusted peaks of Gulmarg.',
    image: hero2.src,
  },
  {
    label: 'Rajasthan',
    subtitle:
      'Golden desert dunes, sunlit palace courtyards, and timeless heritage cities across the royal heart of India.',
    image: hero3.src,
  },
  {
    label: 'Uttarakhand',
    subtitle:
      'Sacred river towns, quiet lakes, and guided Do Dham & Haridwar Rishikesh Spiritual Retreats planned with care and comfort.',
    image: hero4.src,
  },
  {
    label: 'Kerala',
    subtitle:
      'Emerald backwaters, misty tea hills of Munnar, and peaceful coastal retreats tailored for every traveller.',
    image: hero5.src,
  },
];

const HERO_TABS: {
  id: 'All' | TravelTheme;
  label: string;
  icon: typeof Compass;
}[] = [
    { id: 'All', label: 'Holidays', icon: Compass },
    { id: 'Spiritual', label: 'Spiritual', icon: Sparkles },
    { id: 'Honeymoon', label: 'Honeymoon', icon: Heart },
    { id: 'Family', label: 'Family', icon: Users },
    { id: 'Adventure', label: 'Adventure', icon: Mountain },
  ];

const TRAVEL_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const POPULAR_SLUGS = [
  'rajasthan',
  'uttarakhand',
  'himachal',
  'spiti',
  'kerala',
  'goa',
];

const HERO_MARQUEE_ITEMS = [
  'Trusted for Over 75 Years',
  'Safe, Seamless Travel for Every Age Group',
  'Fully Customizable Holiday Packages',
  "India's Favourite Travel Partner",
  '1,000+ Unique Travel Experiences',
];

function MarqueeStarIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-[18px] w-[18px] shrink-0"
    >
      <path
        d="M12 1.5l2.6 2.6 3.7-.3.9 3.6 3.3 1.7-1.7 3.3 1.7 3.3-3.3 1.7-.9 3.6-3.7-.3L12 22.5l-2.6-2.6-3.7.3-.9-3.6-3.3-1.7 1.7-3.3-1.7-3.3 3.3-1.7.9-3.6 3.7.3L12 1.5z"
        fill="#F70207"
      />
      <path
        d="M12 8.2l1.15 2.33 2.57.37-1.86 1.81.44 2.56L12 14.06l-2.3 1.21.44-2.56-1.86-1.81 2.57-.37L12 8.2z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function HeroBanner({ destinations }: HeroBannerProps) {
  const router = useRouter();

  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTheme, setActiveTheme] =
    useState<'All' | TravelTheme>('All');

  const [origin, setOrigin] = useState('');
  const [destinationSlug, setDestinationSlug] = useState('');
  const [month, setMonth] = useState('');
  const [travellers, setTravellers] = useState('2 Adults');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeSlide];

  const popularDestinations = POPULAR_SLUGS.map((slug) =>
    destinations.find((destination) => destination.slug === slug)
  ).filter((destination): destination is Destination =>
    Boolean(destination)
  );

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (destinationSlug) {
      params.set('destination', destinationSlug);
    }

    if (activeTheme !== 'All') {
      params.set('theme', activeTheme);
    }

    if (month) {
      params.set('month', month);
    }

    if (travellers) {
      params.set('travellers', travellers);
    }

    if (origin.trim()) {
      params.set('from', origin.trim());
    }

    const queryString = params.toString();

    router.push(
      queryString ? `/packages?${queryString}` : '/packages'
    );
  };

  return (
    <section
      aria-label="Hero search"
      className="relative flex w-full flex-col overflow-hidden bg-[#082E36] text-white xl:-mt-[80px] xl:h-[76vh] xl:min-h-[600px] xl:max-h-[680px] xl:justify-between xl:pt-[80px]"
    >
      {/* Hero Image Area */}
      <div className="relative aspect-[2.35/1] w-full overflow-hidden xl:static xl:aspect-auto">
        {HERO_SLIDES.map((item, index) => (
          <div
            key={item.label}
            aria-hidden="true"
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat brightness-[1.08] contrast-[1.03] saturate-[1.05] transition-opacity duration-1000 ${activeSlide === index ? 'z-0 opacity-100' : 'z-0 opacity-0'
              }`}
            style={{
              backgroundImage: `url('${item.image}')`,
            }}
          />
        ))}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#061A22]/25 via-transparent to-[#061A22]/10"
        />
        {/* Mobile slide indicators inside bottom of image */}
        <div
          className="absolute bottom-2 left-0 right-0 z-20 flex items-center justify-center gap-1.5 sm:hidden"
          aria-label="Hero slide indicators"
        >
          {HERO_SLIDES.map((item, index) => (
            <button
              key={`mob-${item.label}`}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Show ${item.label} slide`}
              aria-current={index === activeSlide ? 'true' : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === activeSlide
                  ? 'w-5 bg-white shadow-sm'
                  : 'w-1.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
      {/* <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-15 pb-15 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-5xl">
            Discover the Beauty of{' '}
            <span className="text-[#F6D7A3]">
              {slide.label}
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
            {slide.subtitle}
          </p>
        </div>
        <div className="relative mx-auto mt-10 max-w-5xl sm:mt-12">
          <div className="relative z-20 flex justify-center">
            <div
              role="tablist"
              aria-label="Travel themes"
              className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl bg-surface p-1.5 shadow-xl"
            >
              {HERO_TABS.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTheme === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTheme(tab.id)}
                    className={`flex min-w-[74px] flex-col items-center justify-center gap-1 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:min-w-[88px] ${
                      isSelected
                        ? 'bg-saffron text-white shadow-sm'
                        : 'text-ink hover:bg-peacock-tint hover:text-peacock'
                    }`}
                  >
                    <Icon
                      className="h-4 w-4"
                      aria-hidden="true"
                    />

                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <form
            onSubmit={handleSearch}
            className="relative -mt-6 rounded-3xl border border-white/25 bg-white/15 px-5 pb-12 pt-12 shadow-2xl backdrop-blur-md sm:px-7 sm:pb-14 sm:pt-14"
          >
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="hero-origin"
                  className="text-xs font-medium text-white/90"
                >
                  Leaving From
                </label>
                <div className="relative">
                  <MapPin
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-origin"
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="Your origin city"
                    className="h-11 w-full rounded-xl bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-peacock"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="hero-destination"
                  className="text-xs font-medium text-white/90"
                >
                  Going To
                </label>
                <div className="relative">
                  <MapPin
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <select
                    id="hero-destination"
                    value={destinationSlug}
                    onChange={(e) =>
                      setDestinationSlug(e.target.value)
                    }
                    className="h-11 w-full appearance-none rounded-xl bg-surface pl-9 pr-8 text-sm text-ink focus-visible:outline-2 focus-visible:outline-peacock"
                  >
                    <option value="">All destinations</option>
                    {destinations.map((destination) => (
                      <option
                        key={destination.slug}
                        value={destination.slug}
                      >
                        {destination.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="hero-month"
                  className="text-xs font-medium text-white/90"
                >
                  Travel Month
                </label>
                <div className="relative">
                  <Calendar
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <select
                    id="hero-month"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="h-11 w-full appearance-none rounded-xl bg-surface pl-9 pr-8 text-sm text-ink focus-visible:outline-2 focus-visible:outline-peacock"
                  >
                    <option value="">Any month</option>
                    {TRAVEL_MONTHS.map((travelMonth) => (
                      <option
                        key={travelMonth}
                        value={travelMonth}
                      >
                        {travelMonth}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="hero-travellers"
                  className="text-xs font-medium text-white/90"
                >
                  Travellers
                </label>
                <div className="relative">
                  <Users
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <select
                    id="hero-travellers"
                    value={travellers}
                    onChange={(e) =>
                      setTravellers(e.target.value)
                    }
                    className="h-11 w-full appearance-none rounded-xl bg-surface pl-9 pr-8 text-sm text-ink focus-visible:outline-2 focus-visible:outline-peacock"
                  >
                    <option value="2 Adults">2 Adults</option>
                    <option value="2 Adults, 1 Child">
                      2 Adults, 1 Child
                    </option>
                    <option value="4 Adults">4 Adults</option>
                    <option value="6+ Group">6+ Group</option>
                    <option value="Solo Traveller">
                      Solo Traveller
                    </option>
                  </select>
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-saffron px-8 py-3 text-sm font-semibold text-white shadow-xl transition-colors hover:bg-saffron-hover"
              >
                <Search
                  className="h-4 w-4"
                  aria-hidden="true"
                />
                <span>Search Packages</span>
              </button>
            </div>
          </form>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
          <span className="mr-1 text-[11px] font-semibold tracking-[0.16em] uppercase text-white/75">
            Popular:
          </span>
          {popularDestinations.map((destination) => (
            <Link
              key={destination.slug}
              href={`/destinations/${destination.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20"
            >
              <Search
                className="h-3 w-3 text-[#F6D7A3]"
                aria-hidden="true"
              />
              <span>{destination.name}</span>
            </Link>
          ))}
        </div>
        <div
          className="mt-8 flex items-center justify-center gap-2"
          aria-label="Hero slide indicators"
        >
          {HERO_SLIDES.map((item, index) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Show ${item.label} slide`}
              aria-current={
                index === activeSlide ? 'true' : undefined
              }
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeSlide
                  ? 'w-7 bg-white'
                  : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div> */}

      <div
        className="relative z-20 mb-4 mt-auto hidden items-center justify-center gap-2 xl:flex"
        aria-label="Hero slide indicators"
      >
        {HERO_SLIDES.map((item, index) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setActiveSlide(index)}
            aria-label={`Show ${item.label} slide`}
            aria-current={index === activeSlide ? 'true' : undefined}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === activeSlide
                ? 'w-7 bg-white shadow-sm'
                : 'w-2 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>

      <div
        aria-label="Key travel highlights"
        className="relative z-20 w-full overflow-hidden rounded-b-xl bg-[#2a2a2a] py-3 text-white"
      >
        <div className="animate-hero-marquee flex w-max items-center">
          {[0, 1].map((duplicateIndex) => (
            <div
              key={duplicateIndex}
              aria-hidden={duplicateIndex === 1}
              className="flex shrink-0 items-center gap-8 pr-8"
            >
              {HERO_MARQUEE_ITEMS.map((item) => (
                <div
                  key={`${duplicateIndex}-${item}`}
                  className="flex shrink-0 items-center gap-3 whitespace-nowrap"
                >
                  <MarqueeStarIcon />
                  <span className="text-[13px] font-semibold tracking-[0.01em] text-white sm:text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

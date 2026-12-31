'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import partnerBannerImg from '@/images/destinations/specialofferimage.png';

import kashmirImg from '@/images/destinations/kashmir.webp';
import spitiImg from '@/images/destinations/spiti.webp';
import honeymoonImg from '@/images/destinations/manali-honymoon.webp';
import chardhamImg from '@/images/destinations/chardham.webp';
import ladakhImg from '@/images/destinations/leh-ladakh.webp';
import goaImg from '@/images/destinations/goa.webp';
import himachalImg from '@/images/destinations/himachal.webp';
import keralaImg from '@/images/destinations/kerala.webp';

type OfferCategory =
  | 'All'
  | 'Himalayas'
  | 'Honeymoon'
  | 'Spiritual'
  | 'Group Tours'
  | 'Weekend';

interface SpecialOffer {
  id: string;
  category: Exclude<OfferCategory, 'All'>;
  badge: string;
  badgeTone: string;
  headline: string;
  subtitle: string;
  terms: string;
  code: string;
  image: string;
  imageAlt: string;
  href: string;
}

const CATEGORIES: OfferCategory[] = [
  'All',
  'Himalayas',
  'Honeymoon',
  'Spiritual',
  'Group Tours',
  'Weekend',
];

const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'kashmir-family',
    category: 'Himalayas',
    badge: 'Kashmir',
    badgeTone: 'bg-[#0F4C5C]',
    headline: 'Flat ₹5,000 OFF*',
    subtitle: 'On Kashmir Family Packages',
    terms: '*Valid on 5+ nights bookings with private cab & breakfast.',
    code: 'RBKASHMIR5K',
    image: kashmirImg.src,
    imageAlt: 'Scenic lake and mountains in Kashmir',
    href: '/destinations/kashmir',
  },
  {
    id: 'spiti-expedition',
    category: 'Group Tours',
    badge: 'Spiti Valley',
    badgeTone: 'bg-[#9A5D10]',
    headline: 'Up to 25% OFF*',
    subtitle: 'On Spiti Fixed Departures',
    terms: '*Includes SUV Captain, inner line permits & Chandratal camp.',
    code: 'RBSPITI25',
    image: spitiImg.src,
    imageAlt: 'Spiti Valley mountain road and monastery',
    href: '/destinations/spiti',
  },
  {
    id: 'manali-honeymoon',
    category: 'Honeymoon',
    badge: 'Honeymoon',
    badgeTone: 'bg-[#B91C1C]',
    headline: 'Free Candlelight Dinner',
    subtitle: 'On Shimla Manali Couple Tours',
    terms: '*Includes flower bed decor & private Volvo or cab transfers.',
    code: 'RBCOUPLE',
    image: honeymoonImg.src,
    imageAlt: 'Romantic mountain getaway in Manali',
    href: '/destinations/himachal',
  },
  {
    id: 'chardham-yatra',
    category: 'Spiritual',
    badge: 'Spiritual',
    badgeTone: 'bg-[#7C2D12]',
    headline: 'Save ₹3,500 Per Couple',
    subtitle: 'On Char Dham & Uttarakhand Yatras',
    terms: '*Senior-citizen friendly stays with dedicated tour assistance.',
    code: 'RBYATRA35',
    image: chardhamImg.src,
    imageAlt: 'Himalayan temple during Char Dham Yatra',
    href: '/destinations/uttarakhand',
  },
  {
    id: 'ladakh-roadtrip',
    category: 'Himalayas',
    badge: 'Leh Ladakh',
    badgeTone: 'bg-[#1D4ED8]',
    headline: 'Up to ₹6,000 OFF*',
    subtitle: 'On Leh Ladakh Bike & SUV Trips',
    terms: '*Complimentary oxygen cylinder & Pangong Lake camp stay.',
    code: 'RBLADAKH6K',
    image: ladakhImg.src,
    imageAlt: 'High-altitude pass in Leh Ladakh',
    href: '/destinations/ladakh',
  },
  {
    id: 'goa-escape',
    category: 'Weekend',
    badge: 'Goa',
    badgeTone: 'bg-[#0F766E]',
    headline: 'Flat ₹2,500 OFF*',
    subtitle: 'On Goa Beach & Couple Escapes',
    terms: '*3★ / 4★ resort stay near North or South Goa beaches.',
    code: 'RBGOA25',
    image: goaImg.src,
    imageAlt: 'Tropical beach in Goa',
    href: '/destinations/goa',
  },
  {
    id: 'himachal-weekend',
    category: 'Weekend',
    badge: 'Himachal',
    badgeTone: 'bg-[#374151]',
    headline: 'Flat ₹2,000 OFF*',
    subtitle: 'On Shimla & Kasol Short Trips',
    terms: '*Ideal 3D/2N weekend escape ex-Chandigarh & Delhi.',
    code: 'RBWKND2K',
    image: himachalImg.src,
    imageAlt: 'Lush hills of Himachal Pradesh',
    href: '/destinations/himachal',
  },
  {
    id: 'kerala-honeymoon',
    category: 'Honeymoon',
    badge: 'Kerala',
    badgeTone: 'bg-[#166534]',
    headline: 'Free Houseboat Upgrade',
    subtitle: 'On Kerala Backwater Packages',
    terms: '*Applicable on Munnar, Thekkady & Alleppey 5N/6D itineraries.',
    code: 'RBKERALA',
    image: keralaImg.src,
    imageAlt: 'Peaceful backwaters in Kerala',
    href: '/destinations/kerala',
  },
];

export function SpecialOffers() {
  const [activeCategory, setActiveCategory] = useState<OfferCategory>('All');
  const trackRef = useRef<HTMLDivElement>(null);

  const filteredOffers = useMemo(() => {
    if (activeCategory === 'All') return SPECIAL_OFFERS;
    return SPECIAL_OFFERS.filter((offer) => offer.category === activeCategory);
  }, [activeCategory]);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-labelledby="special-offers-heading"
      className="mx-auto max-w-[1480px] px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="relative mb-5 overflow-hidden rounded-2xl border border-[#E8D8C3] bg-gradient-to-r from-[#F3E5D0] via-[#FBF5EC] to-[#F7ECE0] shadow-xs">
        <div className="flex flex-col items-center justify-between gap-4 px-5 py-3.5 sm:flex-row sm:px-6 sm:py-3">
          <div className="hidden items-center sm:flex">
            <div className="relative -my-3 -ml-6 h-[82px] w-[260px] overflow-hidden md:w-[320px] lg:w-[380px]">
              <img
                src={partnerBannerImg.src}
                alt="Plan your journey with Radhe Bliss Travels"
                className="h-full w-full object-contain object-left"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#F6EAD7] to-transparent"
              />
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 text-center sm:gap-4">
            <p className="text-base font-semibold tracking-tight text-[#4A1D24] sm:text-xl">
              Discover Seamless Holidays with{' '}
              <span className="font-extrabold">Radhe Bliss</span>
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C8102E] px-5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#A60D26] sm:text-sm"
            >
              Book Now
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="hidden shrink-0 items-center justify-center rounded-lg bg-[#D3142B] px-4 py-2 text-center text-white shadow-sm sm:flex sm:flex-col">
            <span className="text-xs font-extrabold uppercase tracking-wider leading-tight">
              Radhe Bliss Travel Desk
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-border bg-surface p-5 shadow-[0_8px_30px_rgba(30,36,40,0.06)] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2
              id="special-offers-heading"
              className="text-2xl font-bold tracking-tight text-ink sm:text-[28px]"
            >
              Special Offers
            </h2>
            <p className="mt-1 text-sm text-muted">
              Handpicked deals and instant savings on Radhe Bliss holiday packages.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="Previous offers"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-[#E11D2E] hover:bg-[#FFF5F5] hover:text-[#E11D2E]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="Next offers"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/80 bg-surface text-ink transition-colors hover:border-[#E11D2E] hover:bg-[#E11D2E] hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div
          role="tablist"
          aria-label="Offer categories"
          className="mt-5 flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                }}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? 'border-[#E11D2E] bg-[#FFF1F2] text-[#E11D2E] shadow-xs'
                    : 'border-border bg-surface text-muted hover:border-[#E11D2E]/40 hover:text-ink'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
        <div
          ref={trackRef}
          className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5"
        >
          {filteredOffers.map((offer) => (
              <article
                key={offer.id}
                className="group flex min-w-[82vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-surface transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(30,36,40,0.09)] sm:min-w-[375px] sm:max-w-[390px]"
              >
                <div className="relative w-[112px] shrink-0 overflow-hidden bg-canvas sm:w-[156px]">
                  <img
                    src={offer.image}
                    alt={offer.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-4 h-[118%] w-10 rounded-[100%] bg-surface"
                  />
                  <span
                    className={`absolute left-2.5 top-2.5 inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm ${offer.badgeTone}`}
                  >
                    {offer.badge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between py-4 pl-2 pr-4">
                  <div>
                    <h3 className="text-base font-bold leading-snug text-ink sm:text-[17px]">
                      {offer.headline}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-ink/90">
                      {offer.subtitle}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted">
                      {offer.terms}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-col items-start gap-2.5">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E11D2E] px-4 py-1.5 text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#C81827]"
                    >
                      Claim Offer
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    <div className="flex w-full justify-end">
                      <Link
                        href={offer.href}
                        className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#0F4C5C] transition-colors hover:text-[#E11D2E]"
                      >
                        View Details
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
          ))}
        </div>
        <div className="mt-5 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C5C] transition-colors hover:text-[#E11D2E]"
          >
            View all offers
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

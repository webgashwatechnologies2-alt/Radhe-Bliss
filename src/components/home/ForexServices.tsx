'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import serviceCustomHolidaysImg from '@/images/destinations/passport-and-plane.webp';
import serviceSpiritualYatrasImg from '@/images/destinations/Spiritual-&-haridwar-rishikesh-spiritual-retreats.webp';
import serviceVerifiedHotelsImg from '@/images/destinations/verified-hotels.jpeg';
import servicePrivateTransfersImg from '@/images/destinations/cabimage.jpg';
import serviceAdventureToursImg from '@/images/destinations/Groupadv.webp';

interface TravelServiceCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
  gradientClass: string;
}

const TRAVEL_SERVICE_CARDS: TravelServiceCard[] = [
  {
    id: 'custom-holidays',
    title: 'Custom Holiday Packages',
    subtitle: 'Tailored routes across India',
    image: serviceCustomHolidaysImg.src,
    href: '/packages',
    gradientClass: '',
  },
  {
    id: 'spiritual-yatras',
    title: 'Spiritual & Haridwar Rishikesh Spiritual Retreats',
    subtitle: 'Guided sacred journeys',
    image: serviceSpiritualYatrasImg.src,
    href: '/destinations/uttarakhand',
    gradientClass: '',
  },
  {
    id: 'verified-hotels',
    title: 'Verified Hotels & Resorts',
    subtitle: 'Handpicked stays & views',
    image: serviceVerifiedHotelsImg.src,
    href: '/hotels',
    gradientClass: '',
  },
  {
    id: 'private-transfers',
    title: 'Private Cab & Tempo Transfers',
    subtitle: 'Safe hill-route drivers',
    image: servicePrivateTransfersImg.src,
    href: '/bookings',
    gradientClass: '',
  },
  {
    id: 'adventure-tours',
    title: 'Group & Adventure Tours',
    subtitle: 'Spiti, Ladakh & treks',
    image: serviceAdventureToursImg.src,
    href: '/destinations/spiti',
    gradientClass: '',
  },
];

const POPULAR_ROUTE_TICKER = [
  'Shimla – Manali ₹ 18,900',
  'Kashmir 5N/6D ₹ 28,500',
  'Kinnaur Spiti Road Trip ₹ 34,500',
  'Leh Ladakh 6N/7D ₹ 29,800',
  'Haridwar Rishikesh Spiritual Retreat ₹ 34,900',
  'Royal Rajasthan Luxury Honeymoon ₹ 29,400',
  'Kerala Backwaters ₹ 24,500',
  'Goa Beach Escape ₹ 14,500',
];

export function ForexServices() {
  const [selectedService, setSelectedService] = useState(
    TRAVEL_SERVICE_CARDS[0].title
  );

  return (
    <section
      aria-labelledby="travel-services-heading"
      className="relative overflow-hidden bg-surface py-14 sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,122,25,0.08),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(13,79,92,0.06),transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <h2
          id="travel-services-heading"
          className="text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]"
        >
          Travel Services &amp; Experiences
        </h2>

        {/* 5 Travel Service Cards */}
        <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
          {TRAVEL_SERVICE_CARDS.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group relative flex aspect-[4/5] w-[72%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl bg-peacock p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-auto"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105"
                style={{
                  backgroundImage: `url('${card.image}')`,
                }}
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-b ${card.gradientClass}`}
              />

              <div className="relative z-10">
                <h3 className="text-[15px] font-bold leading-snug text-white">
                  {card.title}
                </h3>
                <span className="mt-1.5 inline-flex items-center justify-center rounded-full bg-white/15 p-1 text-white backdrop-blur-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white/25">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <p className="relative z-10 text-xs font-medium text-white/85">
                {card.subtitle}
              </p>
            </Link>
          ))}
        </div>

        {/* Bottom Popular Routes Ticker Bar */}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-border bg-surface p-2.5 shadow-md sm:flex-row sm:items-center sm:gap-3 sm:rounded-full sm:p-2">
          <div className="shrink-0 sm:w-56">
            <label htmlFor="travel-service-select" className="sr-only">
              Select travel service
            </label>
            <select
              id="travel-service-select"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="h-10 w-full rounded-xl border border-border bg-surface px-3.5 text-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-peacock sm:rounded-full"
            >
              {TRAVEL_SERVICE_CARDS.map((card) => (
                <option key={card.id} value={card.title}>
                  {card.title}
                </option>
              ))}
            </select>
          </div>

          <div
            aria-label="Popular package starting fares"
            className="relative flex-1 overflow-hidden rounded-xl bg-[#FFF69C] py-2.5 text-[#1E2428] sm:rounded-lg"
          >
            <div className="animate-hero-marquee flex w-max items-center">
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="flex shrink-0 items-center gap-5 pr-5"
                >
                  {POPULAR_ROUTE_TICKER.map((item, idx) => (
                    <span
                      key={`${dupIndex}-${item}`}
                      className="flex shrink-0 items-center gap-5 whitespace-nowrap text-xs font-semibold tabular-nums sm:text-[13px]"
                    >
                      <span>{item}</span>
                      {idx < POPULAR_ROUTE_TICKER.length - 1 ? (
                        <span className="h-3.5 w-px bg-[#1E2428]/25" aria-hidden="true" />
                      ) : null}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/packages"
              className="inline-flex h-10 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-[#FFE417] px-5 text-xs font-bold text-[#1E2428] transition-colors hover:bg-[#F5D600] sm:flex-initial sm:text-[13px]"
            >
              Explore Packages
            </Link>
            <Link
              href="/bookings"
              className="inline-flex h-10 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-[#114B9B] px-5 text-xs font-bold text-white transition-colors hover:bg-[#0D3B7A] sm:flex-initial sm:text-[13px]"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

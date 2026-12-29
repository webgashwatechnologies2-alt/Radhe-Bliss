'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calendar } from 'lucide-react';

import posterHimachalImg from '@/images/destinations/Shimla-During-Monsoon.webp';
import posterKashmirImg from '@/images/destinations/Festivals-of-Jammu-and-Kashmir.webp';
import posterCharDhamImg from '@/images/destinations/ukneww.webp';

import tourKashmirClassicImg from '@/images/destinations/family.webp';
import tourLehNubraImg from '@/images/destinations/nbraa.webp';
import tourSpitiCircuitImg from '@/images/destinations/sptfamily.webp';
import tourCharDhamImg from '@/images/destinations/chardham.webp';
import tourShimlaManaliImg from '@/images/destinations/himachal.webp';
import tourRoyalRajasthanImg from '@/images/destinations/rajasthan.webp';
import tourKeralaImg from '@/images/destinations/kerala.webp';
import tourGoaImg from '@/images/destinations/waterspupportt.webp';

const FEATURED_POSTERS = [
  {
    id: 'himachal-spring',
    eyebrow: 'HIMACHAL',
    title: 'Shimla & Manali',
    subtitle: 'Cedar Valleys & Solang Snow',
    dateLabel: '19 APR 2026',
    image: posterHimachalImg.src,
    href: '/destinations/himachal/shimla-kullu-manali-honeymoon-package',
  },
  {
    id: 'kashmir-tulip',
    eyebrow: 'KASHMIR',
    title: 'Gulmarg & Dal Lake',
    subtitle: 'Shikara Mornings & Meadows',
    dateLabel: '05 MAY 2026',
    image: posterKashmirImg.src,
    href: '/destinations/kashmir/majestic-kashmir-escape',
  },
  {
    id: 'char-dham',
    eyebrow: 'UTTARAKHAND',
    title: 'Haridwar Rishikesh Spiritual Retreat',
    subtitle: 'Sacred Himalayan Circuit',
    dateLabel: '18 MAY 2026',
    image: posterCharDhamImg.src,
    href: '/destinations/uttarakhand/haridwar-rishikesh-spiritual-retreat',
  },
];

const SIGNATURE_TOURS = [
  {
    code: 'JK',
    duration: '5N | 6D',
    dep: '2 Dep',
    title: 'Majestic Kashmir Escape',
    price: '₹28,500*',
    image: tourKashmirClassicImg.src,
    href: '/destinations/kashmir/majestic-kashmir-escape',
  },
  {
    code: 'LD',
    duration: '6N | 7D',
    dep: '1 Dep',
    title: 'Leh Nubra & Pangong Tso',
    price: '₹29,800*',
    image: tourLehNubraImg.src,
    href: '/destinations/leh-ladakh/leh-ladakh-pangong-lake-tour',
  },
  {
    code: 'SP',
    duration: '9N | 10D',
    dep: '1 Dep',
    title: 'Spiti Valley Full Circuit',
    price: '₹34,500*',
    image: tourSpitiCircuitImg.src,
    href: '/destinations/spiti/kinnaur-spiti-road-trip',
  },
  {
    code: 'UK',
    duration: '11N | 12D',
    dep: '2 Dep',
    title: 'Sacred Haridwar Rishikesh Spiritual Retreat',
    price: '₹34,900*',
    image: tourCharDhamImg.src,
    href: '/destinations/uttarakhand/haridwar-rishikesh-spiritual-retreat',
  },
  {
    code: 'HP',
    duration: '5N | 6D',
    dep: '3 Dep',
    title: 'Shimla Kullu Manali Honeymoon Package',
    price: '₹18,900*',
    image: tourShimlaManaliImg.src,
    href: '/destinations/himachal/shimla-kullu-manali-honeymoon-package',
  },
  {
    code: 'RJ',
    duration: '9N | 10D',
    dep: '1 Dep',
    title: 'Royal Rajasthan Luxury Honeymoon Heritage',
    price: '₹29,400*',
    image: tourRoyalRajasthanImg.src,
    href: '/destinations/royal-rajasthan-luxury-honeymoon',
  },
  {
    code: 'KL',
    duration: '5N | 6D',
    dep: '2 Dep',
    title: 'Kerala Enchanting Hills & Backwaters Tour',
    price: '₹24,500*',
    image: tourKeralaImg.src,
    href: '/destinations/kerala/alleppey-kollam-backwaters-houseboat-cruise',
  },
  {
    code: 'GA',
    duration: '4N | 5D',
    dep: '2 Dep',
    title: 'North & South Goa Escape',
    price: '₹14,500*',
    image: tourGoaImg.src,
    href: '/destinations/goa/goa-grand-dudhsagar-waterfalls-scuba-safari',
  },
];

export function TrendingInternationalDestinations() {
  const [posterIndex, setPosterIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPosterIndex((prev) => (prev + 1) % FEATURED_POSTERS.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const activePoster = FEATURED_POSTERS[posterIndex];

  return (
    <section
      aria-labelledby="signature-departures-heading"
      className="bg-canvas py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <Link
            href={activePoster.href}
            className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl bg-peacock p-6 text-center text-white shadow-md lg:col-span-4"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-105"
              style={{
                backgroundImage: `url('${activePoster.image}')`,
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#071C24]/40 via-[#071C24]/10 to-[#071C24]/65"
            />

            <div className="relative z-10 pt-2">
              <p className="text-3xl font-black tracking-tight text-white drop-shadow sm:text-4xl">
                {activePoster.eyebrow}
              </p>
              <p className="mt-1 text-lg font-semibold italic text-[#F6D7A3]">
                {activePoster.title}
              </p>
              <p className="mt-0.5 text-xs font-medium text-white/85">
                {activePoster.subtitle}
              </p>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-peacock px-5 py-2 text-xs font-extrabold tracking-wider text-white shadow-lg ring-2 ring-white/30">
                <Calendar className="h-3.5 w-3.5 text-[#F6D7A3]" aria-hidden="true" />
                <span>{activePoster.dateLabel}</span>
              </span>

              <div className="flex items-center gap-1.5">
                {FEATURED_POSTERS.map((item, idx) => (
                  <span
                    key={item.id}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === posterIndex ? 'w-5 bg-white' : 'w-1.5 bg-white/45'
                    }`}
                  />
                ))}
              </div>
            </div>
          </Link>

          <div className="rounded-2xl border border-border bg-gradient-to-br from-[#FFF6EE] via-surface to-[#FAF7F2] p-5 shadow-xs sm:p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="signature-departures-heading"
                  className="text-xl font-bold tracking-tight text-ink sm:text-2xl"
                >
                  Signature India Departures
                </h2>
                <p className="mt-0.5 text-xs text-muted sm:text-sm">
                  Special curated departures for families, yatras &amp; scenic road trips!
                </p>
              </div>
              <Link
                href="/packages"
                className="inline-flex items-center justify-center rounded-md border border-peacock px-4 py-1.5 text-xs font-bold text-peacock transition-colors hover:bg-peacock hover:text-white"
              >
                View All
              </Link>
            </div>

            <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {SIGNATURE_TOURS.map((tour) => (
                <Link
                  key={tour.title}
                  href={tour.href}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-peacock/40 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-peacock">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      style={{
                        backgroundImage: `url('${tour.image}')`,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-bold text-white">
                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-peacock text-[9px] font-extrabold text-white">
                          {tour.code}
                        </span>
                        <span className="tabular-nums">{tour.duration}</span>
                      </div>
                      <span className="tabular-nums text-white/90">{tour.dep}</span>
                    </div>
                  </div>

                  <div className="p-3">
                    <h3 className="truncate text-xs font-bold text-ink group-hover:text-peacock sm:text-[13px]">
                      {tour.title}
                    </h3>
                    <p className="mt-1 text-[11px] text-muted">
                      Starts From{' '}
                      <strong className="font-extrabold tabular-nums text-ink">
                        {tour.price}
                      </strong>
                    </p>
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

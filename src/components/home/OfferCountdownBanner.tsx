'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Phone,
  Sparkles,
} from 'lucide-react';

import offerKashmirWinterImg from '@/images/destinations/family.webp';
import offerSpitiExpeditionImg from '@/images/destinations/sptwinterexp.webp';
import offerHimachalEscapeImg from '@/images/destinations/himachal.webp';

interface FlashOffer {
  id: string;
  title: string;
  image: string;
  route: { duration: string; place: string }[];
  perk: string;
  originalPrice: string;
  offerPrice: string;
  discount: string;
  href: string;
}

const FLASH_OFFERS: FlashOffer[] = [
  {
    id: 'kashmir-winter',
    title: 'Magical Kashmir | Complimentary Shikara & Gondola Assist',
    image: offerKashmirWinterImg.src,
    route: [
      { duration: '3D', place: 'Srinagar' },
      { duration: '2D', place: 'Gulmarg' },
      { duration: '1D', place: 'Pahalgam' },
    ],
    perk: 'Breakfast, Dinner & Private Cab Included',
    originalPrice: '₹36,900',
    offerPrice: '₹21,499',
    discount: '42% OFF',
    href: '/destinations/kashmir/majestic-kashmir-escape',
  },
  {
    id: 'spiti-expedition',
    title: 'Spiti Valley Expedition | FREE Chandratal Camp Night',
    image: offerSpitiExpeditionImg.src,
    route: [
      { duration: '3D', place: 'Kinnaur' },
      { duration: '4D', place: 'Kaza' },
      { duration: '2D', place: 'Manali' },
    ],
    perk: 'Private SUV, Captain & All Permits Included',
    originalPrice: '₹32,500',
    offerPrice: '₹19,999',
    discount: '38% OFF',
    href: '/destinations/spiti/kinnaur-spiti-road-trip',
  },
  {
    id: 'himachal-classic',
    title: 'Shimla Manali Escape | Complimentary Solang Sightseeing',
    image: offerHimachalEscapeImg.src,
    route: [
      { duration: '2D', place: 'Shimla' },
      { duration: '3D', place: 'Manali' },
    ],
    perk: '3★ / 4★ Stays & Daily Breakfast Included',
    originalPrice: '₹24,500',
    offerPrice: '₹14,999',
    discount: '39% OFF',
    href: '/destinations/himachal/shimla-kullu-manali-honeymoon-package',
  },
];

const INITIAL_SECONDS = 20 * 3600 + 28 * 60 + 43;

function formatUnit(value: number) {
  return String(value).padStart(2, '0');
}

export function OfferCountdownBanner() {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : INITIAL_SECONDS));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const offer = FLASH_OFFERS[activeIndex];

  return (
    <section
      aria-labelledby="flash-offer-heading"
      className="relative overflow-hidden bg-[#1D0819] py-14 text-white sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(244,123,32,0.18),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(217,43,107,0.20),transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#FF4D4F] to-[#FF8A3D] shadow-lg">
              <Flame className="h-6 w-6 text-white" aria-hidden="true" />
            </div>
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F6D7A3]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Limited Time Flash Deal</span>
              </p>
              <h2
                id="flash-offer-heading"
                className="mt-0.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Grab The Offer Before It&apos;s Gone
              </h2>
            </div>
          </div>
          <div
            aria-label="Offer countdown"
            className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-md"
          >
            {[
              { value: formatUnit(days), unit: 'Days' },
              { value: formatUnit(hours), unit: 'Hrs' },
              { value: formatUnit(minutes), unit: 'Min' },
              { value: formatUnit(seconds), unit: 'Sec' },
            ].map((item, idx) => (
              <div key={item.unit} className="flex items-center gap-2">
                <div className="text-center">
                  <p className="text-lg font-extrabold leading-none tabular-nums text-white sm:text-xl">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-white/70">
                    {item.unit}
                  </p>
                </div>
                {idx < 3 ? (
                  <span className="text-sm font-bold text-white/40" aria-hidden="true">
                    :
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid items-stretch gap-6 rounded-3xl border border-white/15 bg-white/5 p-4 backdrop-blur-md sm:p-6 lg:grid-cols-12 lg:gap-8">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl lg:col-span-6 lg:aspect-auto lg:min-h-[320px]">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center transition-all duration-500"
              style={{
                backgroundImage: `url('${offer.image}')`,
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1D0819]/75 via-transparent to-transparent"
            />
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (prev) => (prev - 1 + FLASH_OFFERS.length) % FLASH_OFFERS.length
                )
              }
              aria-label="Previous offer"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % FLASH_OFFERS.length)
              }
              aria-label="Next offer"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="absolute bottom-3.5 left-1/2 flex -translate-x-1/2 items-center gap-2">
              {FLASH_OFFERS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View offer ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIndex ? 'w-6 bg-white' : 'w-2 bg-white/45'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between py-2 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#E03131] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow">
                  {offer.discount}
                </span>
                <span className="text-xs font-medium text-white/75">
                  Instant Confirmation
                </span>
              </div>
              <h3 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
                {offer.title}
              </h3>

              <div className="mt-3.5 flex flex-wrap items-center gap-2 text-sm text-white/90">
                {offer.route.map((stop, idx) => (
                  <span key={stop.place} className="inline-flex items-center gap-1.5">
                    <span className="rounded bg-white/10 px-2 py-0.5 text-xs font-bold text-[#F5C542]">
                      {stop.duration}
                    </span>
                    <span>{stop.place}</span>
                    {idx < offer.route.length - 1 ? (
                      <span className="text-white/40" aria-hidden="true">
                        &rarr;
                      </span>
                    ) : null}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2 border-t border-dashed border-white/20 pt-4 text-sm font-medium text-white/95">
                <CheckCircle2 className="h-4 w-4 text-[#F5C542]" aria-hidden="true" />
                <span>{offer.perk}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-5">
              <div>
                <p className="text-xs text-white/70">
                  Starts @{' '}
                  <span className="line-through tabular-nums">{offer.originalPrice}</span>
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold tabular-nums text-[#F5C542] sm:text-4xl">
                    {offer.offerPrice}
                  </span>
                  <span className="text-xs text-white/75">/ person</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/bookings"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#1E2428] shadow-lg transition-colors hover:bg-[#FAF7F2]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Get A Callback</span>
                </Link>
                <Link
                  href={offer.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <span>View Package</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

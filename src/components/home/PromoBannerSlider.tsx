'use client';

import { useEffect, useState } from 'react';
import type { StaticImageData } from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import goaImg from '@/images/promo/waterspupportt.webp';
import kashmirImg from '@/images/promo/mkashmir.webp';
import rajasthanImg from '@/images/promo/exclusive-rajasthan.webp';
import keralaImg from '@/images/promo/keralahero.webp';

interface PromoSlide {
  id: string;
  image: StaticImageData;
  location: string;
  title: string;
  accentWord: string;
  duration: string;
  price: string;
  tag: string;
  bankLabel: string;
  offerText: string;
  brandMark: string;
  brandSub: string;
  href: string;
  gradientClass: string;
}

const PROMO_SLIDES: PromoSlide[] = [
  {
    id: 'goa-beaches',
    image: goaImg,
    location: 'Calangute & Palolem',
    title: 'GOA',
    accentWord: 'unwind',
    duration: '4N/5D',
    price: 'Packages starting at ₹ 18,900',
    tag: 'Beach Stay',
    bankLabel: 'HDFC BANK',
    offerText: 'Up to ₹3,000 Instant Discount* with HDFC Bank Credit Cards & EASYEMI',
    brandMark: 'Goa',
    brandSub: 'Sun, Sand & Sea',
    href: '/destinations/goa',
    gradientClass: 'from-[#064273]/90 via-[#0E6BA8]/65 to-[#062C4E]/80',
  },
  {
    id: 'kashmir-royal',
    image: kashmirImg,
    location: 'Gulmarg & Srinagar',
    title: 'KASHMIR',
    accentWord: 'paradise',
    duration: '5N/6D',
    price: 'Packages starting at ₹ 28,900',
    tag: 'Limited Time',
    bankLabel: 'ICICI BANK',
    offerText: 'Flat ₹5,000 Instant Discount* on ICICI Credit Cards & No-Cost EMI',
    brandMark: 'Kashmir',
    brandSub: 'Curated by Radhe Bliss',
    href: '/destinations/kashmir',
    gradientClass: 'from-[#F70207]/90 via-[#1B6B7A]/60 to-[#071C24]/80',
  },
  {
    id: 'rajasthan-heritage',
    image: rajasthanImg,
    location: 'Udaipur & Jaipur',
    title: 'RAJASTHAN',
    accentWord: 'royalty',
    duration: '6N/7D',
    price: 'Packages starting at ₹ 24,500',
    tag: 'Free Upgrades',
    bankLabel: 'AXIS BANK',
    offerText: 'Up to ₹7,500 Instant Discount* on Axis Bank Cards & Early Bird Stays',
    brandMark: 'Rajasthan',
    brandSub: 'Timeless Palaces & Dunes',
    href: '/destinations/rajasthan',
    gradientClass: 'from-[#7D4A0C]/90 via-[#9A5D10]/60 to-[#2B1904]/80',
  },
  {
    id: 'kerala-backwaters',
    image: keralaImg,
    location: 'Munnar & Alleppey',
    title: 'KERALA',
    accentWord: 'serene',
    duration: '5N/6D',
    price: 'Packages starting at ₹ 21,900',
    tag: 'Houseboat Stay',
    bankLabel: 'SBI CARD',
    offerText: 'Up to ₹4,500 Instant Discount* on SBI Credit Cards for Family Bookings',
    brandMark: 'Kerala',
    brandSub: 'Backwaters & Misty Hills',
    href: '/destinations/kerala',
    gradientClass: 'from-[#14453D]/90 via-[#1F6357]/60 to-[#091F1B]/80',
  },
];

export function PromoBannerSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROMO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, [paused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % PROMO_SLIDES.length);
  };

  return (
    <section
      aria-label="Featured promotional offers"
      className="bg-surface py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-2xl shadow-lg"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {PROMO_SLIDES.map((slide) => (
              <Link
                key={slide.id}
                href={slide.href}
                className="relative flex min-h-[260px] w-full shrink-0 flex-col justify-between overflow-hidden px-12 py-7 text-white sm:min-h-[300px] sm:px-16 sm:py-8 lg:min-h-[320px] lg:px-20"
              >
                {/* Background Image */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${slide.image.src}')` }}
                />
                {/* Gradient Overlay */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-r ${slide.gradientClass}`}
                />

                {/* Top Location Pin */}
                <div className="relative z-10 flex items-center gap-1.5 text-xs font-semibold text-white/95">
                  <MapPin className="h-3.5 w-3.5 text-[#F6D7A3]" aria-hidden="true" />
                  <span>{slide.location}</span>
                </div>

                {/* Main Copy */}
                <div className="relative z-10 my-4 max-w-xl">
                  <h2 className="text-3xl font-black leading-none tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                    {slide.title}
                  </h2>
                  <p className="mt-1 text-xl font-medium italic text-white/95 sm:text-2xl lg:text-3xl">
                    {slide.accentWord}
                  </p>

                  {/* Price Bar */}
                  <div className="mt-4 inline-flex flex-wrap items-center overflow-hidden rounded-md shadow-md">
                    <span className="bg-[#071C24]/75 px-3 py-1.5 text-xs font-semibold tabular-nums text-white backdrop-blur-sm sm:text-[13px]">
                      {slide.duration} | {slide.price}
                    </span>
                    <span className="bg-[#E02424] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white sm:text-[13px]">
                      {slide.tag}
                    </span>
                  </div>

                  {/* Bank Offer Card */}
                  <div className="mt-3 inline-flex max-w-full flex-wrap items-center gap-3 rounded-md bg-white px-3.5 py-2 text-[#1E2428] shadow-md sm:flex-nowrap">
                    <span className="shrink-0 border-r border-slate-200 pr-3 text-xs font-extrabold tracking-wider text-[#004C8F] sm:text-sm">
                      {slide.bankLabel}
                    </span>
                    <span className="text-[11px] font-medium leading-snug text-slate-700 sm:text-xs">
                      {slide.offerText}
                    </span>
                  </div>
                </div>

                {/* Bottom Row */}
                <div className="relative z-10 flex items-end justify-between gap-4">
                  <span className="text-[11px] font-medium text-white/80">
                    T&amp;Cs apply
                  </span>
                  <div className="hidden text-right sm:block">
                    <p className="text-xl font-extrabold italic leading-none text-white">
                      {slide.brandMark}
                    </p>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/85">
                      {slide.brandSub}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Left Arrow */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous promotional banner"
            className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-[#071C24]/45 text-white backdrop-blur-sm transition-colors hover:bg-[#071C24]/75 sm:left-4 sm:h-10 sm:w-10"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next promotional banner"
            className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-[#071C24]/45 text-white backdrop-blur-sm transition-colors hover:bg-[#071C24]/75 sm:right-4 sm:h-10 sm:w-10"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Pagination Dots */}
          <div
            className="absolute bottom-3.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2"
            aria-label="Promotional banner slides"
          >
            {PROMO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to ${slide.title} banner`}
                aria-current={idx === activeIndex ? 'true' : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-6 bg-white'
                    : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import featuredSlide1Img from '@/images/hero/hero2.webp';
import featuredSlide2Img from '@/images/hero/hero1.webp';
import featuredSlide3Img from '@/images/hero/hero3.webp';
import featuredSlide4Img from '@/images/hero/hero4.webp';

import bhaktiSpecialImg from '@/images/destinations/uttarakhand.webp';
import escortedToursImg from '@/images/destinations/himachal.webp';
import rannOfKutchImg from '@/images/destinations/rajasthan.webp';
import forexRewardsImg from '@/images/destinations/kashmir.webp';
import ladkahImg from '@/images/destinations/bikeinlleh.webp';
import orderForexImg from '@/images/destinations/kerala.webp';
import goaImg from '@/images/destinations/Goa-couple-tour-package.webp';

const FEATURED_SLIDES = [
  {
    image: featuredSlide1Img.src,
    label: 'Slide 1',
  },
  {
    image: featuredSlide2Img.src,
    label: 'Slide 2',
  },
  {
    image: featuredSlide3Img.src,
    label: 'Slide 3',
  },
  {
    image: featuredSlide4Img.src,
    label: 'Slide 4',
  },
];

interface BentoCardProps {
  title: string;
  subtitle: string;
  price?: string;
  ctaLabel?: string;
  ctaVariant?: 'pill' | 'circle';
  href: string;
  image?: string;
  gradientClass: string;
  className?: string;
  badge?: React.ReactNode;
}

function BentoCard({
  title,
  subtitle,
  price,
  ctaLabel = 'View More',
  ctaVariant = 'pill',
  href,
  image,
  gradientClass,
  className = '',
  badge,
}: BentoCardProps) {
  return (
    <Link
      href={href}
      className={`group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl bg-peacock p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:min-h-[280px] ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-br ${gradientClass}`}
      />
      <div className="relative z-10 max-w-md">
        <h3 className="text-xl font-bold leading-snug tracking-tight text-white sm:text-[1.35rem]">
          {title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-white/90">
          {subtitle}
        </p>
        {price ? (
          <p className="mt-1 text-xs font-semibold tabular-nums text-white/95">
            {price}
          </p>
        ) : null}

        <div className="mt-4">
          {ctaVariant === 'circle' ? (
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F70207] text-white shadow-md transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#0D3B7A]"
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-ink shadow-sm transition-colors group-hover:bg-[#FAF7F2]">
              <span>{ctaLabel}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          )}
        </div>
      </div>
      {badge ? <div className="relative z-10 mt-4 self-end">{badge}</div> : null}
    </Link>
  );
}

export function SpecialsBentoSection() {
  const [featuredSlide, setFeaturedSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setFeaturedSlide((prev) => (prev + 1) % FEATURED_SLIDES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      aria-labelledby="specials-heading"
      className="bg-canvas py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <h2
          id="specials-heading"
          className="text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]"
        >
          Radhe Bliss Specials
        </h2>

        <div className="mt-6 space-y-5">
          <div className="grid gap-5 lg:grid-cols-12">
            <BentoCard
              title="Your Bhakti Special Journey Starts Here"
              subtitle="Guided Char Dham, Kedarnath, Badrinath & sacred yatras across India"
              price="Price on Request"
              href="/destinations/uttarakhand"
              image={bhaktiSpecialImg.src}
              gradientClass="from-[#1B4332]/90 via-[#2D6A4F]/0 to-[#081C15]/75"
              className="lg:col-span-4"
            />
            <Link
              href="/destinations/kashmir"
              className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl bg-peacock p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:min-h-[280px] lg:col-span-8"
            >
              {FEATURED_SLIDES.map((slide, idx) => (
                <div
                  key={slide.label}
                  aria-hidden="true"
                  className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-out group-hover:scale-105 ${
                    idx === featuredSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ backgroundImage: `url('${slide.image}')` }}
                />
              ))}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-[#4A1D38]/85 via-[#8E2B5C]/0 to-[#1F0B1A]/75"
              />

              <div className="relative z-10 max-w-md">
                <h3 className="text-xl font-bold leading-snug tracking-tight text-white sm:text-[1.35rem]">
                  Kashmir &amp; Himachal Signature Tours
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/90">
                  Snow-dusted peaks, misty cedar valleys, and private cab sightseeing tailored for families and couples.
                </p>
                <p className="mt-1 text-xs font-semibold text-white/95">
                  Price on Request
                </p>
                <div className="mt-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-ink shadow-sm transition-colors group-hover:bg-[#FAF7F2]">
                    <span>View More</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>

              <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5" aria-label="Featured special slides">
                  {FEATURED_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.label}
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setFeaturedSlide(idx);
                      }}
                      aria-label={`Show ${slide.label}`}
                      aria-current={idx === featuredSlide ? 'true' : undefined}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === featuredSlide ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>

                <div className="inline-flex flex-wrap items-center gap-2 rounded-xl bg-gradient-to-r from-[#D92B6B] to-[#9B26E6] px-4 py-2 text-xs font-bold text-white shadow-lg">
                  <span className="uppercase tracking-wide">Domestic Special</span>
                  <span className="rounded bg-white/20 px-2 py-0.5">
                    Customised Plans
                  </span>
                  <span className="rounded bg-white/20 px-2 py-0.5">
                    Private Cab Included
                  </span>
                </div>
              </div>
            </Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-12">
            <BentoCard
              title="Curated Himachal Hill Escapes"
              subtitle="Shimla | Manali | Dalhousie | Kasol & More"
              price="Price on Request"
              href="/destinations/himachal"
              image={escortedToursImg.src}
              gradientClass="from-[#0E4A5C]/85 via-[#1B6B7A]/0 to-[#071C24]/70"
              className="lg:col-span-6"
            />
            <BentoCard
              title="Royal Rajasthan Luxury Honeymoon Heritage"
              subtitle="Palaces, forts & desert dunes across Jaipur, Jodhpur & Udaipur"
              price="Price on Request"
              ctaVariant="circle"
              href="/destinations/rajasthan"
              image={rannOfKutchImg.src}
              gradientClass="from-[#7D4A0C]/85 via-[#9A5D10]/0 to-[#1F1406]/70"
              className="lg:col-span-3"
            />
            <BentoCard
              title="Kashmir Houseboat & Gulmarg"
              subtitle="Shikara mornings on Dal Lake & scenic meadow stays"
              price="Price on Request"
              ctaVariant="circle"
              href="/destinations/kashmir"
              image={forexRewardsImg.src}
              gradientClass="from-[#16263B]/85 via-[#2C4F7C]/0 to-[#0B1522]/75"
              className="lg:col-span-3"
            />
          </div>
          <div className="grid gap-5 lg:grid-cols-12">
            <BentoCard
              title="Leh Ladakh Road Expeditions"
              subtitle="High mountain passes, Nubra Valley & serene Pangong Tso circuits."
              price="Price on Request"
              href="/destinations/leh-ladakh"
              image={ladkahImg.src}
              gradientClass="from-[#0A2A66]/90 via-[#F70207]/0 to-[#06183D]/80"
              className="lg:col-span-4"
            />
            <BentoCard
              title="Serene Kerala Backwaters"
              subtitle="Munnar tea gardens, Thekkady wildlife & Alleppey houseboats."
              price="Price on Request"
              ctaLabel="Explore Tour"
              href="/destinations/kerala"
              image={orderForexImg.src}
              gradientClass="from-[#5C4A32]/85 via-[#8C7A65]/0 to-[#2B2217]/75"
              className="lg:col-span-4"
            />
            <BentoCard
              title="Goa Beach & Leisure Escapes"
              subtitle="Relaxed coastlines, heritage churches & family-friendly resorts."
              price="Price on Request"
              href="/destinations/goa"
              image={goaImg.src}
              gradientClass="from-[#0A235C]/90 via-[#1D4E89]/0 to-[#071538]/80"
              className="lg:col-span-4"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

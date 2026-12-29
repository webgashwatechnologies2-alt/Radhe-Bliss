'use client';

import { useRef } from 'react';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import honeymoonImg from '@/images/speciality-tours/honeymoon-1.webp';
import spiritualdImg from '@/images/speciality-tours/spt.webp';
import familyImg from '@/images/speciality-tours/Family-Holidays.webp';
import RoyalImg from '@/images/speciality-tours/RoyalHeritage.webp';
import advtourImg from '@/images/speciality-tours/adventuretours.webp';
import goaImg from '@/images/speciality-tours/Weekend.webp';
import kashmirImg from '@/images/speciality-tours/KashmirEscapes.webp';
import spitiImg from '@/images/speciality-tours/sptii.webp';

interface SpecialityTour {
  id: string;
  title: string;
  href: string;
  image: StaticImageData;
  tiltClass: string;
}

const SPECIALITY_TOURS: SpecialityTour[] = [
  {
    id: 'honeymoon-special',
    title: 'Honeymoon Special',
    href: '/packages?theme=Honeymoon',
    image: honeymoonImg,
    tiltClass: '-rotate-3',
  },
  {
    id: 'spiritual-yatras',
    title: 'Spiritual Yatras',
    href: '/packages?theme=Spiritual',
    image: spiritualdImg,
    tiltClass: 'rotate-2',
  },
  {
    id: 'family-holidays',
    title: 'Family Holidays',
    href: '/packages?theme=Family',
    image: familyImg,
    tiltClass: '-rotate-2',
  },
  {
    id: 'royal-heritage',
    title: 'Royal Heritage',
    href: '/destinations/rajasthan',
    image: RoyalImg,
    tiltClass: 'rotate-3',
  },
  {
    id: 'adventure-tours',
    title: 'Adventure Tours',
    href: '/packages?theme=Adventure',
    image: advtourImg,
    tiltClass: '-rotate-2',
  },
  {
    id: 'short-breaks',
    title: 'Weekend Breaks',
    href: '/destinations/goa',
    image: goaImg,
    tiltClass: 'rotate-2',
  },
  {
    id: 'kashmir-escapes',
    title: 'Kashmir Escapes',
    href: '/destinations/kashmir',
    image: kashmirImg,
    tiltClass: '-rotate-3',
  },
  {
    id: 'spiti-expeditions',
    title: 'Spiti Expeditions',
    href: '/destinations/spiti',
    image: spitiImg,
    tiltClass: 'rotate-2',
  },
];

export function SpecialityToursCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.6));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-labelledby="speciality-tours-heading"
      className="bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="speciality-tours-heading"
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            RadheBliss Speciality Tours
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted sm:text-[15px]">
            Discover special journeys across India, designed to make every moment extraordinary.
          </p>
        </div>

        <div className="relative mt-10">
          <button
            type="button"
            onClick={() => handleScroll('left')}
            aria-label="Scroll speciality tours left"
            className="absolute left-0 top-[42%] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white text-ink shadow-md transition-colors hover:bg-canvas sm:left-1"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            ref={scrollRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 py-4 [scrollbar-width:none] sm:gap-8 sm:px-10 [&::-webkit-scrollbar]:hidden"
          >
            {SPECIALITY_TOURS.map((tour) => (
              <Link
                key={tour.id}
                href={tour.href}
                className="group flex w-[205px] shrink-0 snap-start flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-peacock sm:w-[220px]"
              >
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden border-[6px] border-[#F6EFE2] bg-[#F6EFE2] shadow-[0_8px_20px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:rotate-0 ${tour.tiltClass}`}
                >
                  <Image
                    src={tour.image}
                    alt={tour.title}
                    fill
                    sizes="(max-width: 640px) 205px, 220px"
                    className="object-cover"
                  />
                </div>
                <span className="mt-5 text-center text-[15px] font-bold text-ink transition-colors group-hover:text-peacock">
                  {tour.title}
                </span>
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleScroll('right')}
            aria-label="Scroll speciality tours right"
            className="absolute right-0 top-[42%] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white text-ink shadow-md transition-colors hover:bg-canvas sm:right-1"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

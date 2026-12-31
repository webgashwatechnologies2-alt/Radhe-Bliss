import Link from 'next/link';
import { HeroBanner } from '@/components/home/HeroBanner';
import { SpecialOffers } from '@/components/home/SpecialOffers';
import { EnquiryPopup } from '@/components/home/EnquiryPopup';
import { RecommendedPackages } from '@/components/home/RecommendedPackages';
import { TrendingInternationalDestinations } from '@/components/home/TrendingInternationalDestinations';
import { SpecialityToursCarousel } from '@/components/home/SpecialityToursCarousel';
import { ForexServices } from '@/components/home/ForexServices';
import { OfferCountdownBanner } from '@/components/home/OfferCountdownBanner';
import { SpecialsBentoSection } from '@/components/home/SpecialsBentoSection';
import { GroupToursSection } from '@/components/home/GroupToursSection';
import { DepartureCitiesSection } from '@/components/home/DepartureCitiesSection';
import { PromoBannerSlider } from '@/components/home/PromoBannerSlider';
import { FeaturedHotelsSection } from '@/components/home/FeaturedHotelsSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { getAllPackages, getDestinations } from '@/lib/data';

export default function HomePage() {
  const destinations = getDestinations();
  const totalPackages = getAllPackages().length;

  return (
    <>
      <HeroBanner destinations={destinations} />
      <EnquiryPopup />
      <RecommendedPackages />
      <TrendingInternationalDestinations />
      <SpecialOffers />
      <SpecialityToursCarousel />
      <ForexServices />
      <OfferCountdownBanner />
      <SpecialsBentoSection />
      <GroupToursSection />
      <DepartureCitiesSection />
      <PromoBannerSlider />
      <FeaturedHotelsSection />
      <TestimonialsSection />
      <section
        aria-labelledby="quick-destinations-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2
                id="quick-destinations-heading"
                className="text-xl font-bold tracking-tight text-ink sm:text-2xl"
              >
                Explore All Destinations
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                Browse{' '}
                <span className="font-semibold tabular-nums text-ink">{totalPackages}</span>{' '}
                customisable tour packages across{' '}
                <span className="font-semibold tabular-nums text-ink">{destinations.length}</span>{' '}
                curated destinations in India — with verified stays, private transfers, and
                dedicated trip support.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#E11D2E] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#C81827]"
            >
              Get a Custom Quote
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {destinations.map((dest) => (
              <Link
                key={dest.slug}
                href={`/destinations/${dest.slug}`}
                className="rounded-full border border-border bg-canvas px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-[#E11D2E] hover:bg-[#FFF5F5] hover:text-[#E11D2E]"
              >
                {dest.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

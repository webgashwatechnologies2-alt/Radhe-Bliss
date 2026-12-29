import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { getAllPackages, getDestinations } from '@/lib/data';

import himachalImg from '@/images/shape/himachalshap.webp';
import spitiImg from '@/images/shape/spiti.png';
import lehLadakhImg from '@/images/shape/ladakah.webp';
import kashmirImg from '@/images/shape/kashmir.webp';
import uttarakhandImg from '@/images/shape/uttarakhand.webp';
import rajasthanImg from '@/images/shape/rajasthan.webp';
import keralaImg from '@/images/shape/kerala.webp';
import goaImg from '@/images/shape/goa.webp';

interface HubConfig {
  subtitle: string;
  image: StaticImageData;
  bgClass: string;
}

const DESTINATION_HUB_CONFIG: Record<string, HubConfig> = {
  himachal: {
    subtitle: 'Shimla, Manali & Tirthan',
    image: himachalImg,
    bgClass: 'bg-[#EEF7EE]',
  },
  spiti: {
    subtitle: 'Kaza, Tabo & Chandratal',
    image: spitiImg,
    bgClass: 'bg-[#EDF5FC]',
  },
  'leh-ladakh': {
    subtitle: 'Leh, Nubra & Pangong',
    image: lehLadakhImg,
    bgClass: 'bg-[#F1EFF9]',
  },
  kashmir: {
    subtitle: 'Srinagar, Gulmarg & Pahalgam',
    image: kashmirImg,
    bgClass: 'bg-[#F3EEFB]',
  },
  uttarakhand: {
    subtitle: 'Char Dham, Rishikesh & Nainital',
    image: uttarakhandImg,
    bgClass: 'bg-[#FFF5E8]',
  },
  rajasthan: {
    subtitle: 'Jaipur, Jodhpur & Udaipur',
    image: rajasthanImg,
    bgClass: 'bg-[#FDF1EB]',
  },
  kerala: {
    subtitle: 'Munnar, Alleppey & Kovalam',
    image: keralaImg,
    bgClass: 'bg-[#ECF6F3]',
  },
  goa: {
    subtitle: 'North Goa, South Goa & Cruises',
    image: goaImg,
    bgClass: 'bg-[#FFF1EA]',
  },
};

const DEFAULT_CONFIG: HubConfig = {
  subtitle: 'Curated India Holidays',
  image: himachalImg,
  bgClass: 'bg-[#EEF2F7]',
};

export function DepartureCitiesSection() {
  const destinations = getDestinations();
  const allPackages = getAllPackages();

  const cards = destinations.map((dest) => {
    const count = allPackages.filter((pkg) => pkg.destinationSlug === dest.slug).length;
    const config = DESTINATION_HUB_CONFIG[dest.slug] ?? DEFAULT_CONFIG;
    return {
      slug: dest.slug,
      name: dest.name,
      count,
      ...config,
    };
  });

  return (
    <section
      aria-labelledby="departure-cities-heading"
      className="bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="departure-cities-heading"
            className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl lg:text-[2.15rem]"
          >
            Explore India With Radhe Bliss
          </h2>
          <p className="mt-2 text-sm text-[#4B5563] sm:text-base">
            Pick your favourite destination for customisable stays, private cabs &amp; guided tours
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8 lg:gap-3.5">
          {cards.map((item) => (
            <Link
              key={item.slug}
              href={`/destinations/${item.slug}`}
              className="group flex flex-col items-center rounded-2xl border border-[#E5E7EB] bg-white px-2 pb-4 pt-2.5 text-center shadow-[0_4px_16px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-[#E11D2E]/40 hover:shadow-[0_12px_28px_rgba(15,23,42,0.11)]"
            >
              <div className="relative flex h-[96px] w-full items-end justify-center overflow-hidden rounded-xl bg-white">
                <div
                  aria-hidden="true"
                  className={`absolute top-1 h-[84px] w-[88px] rounded-full opacity-75 ${item.bgClass}`}
                />
                <div className="relative z-10 h-[84px] w-[108px] overflow-hidden rounded-t-full border border-white/80">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 150px, 140px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
              <p className="mt-2 text-[9px] font-medium tracking-wide text-[#6B7280]">
                Tour Packages For
              </p>
              <h3 className="mt-0.5 truncate text-[13px] font-bold text-[#111827] transition-colors group-hover:text-[#D9232A] sm:text-sm">
                {item.name}
              </h3>
              <p className="mt-1 text-[10px] font-medium tabular-nums text-[#6B7280]">
                {item.count} {item.count === 1 ? 'tour' : 'tours'} &middot; Custom
              </p>
            </Link>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-dashed border-[#D8D4CE] bg-white px-5 py-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:px-7 sm:py-6">
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
            <div className="flex items-start gap-4 text-left sm:pr-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FFF0F0]">
                <MapPin className="h-6 w-6 text-[#E11D48]" strokeWidth={2} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold leading-snug text-[#111827] sm:text-[17px]">
                  Travelling From Any City?
                  <span className="block">
                    Choose <span className="text-[#E11D48]">Custom Pickup &amp; Drop</span>
                  </span>
                </h3>
                <p className="mt-1 text-xs font-semibold tabular-nums text-[#4B5563]">
                  {allPackages.length} packages &bull; {destinations.length} destinations
                </p>
                <p className="mt-1 max-w-xs text-[11px] leading-relaxed text-[#6B7280]">
                  We arrange private transfers from Delhi, Chandigarh, airports, or railway
                  stations directly to your first destination.
                </p>
              </div>
            </div>

            <div className="flex w-full shrink-0 items-center justify-center border-t border-[#ECEAE6] pt-4 sm:w-auto sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E11D2E] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#C81827] sm:w-auto"
              >
                <span>Plan My Trip</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

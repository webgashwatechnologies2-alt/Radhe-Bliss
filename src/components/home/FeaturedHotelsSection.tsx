import Link from 'next/link';
import { ArrowRight, Coffee, MapPin, ShieldCheck, Wifi } from 'lucide-react';

import uberHotelImg from '@/images/hotels/verified-hotels.jpeg';
import natureNestImg from '@/images/hotels/nomad.jpeg';
import saffronKiranImg from '@/images/hotels/saffron.jpeg';

const FEATURED_STAYS = [
  {
    name: 'Uber Hotel Dalhousie',
    location: 'Dalhousie, Himachal Pradesh',
    image: uberHotelImg.src,
    price: 'On request',
    tag: 'Hill Station Stay',
  },
  {
    name: 'Nature Nest by Nomad',
    location: 'Himachal Pradesh',
    image: natureNestImg.src,
    price: 'On request',
    tag: 'Nature Stay',
  },
  {
    name: 'Saffron Kiran',
    location: 'Himachal Pradesh',
    image: saffronKiranImg.src,
    price: 'On request',
    tag: 'Comfort Stay',
  },
];

export function FeaturedHotelsSection() {
  return (
    <section
      aria-labelledby="featured-hotels-heading"
      className="bg-canvas py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF2F2] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#D9232A]">
              Our Stays
            </span>
            <h2
              id="featured-hotels-heading"
              className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Handpicked Hotels &amp; Resorts
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#64748B]">
              Comfortable, verified stays for families and couples — thoughtfully selected for your next holiday.
            </p>
          </div>

          <Link
            href="/hotels"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0F172A] px-5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#D9232A]"
          >
            <span>Explore All Hotels</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_STAYS.map((hotel) => (
            <Link
              key={hotel.name}
              href="/hotels"
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-[0_4px_20px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D9232A]/30 hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F172A]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${hotel.image}')` }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/0 via-transparent to-[#0F172A]/0"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0F172A] shadow-sm backdrop-blur-xs">
                  {hotel.tag}
                </span>
                <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-[#0F172A]/75 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-xs">
                  <ShieldCheck className="h-3 w-3 text-[#4ADE80]" aria-hidden="true" />
                  <span>Verified</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-[#D9232A]">
                  {hotel.name}
                </h3>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-saffron" aria-hidden="true" />
                  <span>{hotel.location}</span>
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-[#475569]">
                    <Wifi className="h-3 w-3 text-[#64748B]" aria-hidden="true" />
                    <span>Free Wi-Fi</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-[#475569]">
                    <Coffee className="h-3 w-3 text-[#64748B]" aria-hidden="true" />
                    <span>Breakfast</span>
                  </span>
                </div>

                <div className="mt-auto pt-5">
                  <div className="flex items-center justify-between border-t border-[#F1F5F9] pt-4">
                    <div>
                      <span className="block text-[10px] font-medium uppercase tracking-wider text-[#94A3B8]">
                        Tariff
                      </span>
                      <span className="text-base font-extrabold text-[#D9232A]">
                        {hotel.price}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF2F2] px-4 py-1.5 text-xs font-bold text-[#D9232A] transition-colors group-hover:bg-[#D9232A] group-hover:text-white">
                      <span>View Stay</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

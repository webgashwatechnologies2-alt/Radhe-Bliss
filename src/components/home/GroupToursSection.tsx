import type { StaticImageData } from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone, Star } from 'lucide-react';
import hero1 from '@/images/hero/hero2.webp';
import kuariPassImg from '@/images/tours/kuari-pass.jpg';
import rajasthanImg from '@/images/tours/Luxury-Rajasthan.webp';
import ladakhKtmImg from '@/images/tours/Tracing.webp';
import changLaImg from '@/images/tours/ladakhbiketrip.webp';

interface GroupTour {
  id: string;
  image: StaticImageData;
  title: string;
  duration: string;
  rating: string;
  reviews: string;
  stops: { duration: string; place: string }[];
  extraStops: string;
  originalPrice: string;
  savings: string;
  price: string;
  href: string;
  gradientClass: string;
}

const GROUP_TOURS: GroupTour[] = [
  {
    id: 'kuari-pass',
    image: kuariPassImg,
    title: 'Kuari Pass Trek from Joshimath',
    duration: '6D & 5N',
    rating: '4.8',
    reviews: '1662',
    stops: [
      { duration: '1D', place: 'Joshimath' },
      { duration: '1D', place: 'Gulling Top' },
    ],
    extraStops: '+2',
    originalPrice: '10,792',
    savings: '₹2,802 OFF',
    price: '₹7,990',
    href: '/destinations/uttarakhand',
    gradientClass: 'from-[#F70207]/0 via-transparent to-[#071C24]/0',
  },
  {
    id: 'luxury-rajasthan',
    image: rajasthanImg,
    title: 'Luxury Rajasthan, Smart Price - Full Circuit',
    duration: '8D & 7N',
    rating: '4.7',
    reviews: '3053',
    stops: [
      { duration: '2D', place: 'Jaipur' },
      { duration: '2D', place: 'Udaipur' },
    ],
    extraStops: '+3',
    originalPrice: '51,769',
    savings: '₹15,000 OFF',
    price: '₹36,769',
    href: '/destinations/rajasthan',
    gradientClass: 'from-[#7D4A0C]/0 via-transparent to-[#1F1406]/0',
  },
  {
    id: 'leh-ladakh-ktm',
    image: ladakhKtmImg,
    title: 'Thrilling Leh Ladakh Bike Adventure',
    duration: '6D & 5N',
    rating: '4.5',
    reviews: '414',
    stops: [
      { duration: '2D', place: 'Leh' },
      { duration: '1D', place: 'Nubra Valley' },
    ],
    extraStops: '+2',
    originalPrice: '25,650',
    savings: '₹6,650 OFF',
    price: '₹19,000',
    href: '/destinations/leh-ladakh',
    gradientClass: 'from-[#0F3D5E]/0 via-transparent to-[#091E2E]/0',
  },
  {
    id: 'leh-ladakh-changla',
    image: changLaImg,
    title: 'Leh Ladakh Bike Trip | FREE Excursion to Chang-la Pass',
    duration: '6D & 5N',
    rating: '4.6',
    reviews: '2189',
    stops: [
      { duration: '2D', place: 'Leh' },
      { duration: '1D', place: 'Nubra Valley' },
    ],
    extraStops: '+2',
    originalPrice: '43,663',
    savings: '₹13,863 OFF',
    price: '₹29,800',
    href: '/destinations/leh-ladakh',
    gradientClass: 'from-[#1B4B43]/0 via-transparent to-[#071C24]/0',
  },
];

export function GroupToursSection() {
  return (
    <section aria-labelledby="group-tours-heading" className="bg-surface pb-16 sm:pb-20">
      {/* Top Scenic Banner */}
      <div className="relative overflow-hidden pb-36 pt-16 sm:pb-40 sm:pt-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${hero1.src}')` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/95 via-[#FAF7F2]/65 to-[#FAF7F2]/30"
        />

        <div className="relative z-10 mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-lg">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#D97706]">
              Radhe Bliss Group Tours
            </p>
            <h2
              id="group-tours-heading"
              className="mt-2 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl"
            >
              <span className="text-[#F47B20]">Group Tours</span> That Turn
              <br />
              strangers into your people.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Discover incredible places alongside like-minded travellers, with every detail
              thoughtfully planned by our experts.
            </p>
            <Link
              href="/packages?theme=Adventure"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#F47B20] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#DC6A14]"
            >
              <span>Explore group tours</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
      <div className="relative z-20 mx-auto -mt-28 max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GROUP_TOURS.map((tour) => (
            <article
              key={tour.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10.5] w-full overflow-hidden bg-peacock">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url('${tour.image.src}')` }}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-b ${tour.gradientClass}`}
                />
                <span className="absolute left-3 top-3 rounded bg-[#F5C542] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#2A1F08]">
                  Festive Sale
                </span>
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="rounded bg-[#071C24]/75 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-white backdrop-blur-sm">
                    {tour.duration}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-white/95 px-2 py-0.5 text-[11px] font-bold tabular-nums text-ink shadow-sm">
                    <span>{tour.rating}</span>
                    <Star className="h-3 w-3 fill-[#15803D] text-[#15803D]" aria-hidden="true" />
                    <span className="font-normal text-muted">| {tour.reviews}</span>
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-[14px] font-bold leading-snug text-ink transition-colors group-hover:text-peacock">
                  {tour.title}
                </h3>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] text-muted">
                  {tour.stops.map((stop, idx) => (
                    <span key={stop.place} className="inline-flex items-center gap-1">
                      <span className="font-semibold text-[#D97706]">{stop.duration}</span>
                      <span>{stop.place}</span>
                      {idx < tour.stops.length - 1 ? (
                        <span className="text-border" aria-hidden="true">
                          &gt;
                        </span>
                      ) : null}
                    </span>
                  ))}
                  <span className="font-semibold text-ink">{tour.extraStops}</span>
                </div>
                <div className="mt-auto pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-muted line-through tabular-nums">
                      {tour.originalPrice}
                    </span>
                    <span className="rounded border border-[#86EFAC] bg-[#F0FDF4] px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-[#15803D]">
                      {tour.savings}
                    </span>
                  </div>
                  <p className="mt-0.5 text-lg font-extrabold tabular-nums text-ink">
                    {tour.price}{' '}
                    <span className="text-xs font-medium text-muted">/ Adult</span>
                  </p>
                  <div className="mt-3.5 flex items-center gap-2">
                    <Link
                      href={tour.href}
                      className="inline-flex h-9 flex-1 items-center justify-center rounded-lg border border-[#F47B20] text-xs font-bold text-[#D96510] transition-colors hover:bg-[#F47B20] hover:text-white"
                    >
                      Request Callback
                    </Link>
                    <Link
                      href={tour.href}
                      aria-label={`Call about ${tour.title}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F47B20] text-[#D96510] transition-colors hover:bg-[#F47B20] hover:text-white"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
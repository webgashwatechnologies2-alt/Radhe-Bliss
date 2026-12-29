'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { siteConfig } from '@/data/site-config';
import { getDestinationImage } from '@/lib/destination-images';

const QUICK_BOOK_PACKAGES = [
  {
    title: 'Shimla Kullu Manali Honeymoon Package',
    duration: '5N / 6D',
    slug: 'shimla-kullu-manali-honeymoon-package',
    destination: 'himachal',
    price: '₹18,900',
  },
  {
    title: 'Majestic Kashmir Escape',
    duration: '5N / 6D',
    slug: 'majestic-kashmir-escape',
    destination: 'kashmir',
    price: '₹28,500',
  },
  {
    title: 'Haridwar Rishikesh Spiritual Retreat',
    duration: '11N / 12D',
    slug: 'haridwar-rishikesh-spiritual-retreat',
    destination: 'uttarakhand',
    price: '₹34,900',
  },
  {
    title: 'Kerala Enchanting Hills & Backwaters Tour',
    duration: '5N / 6D',
    slug: 'alleppey-kollam-backwaters-houseboat-cruise',
    destination: 'kerala',
    price: '₹24,500',
  },
];

export function BookingsClient() {
  const [submitted, setSubmitted] = useState(false);
  const [destination, setDestination] = useState('Himachal Pradesh');
  const [hotelTier, setHotelTier] = useState('Deluxe (3★ / 4★)');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-canvas pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#082E36] py-14 text-white sm:py-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${getDestinationImage('himachal')}')` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071C24]/92 via-[#071C24]/75 to-[#071C24]/50"
        />

        <div className="relative z-10 mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-white/80"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-white">Bookings</span>
          </nav>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6D7A3]">
            Reserve Your Trip
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Book Your India Holiday or Yatra
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Lock in your preferred dates, verified hotels, and private cab transfers with
            transparent pricing and dedicated trip support.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-[1480px] px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Booking Form */}
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-md sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold text-ink sm:text-2xl">
              Trip Booking Request
            </h2>
            <p className="mt-1 text-sm text-muted">
              Share your travel details to receive a confirmed itinerary and booking link.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-[#86EFAC] bg-[#F0FDF4] p-6 text-center">
                <CheckCircle2
                  className="mx-auto h-10 w-10 text-[#15803D]"
                  aria-hidden="true"
                />
                <h3 className="mt-3 text-lg font-bold text-[#15803D]">
                  Booking Request Confirmed!
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Our {siteConfig.shortName} booking desk will call you shortly to finalise
                  your {destination} ({hotelTier}) itinerary.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 rounded-full border border-[#15803D] px-5 py-2 text-xs font-bold text-[#15803D] hover:bg-[#15803D] hover:text-white"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="book-destination"
                      className="mb-1.5 block text-xs font-semibold text-ink"
                    >
                      Destination *
                    </label>
                    <div className="relative">
                      <MapPin
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                        aria-hidden="true"
                      />
                      <select
                        id="book-destination"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        className="h-11 w-full rounded-xl border border-border bg-canvas/40 pl-9 pr-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-peacock"
                      >
                        <option value="Himachal Pradesh">Himachal Pradesh</option>
                        <option value="Kashmir">Kashmir</option>
                        <option value="Spiti Valley">Spiti Valley</option>
                        <option value="Leh Ladakh">Leh Ladakh</option>
                        <option value="Uttarakhand">Uttarakhand / Char Dham</option>
                        <option value="Rajasthan">Rajasthan</option>
                        <option value="Kerala">Kerala</option>
                        <option value="Goa">Goa</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="book-hotel"
                      className="mb-1.5 block text-xs font-semibold text-ink"
                    >
                      Hotel Category
                    </label>
                    <select
                      id="book-hotel"
                      value={hotelTier}
                      onChange={(e) => setHotelTier(e.target.value)}
                      className="h-11 w-full rounded-xl border border-border bg-canvas/40 px-3.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-peacock"
                    >
                      <option value="Standard (3★)">Standard (3★)</option>
                      <option value="Deluxe (3★ / 4★)">Deluxe (3★ / 4★)</option>
                      <option value="Luxury (4★ / 5★)">Luxury (4★ / 5★)</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="book-date"
                      className="mb-1.5 block text-xs font-semibold text-ink"
                    >
                      Preferred Travel Date *
                    </label>
                    <div className="relative">
                      <Calendar
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                        aria-hidden="true"
                      />
                      <input
                        id="book-date"
                        type="date"
                        required
                        className="h-11 w-full rounded-xl border border-border bg-canvas/40 pl-9 pr-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-peacock"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="book-travellers"
                      className="mb-1.5 block text-xs font-semibold text-ink"
                    >
                      Number of Travellers *
                    </label>
                    <div className="relative">
                      <Users
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                        aria-hidden="true"
                      />
                      <select
                        id="book-travellers"
                        className="h-11 w-full rounded-xl border border-border bg-canvas/40 pl-9 pr-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-peacock"
                      >
                        <option value="2 Adults">2 Adults</option>
                        <option value="2 Adults, 1 Child">2 Adults, 1 Child</option>
                        <option value="4 Adults">4 Adults</option>
                        <option value="6+ Group">6+ Group</option>
                        <option value="Solo Traveller">Solo Traveller</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="book-name"
                      className="mb-1.5 block text-xs font-semibold text-ink"
                    >
                      Full Name *
                    </label>
                    <input
                      id="book-name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      className="h-11 w-full rounded-xl border border-border bg-canvas/40 px-3.5 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-peacock"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="book-phone"
                      className="mb-1.5 block text-xs font-semibold text-ink"
                    >
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="book-phone"
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      className="h-11 w-full rounded-xl border border-border bg-canvas/40 px-3.5 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-peacock"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-saffron px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-saffron-hover sm:w-auto"
                >
                  Confirm Booking Request
                </button>
              </form>
            )}
          </div>

          {/* Right: Popular Packages & Direct Support */}
          <aside className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <h2 className="text-lg font-bold text-ink">
                Popular Packages to Book
              </h2>
              <div className="mt-4 space-y-3">
                {QUICK_BOOK_PACKAGES.map((pkg) => (
                  <Link
                    key={pkg.slug}
                    href={`/destinations/${pkg.destination}/${pkg.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-canvas/50 p-3 transition-colors hover:border-peacock"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="h-12 w-14 shrink-0 rounded-lg bg-peacock bg-cover bg-center"
                        style={{
                          backgroundImage: `url('${getDestinationImage(pkg.destination)}')`,
                        }}
                      />
                      <div>
                        <p className="text-sm font-bold text-ink group-hover:text-peacock">
                          {pkg.title}
                        </p>
                        <p className="text-xs text-muted">{pkg.duration}</p>
                      </div>
                    </div>
                    <span className="text-sm font-extrabold tabular-nums text-peacock">
                      {pkg.price}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-peacock p-6 text-white shadow-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F6D7A3]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Direct Booking Desk</span>
              </div>
              <p className="mt-2 text-sm text-white/90">
                Need urgent assistance or custom group pricing? Call our team directly:
              </p>
              <div className="mt-4 space-y-1.5">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-2 text-base font-bold tabular-nums text-white hover:text-[#F6D7A3]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.secondaryPhoneHref}
                  className="flex items-center gap-2 text-base font-bold tabular-nums text-white hover:text-[#F6D7A3]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{siteConfig.secondaryPhoneDisplay}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

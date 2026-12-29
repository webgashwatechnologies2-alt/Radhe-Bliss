'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Coffee,
  Headphones,
  LayoutGrid,
  List,
  Sparkles,
  Star,
  Wifi,
} from 'lucide-react';
import hotelUberDalhousieImg from '@/images/hotels/verified-hotels.jpeg';
import hotelNatureNestImg from '@/images/hotels/nomad.jpeg';
import hotelSaffronKiranImg from '@/images/hotels/saffron.jpeg';

interface HotelItem {
  id: string;
  name: string;
  location: string;
  image: string;
  category: string;
  mealPlan: string;
  tier: string;
  rating: string;
  reviews: string;
  price: number;
  originalPrice: number;
  discount: string;
  isMostBooked?: boolean;
  isLuxury?: boolean;
}

const HOTELS_DATA: HotelItem[] = [
  {
    id: 'uber-hotel-dalhousie',
    name: 'UBER Hotel Dalhousie',
    location: 'Dalhousie · Himachal Pradesh',
    image: hotelUberDalhousieImg.src,
    category: '4★ Mountain Stay',
    mealPlan: 'Breakfast Included',
    tier: 'Premium',
    rating: '4.9',
    reviews: '340',
    price: 4200,
    originalPrice: 5200,
    discount: '19% OFF',
    isMostBooked: true,
    isLuxury: true,
  },
  {
    id: 'nature-nest-by-nomad',
    name: 'Nature Nest by Nomad',
    location: 'Forest Retreat · Hills & Valleys',
    image: hotelNatureNestImg.src,
    category: 'Boutique Nature',
    mealPlan: 'Breakfast & Dinner',
    tier: 'Deluxe',
    rating: '4.8',
    reviews: '215',
    price: 3800,
    originalPrice: 4600,
    discount: '17% OFF',
    isMostBooked: true,
    isLuxury: true,
  },
  {
    id: 'saffron-kiran',
    name: 'Saffron Kiran',
    location: 'Comfort Hospitality · Prime Location',
    image: hotelSaffronKiranImg.src,
    category: 'Signature Stay',
    mealPlan: 'Breakfast Included',
    tier: 'Luxury',
    rating: '4.8',
    reviews: '268',
    price: 4500,
    originalPrice: 5400,
    discount: '17% OFF',
    isLuxury: true,
  },
];

type TabKey = 'all' | 'luxury' | 'most-booked';
type SortKey = 'default' | 'price-asc' | 'price-desc';
type ViewMode = 'grid' | 'list';

export function HotelsClient() {
  const [activeTab, setActiveTab] = useState<TabKey>('all');
  const [sortBy, setSortBy] = useState<SortKey>('default');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [compareMode, setCompareMode] = useState(false);
  const [callbackSent, setCallbackSent] = useState(false);

  const filteredHotels = useMemo(() => {
    let list = [...HOTELS_DATA];
    if (activeTab === 'luxury') {
      list = list.filter((h) => h.isLuxury);
    } else if (activeTab === 'most-booked') {
      list = list.filter((h) => h.isMostBooked);
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeTab, sortBy]);

  const topGridHotels = filteredHotels.slice(0, 5);
  const bottomHotels = filteredHotels.slice(5);

  const handleCallback = (e: React.FormEvent) => {
    e.preventDefault();
    setCallbackSent(true);
  };

  const renderHotelCard = (hotel: HotelItem) => (
    <article
      key={hotel.id}
      className={`group flex overflow-hidden rounded-2xl border border-[#D2C898]/55 bg-surface shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#247367]/60 hover:shadow-lg ${
        viewMode === 'list' ? 'flex-col sm:flex-row' : 'flex-col'
      }`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden bg-peacock ${
          viewMode === 'list'
            ? 'aspect-[16/10] w-full shrink-0 sm:aspect-auto sm:w-72'
            : 'aspect-[16/10] w-full'
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url('${hotel.image}')` }}
        />
        {hotel.isMostBooked ? (
          <span className="absolute left-3 top-3 rounded-md bg-[#247367] px-2.5 py-1 text-[10px] font-bold text-[#D2C898] shadow">
            Most Booked
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded border border-border bg-canvas px-2 py-0.5 text-[10px] font-semibold text-ink">
              {hotel.category}
            </span>
            <span className="rounded border border-border bg-canvas px-2 py-0.5 text-[10px] font-semibold text-ink">
              {hotel.mealPlan}
            </span>
            <span className="rounded border border-border bg-canvas px-2 py-0.5 text-[10px] font-semibold text-ink">
              {hotel.tier}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold tabular-nums text-ink">
            <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
            {hotel.rating} <span className="font-normal text-muted">({hotel.reviews})</span>
          </span>
        </div>

        <h3 className="mt-2.5 text-[15px] font-bold leading-snug text-ink group-hover:text-[#09090B]">
          {hotel.name}
        </h3>
        <p className="mt-1 text-xs text-muted">{hotel.location}</p>
        <div className="mt-3.5 grid grid-cols-4 gap-2 border-y border-[#D2C898]/45 py-2.5 text-center text-[10px] font-medium text-muted">
          <div className="flex flex-col items-center gap-1">
            <Wifi className="h-3.5 w-3.5 text-[#247367]" aria-hidden="true" />
            <span>Free Wi-Fi</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Sparkles className="h-3.5 w-3.5 text-[#247367]" aria-hidden="true" />
            <span>Spa &amp; Pool</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Coffee className="h-3.5 w-3.5 text-[#247367]" aria-hidden="true" />
            <span>Breakfast</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Headphones className="h-3.5 w-3.5 text-[#247367]" aria-hidden="true" />
            <span>24x7 Desk</span>
          </div>
        </div>
        <div className="mt-3 flex items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-muted line-through tabular-nums">
                ₹{hotel.originalPrice.toLocaleString('en-IN')}
              </span>
              <span className="rounded bg-[#D2C898]/35 px-1.5 py-0.5 text-[9px] font-bold text-[#1B584F]">
                {hotel.discount}
              </span>
            </div>
            <p className="mt-0.5 text-lg font-extrabold tabular-nums text-[#247367]">
              ₹{hotel.price.toLocaleString('en-IN')}{' '}
              <span className="text-[11px] font-normal text-muted">per night</span>
            </p>
          </div>
          <Link
            href="/contact#enquiry"
            className="inline-flex items-center justify-center rounded-full bg-[#247367] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1B584F]"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );

  return (
    <div className="bg-canvas pb-16 pt-6">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted"
        >
          <Link href="/" className="text-[#09090B] hover:underline">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-muted">Hotels &amp; Stays</span>
        </nav>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
              <span className="tabular-nums">{filteredHotels.length}</span> Verified Hotels &amp;
              Resorts
            </h1>
            <div className="inline-flex items-center divide-x divide-border rounded-lg border border-border bg-surface px-3 py-1.5 shadow-xs">
              <div className="pr-3 text-center">
                <p className="text-xs font-extrabold tabular-nums text-ink">4.8</p>
                <div className="mt-0.5 flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
              <div className="pl-3 text-center">
                <p className="text-xs font-extrabold tabular-nums text-ink">1.1k</p>
                <p className="text-[10px] font-medium text-muted">Reviews</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-ink">
              <input
                type="checkbox"
                checked={compareMode}
                onChange={(e) => setCompareMode(e.target.checked)}
                className="h-4 w-4 rounded border-border accent-[#114B9B]"
              />
              <span>Compare</span>
            </label>
            <span className="hidden h-5 w-px bg-border sm:inline-block" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#09090B] text-white">
                <ArrowUpDown className="h-4 w-4" aria-hidden="true" />
              </span>
              <label htmlFor="hotel-sort" className="text-xs font-bold text-ink">
                Sort by:
              </label>
              <select
                id="hotel-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="h-8 rounded-md bg-transparent pr-2 text-xs font-medium text-muted focus-visible:outline-2 focus-visible:outline-[#09090B]"
              >
                <option value="default">Select an option</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
            <span className="hidden h-5 w-px bg-border sm:inline-block" aria-hidden="true" />
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-md ${
                  viewMode === 'grid'
                    ? 'bg-[#09090B] text-white'
                    : 'text-muted hover:bg-surface'
                }`}
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-md ${
                  viewMode === 'list'
                    ? 'bg-[#09090B] text-white'
                    : 'text-muted hover:bg-surface'
                }`}
              >
                <List className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#09090B] px-5 text-sm font-bold text-white shadow-sm">
            <span>Filter</span>
            <ChevronsRight className="h-4 w-4" aria-hidden="true" />
          </div>

          <div className="flex flex-1 items-center justify-between overflow-x-auto rounded-lg border border-border bg-surface px-3 shadow-xs">
            <ChevronLeft className="hidden h-4 w-4 text-muted sm:block" aria-hidden="true" />
            <div className="flex items-center gap-6 px-2">
              {(
                [
                  { id: 'all', label: `All Hotels (${HOTELS_DATA.length})` },
                  {
                    id: 'luxury',
                    label: `Luxury Resorts (${HOTELS_DATA.filter((h) => h.isLuxury).length})`,
                  },
                  {
                    id: 'most-booked',
                    label: `Most Booked (${HOTELS_DATA.filter((h) => h.isMostBooked).length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap border-b-2 py-3 text-xs font-semibold transition-colors sm:text-sm ${
                    activeTab === tab.id
                      ? 'border-[#09090B] text-[#09090B]'
                      : 'border-transparent text-muted hover:text-[#09090B]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <ChevronRight className="hidden h-4 w-4 text-muted sm:block" aria-hidden="true" />
          </div>
        </div>
        <div
          className={
            viewMode === 'grid'
              ? 'mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
              : 'mt-7 grid gap-5'
          }
        >
          {topGridHotels.map(renderHotelCard)}
          <Link
            href="/contact#enquiry"
            className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl bg-[#247367] p-6 text-white shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div>
              <h2 className="max-w-[220px] text-xl font-extrabold leading-snug text-white">
                Book your stay with instant confirmation!
              </h2>
              <span className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#09090B] shadow transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <p className="text-xs font-medium text-white/75">
              Best-rate guarantee on verified resorts &amp; heritage properties.
            </p>
          </Link>
        </div>
        <div className="my-8 rounded-2xl bg-[#09090B] p-6 text-white shadow-md sm:p-7">
          <h2 className="text-xl font-bold sm:text-2xl">Let us Help you Decide</h2>
          <p className="mt-1 text-xs text-white/80 sm:text-sm">
            Plan your stay with hotel experts for the best curated rates.
          </p>

          {callbackSent ? (
            <div className="mt-4 rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold text-white">
              Thank you! Our hotel specialist will call you shortly with the best rates.
            </div>
          ) : (
            <form
              onSubmit={handleCallback}
              className="mt-4 rounded-xl bg-white p-4 text-ink shadow-sm"
            >
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <input
                  type="text"
                  required
                  placeholder="Enter Name"
                  className="h-10 rounded-lg border border-border px-3 text-xs text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-[#09090B]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile No."
                  className="h-10 rounded-lg border border-border px-3 text-xs text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-[#09090B]"
                />
                <input
                  type="email"
                  required
                  placeholder="Enter Mail ID"
                  className="h-10 rounded-lg border border-border px-3 text-xs text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-[#09090B]"
                />
                <button
                  type="submit"
                  className="h-10 rounded-lg bg-[#09090B] px-5 text-xs font-bold text-white transition-colors hover:bg-[#27272A]"
                >
                  Submit
                </button>
              </div>
              <label className="mt-3 flex items-center gap-2 text-[11px] text-muted">
                <input
                  type="checkbox"
                  defaultChecked
                  required
                  className="h-3.5 w-3.5 rounded border-border accent-[#09090B]"
                />
                <span>
                  I accept the Privacy Policy and authorise Radhe Bliss Travels to contact me
                  with hotel details.
                </span>
              </label>
            </form>
          )}
        </div>
        {bottomHotels.length > 0 ? (
          <div
            className={
              viewMode === 'grid'
                ? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
                : 'grid gap-5'
            }
          >
            {bottomHotels.map(renderHotelCard)}
          </div>
        ) : null}
      </div>
    </div>
  );
}

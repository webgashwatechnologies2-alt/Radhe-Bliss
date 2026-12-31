'use client';

import { useState } from 'react';
import Link from 'next/link';
import attract1 from '@/images/destinations/dharamshala.webp';
import attract2 from '@/images/destinations/dal1.webp';
import attract3 from '@/images/destinations/bir1.webp';
import attract4 from '@/images/destinations/solang-valley-manali.webp';
import attract5 from '@/images/destinations/jibhi-tirthan.webp';

const DEFAULT_ATTRACTION_IMAGES = [
  attract1.src,
  attract2.src,
  attract3.src,
  attract4.src,
  attract5.src,
];
import {
  BedDouble,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Coffee,
  Home,
  Hotel,
  LogIn,
  LogOut,
  MapPin,
  Moon,
  Phone,
  Route,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Utensils,
  XCircle,
} from 'lucide-react';
import type { TravelPackage } from '@/types/travel';
import { getPackageImage } from '@/lib/package-images';
import packageBgShape from '@/images/shape/backgroundpackage.png';
import { PackageTripBar } from '@/components/package/PackageTripBar';

interface PackageDetailClientProps {
  pkg: TravelPackage;
  destinationName: string;
  relatedPackages: TravelPackage[];
}

type DetailTab = 'itinerary' | 'inclusions' | 'exclusions' | 'highlights';

const GALLERY_GRADIENTS = [
  'from-[#F70207]/0 via-transparent to-[#071C24]/0',
  'from-[#1B4B43]/0 via-transparent to-[#071C24]/0',
  'from-[#7D4A0C]/0 via-transparent to-[#1F1406]/0',
  'from-[#0F3D5E]/0 via-transparent to-[#091E2E]/0',
  'from-[#14453D]/0 via-transparent to-[#091F1B]/0',
];

export function PackageDetailClient({
  pkg,
  destinationName,
  relatedPackages,
}: PackageDetailClientProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('itinerary');
  const [selectedCategory, setSelectedCategory] = useState<'standard' | 'deluxe' | 'luxury'>(
    'standard'
  );
  const [openDays, setOpenDays] = useState<number[]>(
    pkg.itinerary.map((d) => d.day)
  );
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const destImage = pkg.image ?? getPackageImage(pkg.slug, pkg.destinationSlug);
  const galleryImages = pkg.gallery ?? [];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [travellers, setTravellers] = useState('2 Adults');

  const toggleDay = (day: number) => {
    setOpenDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: `${pkg.title} (${pkg.duration.label})`,
      text: `Check out ${pkg.title} — ${pkg.route} (${pkg.duration.label})`,
      url: shareUrl,
    };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback failed silently if blocked by browser permissions
    }
  };
  const categoryMeta = {
    standard: { label: 'Standard', multiplier: 1, stay: '3★ Comfort Stays' },
    deluxe: { label: 'Deluxe', multiplier: 1.2, stay: '4★ Boutique Stays' },
    luxury: { label: 'Luxury', multiplier: 1.45, stay: '5★ Luxury Resorts' },
  } as const;
  const activeTier = categoryMeta[selectedCategory];
  const basePrice = pkg.price ?? 18900 + pkg.duration.nights * 2100;
  const displayPrice = Math.round(basePrice * activeTier.multiplier);
  const originalPrice = Math.round(displayPrice * 1.28);
  const formattedPrice = `₹${displayPrice.toLocaleString('en-IN')}`;
  const formattedOriginal = `₹${originalPrice.toLocaleString('en-IN')}`;
  const savings = `₹${(originalPrice - displayPrice).toLocaleString('en-IN')} OFF`;

  // Derive clean route stops & day counts for the header breakdown bar
  const routeStops = Array.from(
    new Set(
      pkg.route
        .split(/\s*[–—-]\s*/)
        .map((s) => s.trim())
        .filter(Boolean)
    )
  ).slice(0, 6);
  const baseDaysPerStop = Math.max(1, Math.floor(pkg.duration.days / Math.max(1, routeStops.length)));
  const extraDays = pkg.duration.days - baseDaysPerStop * routeStops.length;
  const stopBreakdown = routeStops.map((stop, idx) => ({
    stop,
    days: baseDaysPerStop + (idx < extraDays ? 1 : 0),
  }));

  return (
    <div className="relative bg-transparent pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-canvas bg-repeat"
        style={{
          backgroundImage: `url('${packageBgShape.src}')`,
          backgroundSize: '600px auto',
        }}
      />
      <div className="relative z-10">
        <PackageTripBar
          destinationName={destinationName}
          onSummaryChange={(summary) => setTravellers(summary)}
        />
        <div className="border-b border-[#E5E7EB]/80 bg-white">
          <div className="mx-auto max-w-[1480px] px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B]"
              >
                <Link
                  href="/"
                  aria-label="Home"
                  className="inline-flex items-center transition-colors hover:text-[#0F172A]"
                >
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-[#CBD5E1]" aria-hidden="true" />
                <Link
                  href={`/destinations/${pkg.destinationSlug}`}
                  className="transition-colors hover:text-[#0F172A]"
                >
                  {destinationName}
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-[#CBD5E1]" aria-hidden="true" />
                <span className="max-w-[260px] truncate font-medium text-[#0F172A] sm:max-w-md">
                  {pkg.title}
                </span>
              </nav>

              <button
                type="button"
                onClick={handleShare}
                aria-label={`Share ${pkg.title}`}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#E11D2E] hover:text-[#E11D2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D2E] focus-visible:ring-offset-2"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                    <span className="text-[#15803D]">Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>

            <h1 className="mt-3.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              <span>{pkg.title}</span>
              <span className="text-lg font-medium text-[#94A3B8] sm:text-2xl">
                &middot; Customisable
              </span>
            </h1>

            <div className="mt-3.5 flex flex-wrap items-center gap-y-2.5">
              <span className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-xs font-bold tabular-nums text-[#0F172A]">
                {pkg.duration.days}D/{pkg.duration.nights}N
              </span>

              {stopBreakdown.map((item) => (
                <div
                  key={item.stop}
                  className="flex items-center"
                >
                  <span
                    aria-hidden="true"
                    className="mx-3.5 h-6 w-px bg-[#E2E8F0]"
                  />
                  <div className="flex items-center gap-1.5 leading-none">
                    <span className="text-xl font-bold tabular-nums text-[#94A3B8]">
                      {item.days}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-medium text-[#94A3B8]">
                        {item.days === 1 ? 'Day in' : 'Days in'}
                      </span>
                      <span className="text-xs font-bold text-[#0F172A]">
                        {item.stop}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-[1480px] px-4 pt-6 sm:px-6 lg:px-8">
          <div className="grid gap-2.5 overflow-hidden rounded-2xl lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-peacock lg:col-span-6 lg:aspect-auto lg:min-h-[380px]">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${destImage}')` }}
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-t ${GALLERY_GRADIENTS[0]}`}
              />
              <span className="absolute bottom-3.5 left-3.5 rounded-full bg-[#071C24]/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {destinationName} Highlights
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 lg:col-span-6">
              {GALLERY_GRADIENTS.slice(1).map((grad, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[16/10] overflow-hidden bg-peacock lg:aspect-auto lg:min-h-[185px]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${galleryImages[idx] ?? destImage}')` }}
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-gradient-to-t ${grad}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Choose Package Category
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                      {(['standard', 'deluxe', 'luxury'] as const).map((tier) => {
                        const isSelected = selectedCategory === tier;
                        const label =
                          tier === 'standard'
                            ? `Standard (${pkg.duration.label})`
                            : categoryMeta[tier].label;
                        return (
                          <button
                            key={tier}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setSelectedCategory(tier)}
                            className={`inline-flex items-center rounded-lg px-3.5 py-1.5 text-xs transition-all ${
                              isSelected
                                ? 'border-2 border-[#D9232A] bg-[#FFF0F0] font-bold text-[#D9232A] shadow-xs'
                                : 'border border-border bg-canvas font-semibold text-ink hover:border-[#D9232A]/50 hover:bg-[#FFF5F5]'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2 text-[11px] font-medium text-muted">
                      Includes: <span className="text-ink">{activeTier.stay}</span> · Private Cab · Daily Breakfast
                    </p>
                  </div>
                  <span className="rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-bold text-[#15803D]">
                    Free Cancellation Available
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FFD6D6] bg-[#FFF5F5] px-4 py-2.5 text-xs font-medium text-[#B91C1C]">
                  {pkg.price && pkg.price > 0 ? (
                    <span>
                      Limited Time Deal: Book now and save{' '}
                      <strong className="tabular-nums">{savings}</strong> on this package.
                    </span>
                  ) : (
                    <span>
                      Customisable Package: Get the best seasonal quote tailored to your dates &amp;
                      group size.
                    </span>
                  )}
                  <a href="#enquiry-form" className="font-bold underline hover:text-[#991B1B]">
                    {pkg.price && pkg.price > 0 ? 'Apply Offer' : 'Get Best Quote'}
                  </a>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-surface px-5 py-4 shadow-sm sm:gap-7">
                <div className="flex items-center gap-2 text-xs font-semibold text-ink sm:text-sm">
                  <Car className="h-4 w-4 text-peacock" aria-hidden="true" />
                  <span>Private Transfers</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-ink sm:text-sm">
                  <Hotel className="h-4 w-4 text-peacock" aria-hidden="true" />
                  <span>Verified Hotels</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-ink sm:text-sm">
                  <Utensils className="h-4 w-4 text-peacock" aria-hidden="true" />
                  <span>Daily Breakfast</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-ink sm:text-sm">
                  <Sparkles className="h-4 w-4 text-peacock" aria-hidden="true" />
                  <span>Guided Sightseeing</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 border-b border-border pb-3">
                {(
                  [
                    { id: 'itinerary', label: 'Itinerary' },
                    { id: 'inclusions', label: 'Inclusions' },
                    { id: 'exclusions', label: 'Exclusions' },
                    { id: 'highlights', label: 'Highlights' },
                  ] as const
                ).map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${isActive
                          ? 'bg-[#D9232A] text-white shadow-sm'
                          : 'bg-surface text-ink hover:bg-peacock-tint hover:text-peacock'
                        }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              {activeTab === 'itinerary' ? (
                <div className="space-y-4">
                  {pkg.itinerary.map((dayItem) => {
                    const isOpen = openDays.includes(dayItem.day);
                    return (
                      <article
                        key={dayItem.day}
                        className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
                      >
                        <button
                          type="button"
                          onClick={() => toggleDay(dayItem.day)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-canvas/60"
                        >
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="inline-flex shrink-0 items-center rounded-md bg-[#D9232A] px-2.5 py-1 text-xs font-bold text-white">
                              Day {dayItem.day}
                            </span>
                            <h2 className="text-[15px] font-bold text-ink sm:text-base">
                              {dayItem.title}
                            </h2>
                          </div>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-muted transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                              }`}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen ? (
                          <div className="divide-y divide-border border-t border-border">
                            <div className="px-5 py-4">
                              <p className="text-xs leading-relaxed text-muted sm:text-[13px]">
                                {dayItem.description}
                              </p>

                              <p className="mt-4 text-[11px] font-bold text-ink">
                                Attractions
                              </p>
                              <div className="mt-2.5 flex items-start gap-3 overflow-x-auto pb-1">
                                {[
                                  'Scenic Point',
                                  'Local Market',
                                  'Heritage Site',
                                  'Viewpoint',
                                  'Temple Walk',
                                ].map((label, circleIdx) => {
                                  const pool = Array.from(
                                    new Set(
                                      [
                                        ...(dayItem.highlightImages ?? []),
                                        ...(dayItem.activityImages ?? []),
                                        dayItem.image,
                                        ...(pkg.gallery ?? []),
                                        pkg.image,
                                        ...pkg.itinerary.flatMap((d) => [
                                          d.image,
                                          ...(d.highlightImages ?? []),
                                          ...(d.activityImages ?? []),
                                        ]),
                                        ...DEFAULT_ATTRACTION_IMAGES,
                                        destImage,
                                      ].filter((src): src is string => Boolean(src))
                                    )
                                  );
                                  const uniquePkgImages = pool.filter(
                                    (src) => src !== destImage && !DEFAULT_ATTRACTION_IMAGES.includes(src)
                                  );
                                  const finalPool =
                                    uniquePkgImages.length > 0 ? uniquePkgImages : pool;
                                  const circleImg =
                                    finalPool[(dayItem.day + circleIdx) % finalPool.length] ??
                                    destImage;

                                  return (
                                    <div
                                      key={label}
                                      className="flex shrink-0 flex-col items-center gap-1.5"
                                    >
                                      <div className="rounded-full bg-gradient-to-tr from-[#D9232A] to-[#F47B20] p-[2px]">
                                        <div
                                          className="h-12 w-12 overflow-hidden rounded-full border-2 border-white bg-peacock bg-cover bg-center"
                                          style={{
                                            backgroundImage: `url('${circleImg}')`,
                                          }}
                                        />
                                      </div>
                                      <span className="max-w-[64px] truncate text-center text-[10px] font-medium text-muted">
                                        {label}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                            <div className="px-5 py-4">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2 text-xs font-bold text-ink">
                                  <Car
                                    className="h-4 w-4 text-ink"
                                    aria-hidden="true"
                                  />
                                  <span>Transfer</span>
                                  <span className="font-normal text-muted">
                                    · Private Cab · {destinationName}
                                  </span>
                                </div>
                              </div>
                              <div className="mt-3 rounded-xl border border-border bg-surface p-4">
                                <div className="flex items-center justify-between gap-2">
                                  <p className="text-sm font-bold text-ink">
                                    Sedan / SUV{' '}
                                    <span className="ml-1.5 text-[11px] font-medium text-muted">
                                      AC · 4-6 Seats
                                    </span>
                                  </p>
                                  <span className="text-xs font-semibold text-[#D92B6B]">
                                    Choose Vehicle
                                  </span>
                                </div>
                                <div className="mt-3.5 grid items-center gap-4 sm:grid-cols-12">
                                  <div className="relative space-y-4 pl-4 sm:col-span-7">
                                    <span
                                      aria-hidden="true"
                                      className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-border"
                                    />
                                    <div className="relative flex items-center gap-2.5">
                                      <span
                                        aria-hidden="true"
                                        className="absolute -left-4 top-0.5 h-4 w-[2px] rounded-full bg-[#D9232A]"
                                      />
                                      <MapPin
                                        className="h-4 w-4 shrink-0 text-muted"
                                        aria-hidden="true"
                                      />
                                      <p className="text-xs text-muted">
                                        Pickup Point:{' '}
                                        <strong className="text-ink">
                                          {dayItem.day === 1
                                            ? 'Airport / Station'
                                            : 'Hotel'}
                                        </strong>
                                      </p>
                                    </div>
                                    <div className="flex items-center gap-2 border-l border-border pl-4 ml-2 py-0.5 text-[11px] text-muted">
                                      <span>Comfortable scenic drive with photo stops</span>
                                      <Route
                                        className="h-3.5 w-3.5 shrink-0 text-muted"
                                        aria-hidden="true"
                                      />
                                    </div>
                                    <div className="relative flex items-center gap-2.5">
                                      <span
                                        aria-hidden="true"
                                        className="absolute -left-4 top-0.5 h-4 w-[2px] rounded-full bg-[#D9232A]"
                                      />
                                      <MapPin
                                        className="h-4 w-4 shrink-0 text-muted"
                                        aria-hidden="true"
                                      />
                                      <p className="text-xs text-muted">
                                        Drop Point:{' '}
                                        <strong className="text-ink">
                                          {destinationName}
                                        </strong>
                                      </p>
                                    </div>
                                  </div>
                                  <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-slate-100 sm:col-span-5">
                                    <div
                                      aria-hidden="true"
                                      className="absolute inset-0 bg-cover bg-center"
                                      style={{ backgroundImage: `url('${dayItem.transferImage ?? dayItem.image ?? destImage}')` }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#071C24]/0 via-transparent to-transparent" />
                                    <span className="absolute bottom-2 left-2.5 text-[11px] font-bold text-white">
                                      Private AC SUV
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="px-5 py-4">
                              <div className="flex items-center gap-2 text-xs font-bold text-ink">
                                <Sparkles
                                  className="h-4 w-4 text-ink"
                                  aria-hidden="true"
                                />
                                <span>Activity</span>
                                <span className="font-normal text-muted">
                                  · Sightseeing · Easy
                                </span>
                              </div>
                              <h3 className="mt-2.5 text-sm font-bold text-ink">
                                {dayItem.title}
                              </h3>
                              <p className="mt-1 text-xs leading-relaxed text-muted">
                                Explore the best local viewpoints, markets, and cultural
                                landmarks at a comfortable pace.
                              </p>
                              <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                                Glimpses of the Experience
                              </p>
                              <div className="mt-2 grid grid-cols-3 gap-2.5">
                                {['Scenic View', 'City Walk', 'Local Highlight'].map(
                                  (caption, photoIdx) => {
                                    const glimpseImg =
                                      galleryImages.length > 0
                                        ? galleryImages[
                                            (dayItem.day - 1 + photoIdx) %
                                              galleryImages.length
                                          ]
                                        : (dayItem.activityImages?.[photoIdx] ??
                                          dayItem.image ??
                                          destImage);
                                    return (
                                      <div
                                        key={caption}
                                        className="relative aspect-[16/10] overflow-hidden rounded-xl bg-peacock"
                                      >
                                        <div
                                          aria-hidden="true"
                                          className="absolute inset-0 bg-cover bg-center"
                                          style={{ backgroundImage: `url('${glimpseImg}')` }}
                                        />
                                        <div
                                          aria-hidden="true"
                                          className={`absolute inset-0 bg-gradient-to-t ${GALLERY_GRADIENTS[
                                            (photoIdx + dayItem.day) %
                                            GALLERY_GRADIENTS.length
                                            ]
                                            }`}
                                        />
                                        <span className="absolute bottom-2 left-0 right-0 text-center text-[11px] font-bold text-white drop-shadow">
                                          {caption}
                                        </span>
                                      </div>
                                    );
                                  }
                                )}
                              </div>
                              <div className="mt-2.5 flex items-center justify-between">
                                <div className="flex items-center gap-1">
                                  <span className="h-1 w-4 rounded-full bg-[#D9232A]" />
                                  <span className="h-1 w-1 rounded-full bg-border" />
                                  <span className="h-1 w-1 rounded-full bg-border" />
                                </div>
                                <div className="flex items-center gap-2 text-[11px] font-semibold text-muted">
                                  <span className="tabular-nums">1/3</span>
                                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#D9232A] text-white">
                                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="px-5 py-4">
                              <div className="flex items-center gap-2 text-xs font-bold text-ink">
                                <BedDouble
                                  className="h-4 w-4 text-ink"
                                  aria-hidden="true"
                                />
                                <span>Stay At</span>
                                <span className="font-normal text-muted">
                                  · 1 night · Verified Hotel
                                </span>
                              </div>
                              <div className="mt-3 rounded-xl border border-border bg-surface p-4">
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                  <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                      <h4 className="text-sm font-bold text-ink">
                                        Selected Heritage Stay — {destinationName}
                                      </h4>
                                      <span className="inline-flex items-center gap-0.5" aria-label="3 out of 5 stars">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                          <Star
                                            key={star}
                                            className={`h-3 w-3 ${star <= 3
                                                ? 'fill-amber-400 text-amber-400'
                                                : 'fill-slate-200 text-slate-200'
                                              }`}
                                            aria-hidden="true"
                                          />
                                        ))}
                                      </span>
                                    </div>
                                    <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted">
                                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                      <span>{destinationName}</span>
                                    </p>
                                    <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted">
                                      <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                      <span>1 Room | 2 Adults</span>
                                    </p>
                                  </div>
                                  <span className="text-xs font-semibold text-[#D92B6B]">
                                    Change Hotel
                                  </span>
                                </div>
                                <div className="mt-3.5 grid items-center gap-4 sm:grid-cols-12">
                                  <div className="sm:col-span-8">
                                    <div className="flex items-center gap-2 border-l-2 border-r-2 border-l-[#D9232A] border-r-[#D9232A] bg-canvas/30 px-3 py-2.5">
                                      <div className="flex items-center gap-2">
                                        <LogIn className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                                        <div>
                                          <p className="text-[10px] font-medium text-muted">
                                            Check In:
                                          </p>
                                          <p className="text-xs font-bold tabular-nums text-ink">
                                            2:00 PM
                                          </p>
                                        </div>
                                      </div>
                                      <div className="flex flex-1 items-center gap-1.5 px-1">
                                        <span className="h-px flex-1 border-t border-dashed border-border" />
                                        <span className="inline-flex items-center gap-1 rounded-md border border-border bg-white px-2 py-0.5 text-[10px] font-bold text-ink">
                                          1N
                                          <Moon className="h-3 w-3 text-muted" aria-hidden="true" />
                                        </span>
                                        <span className="h-px flex-1 border-t border-dashed border-border" />
                                      </div>
                                      <div className="flex items-center gap-2 text-right">
                                        <div>
                                          <p className="text-[10px] font-medium text-muted">
                                            Check Out:
                                          </p>
                                          <p className="text-xs font-bold tabular-nums text-ink">
                                            11:00 AM
                                          </p>
                                        </div>
                                        <LogOut className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                                      </div>
                                    </div>
                                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5 text-xs">
                                      <span className="font-semibold text-ink">
                                        Deluxe Room — Breakfast Included
                                      </span>
                                      <span className="font-semibold text-[#D92B6B]">
                                        Change Room
                                      </span>
                                    </div>
                                    <p className="mt-1 text-[11px] text-muted">
                                      (1 Double Bed | Mountain / valley view)
                                    </p>
                                    <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-muted">
                                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                                      <span>1 Extra bed/mattress available on request</span>
                                    </p>
                                    <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted">
                                      <Utensils className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                                      <span>Breakfast included · Other meals optional</span>
                                    </p>
                                  </div>
                                  <div className="space-y-1.5 sm:col-span-4">
                                    <div
                                      className="aspect-[16/10] w-full rounded-lg bg-peacock bg-cover bg-center"
                                      style={{ backgroundImage: `url('${dayItem.hotelImages?.[0] ?? dayItem.image ?? destImage}')` }}
                                    />
                                    <div className="grid grid-cols-2 gap-1.5">
                                      <div
                                        className="aspect-[16/9] rounded bg-peacock bg-cover bg-center"
                                        style={{ backgroundImage: `url('${dayItem.hotelImages?.[1] ?? dayItem.image ?? destImage}')` }}
                                      />
                                      <div
                                        className="aspect-[16/9] rounded bg-peacock bg-cover bg-center"
                                        style={{ backgroundImage: `url('${dayItem.hotelImages?.[2] ?? dayItem.image ?? destImage}')` }}
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="mt-4 border-t border-border pt-4">
                                <div className="flex items-center gap-2 text-xs font-bold text-ink">
                                  <Utensils
                                    className="h-4 w-4 text-ink"
                                    aria-hidden="true"
                                  />
                                  <span>Meals</span>
                                  <span className="font-normal text-muted">
                                    · Breakfast
                                  </span>
                                </div>
                                <ul className="mt-3 space-y-2.5 text-xs">
                                  <li className="flex items-center justify-between gap-2">
                                    <span className="flex items-center gap-2.5">
                                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-canvas text-ink">
                                        <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
                                      </span>
                                      <span className="font-semibold text-ink">
                                        Breakfast
                                      </span>
                                      <span className="text-muted">· Verified Hotel</span>
                                    </span>
                                    <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                                  </li>
                                  <li className="flex items-center justify-between gap-2 text-muted/70">
                                    <span className="flex items-center gap-2.5">
                                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-canvas text-muted/60">
                                        <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
                                      </span>
                                      <span className="line-through">Lunch</span>
                                    </span>
                                    <XCircle className="h-4 w-4 text-[#D9232A]/70" aria-hidden="true" />
                                  </li>
                                  <li className="flex items-center justify-between gap-2 text-muted/70">
                                    <span className="flex items-center gap-2.5">
                                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-canvas text-muted/60">
                                        <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
                                      </span>
                                      <span className="line-through">Dinner</span>
                                    </span>
                                    <XCircle className="h-4 w-4 text-[#D9232A]/70" aria-hidden="true" />
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        ) : null}
                      </article>
                    );
                  })}
                </div>
              ) : null}
              {activeTab === 'inclusions' ? (
                <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-ink">Package Inclusions</h2>
                  <ul className="mt-4 space-y-3">
                    {pkg.inclusions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {activeTab === 'exclusions' ? (
                <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-ink">Package Exclusions</h2>
                  <ul className="mt-4 space-y-3">
                    {pkg.exclusions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <XCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D9232A]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {activeTab === 'highlights' ? (
                <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-ink">Trip Highlights</h2>
                  <ul className="mt-4 space-y-3">
                    {pkg.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <Sparkles
                          className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
            <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
              {/* Price Card */}
              <div className="rounded-2xl border border-border bg-surface p-6 shadow-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted">
                    {pkg.price && pkg.price > 0
                      ? `Starting from · ${activeTier.label}`
                      : `Custom Pricing · ${activeTier.label}`}
                  </span>
                  {pkg.price && pkg.price > 0 ? (
                    <span className="rounded border border-[#86EFAC] bg-[#F0FDF4] px-2 py-0.5 text-[11px] font-bold tabular-nums text-[#15803D]">
                      {savings}
                    </span>
                  ) : (
                    <span className="rounded border border-[#86EFAC] bg-[#F0FDF4] px-2 py-0.5 text-[11px] font-bold text-[#15803D]">
                      Best Price
                    </span>
                  )}
                </div>
                {pkg.price && pkg.price > 0 ? (
                  <>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-3xl font-extrabold tabular-nums text-ink">
                        {formattedPrice}
                      </span>
                      <span className="text-xs font-medium text-muted">/ person</span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted line-through tabular-nums">
                      {formattedOriginal}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="mt-2">
                      <span className="text-3xl font-extrabold tracking-tight text-ink">
                        On Request
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      Tailored quote based on travel dates, hotel category &amp; group size.
                    </p>
                  </>
                )}
                <a
                  href="#enquiry-form"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-[#F70207] px-5 py-3 text-sm font-bold text-white shadow-md transition-opacity hover:opacity-95"
                >
                  Send Enquiry
                </a>
              </div>
              <div
                id="enquiry-form"
                className="rounded-2xl border border-border bg-surface p-6 shadow-md"
              >
                <h2 className="text-lg font-bold text-ink">
                  Plan Your {destinationName} Trip
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Share your details and our travel expert will call you back shortly.
                </p>
                {submitted ? (
                  <div className="mt-5 rounded-xl border border-[#86EFAC] bg-[#F0FDF4] p-4 text-center">
                    <CheckCircle2
                      className="mx-auto h-7 w-7 text-[#15803D]"
                      aria-hidden="true"
                    />
                    <p className="mt-2 text-sm font-bold text-[#15803D]">
                      Enquiry Received!
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Our team will contact you soon with a customised quote for{' '}
                      {pkg.title}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleEnquiry} className="mt-4 space-y-3">
                    <div>
                      <label htmlFor="pkg-name" className="sr-only">
                        Full Name
                      </label>
                      <input
                        id="pkg-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full Name *"
                        className="h-10 w-full rounded-lg border border-border bg-canvas/40 px-3.5 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-peacock"
                      />
                    </div>
                    <div>
                      <label htmlFor="pkg-email" className="sr-only">
                        Email Address
                      </label>
                      <input
                        id="pkg-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address *"
                        className="h-10 w-full rounded-lg border border-border bg-canvas/40 px-3.5 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-peacock"
                      />
                    </div>
                    <div>
                      <label htmlFor="pkg-phone" className="sr-only">
                        Phone Number
                      </label>
                      <input
                        id="pkg-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone Number *"
                        className="h-10 w-full rounded-lg border border-border bg-canvas/40 px-3.5 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-peacock"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="relative">
                        <Calendar
                          className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                          aria-hidden="true"
                        />
                        <input
                          type="date"
                          aria-label="Travel date"
                          className="h-10 w-full rounded-lg border border-border bg-canvas/40 pl-8 pr-2 text-xs text-ink focus-visible:outline-2 focus-visible:outline-peacock"
                        />
                      </div>
                      <div className="relative">
                        <Users
                          className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                          aria-hidden="true"
                        />
                        <select
                          aria-label="Travellers"
                          value={travellers}
                          onChange={(e) => setTravellers(e.target.value)}
                          className="h-10 w-full rounded-lg border border-border bg-canvas/40 pl-8 pr-2 text-xs text-ink focus-visible:outline-2 focus-visible:outline-peacock"
                        >
                          <option value="2 Adults">2 Adults</option>
                          <option value="2 Adults, 1 Child">2A, 1C</option>
                          <option value="4 Adults">4 Adults</option>
                          <option value="6+ Group">6+ Group</option>
                        </select>
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#F70207] text-sm font-bold text-white shadow-md transition-opacity hover:opacity-95"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Get Free Callback</span>
                    </button>
                  </form>
                )}
              </div>
            </aside>
          </div>
          {relatedPackages.length > 0 ? (
            <section className="mt-14 border-t border-[#E5E7EB] pt-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
                    Similar Packages You May Like
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
                    Handpicked {destinationName} itineraries tailored for your trip
                  </p>
                </div>
                <Link
                  href={`/destinations/${pkg.destinationSlug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#D9232A] transition-colors hover:text-[#B91C1C]"
                >
                  <span>View all {destinationName} tours</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {relatedPackages.map((rel) => {
                  const relPrice = rel.price ?? 18900 + rel.duration.nights * 2100;
                  return (
                    <Link
                      key={rel.slug}
                      href={`/destinations/${rel.destinationSlug}/${rel.slug}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_2px_12px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9232A]/35 hover:shadow-[0_14px_30px_rgba(15,23,42,0.1)]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F172A]">
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                          style={{
                            backgroundImage: `url('${rel.image ?? getPackageImage(rel.slug, rel.destinationSlug)}')`,
                          }}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/0 via-transparent to-transparent"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-[#0F172A]/80 px-2.5 py-1 text-[10px] font-bold tracking-wide tabular-nums text-white backdrop-blur-xs">
                          {rel.duration.label}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-4">
                        <h3 className="line-clamp-2 text-[14px] font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-[#D9232A]">
                          {rel.title}
                        </h3>

                        <p className="mt-1.5 flex items-start gap-1.5 text-[11px] leading-relaxed text-[#64748B]">
                          <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-saffron" aria-hidden="true" />
                          <span className="line-clamp-1">{rel.route}</span>
                        </p>

                        <div className="mt-auto pt-4">
                          <div className="flex items-end justify-between border-t border-[#F1F5F9] pt-3">
                            <div>
                              <span className="block text-[10px] font-medium text-[#64748B]">
                                Starting from
                              </span>
                              <span className="text-[15px] font-extrabold tabular-nums text-[#D9232A]">
                                ₹{relPrice.toLocaleString('en-IN')}
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-0.5 rounded-full bg-[#FFF2F2] px-2.5 py-1 text-[11px] font-bold text-[#D9232A] transition-colors group-hover:bg-[#D9232A] group-hover:text-white">
                              <span>View</span>
                              <ChevronRight className="h-3 w-3" aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  ChevronRight,
  Compass,
  Headphones,
  ShieldCheck,
} from 'lucide-react';
import { siteConfig } from '@/data/site-config';
import hero1 from '@/images/hero/hero1.webp';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${siteConfig.name} — crafting thoughtful domestic holidays, sacred yatras, and custom itineraries across India.`,
};

const STATS = [
  { value: '15+', label: 'Years of Travel Expertise' },
  { value: '45+', label: 'Curated India Packages' },
  { value: '3,000+', label: 'Verified Partner Hotels' },
  { value: '24×7', label: 'On-Trip Concierge Support' },
];

const PILLARS = [
  {
    icon: Compass,
    title: 'Thoughtfully Paced Itineraries',
    description:
      'Every route is designed around realistic drive times, comfortable stays, and meaningful local experiences rather than rushed checklists.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Stays & Private Transfers',
    description:
      'We partner only with inspected hotels, resorts, and experienced hill-route drivers so families and senior travellers feel safe at every step.',
  },
  {
    icon: Award,
    title: 'Transparent Pricing',
    description:
      'Clear inclusions, upfront hotel categories, and zero hidden charges — whether you book a weekend getaway or a Haridwar Rishikesh Spiritual Retreat.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Trip Specialists',
    description:
      'From planning your custom route to on-ground assistance during your journey, a real travel specialist stays one call away.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-canvas pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#082E36] py-16 text-white sm:py-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${hero1.src}')` }}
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
            <span className="text-white">About Us</span>
          </nav>

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6D7A3]">
            Our Story
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Crafting Meaningful Journeys Across India
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            At {siteConfig.name}, we believe travel should feel effortless, personal, and
            deeply memorable — from serene Himalayan valleys and royal desert cities to
            sacred spiritual yatras.
          </p>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-[1480px] grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="text-3xl font-extrabold tracking-tight tabular-nums text-peacock sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-muted sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are */}
      <section className="mx-auto max-w-[1480px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-peacock shadow-md">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${hero1.src}')` }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071C24]/60 via-transparent to-transparent"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
              Who We Are
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Personalised Holidays Built Around Your Pace
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              Whether you are planning a family holiday to Himachal and Kashmir, a honeymoon
              escape to Kerala or Goa, or a guided Do Dham &amp; Haridwar Rishikesh Spiritual Retreat, our team
              handles every detail — verified hotels, private cabs, and flexible sightseeing.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Every itinerary is customisable to your travel dates, group size, and comfort
              preferences, backed by responsive support before and during your trip.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 rounded-full bg-peacock px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-peacock-hover"
              >
                <span>Explore Packages</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-peacock px-6 py-2.5 text-sm font-semibold text-peacock transition-colors hover:bg-peacock-tint"
              >
                <span>Talk to an Expert</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Travel With Us */}
      <section className="bg-surface py-14 sm:py-16">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
              Why {siteConfig.name}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Built on Trust, Comfort &amp; Care
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-border bg-canvas p-6 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-peacock-tint text-peacock">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

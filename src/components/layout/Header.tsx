'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, Facebook, Instagram, Menu, Phone, Search, X } from 'lucide-react';
import { siteConfig } from '@/data/site-config';
import type { Destination } from '@/types/travel';
import { BrandLogo } from './BrandLogo';
import { NationalDestinationsMenu } from './NationalDestinationsMenu';

interface HeaderProps {
  destinations: Destination[];
}

export function Header({ destinations }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDestOpen, setMobileDestOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');

  const isHome = pathname === '/';
  const isHotelsPage = pathname?.startsWith('/hotels');
  const [isXl, setIsXl] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    const update = () => setIsXl(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const isTransparent = isHome && isXl && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileDestOpen(false);
  };

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickQuery.trim();
    router.push(q ? `/packages?q=${encodeURIComponent(q)}` : '/packages');
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isTransparent
          ? 'border-b border-border bg-surface text-ink shadow-sm xl:border-white/20 xl:bg-transparent xl:bg-gradient-to-b xl:from-[#061A22]/55 xl:via-[#061A22]/32 xl:to-transparent xl:text-white xl:shadow-none xl:backdrop-blur-[6px]'
          : 'border-b border-border bg-surface/98 text-ink shadow-sm backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[54px] max-w-[1480px] items-center justify-between gap-3 px-4 sm:h-[80px] sm:px-6 lg:gap-5 lg:px-8">
        <BrandLogo inverted={isTransparent} />

        {/* Centered quick search pill (desktop) */}
        <form
          onSubmit={handleQuickSearch}
          className="hidden max-w-xs flex-1 items-center xl:flex xl:max-w-sm"
          role="search"
          aria-label="Quick package search"
        >
          <div className="relative w-full">
            <Search
              className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${
                isTransparent ? 'text-white/85' : 'text-muted'
              }`}
              aria-hidden="true"
            />
            <input
              type="search"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Search packages, destinations..."
              className={`h-10 w-full rounded-full pl-9 pr-4 text-sm transition-colors ${
                isTransparent
                  ? 'border border-white/35 bg-white/15 text-white placeholder:text-white/85 focus-visible:bg-white/25 focus-visible:outline-2 focus-visible:outline-white/70'
                  : 'border border-border bg-canvas text-ink placeholder:text-muted focus-visible:bg-surface focus-visible:outline-2 focus-visible:outline-peacock'
              }`}
            />
          </div>
        </form>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          <Link
            href="/"
            className={`whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
              isTransparent
                ? 'text-white hover:bg-white/10 hover:text-[#F6D7A3]'
                : 'text-ink hover:bg-peacock-tint hover:text-peacock'
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
              isTransparent
                ? 'text-white hover:bg-white/10 hover:text-[#F6D7A3]'
                : 'text-ink hover:bg-peacock-tint hover:text-peacock'
            }`}
          >
            About Us
          </Link>
          <NationalDestinationsMenu destinations={destinations} inverted={isTransparent} />
          <Link
            href="/hotels"
            className={`relative whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
              isTransparent
                ? 'text-white hover:bg-white/10 hover:text-[#F6D7A3]'
                : 'text-ink hover:bg-peacock-tint hover:text-peacock'
            }`}
          >
            <span className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 rounded-sm bg-[#F70207] px-1.5 py-[1px] text-[10px] font-bold lowercase leading-none tracking-wide text-white shadow-sm pb-1">
              new
            </span>
            Hotel
          </Link>
          <Link
            href="/bookings"
            className={`relative whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
              isTransparent
                ? 'text-white hover:bg-white/10 hover:text-[#F6D7A3]'
                : 'text-ink hover:bg-peacock-tint hover:text-peacock'
            }`}
          >
            <span className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 animate-new-blink rounded-sm bg-[#F70207] px-1.5 py-[1px] pb-1 text-[10px] font-bold lowercase leading-none tracking-wide text-white shadow-sm">
              new
            </span>
            Bookings
          </Link>
          <Link
            href="/contact"
            className={`whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
              isTransparent
                ? 'text-white hover:bg-white/10 hover:text-[#F6D7A3]'
                : 'text-ink hover:bg-peacock-tint hover:text-peacock'
            }`}
          >
            Contact Us
          </Link>
        </nav>

        <div className="hidden items-center gap-2 lg:flex xl:gap-2.5">
          <div className="mr-1 hidden items-center gap-1 xl:flex">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Facebook"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                isTransparent
                  ? 'border-white/35 bg-white/10 text-white hover:bg-white/25'
                  : isHotelsPage
                    ? 'border-[#247367]/30 text-[#247367] hover:bg-[#247367] hover:text-white'
                    : 'border-border text-ink hover:border-peacock hover:bg-peacock-tint hover:text-peacock'
              }`}
            >
              <Facebook className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                isTransparent
                  ? 'border-white/35 bg-white/10 text-white hover:bg-white/25'
                  : isHotelsPage
                    ? 'border-[#247367]/30 text-[#247367] hover:bg-[#247367] hover:text-white'
                    : 'border-border text-ink hover:border-peacock hover:bg-peacock-tint hover:text-peacock'
              }`}
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <Link
            href="/packages"
            className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
              isTransparent
                ? 'border-white/50 bg-white/15 text-white hover:bg-white/25'
                : isHotelsPage
                  ? 'border-[#247367] text-[#247367] hover:bg-[#247367]/10'
                  : 'border-peacock text-peacock hover:bg-peacock-tint'
            }`}
          >
            Pay Now
          </Link>
          <Link
            href="/contact#enquiry"
            className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold shadow-sm transition-colors ${
              isHotelsPage
                ? 'bg-[#247367] text-white hover:bg-[#1B584F]'
                : 'bg-saffron text-white hover:bg-saffron-hover'
            }`}
          >
            Plan My Trip
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors lg:hidden ${
            isTransparent
              ? 'border-border text-ink hover:bg-peacock-tint xl:border-white/35 xl:bg-white/10 xl:text-white xl:hover:bg-white/20'
              : 'border-border text-ink hover:bg-peacock-tint'
          }`}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div id="mobile-navigation" className="border-t border-border bg-surface text-ink lg:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <div className="border-b border-border pb-2">
              <button
                type="button"
                aria-expanded={mobileDestOpen}
                onClick={() => setMobileDestOpen((prev) => !prev)}
                className="flex w-full items-center justify-between py-2.5 text-left text-base font-medium text-ink"
              >
                <span>National Destinations</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted transition-transform duration-150 ${
                    mobileDestOpen ? 'rotate-180 text-peacock' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileDestOpen && (
                <ul className="mb-2 grid grid-cols-2 gap-1 pl-2">
                  {destinations.map((dest) => (
                    <li key={dest.slug}>
                      <Link
                        href={`/destinations/${dest.slug}`}
                        onClick={closeMobile}
                        className="block rounded-md px-2.5 py-2 text-sm text-ink transition-colors hover:bg-peacock-tint hover:text-peacock"
                      >
                        {dest.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <ul className="divide-y divide-border text-base font-medium">
              <li>
                <Link
                  href="/"
                  onClick={closeMobile}
                  className="block py-3 text-ink hover:text-peacock"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  onClick={closeMobile}
                  className="block py-3 text-ink hover:text-peacock"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/hotels"
                  onClick={closeMobile}
                  className="block py-3 text-ink hover:text-peacock"
                >
                  Hotel
                </Link>
              </li>
              <li>
                <Link
                  href="/bookings"
                  onClick={closeMobile}
                  className="block py-3 text-ink hover:text-peacock"
                >
                  Bookings
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={closeMobile}
                  className="block py-3 text-ink hover:text-peacock"
                >
                  Contact Us
                </Link>
              </li>
            </ul>

            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                href="/contact#enquiry"
                onClick={closeMobile}
                className="inline-flex w-full items-center justify-center rounded-full bg-saffron px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-saffron-hover"
              >
                Plan My Trip
              </Link>
              <a
                href={siteConfig.phoneHref}
                onClick={closeMobile}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-peacock px-4 py-2.5 text-sm font-semibold text-peacock transition-colors hover:bg-peacock-tint"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

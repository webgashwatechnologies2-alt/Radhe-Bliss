'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  Facebook,
  Instagram,
  Linkedin,
  Phone,
  Twitter,
  Youtube,
} from 'lucide-react';
import { siteConfig } from '@/data/site-config';
import type { Destination } from '@/types/travel';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  destinations: Destination[];
}

export function Footer({ destinations }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-border bg-surface text-ink">
      {/* Attention Valued Customers Notice */}
      <div className="mx-auto max-w-[1480px] px-4 pt-8 pb-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-lg border border-[#FFD6D6] bg-[#FFF5F5] px-5 py-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#D9232A] sm:text-sm">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Attention Valued Customers</span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-muted sm:text-xs">
            Please be aware that {siteConfig.name} does not seek payments in any form via any
            other website other than{' '}
            <span className="font-semibold text-[#D9232A]">{siteConfig.domain}</span>. We
            advise customers to exercise due caution to avoid any transactions or information
            sharing with unauthorised websites or unverified payment links.
          </p>
        </div>
      </div>

      {/* Main White Footer */}
      <div className="border-t border-border bg-surface">
        <div className="mx-auto max-w-[1480px] px-4 py-8 sm:px-6 lg:px-8">
          {/* Top Row: Brand, Call Center & Newsletter */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-8 sm:gap-12">
              <BrandLogo />

              <div>
                <p className="text-[11px] font-medium text-muted">
                  Contact Centralized Call Center
                </p>
                <a
                  href={siteConfig.phoneHref}
                  className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-extrabold tabular-nums text-ink hover:text-peacock"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{siteConfig.phoneDisplay}</span>
                  <span className="text-xs font-normal text-muted">(Toll free)</span>
                </a>
              </div>
            </div>

            {/* Newsletter Form */}
            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <label
                  htmlFor="footer-newsletter-email"
                  className="absolute -top-2 left-3 bg-surface px-1 text-[10px] font-medium text-muted"
                >
                  Enter Email
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Subscribe for our offers & updates"
                  className="h-11 w-full rounded-md border border-border bg-surface px-3.5 text-xs text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-peacock sm:text-sm"
                />
              </div>
              <button
                type="submit"
                className="h-11 shrink-0 rounded-md bg-peacock px-6 text-xs font-bold text-white transition-colors hover:bg-peacock-hover sm:text-sm"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
          </div>

          {/* Middle Row: 5 Horizontal Links */}
          <nav
            aria-label="Footer navigation"
            className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-border pb-6 text-sm font-medium text-ink"
          >
            <Link href="/about" className="transition-colors hover:text-[#D9232A]">
              About {siteConfig.name}
            </Link>
            <Link
              href="/packages?type=international"
              className="transition-colors hover:text-[#D9232A]"
            >
              National Holidays
            </Link>
            <Link
              href={destinations[0] ? `/destinations/${destinations[0].slug}` : '/packages'}
              className="transition-colors hover:text-[#D9232A]"
            >
              India Holidays
            </Link>
            <Link href="/packages" className="transition-colors hover:text-[#D9232A]">
              Top Attractions
            </Link>
            <Link href="/contact" className="transition-colors hover:text-[#D9232A]">
              Contact Us
            </Link>
          </nav>

          {/* Bottom Row: Follow Us Social Icons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <span className="text-sm font-medium text-ink">Follow us</span>
            <div className="flex items-center gap-3">
              {[
                { label: 'LinkedIn', icon: Linkedin, href: '#linkedin' },
                { label: 'Instagram', icon: Instagram, href: '#instagram' },
                { label: 'Facebook', icon: Facebook, href: '#facebook' },
                { label: 'YouTube', icon: Youtube, href: '#youtube' },
                { label: 'Twitter', icon: Twitter, href: '#twitter' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-peacock text-white transition-transform hover:scale-105 hover:bg-saffron"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dark Copyright Strip */}
      <div className="bg-[#2B2B2B] px-4 py-3.5 text-xs text-white/90 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1480px] flex-col items-center justify-between gap-2 sm:flex-row">
          <p>
            Copyright © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <Link href="/privacy-policy" className="transition-colors hover:text-white hover:underline">
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-white hover:underline"
            >
              Terms &amp; Conditions
            </Link>
            <Link href="/disclaimer" className="transition-colors hover:text-white hover:underline">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

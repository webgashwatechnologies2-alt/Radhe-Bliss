'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PhoneCall, Sparkles, X } from 'lucide-react';
import { siteConfig } from '@/data/site-config';

function IndiaFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="h-3.5 w-5 shrink-0 overflow-hidden rounded-[2px] border border-black/10"
      aria-hidden="true"
    >
      <rect width="24" height="5.33" y="0" fill="#FF9933" />
      <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
      <rect width="24" height="5.33" y="10.67" fill="#138808" />
      <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.6" />
      <circle cx="12" cy="8" r="0.45" fill="#000080" />
    </svg>
  );
}

export function TopBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const isHotelsPage = pathname?.startsWith('/hotels');

  return (
    <div
      className={`relative z-50 text-white transition-colors ${
        isHotelsPage ? 'bg-[#247367]' : 'bg-[#F70207]'
      }`}
    >
      <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-1.5 pr-10 text-xs sm:px-6 sm:pr-12 lg:px-8 lg:pr-12">
        {/* Left side: Call Us + India Flag + Both Numbers */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-white">
            <span className="hidden h-5 w-5 items-center justify-center rounded-full border border-white/60 bg-white/10 sm:inline-flex">
              <PhoneCall className="h-3 w-3 shrink-0 text-white" aria-hidden="true" />
            </span>
            <span className="hidden sm:inline">Call Us:</span>
          </span>
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10.5px] font-bold tabular-nums text-[#0F172A] shadow-xs transition-colors hover:bg-[#FFF5F5] hover:text-[#D9232A] sm:gap-1.5 sm:px-2.5 sm:text-xs"
          >
            <IndiaFlagIcon />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
          <a
            href={siteConfig.secondaryPhoneHref}
            className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10.5px] font-bold tabular-nums text-[#0F172A] shadow-xs transition-colors hover:bg-[#FFF5F5] hover:text-[#D9232A] sm:gap-1.5 sm:px-2.5 sm:text-xs"
          >
            <IndiaFlagIcon />
            <span>{siteConfig.secondaryPhoneDisplay}</span>
          </a>
        </div>

        {/* Right side: Original announcement text + Plan My Trip CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <span className="inline-flex items-center gap-1.5 font-medium text-white/95">
            <Sparkles
              className={`h-3.5 w-3.5 shrink-0 ${
                isHotelsPage ? 'text-[#D2C898]' : 'text-[#F6D7A3]'
              }`}
              aria-hidden="true"
            />
            <span>Customised India holidays &amp; sacred yatras — tailored to your dates.</span>
          </span>
          <Link
            href="/contact#enquiry"
            className={`shrink-0 rounded-full px-3 py-0.5 text-xs font-semibold transition-colors ${
              isHotelsPage
                ? 'bg-[#D2C898] text-[#143D37] hover:bg-[#DFD7AE]'
                : 'bg-surface text-peacock hover:bg-saffron-tint'
            }`}
          >
            Plan My Trip →
          </Link>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

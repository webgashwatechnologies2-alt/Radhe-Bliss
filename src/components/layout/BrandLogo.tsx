
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/data/site-config';

import radheLogo from '@/images/logo/radhelogo.png';
import uberLogo from '@/images/logo/uberlogo.jpeg';

interface BrandLogoProps {
  className?: string;
  inverted?: boolean;
}

export function BrandLogo({
  className = '',
  inverted = false,
}: BrandLogoProps) {
  const pathname = usePathname();
  const isHotelsPage = pathname?.startsWith('/hotels');
  const activeLogo = isHotelsPage ? uberLogo : radheLogo;

  return (
    <Link
      href="/"
      className={`inline-flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 ${className}`}
      aria-label={`${siteConfig.name} home`}
    >
      <Image
        src={activeLogo}
        alt={`${siteConfig.name} logo`}
        width={220}
        height={80}
        priority
        className={`h-14 w-auto max-w-[190px] object-contain transition-all sm:h-16 ${
          inverted ? 'drop-shadow-[0_1px_4px_rgba(0,0,0,0.3)]' : ''
        }`}
      />
    </Link>
  );
}

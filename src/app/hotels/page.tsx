import type { Metadata } from 'next';
import { HotelsClient } from '@/components/hotels/HotelsClient';

export const metadata: Metadata = {
  title: 'Hotels & Stays',
  description:
    'Explore verified hotels, mountain resorts, and heritage properties across India with best-rate guarantee.',
};

export default function HotelsPage() {
  return <HotelsClient />;
}

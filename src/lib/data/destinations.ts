import { destinations } from '@/data/destinations';
import type { Destination } from '@/types/travel';

export function getDestinations(): Destination[] {
  return [...destinations].sort((a, b) => a.order - b.order);
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

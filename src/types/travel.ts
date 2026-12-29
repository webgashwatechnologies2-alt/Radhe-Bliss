export type TravelTheme = 'Spiritual' | 'Honeymoon' | 'Family' | 'Adventure' | 'Road Trip' | 'Nature' | 'Mountain Expedition' | 'Photography' ;

export type DestinationSlug =
  | 'himachal'
  | 'spiti'
  | 'leh-ladakh'
  | 'kashmir'
  | 'uttarakhand'
  | 'rajasthan'
  | 'kerala'
  | 'goa';

export interface Destination {
  slug: DestinationSlug;
  name: string;
  tagline: string;
  overview: string;
  bestTimeToVisit: string;
  idealDuration: string;
  order: number;
  gradientClass: string;
  highlights: string[];
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  image?: string;
  transferImage?: string;
  activityImages?: string[];
  hotelImages?: string[];
  highlightImages?: string[];
}

export interface TravelPackage {
  slug: string;
  title: string;
  destinationSlug: DestinationSlug;
  duration: {
    nights: number;
    days: number;
    label: string;
  };
  route: string;
  themes: TravelTheme[];
  gradientClass: string;
  image?: string;
  gallery?: string[];
  highlights: string[];
  isDraftItinerary: boolean;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  price: number | null;
  isTrending: boolean;
}

export interface SpiritualTour {
  slug: string;
  title: string;
  region: string;
  durationLabel: string;
  summary: string;
  highlights: string[];
  linkedPackageSlug?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PackageFilters {
  destination?: string;
  theme?: string;
  duration?: 'short' | 'medium' | 'long';
  page?: number;
  limit?: number;
}

export interface PaginatedPackages {
  items: TravelPackage[];
  total: number;
  page: number;
  totalPages: number;
}

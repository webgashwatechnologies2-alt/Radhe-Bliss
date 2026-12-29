import type { Metadata } from 'next';
import { BookingsClient } from '@/components/bookings/BookingsClient';

export const metadata: Metadata = {
  title: 'Bookings',
  description:
    'Book your customised India holiday package, spiritual yatra, or hotel stay with Radhe Bliss Travels.',
};

export default function BookingsPage() {
  return <BookingsClient />;
}

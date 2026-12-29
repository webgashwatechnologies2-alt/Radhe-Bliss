import type { Metadata } from 'next';
import { ContactClient } from '@/components/contact/ContactClient';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Radhe Bliss Travels for customised India holiday packages, hotel bookings, and spiritual yatras.',
};

export default function ContactPage() {
  return <ContactClient />;
}

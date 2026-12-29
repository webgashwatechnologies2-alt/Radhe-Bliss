export const siteConfig = {
  name: 'Radhe Bliss Travels',
  shortName: 'Radhe Bliss',
  tagline: 'Thoughtful Journeys Across India',
  description:
    'Customised holiday and spiritual tours across Himachal, Spiti, Leh Ladakh, Kashmir, Uttarakhand, Rajasthan, Kerala, and Goa.',
  /** Replace placeholders before going live */
  phoneDisplay: '+91 96467 65723',
  phoneHref: 'tel:+919646765723',
  secondaryPhoneDisplay: '+91 98770 58311',
  secondaryPhoneHref: 'tel:+919877058311',
  whatsappHref:
    'https://wa.me/919646765723?text=Hello%20Radhe%20Bliss%20Travels%2C%20I%20would%20like%20to%20plan%20a%20trip.',
  email: 'info@radheblisstravels.com',
  address: 'Chandigarh & Shimla Travel Desk, India',
  hours: 'Mon – Sat: 9:30 AM – 7:30 PM',
  domain: process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
  social: {
    instagram: '#',
    facebook: '#',
    youtube: '#',
  },
} as const;

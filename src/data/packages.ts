import type { DestinationSlug, ItineraryDay, TravelPackage, TravelTheme } from '@/types/travel';

interface PackageSeed {
  slug: string;
  title: string;
  destinationSlug: DestinationSlug;
  nights: number;
  days: number;
  route: string;
  themes: TravelTheme[];
  isTrending?: boolean;
}

const DESTINATION_GRADIENTS: Record<DestinationSlug, string> = {
  himachal: 'from-[#F70207] via-[#1B6B7A] to-[#2E8594]',
  spiti: 'from-[#3E3A36] via-[#5C5349] to-[#8C7A65]',
  'leh-ladakh': 'from-[#0F3D5E] via-[#1D5B7F] to-[#4A89AA]',
  kashmir: 'from-[#1B4B43] via-[#2B6E62] to-[#4C9184]',
  uttarakhand: 'from-[#F70207] via-[#1B5E5A] to-[#7A541E]',
  rajasthan: 'from-[#7D4A0C] via-[#9A5D10] to-[#C87A19]',
  kerala: 'from-[#14453D] via-[#1F6357] to-[#3B8269]',
  goa: 'from-[#0E5668] via-[#1B7387] to-[#9A5D10]',
};

function buildDraftItinerary(days: number, route: string): ItineraryDay[] {
  const stops = route
    .split('–')
    .map((s) => s.trim())
    .filter(Boolean);
  const items: ItineraryDay[] = [];

  for (let d = 1; d <= days; d++) {
    if (d === 1) {
      items.push({
        day: d,
        title: `Arrival & transfer to ${stops[0] || 'destination'}`,
        description:
          'Draft outline: Welcome pickup, hotel check-in, and relaxed evening orientation around local markets or viewpoints.',
      });
    } else if (d === days) {
      items.push({
        day: d,
        title: 'Departure & onward journey',
        description:
          'Draft outline: Breakfast at the hotel, check-out, and scheduled drop at the airport, railway station, or Volvo point.',
      });
    } else {
      const stop = stops[(d - 1) % stops.length] || 'regional sights';
      items.push({
        day: d,
        title: `Explore ${stop} & nearby highlights`,
        description:
          'Draft outline: Full-day sightseeing at a comfortable pace with scenic photo stops, optional local experiences, and overnight stay.',
      });
    }
  }
  return items;
}

function makePackage(seed: PackageSeed): TravelPackage {
  return {
    slug: seed.slug,
    title: seed.title,
    destinationSlug: seed.destinationSlug,
    duration: {
      nights: seed.nights,
      days: seed.days,
      label: `${seed.nights}N/${seed.days}D`,
    },
    route: seed.route,
    themes: seed.themes,
    gradientClass: DESTINATION_GRADIENTS[seed.destinationSlug],
    highlights: [
      `Covers ${seed.route}`,
      `Comfort-paced ${seed.nights} nights / ${seed.days} days schedule`,
      'Private cab transfers & sightseeing options',
      'Customisable hotels & meal plans on enquiry',
    ],
    isDraftItinerary: true,
    itinerary: buildDraftItinerary(seed.days, seed.route),
    inclusions: [
      'Accommodation on twin/double sharing basis (as selected)',
      'Daily breakfast (additional meals optional)',
      'Private vehicle for transfers & sightseeing as per itinerary',
      'Driver allowance, tolls, parking & applicable state taxes',
    ],
    exclusions: [
      'Airfare, train tickets, or bus tickets unless requested',
      'Monument entry fees, ropeways, permits, or adventure activities',
      'Personal expenses, tips, laundry, and travel insurance',
      'Anything not mentioned under inclusions',
    ],
    price: null,
    isTrending: Boolean(seed.isTrending),
  };
}

const packageSeeds: PackageSeed[] = [
  { slug: 'manali-chandratal-kaza', title: 'Manali Chandratal Kaza Safari', destinationSlug: 'himachal', nights: 3, days: 4, route: 'Shimla – Kufri – Mall Road', themes: ['Family'] },
  { slug: 'tirthan-valley-tour-package', title: 'Tirthan Valley Tour Package', destinationSlug: 'himachal', nights: 3, days: 4, route: 'Manali – Solang Valley – Hidimba Temple', themes: ['Family', 'Adventure'] },
  { slug: 'shimla-kullu-manali-honeymoon-package', title: 'Shimla Kullu Manali Honeymoon Package', destinationSlug: 'himachal', nights: 5, days: 6, route: 'Shimla – Kullu – Manali', themes: ['Family'], isTrending: true },
  { slug: 'dharamshala-dalhousie-tour-package', title: 'Dharamshala Dalhousie Tour Package', destinationSlug: 'himachal', nights: 4, days: 5, route: 'Kullu – Manali – Solang Valley', themes: ['Family', 'Adventure'] },
  { slug: 'spiti-valley-tour-package-from-manali', title: 'Spiti Valley Tour Package From Manali', destinationSlug: 'himachal', nights: 4, days: 5, route: 'Manali – Solang – Atal Tunnel – Naggar', themes: ['Honeymoon'], isTrending: true },
  { slug: 'jibhi-tirthan-valley-tour-package', title: 'Jibhi, Tirthan Valley Tour Package', destinationSlug: 'himachal', nights: 5, days: 6, route: 'Dharamshala – McLeod Ganj – Dalhousie – Khajjiar', themes: ['Family', 'Spiritual'] },
  { slug: 'manali-shimla-honeymoon-tour-package', title: 'Manali Shimla Honeymoon Package', destinationSlug: 'himachal', nights: 4, days: 5, route: 'Manali – Jibhi – Tirthan Valley', themes: ['Adventure', 'Honeymoon'] },
  { slug: 'bir-billing-barot-valley-tour', title: 'Bir Billing With Barot Valley Tour Plan', destinationSlug: 'himachal', nights: 3, days: 4, route: 'Kasol – Manikaran – Tosh', themes: ['Adventure', 'Spiritual'] },
  { slug: 'shikari-mata-kamrunag-temple-tour-package-from-mandi', title: 'Shikari Mata & Kamrunag Temple Tour Package From Mandi', destinationSlug: 'himachal', nights: 6, days: 7, route: 'Shimla – Sarahan – Sangla – Kalpa', themes: ['Adventure', 'Family'] },
  { slug: 'shimla-manali-dalhousie-package', title: 'Shimla Manali Dalhousie Package From Delhi', destinationSlug: 'himachal', nights: 9, days: 10, route: 'Shimla – Manali – Dharamshala – Dalhousie', themes: ['Family'] },

  { slug: 'spiti-valley-tour-package', title: 'Best of Spiti Valley Tour Package', destinationSlug: 'spiti', nights: 7, days: 8, route: 'Shimla – Kinnaur – Nako – Tabo – Kaza', themes: ['Adventure'] },
  { slug: 'chandigarh-to-spiti-bike-expedition', title: 'Chandigarh To Spiti Bike Expedition', destinationSlug: 'spiti', nights: 5, days: 6, route: 'Manali – Atal Tunnel – Kaza – Chandratal', themes: ['Adventure'] },
  { slug: 'kinnaur-spiti-road-trip', title: 'Kinnaur Spiti Road Trip', destinationSlug: 'spiti', nights: 9, days: 10, route: 'Shimla – Kinnaur – Kaza – Chandratal – Manali', themes: ['Adventure'], isTrending: true },
  { slug: 'spiti-honeymoon-special', title: 'Spiti Honeymoon Special', destinationSlug: 'spiti', nights: 7, days: 8, route: 'Shimla – Sangla – Tabo – Kaza – Kibber', themes: ['Adventure'] },
  { slug: 'spiti-family-tour', title: 'Spiti Family Tour', destinationSlug: 'spiti', nights: 6, days: 7, route: 'Manali – Kaza – Key Monastery – Chandratal', themes: ['Adventure'] },

  { slug: 'best-ladakh-tour-package', title: 'Best Of Ladakh Tour Package', destinationSlug: 'leh-ladakh', nights: 4, days: 5, route: 'Leh – Sham Valley – Pangong Tso', themes: ['Adventure', 'Family'] },
  { slug: 'leh-ladakh-pangong-lake-tour', title: 'Leh Ladakh with Pangong Lake Tour Package', destinationSlug: 'leh-ladakh', nights: 6, days: 7, route: 'Leh – Nubra Valley – Pangong Tso', themes: ['Adventure'], isTrending: true },
  { slug: 'manali-leh-srinagar-bike-adventure', title: 'Manali Leh Srinagar Bike Adventure', destinationSlug: 'leh-ladakh', nights: 8, days: 9, route: 'Leh – Nubra – Pangong – Tso Moriri', themes: ['Adventure'] },
  { slug: 'ladakh-family-couple-escape', title: 'Ladakh Family & Couple Escape', destinationSlug: 'leh-ladakh', nights: 7, days: 8, route: 'Manali – Jispa – Sarchu – Leh – Nubra – Pangong', themes: ['Adventure'] },
  { slug: 'ladakh-monastery-culture-tour', title: 'Ladakh Monastery & Culture Tour', destinationSlug: 'leh-ladakh', nights: 7, days: 8, route: 'Srinagar – Kargil – Leh – Nubra – Pangong', themes: ['Adventure'] },

  { slug: 'vaishnodevi-darshan-kashmir-classic-tour', title: 'Vaishnodevi Darshan & Kashmir Classic Tour', destinationSlug: 'kashmir', nights: 3, days: 4, route: 'Srinagar – Dal Lake – Gulmarg', themes: ['Family', 'Honeymoon'] },
  { slug: 'majestic-kashmir-escape', title: 'Majestic Kashmir Escape', destinationSlug: 'kashmir', nights: 5, days: 6, route: 'Srinagar – Gulmarg – Pahalgam', themes: ['Family'], isTrending: true },
  { slug: 'kashmir-bliss-getaway', title: 'Kashmir Bliss Getaway', destinationSlug: 'kashmir', nights: 5, days: 6, route: 'Srinagar – Houseboat – Gulmarg – Pahalgam', themes: ['Honeymoon'] },
  { slug: 'trails-of-kashmir', title: 'Trails of Kashmir | Shikara Rides, Glaciers & Meadows', destinationSlug: 'kashmir', nights: 6, days: 7, route: 'Srinagar – Sonamarg – Gulmarg – Pahalgam', themes: ['Family', 'Adventure'] },
  { slug: 'gulmarg-family-tour', title: 'Gulmarg Family Tour Package', destinationSlug: 'kashmir', nights: 7, days: 8, route: 'Katra – Vaishno Devi – Srinagar – Gulmarg – Pahalgam', themes: ['Spiritual', 'Family'] },

  { slug: 'uttarakhand-rishikesh-tour-package', title: 'Uttarakhand Devbhoomi - Rishikesh & Nainital', destinationSlug: 'uttarakhand', nights: 3, days: 4, route: 'Haridwar – Rishikesh – Neelkanth', themes: ['Spiritual', 'Family'] },
  { slug: 'uttarakhand-char-dham-spiritual-journey-tour-package', title: 'Uttarakhand Char Dham Spiritual Journey', destinationSlug: 'uttarakhand', nights: 5, days: 6, route: 'Nainital – Bhimtal – Mussoorie', themes: ['Family', 'Honeymoon'] },
  { slug: 'rishikesh-auli-joshimath-adventure', title: 'Rishikesh Auli & Joshimath Adventure', destinationSlug: 'uttarakhand', nights: 4, days: 5, route: 'Jim Corbett – Nainital – Naukuchiatal', themes: ['Family', 'Adventure'] },
  { slug: 'nainital-ranikhet-kausani-hill-tour-package', title: 'Nainital Ranikhet & Kausani Hill Tour', destinationSlug: 'uttarakhand', nights: 6, days: 7, route: 'Haridwar – Kedarnath – Badrinath', themes: ['Spiritual'] },
  { slug: 'haridwar-rishikesh-spiritual-retreat', title: 'Haridwar Rishikesh Spiritual Retreat', destinationSlug: 'uttarakhand', nights: 11, days: 12, route: 'Yamunotri – Gangotri – Kedarnath – Badrinath', themes: ['Spiritual'], isTrending: true },

  { slug: 'royal-rajasthan-grand-circuit', title: 'Grand Royal Rajasthan Luxury Honeymoon Heritage Circuit', destinationSlug: 'rajasthan', nights: 3, days: 4, route: 'Jaipur – Ajmer – Pushkar', themes: ['Spiritual', 'Family'] },
  { slug: 'jaipur-pushkar-ajmer-heritage-tour', title: 'Jaipur Pushkar & Ajmer Heritage Tou', destinationSlug: 'rajasthan', nights: 6, days: 7, route: 'Jaipur – Jodhpur – Udaipur', themes: ['Family', 'Honeymoon'] },
  { slug: 'jodhpur-jaisalmer-desert-escape', title: 'Jodhpur Jaisalmer Desert Escape', destinationSlug: 'rajasthan', nights: 4, days: 5, route: 'Jodhpur – Jaisalmer – Sam Sand Dunes', themes: ['Adventure', 'Family'] },
  { slug: 'udaipur-mount-abu-romantic-rajasthan', title: 'Udaipur Mount Abu Romantic Rajasthan', destinationSlug: 'rajasthan', nights: 4, days: 5, route: 'Udaipur – Mount Abu – Nakki Lake', themes: ['Honeymoon', 'Family'] },
  { slug: 'royal-rajasthan', title: 'Royal Rajasthan Luxury Honeymoon', destinationSlug: 'rajasthan', nights: 9, days: 10, route: 'Jaipur – Pushkar – Jodhpur – Jaisalmer – Udaipur', themes: ['Family'] },

  { slug: 'kerala-backwaters-tea-plantations', title: 'Kerala Enchanting Hills & Backwaters Tour', destinationSlug: 'kerala', nights: 4, days: 5, route: 'Kochi – Munnar – Alleppey', themes: ['Honeymoon', 'Family'] },
  { slug: 'alleppey-kollam-backwaters-houseboat-cruise', title: 'Alleppey & Kollam Premium Backwaters Houseboat Journey', destinationSlug: 'kerala', nights: 5, days: 6, route: 'Munnar – Thekkady – Alleppey', themes: ['Family'], isTrending: true },
  { slug: 'munnar-vagamon-tea-hills-retreat', title: 'Munnar & Vagamon Rolling Tea Hills Scenic Retreat', destinationSlug: 'kerala', nights: 5, days: 6, route: 'Munnar – Thekkady – Alleppey Houseboat', themes: ['Honeymoon'] },
  { slug: 'kerala-honeymoon-hills-backwaters-beaches', title: 'Kerala Honeymoon Sojourn | Hills, Backwaters & Golden Shores', destinationSlug: 'kerala', nights: 6, days: 7, route: 'Munnar – Thekkady – Alleppey – Kovalam', themes: ['Family', 'Honeymoon'] },
  { slug: 'wayanad-wildlife-adventure-trails', title: 'Wayanad Wildlife & Ancient Tribal Trails Adventure', destinationSlug: 'kerala', nights: 3, days: 4, route: 'Calicut – Wayanad – Edakkal Caves', themes: ['Adventure', 'Family'] },

  { slug: 'goa-beach-delight-cruise', title: 'Goa Beach Paradise & Sunset River Cruise', destinationSlug: 'goa', nights: 2, days: 3, route: 'North Goa – Calangute – Baga', themes: ['Adventure', 'Family'] },
  { slug: 'goa-romantic-honeymoon-beach-haven', title: 'Goa Romantic Coastal Haven & Sunset Catamaran Cruise', destinationSlug: 'goa', nights: 3, days: 4, route: 'Anjuna – Baga – Fort Aguada', themes: ['Adventure'] },
  { slug: 'goa-grand-dudhsagar-waterfalls-scuba-safari', title: 'Goa Grand Dudhsagar Waterfalls & Island Scuba Safari', destinationSlug: 'goa', nights: 4, days: 5, route: 'North Goa – Old Goa – South Goa', themes: ['Family', 'Honeymoon'] },
  { slug: 'goa-ultimate-family-coastal-holiday', title: 'Goa Ultimate Family Beach Holiday & Dolphin Cruise', destinationSlug: 'goa', nights: 4, days: 5, route: 'South Goa Beach Stay – Sunset Cruise', themes: ['Honeymoon'] },
  { slug: 'complete-goa-north-to-south-grand-circuit', title: 'Complete Goa North to South Grand Explorer Circuit', destinationSlug: 'goa', nights: 5, days: 6, route: 'North Goa – Panjim – South Goa', themes: ['Family'] },
];

export const packages: TravelPackage[] = packageSeeds.map(makePackage);

import type { SpiritualTour } from '@/types/travel';

/**
 * Spiritual tours highlight sacred journeys.
 * Items without a linkedPackageSlug show an "Enquire" button so we keep
 * the main catalog at exactly 45 packages.
 */
export const spiritualTours: SpiritualTour[] = [
  {
    slug: 'mathura-vrindavan',
    title: 'Mathura & Vrindavan Darshan',
    region: 'Uttar Pradesh',
    durationLabel: '2N / 3D (Customisable)',
    summary:
      'A serene Braj Bhoomi pilgrimage covering Shri Krishna Janmabhoomi, Banke Bihari Temple, Prem Mandir, Govardhan, and evening Yamuna Aarti.',
    highlights: [
      'Banke Bihari & ISKCON Vrindavan',
      'Prem Mandir evening illumination',
      'Shri Krishna Janmabhoomi, Mathura',
      'Optional Govardhan & Barsana visit',
    ],
  },
  {
    slug: 'haridwar-rishikesh-spiritual-retreat',
    title: 'Haridwar Rishikesh Spiritual Retreat',
    region: 'Uttarakhand',
    durationLabel: '11N / 12D',
    summary:
      'Guided pilgrimage across Yamunotri, Gangotri, Kedarnath, and Badrinath with paced mountain drives and comfortable stays.',
    highlights: [
      'Yamunotri & Gangotri Darshan',
      'Kedarnath trek / helicopter guidance',
      'Badrinath Temple & Mana Village',
      'Dedicated yatra coordination',
    ],
    linkedPackageSlug: 'haridwar-rishikesh-spiritual-retreat',
  },
  {
    slug: 'nainital-ranikhet-kausani-hill-tour-package',
    title: 'Nainital Ranikhet & Kausani Hill Tour (Kedarnath & Badrinath)',
    region: 'Uttarakhand',
    durationLabel: '6N / 7D',
    summary:
      'A focused Himalayan yatra designed for families and devotees who wish to visit Kedarnath and Badrinath in one comfortable week.',
    highlights: [
      'Kedarnath & Badrinath Dham',
      'Haridwar & Rishikesh halts',
      'Guptkashi & Rudraprayag scenic route',
      'Flexible travel dates',
    ],
    linkedPackageSlug: 'nainital-ranikhet-kausani-hill-tour-package',
  },
  {
    slug: 'gulmarg-family-tour',
    title: 'Gulmarg Family Tour Package',
    region: 'Jammu & Kashmir',
    durationLabel: '7N / 8D',
    summary:
      'Combine Mata Vaishno Devi darshan in Katra with a peaceful Kashmir holiday across Srinagar, Gulmarg, and Pahalgam.',
    highlights: [
      'Katra base & Vaishno Devi Darshan',
      'Srinagar Dal Lake & houseboat',
      'Pahalgam & Gulmarg day excursions',
      'Ideal for multi-generational families',
    ],
    linkedPackageSlug: 'gulmarg-family-tour',
  },
  {
    slug: 'uttarakhand-rishikesh-tour-package',
    title: 'Haridwar & Rishikesh Spiritual Break',
    region: 'Uttarakhand',
    durationLabel: '3N / 4D',
    summary:
      'Unwind by the Ganges with evening Ganga Aarti at Har Ki Pauri, Rishikesh temples, and quiet riverside mornings.',
    highlights: [
      'Har Ki Pauri Ganga Aarti',
      'Triveni Ghat & Ram Jhula',
      'Mansa Devi & Chandi Devi temples',
      'Easy weekend rail/road access',
    ],
    linkedPackageSlug: 'uttarakhand-rishikesh-tour-package',
  },
  {
    slug: 'ayodhya-varanasi-prayagraj',
    title: 'Ayodhya, Varanasi & Prayagraj',
    region: 'Uttar Pradesh',
    durationLabel: '4N / 5D (Customisable)',
    summary:
      'A deeply moving heritage circuit featuring Shri Ram Janmabhoomi, Kashi Vishwanath Corridor, Dashashwamedh Ghat Aarti, and Triveni Sangam.',
    highlights: [
      'Ayodhya Ram Mandir darshan',
      'Kashi Vishwanath & Ganga Aarti',
      'Sunrise boat ride in Varanasi',
      'Triveni Sangam, Prayagraj',
    ],
  },
];

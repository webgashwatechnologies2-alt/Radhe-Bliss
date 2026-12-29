import type { Destination } from '@/types/travel';

export const destinations: Destination[] = [
  {
    slug: 'himachal',
    name: 'Himachal',
    tagline: 'Cedar valleys, hill towns, and crisp mountain air',
    overview:
      'From the colonial charm of Shimla and lively cafés of Manali to the quiet trails of Jibhi, Tirthan, and Kinnaur, Himachal Pradesh offers gentle family holidays, romantic escapes, and scenic road trips.',
    bestTimeToVisit: 'March to June & October to December',
    idealDuration: '4 to 10 days',
    order: 1,
    gradientClass: 'from-[#F70207] via-[#1B6B7A] to-[#2E8594]',
    highlights: [
      'Shimla & Kufri viewpoints',
      'Manali, Solang Valley & Atal Tunnel',
      'Dharamshala & Dalhousie heritage trails',
      'Tirthan Valley & Kinnaur apple country',
    ],
  },
  {
    slug: 'spiti',
    name: 'Spiti',
    tagline: 'High-altitude monasteries and stark Himalayan deserts',
    overview:
      'Spiti Valley rewards slow travellers with centuries-old monasteries, dramatic river gorges, starry skies, and timeless villages perched above 3,500 metres.',
    bestTimeToVisit: 'June to September (Summer) / Feb to March (Winter)',
    idealDuration: '6 to 10 days',
    order: 2,
    gradientClass: 'from-[#3E3A36] via-[#5C5349] to-[#8C7A65]',
    highlights: [
      'Key Monastery & Kibber village',
      'Chandratal alpine lake camping',
      'Hikkim, Komic & Langza circuit',
      'Kunzum Pass & Kinnaur approach',
    ],
  },
  {
    slug: 'leh-ladakh',
    name: 'Leh Ladakh',
    tagline: 'Turquoise lakes, mountain passes, and quiet gompas',
    overview:
      'Experience the vast stillness of Ladakh with carefully paced acclimatisation, Nubra Valley dunes, Pangong Tso reflections, and iconic overland drives from Manali or Srinagar.',
    bestTimeToVisit: 'May to September',
    idealDuration: '5 to 9 days',
    order: 3,
    gradientClass: 'from-[#0F3D5E] via-[#1D5B7F] to-[#4A89AA]',
    highlights: [
      'Leh palaces & Shanti Stupa',
      'Khardung La & Nubra Valley',
      'Pangong Tso & Tso Moriri lakes',
      'Monasteries of Hemis & Thiksey',
    ],
  },
  {
    slug: 'kashmir',
    name: 'Kashmir',
    tagline: 'Shikara mornings, saffron fields, and alpine meadows',
    overview:
      'Known for its tranquil lakes, pine-framed valleys, and warm hospitality, Kashmir blends classic houseboat stays in Srinagar with day trips to Gulmarg, Pahalgam, and Sonamarg.',
    bestTimeToVisit: 'April to October (Snow: Dec to Feb)',
    idealDuration: '4 to 8 days',
    order: 4,
    gradientClass: 'from-[#1B4B43] via-[#2B6E62] to-[#4C9184]',
    highlights: [
      'Dal Lake shikara & houseboat stay',
      'Gulmarg Gondola & meadow walks',
      'Pahalgam Lidder River valley',
      'Sonamarg glaciers & Vaishno Devi option',
    ],
  },
  {
    slug: 'uttarakhand',
    name: 'Uttarakhand',
    tagline: 'Sacred river towns, quiet lakes, and Himalayan shrines',
    overview:
      'Uttarakhand brings together timeless pilgrimage routes—Haridwar, Rishikesh, Do Dham, and Char Dham—alongside serene hill retreats in Nainital, Mussoorie, and Jim Corbett.',
    bestTimeToVisit: 'March to June & September to November',
    idealDuration: '4 to 12 days',
    order: 5,
    gradientClass: 'from-[#F70207] via-[#1B5E5A] to-[#7A541E]',
    highlights: [
      'Ganga Aarti at Haridwar & Rishikesh',
      'Nainital & Mussoorie lake-and-ridge towns',
      'Jim Corbett wildlife safaris',
      'Guided Do Dham & Haridwar Rishikesh Spiritual Retreats',
    ],
  },
  {
    slug: 'rajasthan',
    name: 'Rajasthan',
    tagline: 'Royal forts, sunlit courtyards, and golden desert dunes',
    overview:
      'From the pink sandstone facades of Jaipur to Udaipur’s serene lakes and Jaisalmer’s glowing Thar Desert, Rajasthan showcases living heritage, architecture, and warm hospitality.',
    bestTimeToVisit: 'October to March',
    idealDuration: '4 to 10 days',
    order: 6,
    gradientClass: 'from-[#7D4A0C] via-[#9A5D10] to-[#C87A19]',
    highlights: [
      'Jaipur forts & Pushkar lake ghats',
      'Udaipur palaces & sunset boat rides',
      'Jodhpur blue city & Mehrangarh Fort',
      'Jaisalmer Sam Sand Dunes desert camp',
    ],
  },
  {
    slug: 'kerala',
    name: 'Kerala',
    tagline: 'Emerald backwaters, misty tea hills, and quiet coasts',
    overview:
      'Slow down among Munnar’s rolling tea plantations, Periyar’s spice forests, and serene Alleppey houseboats, paired with the calm beaches of Kovalam or Wayanad’s green hills.',
    bestTimeToVisit: 'September to March',
    idealDuration: '4 to 7 days',
    order: 7,
    gradientClass: 'from-[#14453D] via-[#1F6357] to-[#3B8269]',
    highlights: [
      'Munnar tea estates & viewpoints',
      'Alleppey traditional houseboat cruise',
      'Thekkady spice gardens & boat safari',
      'Kovalam shoreline & Wayanad trails',
    ],
  },
  {
    slug: 'goa',
    name: 'Goa',
    tagline: 'Golden beaches, heritage lanes, and relaxed coastal days',
    overview:
      'Whether you prefer lively coastal afternoons in North Goa or quiet palms and Portuguese-era lanes in South Goa, our Goa itineraries are balanced for couples, families, and short breaks.',
    bestTimeToVisit: 'November to February',
    idealDuration: '3 to 6 days',
    order: 8,
    gradientClass: 'from-[#0E5668] via-[#1B7387] to-[#9A5D10]',
    highlights: [
      'North Goa beaches & forts',
      'South Goa tranquil bays',
      'Old Goa churches & Fontainhas walk',
      'Sunset Mandovi river cruise',
    ],
  },
];

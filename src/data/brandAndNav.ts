export interface BrandIdentity {
  name: string;
  legalName: string;
  tagline: string;
  llpNumber: string;
  llpUrl: string;
  logoUrl: string;
  faviconUrl: string;
  iatoBadgeUrl: string;
  iatoVerifyUrl: string;
  iatoText: string;
  googleRatingBadgeUrl: string;
  googleReviewsUrl: string;
  phonePrimary: string;
  phonePrimaryHref: string;
  phoneSecondary: string;
  phoneSecondaryHref: string;
  email: string;
  emailHref: string;
  whatsappHref: string;
  headOfficeTitle: string;
  headOfficeAddress: string;
  headOfficeMapUrl: string;
  branchOfficeTitle: string;
  branchOfficeAddress: string;
  copyright: string;
  socials: {
    name: 'Facebook' | 'X' | 'LinkedIn' | 'Instagram';
    url: string;
    label: string;
  }[];
}

export const PRAXIS_BASE_URL = 'https://praxisholidays.com';

export const FALLBACK_MEDIA = {
  heritage:
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1400&q=80',
  palace:
    'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1400&q=80',
  wildlife:
    'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80',
  beaches:
    'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=80',
  coast:
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
  mountains:
    'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=80',
  cityscape:
    'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80',
  greece:
    'https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?auto=format&fit=crop&w=1400&q=80',
  peru:
    'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1400&q=80',
  southAfrica:
    'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1400&q=80',
  bhutan:
    'https://images.unsplash.com/photo-1553856622-d1b352e9a211?auto=format&fit=crop&w=1400&q=80',
  sriLanka:
    'https://images.unsplash.com/photo-1586500036706-41963de24d8b?auto=format&fit=crop&w=1400&q=80',
  cappadocia:
    'https://images.unsplash.com/photo-1554388110-e8dbad26d195?auto=format&fit=crop&w=1400&q=80',
  nature:
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1400&q=80',
};

export const BRAND_IDENTITY: BrandIdentity = {
  name: 'Praxis Holidays',
  legalName: 'Praxis Holidays LLP',
  tagline: 'Travel Simplified',
  llpNumber: 'MCA – LLP Identification Number AAL-8342',
  llpUrl: 'https://www.mca.gov.in/mcafoportal/showCheckCompanyName.do',
  logoUrl: 'https://praxisholidays.com/wp-content/uploads/2022/01/Praxis-logo-R-1.png',
  faviconUrl: 'https://praxisholidays.com/wp-content/uploads/2022/01/favicon-1.ico',
  iatoBadgeUrl: 'https://praxisholidays.com/wp-content/uploads/2023/01/IATO-logo-jpeg.jpeg',
  iatoVerifyUrl:
    'https://iato.in/member-get?id=eyJpdiI6InpWUzdRWWV6c2x0SmJmR2NicnhoMUE9PSIsInZhbHVlIjoicTkwTytadjFQZHRTQTlzd1Z5S1BmQT09IiwibWFjIjoiYjZlOWNlYmNlMTdiNjlmZjExNTdmMGVjYzcxOWViMTI3M2YwODRhNzQ2MDdlZWRkNDM4MGQ2OTllOWRkZmVmMiIsInRhZyI6IiJ9',
  iatoText: 'We are recognised by the Indian Association of Tour Operators (IATO).',
  googleRatingBadgeUrl: 'https://praxisholidays.com/wp-content/uploads/2022/01/4.9.png',
  googleReviewsUrl:
    'https://www.google.com/maps/place/Praxis+Holidays/@13.0938966,80.2037144,17z/data=!4m7!3m6!1s0x3a5265c6ccb7abc1:0x62573653a8d5fd78!8m2!3d13.0938966!4d80.2037144!9m1!1b1',
  phonePrimary: '+91 – 94999 61806',
  phonePrimaryHref: 'tel:+919499961806',
  phoneSecondary: '+9144 – 4351 6600',
  phoneSecondaryHref: 'tel:+914443516600',
  email: 'enquiry@praxisholidays.com',
  emailHref: 'mailto:enquiry@praxisholidays.com',
  whatsappHref:
    'https://api.whatsapp.com/send?phone=914443516600&text=I%20would%20like%20to%20enquire%20about%20a%20tour!',
  headOfficeTitle: 'Chennai Head Office',
  headOfficeAddress:
    '#1839, I Block, 20th Main Road, Anna Nagar, Chennai 600 040.',
  headOfficeMapUrl: 'https://g.page/praxisholidays',
  branchOfficeTitle: 'Uttarakhand Branch Office',
  branchOfficeAddress:
    '#13, Near Narayani Shila Temple, Opposite Fire Brigade, Devpura, Haridwar 249401.',
  copyright: 'Copyrights © 2026 – Praxis Holidays LLP',
  socials: [
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/praxisholidays/',
      label: 'Praxis Holidays on Facebook',
    },
    {
      name: 'X',
      url: 'https://twitter.com/praxisholidays?lang=en',
      label: 'Praxis Holidays on X',
    },
    {
      name: 'LinkedIn',
      url: 'https://in.linkedin.com/company/praxis-holidays',
      label: 'Praxis Holidays on LinkedIn',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/praxisholidays?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
      label: 'Praxis Holidays on Instagram',
    },
  ],
};

export interface NavContinent {
  label: string;
  href: string;
  regionKey: string;
}

export const NAV_CONTINENTS: NavContinent[] = [
  {
    label: 'Africa',
    href: 'https://praxisholidays.com/destinations/?continents[]=africa',
    regionKey: 'Africa',
  },
  {
    label: 'Asia Pacific',
    href: 'https://praxisholidays.com/destinations/?continents[]=asia-pacific',
    regionKey: 'Asia Pacific',
  },
  {
    label: 'Europe',
    href: 'https://praxisholidays.com/destinations/?continents[]=europe',
    regionKey: 'Europe',
  },
  {
    label: 'North America',
    href: 'https://praxisholidays.com/destinations/?continents[]=north-america',
    regionKey: 'North America',
  },
  {
    label: 'South America',
    href: 'https://praxisholidays.com/destinations/?continents[]=south-america',
    regionKey: 'South America',
  },
];

export const MEGA_FEATURED_ITEMS = {
  destination: {
    eyebrow: 'Featured Destination • Asia Pacific',
    title: 'Nepal',
    description:
      'Himalayan sanctuaries, sacred Muktinath & Pashupatinath trails, and tranquil lakeside retreats.',
    href: 'https://praxisholidays.com/destinations/?countries%5B%5D=nepal',
    image: 'https://praxisholidays.com/wp-content/uploads/2022/01/nepal-1.png',
    fallbackImage: FALLBACK_MEDIA.mountains,
    countryKey: 'Nepal',
  },
  tour: {
    eyebrow: 'Featured Tour • India',
    title: 'Best of Delhi, Agra & Rajasthan',
    description:
      'Delhi, Agra, Jaipur, Jaisalmer, Jodhpur, Pushkar, Udaipur • 12 Days • From 225,000 INR.',
    href: 'https://praxisholidays.com/tours/best-of-delhi-agra-rajasthan/',
    image: 'https://praxisholidays.com/wp-content/uploads/2022/01/Featured-Tour.png',
    fallbackImage: FALLBACK_MEDIA.palace,
    tourSlug: 'tours/best-of-delhi-agra-rajasthan/',
  },
  experience: {
    eyebrow: 'Featured Experience • Heritage & Pilgrimage',
    title: 'Srilanka Ramayana Trails',
    description:
      'Kandy, Nuwara Eliya, Kataragama, Bentota & Colombo • 7 Days • From 105,000 INR.',
    href: 'https://praxisholidays.com/tours/srilanka-ramayana-trails/',
    image: 'https://praxisholidays.com/wp-content/uploads/2022/01/sri-lanka.png',
    fallbackImage: FALLBACK_MEDIA.sriLanka,
    tourSlug: 'tours/srilanka-ramayana-trails/',
  },
};

export interface ExperienceItem {
  id: string;
  name: string;
  href: string;
  tagline: string;
  tourCountLabel: string;
  image: string;
  fallbackImage: string;
}

export const PRAXIS_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'adventure',
    name: 'Adventure',
    href: 'https://praxisholidays.com/experiences/adventure/',
    tagline: 'Cappadocia dawn flights, Himalayan passes & Patagonian glaciers',
    tourCountLabel: 'Curated Expeditions',
    image: 'https://praxisholidays.com/wp-content/uploads/2022/01/featured-1-11.jpg',
    fallbackImage: FALLBACK_MEDIA.cappadocia,
  },
  {
    id: 'beaches',
    name: 'Beaches',
    href: 'https://praxisholidays.com/experiences/beaches/',
    tagline: 'Overwater sanctuaries across Maldives, Bora Bora, Seychelles & Phuket',
    tourCountLabel: 'Island Retreats',
    image: 'https://praxisholidays.com/wp-content/uploads/2022/04/banner-image-11-3.jpg',
    fallbackImage: FALLBACK_MEDIA.beaches,
  },
  {
    id: 'culture',
    name: 'Culture',
    href: 'https://praxisholidays.com/experiences/culture/',
    tagline: 'Living traditions across Kyoto, Istanbul, Angkor Wat & Royal Rajasthan',
    tourCountLabel: 'Cultural Immersions',
    image: 'https://praxisholidays.com/wp-content/uploads/2022/01/featured-1-12.jpg',
    fallbackImage: FALLBACK_MEDIA.heritage,
  },
  {
    id: 'family-holiday',
    name: 'Family Holiday',
    href: 'https://praxisholidays.com/experiences/family-holiday/',
    tagline: 'Multi-generational escapes across Dubai, Singapore, Sri Lanka & Kruger',
    tourCountLabel: 'Bespoke Family Plans',
    image: 'https://praxisholidays.com/wp-content/uploads/2022/01/featured-1-13.jpg',
    fallbackImage: FALLBACK_MEDIA.cityscape,
  },
  {
    id: 'heritage',
    name: 'Heritage',
    href: 'https://praxisholidays.com/experiences/heritage/',
    tagline: 'Maharaja palaces, Nile dahabiyas, Machu Picchu & ancient citadels',
    tourCountLabel: 'Royal Heritage',
    image: 'https://praxisholidays.com/wp-content/uploads/2022/01/featured-10.jpg',
    fallbackImage: FALLBACK_MEDIA.palace,
  },
  {
    id: 'honeymoon',
    name: 'Honeymoon',
    href: 'https://praxisholidays.com/experiences/honeymoon/',
    tagline: 'Private plunge pools in Bora Bora, Mauritius, Santorini & Bali',
    tourCountLabel: 'Private Romance',
    image: 'https://praxisholidays.com/wp-content/uploads/2022/01/featured-2.jpg',
    fallbackImage: FALLBACK_MEDIA.coast,
  },
  {
    id: 'luxury-holiday',
    name: 'Luxury Holiday',
    href: 'https://praxisholidays.com/experiences/luxury-holiday/',
    tagline: 'Signature five-star hospitality, private transfers & dedicated concierge',
    tourCountLabel: 'Tailor-Made Luxury',
    image: 'https://praxisholidays.com/wp-content/uploads/2022/01/featured-1-15.jpg',
    fallbackImage: FALLBACK_MEDIA.cityscape,
  },
  {
    id: 'nature',
    name: 'Nature',
    href: 'https://praxisholidays.com/experiences/nature/',
    tagline: 'Canadian Rockies, Iguazu Falls, Bhutan valleys & New Zealand fjords',
    tourCountLabel: 'Scenic Wonders',
    image: 'https://praxisholidays.com/wp-content/uploads/2022/04/featured-9.jpg',
    fallbackImage: FALLBACK_MEDIA.nature,
  },
  {
    id: 'pilgrimage',
    name: 'Pilgrimage',
    href: 'https://praxisholidays.com/experiences/pilgrimage/',
    tagline: 'Ramayana Trails, Kailash Manasarovar, Chardham, Muktinath & Temple Circuits',
    tourCountLabel: 'Sacred Journeys',
    image: 'https://praxisholidays.com/wp-content/uploads/2022/01/featured-48.jpg',
    fallbackImage: FALLBACK_MEDIA.mountains,
  },
  {
    id: 'romantic-holiday',
    name: 'Romantic Holiday',
    href: 'https://praxisholidays.com/experiences/romantic-holiday/',
    tagline: 'Candlelit desert camps, Cape Winelands & timeless Mediterranean horizons',
    tourCountLabel: 'Couple Escapes',
    image: 'https://praxisholidays.com/wp-content/uploads/2022/04/day-1-4-2.jpg',
    fallbackImage: FALLBACK_MEDIA.greece,
  },
  {
    id: 'wildlife-safari',
    name: 'Wildlife Safari',
    href: 'https://praxisholidays.com/experiences/wildlife-safari/',
    tagline: 'Serengeti Great Migration, Sabi Sands Big Five, Yala & Mountain Gorillas',
    tourCountLabel: 'Private Game Drives',
    image: 'https://praxisholidays.com/wp-content/uploads/2022/04/banner-image-18.jpg',
    fallbackImage: FALLBACK_MEDIA.wildlife,
  },
];

export interface HeroFloatingSlide {
  id: string;
  index: string;
  regionLabel: string;
  title: string;
  caption: string;
  linkedHeadline: string;
  linkedCopy: string;
  targetSectionId: string;
  backdropImage: string;
  videoUrl?: string;
  cardImage: string;
  imageAlt: string;
  initialOffset: { x: number; y: number; rotate: number };
}

export const HERO_CONTENT = {
  eyebrow: 'Praxis Holidays • Travel Simplified',
  headline: 'Discover the World with a Touch of Luxury',
  supportingText:
    'Bespoke international & India journeys — Travel Simplified.',
  primaryCta: 'Explore Destinations',
  secondaryCta: 'Plan Your Journey',
};

export const HERO_FLOATING_SLIDES: HeroFloatingSlide[] = [
  {
    id: 'hero-greece-aegean',
    index: '01',
    regionLabel: 'Greece • Aegean Islands',
    title: 'Santorini & Athens',
    caption: 'Cycladic Suites • Classical Heritage',
    linkedHeadline: 'Your Dream Holiday Awaits!',
    linkedCopy:
      'Let Praxis Holidays design your perfect escape. As a distinguished luxury tour operator in India, we bring your travel dreams to life.',
    targetSectionId: 'top-destinations',
    backdropImage:
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=2400&q=90',
    cardImage:
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Whitewashed cliffside villas overlooking the cobalt Aegean Sea in Santorini, Greece',
    initialOffset: { x: -116, y: -110, rotate: -1.5 },
  },
  {
    id: 'hero-africa-safari',
    index: '02',
    regionLabel: 'Tanzania & South Africa',
    title: 'Serengeti & Sabi Sands',
    caption: 'Wildlife Safaris • Private Reserves',
    linkedHeadline: 'Experience Travel Like Never Before',
    linkedCopy:
      'From exotic destinations to personalised itineraries, at Praxis Holidays, we try to ensure an unmatched journey of comfort and class.',
    targetSectionId: 'top-destinations',
    backdropImage:
      'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=2400&q=90',
    cardImage:
      'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Golden-hour African savanna with acacia trees and wildlife horizon',
    initialOffset: { x: 116, y: -110, rotate: 1.5 },
  },
  {
    id: 'hero-islands-coast',
    index: '03',
    regionLabel: 'Maldives & Sri Lanka',
    title: 'Islands & Ramayana Trails',
    caption: 'Overwater Villas • Sacred Heritage',
    linkedHeadline: 'Embark on Exclusive Journeys with Praxis Holidays',
    linkedCopy:
      'Discover personalised travel experiences with a reputable luxury travel operator in India. Unveil the world’s finest destinations, tailored just for you.',
    targetSectionId: 'when-where',
    backdropImage:
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=2400&q=90',
    cardImage:
      'https://praxisholidays.com/wp-content/uploads/2022/01/Nine-arched-bridge-Srilanka.jpg',
    imageAlt: 'Turquoise lagoon overwater villas and misty island highlands',
    initialOffset: { x: -116, y: 110, rotate: 1.2 },
  },
  {
    id: 'hero-himalaya-turkey',
    index: '04',
    regionLabel: 'Bhutan, Peru & Türkiye',
    title: 'Wonders of the World',
    caption: '9–15 Days • Curated Private Tours',
    linkedHeadline: 'Discover the World with a Touch of Luxury',
    linkedCopy:
      'Bespoke international & India journeys — Travel Simplified.',
    targetSectionId: 'exclusive-packages',
    backdropImage:
      'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1920&q=85',
    cardImage:
      'https://images.unsplash.com/photo-1553856622-d1b352e9a211?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Sunrise hot air balloons and Himalayan cliffside sanctuaries',
    initialOffset: { x: 116, y: 110, rotate: -1.2 },
  },
];

export const BRAND_INTRO_CONTENT = {
  eyebrow: 'About Praxis Holidays • Est. Chennai',
  primaryHeadline: 'Your Dream Holiday Awaits!',
  primaryLead:
    'Let Praxis Holidays design your perfect escape. As a distinguished luxury tour operator in India, we bring your travel dreams to life.',
  companyStatement:
    'We are a luxury tour operator in India offering customised vacations to exotic locations that include wildlife, nature, pilgrimage, and heritage. We curate tailormade experiences with our professional travel advice at competitive rates.',
  manifestoBlocks: [
    {
      title: 'Experience Travel Like Never Before',
      body: 'From exotic destinations to personalised itineraries, at Praxis Holidays, we try to ensure an unmatched journey of comfort and class.',
    },
    {
      title: 'Embark on Exclusive Journeys with Praxis Holidays',
      body: 'Discover personalised travel experiences with a reputable luxury travel operator in India. Unveil the world’s finest destinations, tailored just for you.',
    },
  ],
  ctaLabel: 'Know More About Us',
  ctaHref: 'https://praxisholidays.com/about-us/',
  collageImageUrl:
    'https://praxisholidays.com/wp-content/uploads/elementor/thumbs/Group-796-r30123i37lun3t1lxrqv5707pyzr7b3gzqmtvqsg9m.png',
  collageImageAlt: 'Curated heritage and luxury travel collage by Praxis Holidays India',
  editorialImages: {
    primary: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1100&q=85',
    primaryAlt: 'Taj Mahal framed symmetrically through an arched Mughal sandstone pavilion',
    secondary: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85',
    secondaryAlt: 'Golden sunset horizon across tranquil coastal waters',
  },
};

export interface BenefitPillar {
  id: string;
  number: string;
  title: string;
  description: string;
  iconKey: 'tailor' | 'price' | 'advice' | 'support';
  originalIconUrl: string;
}

export const WHY_CHOOSE_CONTENT = {
  eyebrow: 'The Praxis Standard',
  heading: 'Why Should You Travel With Us?',
  intro:
    'We are a luxury tour operator in India offering customised vacations to exotic locations that include wildlife, nature, pilgrimage, and heritage. We curate tailormade experiences with our professional travel advice at competitive rates.',
  benefits: [
    {
      id: 'tailor-made',
      number: '01',
      title: 'Tailor-made experiences',
      description:
        'Our entire product range can be customised making your experience a truly tailor-made one.',
      iconKey: 'tailor',
      originalIconUrl: 'https://praxisholidays.com/wp-content/uploads/2022/01/icon.png',
    },
    {
      id: 'competitive-price',
      number: '02',
      title: 'Competitive Price',
      description:
        'Working with reputable operators enables us to provide competitive rates to our clients.',
      iconKey: 'price',
      originalIconUrl: 'https://praxisholidays.com/wp-content/uploads/2022/01/Group-1.png',
    },
    {
      id: 'expert-advice',
      number: '03',
      title: 'Expert travel advice',
      description:
        'Our travel consultants understand each and every destination, giving you the best unbiased travel advice & experience.',
      iconKey: 'advice',
      originalIconUrl: 'https://praxisholidays.com/wp-content/uploads/2022/01/Group-2.png',
    },
    {
      id: 'travel-support',
      number: '04',
      title: 'Travel support',
      description:
        "Our team and your travel consultant will assist you whenever you need it during your trip, acting as your personal travel concierge - as our tagline suggests, 'Travel Simplified'.",
      iconKey: 'support',
      originalIconUrl: 'https://praxisholidays.com/wp-content/uploads/2022/01/Group-5.png',
    },
  ] as BenefitPillar[],
  accreditation: {
    title: 'Accreditations',
    description: 'We are recognised by the Indian Association of Tour Operators (IATO).',
    link: 'https://praxisholidays.com/about-us/#accreditations',
    iconUrl: 'https://praxisholidays.com/wp-content/uploads/2022/01/Group-4.png',
    iatoBadgeUrl: 'https://praxisholidays.com/wp-content/uploads/2023/01/IATO-logo-jpeg.jpeg',
    iatoVerifyUrl:
      'https://iato.in/member-get?id=eyJpdiI6InpWUzdRWWV6c2x0SmJmR2NicnhoMUE9PSIsInZhbHVlIjoicTkwTytadjFQZHRTQTlzd1Z5S1BmQT09IiwibWFjIjoiYjZlOWNlYmNlMTdiNjlmZjExNTdmMGVjYzcxOWViMTI3M2YwODRhNzQ2MDdlZWRkNDM4MGQ2OTllOWRkZmVmMiIsInRhZyI6IiJ9',
  },
  ctaLabel: 'Know More',
  ctaHref: 'https://praxisholidays.com/about-us/',
};

export interface TopDestinationItem {
  id: string;
  name: string;
  region: string;
  placesLabel: string;
  editorialTagline: string;
  href: string;
  preferredMonth: 'Dec' | 'Sep' | 'Oct';
  image: string;
  fallbackImage: string;
  imageAlt: string;
}

export const TOP_DESTINATIONS_LIST: TopDestinationItem[] = [
  {
    id: 'india',
    name: 'India',
    region: 'Asia Pacific',
    placesLabel: '12–14 Curated Journeys',
    editorialTagline: 'Royal Palaces, Sacred Temples & Wildlife Sanctuaries',
    href: 'https://praxisholidays.com/destinations/?dropdown_filter=best-purchase&continents%5B%5D=asia-pacific&countries%5B%5D=india',
    preferredMonth: 'Dec',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=85',
    fallbackImage: FALLBACK_MEDIA.heritage,
    imageAlt: 'Grand heritage architecture of Rajasthan and the Golden Triangle in India',
  },
  {
    id: 'south-africa',
    name: 'South Africa',
    region: 'Africa',
    placesLabel: '10 Curated Journeys',
    editorialTagline: 'Cape Peninsula, Winelands & Private Sabi Sands Big Five Lodges',
    href: 'https://praxisholidays.com/destinations/?dropdown_filter=best-purchase&continents%5B%5D=africa&countries%5B%5D=south-africa&offset=0',
    preferredMonth: 'Dec',
    image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1600&q=85',
    fallbackImage: FALLBACK_MEDIA.southAfrica,
    imageAlt: 'Cape Town coastline and private Big Five safari reserves in South Africa',
  },
  {
    id: 'bhutan',
    name: 'Bhutan',
    region: 'Asia Pacific',
    placesLabel: '5 Curated Journeys',
    editorialTagline: 'Himalayan Valleys, Punakha Dzong & Sacred Tiger’s Nest',
    href: 'https://praxisholidays.com/destinations/?dropdown_filter=best-purchase&continents%5B%5D=asia-pacific&countries%5B%5D=bhutan&offset=0',
    preferredMonth: 'Dec',
    image: 'https://images.unsplash.com/photo-1553856622-d1b352e9a211?auto=format&fit=crop&w=1600&q=85',
    fallbackImage: FALLBACK_MEDIA.bhutan,
    imageAlt: 'Cliffside monastery nestled high in the Himalayan Kingdom of Bhutan',
  },
  {
    id: 'peru',
    name: 'Peru',
    region: 'South America',
    placesLabel: '3 Curated Journeys',
    editorialTagline: 'Lima Gastronomy, Sacred Valley, Cusco & Machu Picchu',
    href: 'https://praxisholidays.com/destinations/?dropdown_filter=best-purchase&continents%5B%5D=south-america&countries%5B%5D=peru&offset=0',
    preferredMonth: 'Dec',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1600&q=85',
    fallbackImage: FALLBACK_MEDIA.peru,
    imageAlt: 'Ancient stone terraces of Machu Picchu framed by Andean peaks in Peru',
  },
  {
    id: 'sri-lanka',
    name: 'Sri Lanka',
    region: 'Asia Pacific',
    placesLabel: '6 Curated Journeys',
    editorialTagline: 'Ramayana Trails, Tea Highlands, Yala Leopards & Galle Fort',
    href: 'https://praxisholidays.com/destinations/?dropdown_filter=best-purchase&continents%5B%5D=asia-pacific&countries%5B%5D=sri-lanka',
    preferredMonth: 'Dec',
    image: 'https://images.unsplash.com/photo-1586500036706-41963de24d8b?auto=format&fit=crop&w=1600&q=85',
    fallbackImage: FALLBACK_MEDIA.sriLanka,
    imageAlt: 'Iconic Nine Arch Bridge surrounded by emerald tea highlands in Sri Lanka',
  },
  {
    id: 'greece',
    name: 'Greece',
    region: 'Europe',
    placesLabel: 'European Collection',
    editorialTagline: 'Aegean Calderas, Cycladic Cliffside Suites & Classical Heritage',
    href: 'https://praxisholidays.com/destinations/?continents[]=europe',
    preferredMonth: 'Sep',
    image: 'https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?auto=format&fit=crop&w=1600&q=85',
    fallbackImage: FALLBACK_MEDIA.greece,
    imageAlt: 'Whitewashed Aegean coastal architecture glowing in golden light in Greece',
  },
];

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  categoryUrl: string;
  excerpt: string;
  author: string;
  publishedDate: string;
  readMoreUrl: string;
  image: string;
  fallbackImage: string;
  imageAlt: string;
}

export const POPULAR_ARTICLES: ArticleItem[] = [
  {
    id: 'best-places-dubai-2025',
    title: 'Best Places to Visit in Dubai (2025): Your complete guide to an unforgettable trip',
    category: 'Luxury Holiday',
    categoryUrl: 'https://praxisholidays.com/category/luxury/',
    excerpt:
      'Introduction Imagine watching the sunset from the world’s tallest building, riding camels in the golden desert, and dining under the stars. Dubai isn’t just a city. It’s an interface with cultural heritage, providing experiences you will not find anywhere else in the world.',
    author: 'Praxis Holidays',
    publishedDate: 'August 23, 2025',
    readMoreUrl: 'https://praxisholidays.com/best-places-to-visit-in-dubai/',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85',
    fallbackImage: FALLBACK_MEDIA.cityscape,
    imageAlt: 'Dubai skyline and illuminated coastal waterfront at dusk',
  },
  {
    id: 'kailash-mansarovar-yatra',
    title: 'Kailash Mansarovar Yatra',
    category: 'Pilgrimage',
    categoryUrl: 'https://praxisholidays.com/category/pilgrimage/',
    excerpt:
      'We a group of friends had been september 2017 to kailash Manasarovar . the trip for our group of 32 pilgrims was meticulously planned and organized by Mr P B Vanchi , promoter of Praxis Holidays. We were very fortune to be at Lake Manasarovar on 3rd September 17…',
    author: 'Praxis Holidays',
    publishedDate: 'January 15, 2022',
    readMoreUrl: 'https://praxisholidays.com/kailash-mansarovar-yatra/',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=85',
    fallbackImage: FALLBACK_MEDIA.mountains,
    imageAlt: 'Sacred Himalayan mountain vista along the Kailash Mansarovar pilgrimage route',
  },
  {
    id: 'africa-walking-safari',
    title: 'Why we should explore africa by walking safari?',
    category: 'Wildlife Safari',
    categoryUrl: 'https://praxisholidays.com/category/safari/',
    excerpt:
      'There are five species of rhino that can still be found in the wild, namely the black (5000 animals) and white (19000 animals) rhinos of sub-Saharan Africa, the greater one-horned rhino of India, (3500 animals) the Sumatran rhino (80 animals)…',
    author: 'Praxis Holidays',
    publishedDate: 'January 27, 2022',
    readMoreUrl: 'https://praxisholidays.com/why-we-should-explore-africa-by-walking-safari/',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=85',
    fallbackImage: FALLBACK_MEDIA.wildlife,
    imageAlt: 'Wildlife expedition across African savanna grasslands',
  },
  {
    id: 'best-luxury-safari-lodges',
    title: '5 of the Best Luxury Safari Lodges',
    category: 'Wildlife Safari',
    categoryUrl: 'https://praxisholidays.com/category/safari/',
    excerpt:
      'Whether it’s the ultimate honeymoon holiday or a once-in-a-lifetime getaway with your family and friends, there are a handful of exquisite luxury safari lodges. Scintillating safaris, spectacular scenery and surreal sophistication, geared perfectly for honeymoon couples…',
    author: 'Praxis Holidays',
    publishedDate: 'January 27, 2022',
    readMoreUrl: 'https://praxisholidays.com/5-of-the-best-luxury-safari-lodges/',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=85',
    fallbackImage: FALLBACK_MEDIA.wildlife,
    imageAlt: 'Boutique luxury safari lodge suite overlooking African plains',
  },
  {
    id: 'kailash-mansarovar-yatra-2',
    title: 'Kailash Mansarovar Yatra 2',
    category: 'Pilgrimage',
    categoryUrl: 'https://praxisholidays.com/blogs/',
    excerpt:
      'We a group of friends had been september 2017 to kailash Manasarovar . the trip for our group of 32 pilgrims was meticulously planned and organized by Mr P B Vanchi , promoter of Praxis Holidays. We were very fortune to be at Lake Manasarovar on 3rd September 17…',
    author: 'Praxis Holidays',
    publishedDate: 'January 29, 2022',
    readMoreUrl: 'https://praxisholidays.com/kailash-mansarovar-yatra-2/',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=85',
    fallbackImage: FALLBACK_MEDIA.mountains,
    imageAlt: 'Lake Manasarovar and high Himalayan ridges in serene twilight',
  },
];

export interface TestimonialReview {
  id: string;
  customerName: string;
  initials: string;
  dateLabel: string;
  rating: number;
  tripHighlight: string;
  avatarUrl?: string;
  reviewText: string;
  postcardAngle: number;
}

export const CLIENT_TESTIMONIALS: TestimonialReview[] = [
  {
    id: 'review-drkrish-ganesh',
    customerName: 'drkrish ganesh',
    initials: 'DG',
    dateLabel: '2 years ago',
    rating: 5,
    tripHighlight: 'Kashmir • 7 Days Private Tour',
    reviewText:
      'My wife and myself toured Kashmir for 7 days in June 2024. The whole process of finalising the tour plans and air tickets was done seamlessly by Ms. Gomathi M with good communication with us at each stage. She had sent us the boarding pass also. When we had apprehensions to travel to Kashmir due to the prevailing security concerns, Mr. P. B. Vanchi reached out to allay our concerns and reassured us regarding our safety. The land travel in Kashmir was very comfortable. Our tour guide Mr. Faizal was very informative, kept perfect time and showed great enthusiasm to show us around the various areas during travel. Our driver Mr. Muddasar, very calm and composed made us feel very safe. Hotels at Srinagar, Pahalgam and at Gulmarg were top notch. It was a pleasure to have travelled with Praxis tours. On the whole a luxurious, safe and hassle free tour of Kashmir. We are looking forward to book our next tour with Praxis. For an efficient, meticulously planned and executed tour with personalised care at all stages Praxis is the tour company to contact.',
    postcardAngle: -3.2,
  },
  {
    id: 'review-rajavel-kannaiyan',
    customerName: 'Rajavel Kannaiyan',
    initials: 'RK',
    dateLabel: '2 years ago',
    rating: 5,
    tripHighlight: 'Vietnam • 7 Days (3 Families)',
    avatarUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjW60XeK2q_cWbt_A_XTmmVQErUBRAYQyPZUKKmEE5t84HNn0KPPPA=w64-h64-c-rp-mo-ba3-br100',
    reviewText:
      'They are the best for curated tours. We as 3 families of friends who went on 7days trip to Vietnam with 4 kids had the best curated tour with utmost personalised care! Thanks Vanchi and team! We now never look anywhere else for tours other than praxis.',
    postcardAngle: 2.4,
  },
  {
    id: 'review-krishnamurthi-venkatesh',
    customerName: 'Krishnamurthi Venkatesh',
    initials: 'KV',
    dateLabel: '2 years ago',
    rating: 5,
    tripHighlight: 'Rajasthan, Ajanta, Ellora & 12 Temples • 17 Days',
    avatarUrl:
      'https://lh3.googleusercontent.com/a/ACg8ocLTUy7JjzHpPvhR5aazG2quH4VmvtBpNOPScMkCxAvBf8aK7Q=w64-h64-c-rp-mo-br100',
    reviewText:
      'We (4 of us) took a 17 day trip across Rajasthan, Ajanta, Ellora, and several temples in Rajasthan, Maharashtra, and Tamil Nadu around Kumbakonam + Tirupati and Tiruchanur. Super-First-Rate service. Vanchi Sir himself stays in the hotels to verify their high quality before recommending. There is no other tourist agency in India that comes to quality offered by Praxis. I am glad I availed their services. For each temple he arranged tickets, connection with priests to make it a smooth experience. I could not have done the 12 temples we visited without his help. Great support from Ms Gomathi and Mr Balaji in our travels. We will use them for many trips in the future.',
    postcardAngle: -1.8,
  },
  {
    id: 'review-sheila-sriram',
    customerName: 'MK Sheila Sriram',
    initials: 'MS',
    dateLabel: '2 years ago',
    rating: 5,
    tripHighlight: 'Udaipur, Jodhpur & Jaisalmer • Rajasthan',
    avatarUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjVejtCRRYRo2BuMnmbGhI4OujOFhT7O1sbNUKqYW5qcsm8gyU_ymA=w64-h64-c-rp-mo-br100',
    reviewText:
      "We had an unforgettable Rajasthan holiday experience with Praxis taking care of every detail so well. Mr Vanchi and Ms Gomathi coordinated our travel from start to finish. We had an excellent driver Girver Singh who took us everywhere. The guides were very knowledgeable at each location - Kushal at Udaipur, Tribhuvan at Jodhpur and Rajesh at Jaisalmer. All these places are must sees, as there is so much history, architecture, engineering, beauty and intricate art, that castles in Germany or Switzerland don't even come close. Overall, we highly recommend the PRAXIS team.",
    postcardAngle: 3.1,
  },
  {
    id: 'review-priyamvadha-krishnakumar',
    customerName: 'Priyamvadha Krishnakumar',
    initials: 'PK',
    dateLabel: '2 years ago',
    rating: 5,
    tripHighlight: 'Jaipur & Udaipur • 5 Days Family Vacation',
    avatarUrl:
      'https://lh3.googleusercontent.com/a/ACg8ocIJL9qWPeejhRuS8wPWjhvfHdREDjCB3aFFdC54Nziau3sRDA=w64-h64-c-rp-mo-ba3-br100',
    reviewText:
      "We had a wonderful family vacation organized by Praxis in Jaipur/Udaipur for 5 days. Right from the start, planning the itinerary and sending us the boarding passes, quick and apt service from Ms. Gomathy, thank you for that. The organized vehicle and driver were comfortable and knowledgeable, so were the guides Amit ji. The stay at Marriott in Jaipur was amazing, no complaints and most comfortable. The stay at Aurika was a bit of a let down considering it's reputation. Highly recommend Praxis for planning all your future vacations. Thank you.",
    postcardAngle: -2.5,
  },
  {
    id: 'review-malavika-kulkarni',
    customerName: 'malavika kulkarni',
    initials: 'MK',
    dateLabel: '2 years ago',
    rating: 5,
    tripHighlight: 'Delhi, Agra & Jaipur • Family of 11 (Ages 9–79)',
    avatarUrl:
      'https://lh3.googleusercontent.com/a/ACg8ocJC7MwH7lnjJVK5UTwXddI5QNz6_7MZK2j-EFLCdpCh4Cc2TA=w64-h64-c-rp-mo-br100',
    reviewText:
      'We had a family vacation planned in December 2023 along with relatives who wanted to visit Delhi Agra and Jaipur. We contacted Praxis holidays, and in spite of the short duration of time, they arranged an excellent tour for our family of 11 members with ages ranging from 9 to 79 years. They had arranged for a guide at all places, with a vehicle for travel and another vehicle for luggage. Our stay at each place was cozy and luxurious. In spite of it being the peak of the tourist season at each of the places, our tour guides ensured a safe and hassle free visit to all the heritage sites. It is wonderful to have Praxis as a travel companion and guide. Thank you Mr Vanchi and Miss Gomati for your meticulous tailoring of our itinerary. We had a blast.',
    postcardAngle: 1.9,
  },
  {
    id: 'review-lakshmi-narayan',
    customerName: 'lakshmi narayan',
    initials: 'LN',
    dateLabel: '3 years ago',
    rating: 5,
    tripHighlight: 'Curated Luxury Tour',
    avatarUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjWmOhUvpI0H1X-yY7ewQEOwtExltLXbl96ZcJYkZlJdm83OLKgnaQ=w64-h64-c-rp-mo-br100',
    reviewText:
      'Best people to take care of your tours... Wonderful experience throughout... Pravin is a great Host.',
    postcardAngle: -3.5,
  },
  {
    id: 'review-jayanthi-rayappa',
    customerName: 'jayanthi rayappa',
    initials: 'JR',
    dateLabel: '3 years ago',
    rating: 5,
    tripHighlight: 'Sri Lanka & Yala Safari',
    avatarUrl:
      'https://lh3.googleusercontent.com/a/ACg8ocIJdguiRpkg77c6LCITWFIJBTXlF1ABCNRW-seCkvUoOpRMYQ=w64-h64-c-rp-mo-br100',
    reviewText:
      'I had an exceptional experience with Praxis Travels during my trip to Sri Lanka. The accommodation and transportation services were seamlessly arranged. The guide cum driver was not only punctual but also delightful and informative, adding a personalized touch to the journey. The choice of Hotel Jetwing, offering a picturesque view of the beach, was a highlight. The Yala safari was impeccably organized, ensuring a smooth and enjoyable adventure. I highly recommend Praxis Travels for their professionalism and attention to detail, making my Sri Lankan journey truly memorable.',
    postcardAngle: 2.2,
  },
];

export const FINAL_ENQUIRY_CONTENT = {
  eyebrow: 'Explore The World More With Us',
  headline: 'Your Next Extraordinary Journey Begins Here.',
  supportingText:
    'Let Praxis Holidays turn your travel dreams into unforgettable experiences.',
  originalSubnote:
    'Get expert planning advice and new trip ideas from Praxis Holidays.',
  ctaLabel: 'Plan Your Journey',
  backgroundImage:
    'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=2400&q=90',
  fallbackImage: FALLBACK_MEDIA.beaches,
  imageAlt: 'High-resolution twilight view of the Sydney Opera House and harbour',
};

export const FOOTER_TOP_DESTINATIONS = [
  {
    label: 'Singapore',
    country: 'Singapore',
    href: 'https://praxisholidays.com/destinations/?countries%5B%5D=singapore',
  },
  {
    label: 'India',
    country: 'India',
    href: 'https://praxisholidays.com/destinations/?countries%5B%5D=india',
  },
  {
    label: 'Tanzania',
    country: 'Tanzania',
    href: 'https://praxisholidays.com/destinations/?countries%5B%5D=tanzania',
  },
  {
    label: 'Sri Lanka',
    country: 'Sri Lanka',
    href: 'https://praxisholidays.com/destinations/?countries%5B%5D=sri-lanka',
  },
  {
    label: 'South Africa',
    country: 'South Africa',
    href: 'https://praxisholidays.com/destinations/?countries%5B%5D=south-africa',
  },
  {
    label: 'Bhutan',
    country: 'Bhutan',
    href: 'https://praxisholidays.com/destinations/?countries%5B%5D=bhutan',
  },
];

export const FOOTER_USEFUL_LINKS = [
  { label: 'Destination', href: 'https://praxisholidays.com/destinations' },
  { label: 'Tours', href: 'https://praxisholidays.com/tours' },
  { label: 'Experiences', href: 'https://praxisholidays.com/experiences' },
  { label: 'Blogs', href: 'https://praxisholidays.com/blogs' },
  { label: 'About Us', href: 'https://praxisholidays.com/about-us' },
  {
    label: 'Contact Praxis Holidays – Luxury Travel Planning & Support',
    href: 'https://praxisholidays.com/contact-us/',
  },
  { label: 'FAQ’s', href: 'https://praxisholidays.com/faq/' },
  { label: 'Privacy Policy', href: 'https://praxisholidays.com/privacy-policy/' },
  {
    label: 'Terms & Conditions',
    href: 'https://praxisholidays.com/terms-and-conditions/',
  },
  { label: 'Refunds Policy', href: 'https://praxisholidays.com/refunds-policy/' },
  { label: 'Disclaimer', href: 'https://praxisholidays.com/disclaimer/' },
];

export const PLANNER_OPTIONS = {
  continents: [
    'Asia Pacific',
    'Africa',
    'Europe',
    'North America',
    'South America',
  ],
  durations: ['2 - 5 Days', '6 - 12 Days', 'More Than 12 Days'],
  budgets: [
    '30,000 INR - 1,50,000 INR',
    '1,50,001 INR - 3,00,000 INR',
    'More Than 3,00,001 INR',
  ],
  when: ['This Year', 'Next Year', 'In Future'],
  months: [
    'January - March',
    'April - June',
    'July - September',
    'October - December',
  ],
  experiences: [
    'Family Holiday',
    'Romantic Holiday',
    'Adventure',
    'Beaches',
    'Heritage',
    'Pilgrimage',
    'Culture',
    'Nature',
    'Wildlife Safari',
    'Honeymoon',
    'Luxury Holiday',
  ],
  pax: ['1 - 2 PAX', '3 - 6 PAX', 'More Than 6 PAX'],
  destinationsList: [
    'Argentina',
    'Australia',
    'Austria',
    'Belgium',
    'Bhutan',
    'Botswana',
    'Brazil',
    'Cambodia',
    'Canada',
    'Caribbean Islands',
    'Chile',
    'China',
    'Czech',
    'Denmark',
    'Ecuador',
    'Egypt',
    'Finland',
    'France',
    'French Polynesia',
    'Germany',
    'Greece',
    'Hong Kong',
    'Hungary',
    'Iceland',
    'India',
    'Indonesia',
    'Israel',
    'Italy',
    'Japan',
    'Jordan',
    'Kenya',
    'Laos',
    'Malaysia',
    'Maldives',
    'Mauritius',
    'Namibia',
    'Nepal',
    'Netherlands',
    'New Zealand',
    'Norway',
    'Peru',
    'Rwanda',
    'Seychelles',
    'Singapore',
    'South Africa',
    'Sri Lanka',
    'Tanzania',
    'Thailand',
    'Turkey',
    'Uganda',
    'United Arab Emirates',
    'United States of America',
    'Vietnam',
    'Zambia',
    'Zimbabwe',
  ],
};

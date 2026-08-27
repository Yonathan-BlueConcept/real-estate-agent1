import { Property } from './types';

export const AGENT = {
  name: 'Realtor Bisrat',
  title: 'Professional Realestate sales consultant',
  username: '@bii_yu',
  phone: '+251998878106',
  avatar:
    'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/biya%20profile%20pic.jpg',
  secondAvatar: "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/second%20profile%20pic.jpg",
  bio: "As a dedicated real estate professional at Temer Real Estate, I help clients find properties that match their lifestyle, needs, and investment goals. Whether you're looking to buy, sell, rent, or invest, I provide reliable guidance and personalized support throughout the process.My focus is simple: understand what you need and help you find the right property with confidence.",
  metrics: [
    { label: 'Sold Multiple Properties', icon: 'dollar' },
    { label: 'Happy Families', icon: 'home' },
    { label: 'Years of Experience', icon: 'award' },
    { label: '4.9 Rating', icon: 'star' },
  ],
  specialties: [
    "Residential Sales",
    "Property Rental",
    "Real Estate Consultancy",
    "Property Investment"
  ],
  testimonials: [
    // {
    //   name: 'James & Maria C.',
    //   text: 'Sophia found us our dream home in two weeks. Her negotiation saved us $40k.',
    //   avatar:
    //     'https://images.unsplash.com/photo-1507003211169-0a65dd1ce1f1?q=80&w=200&auto=format&fit=crop',
    // },
    // {
    //   name: 'David L.',
    //   text: 'Best real estate experience we have ever had. Professional, responsive, and genuinely caring.',
    //   avatar:
    //     'https://images.unsplash.com/photo-1500648767791-00d996f8c8e2?q=80&w=200&auto=format&fit=crop',
    // },
    // {
    //   name: 'Priya & Anand S.',
    //   text: 'She understood exactly what we wanted and delivered. Highly recommend.',
    //   avatar:
    //     'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop',
    // },
  ],
};

export const PROPERTIES: Property[] = [

  {
    id: "1",
    title: "Modern 3 Bedroom Apartment in Bole",
    price: 18500000,
    city: "Addis Ababa",
    firstSpecificPlace: "Bole",
    secondSpecificPlace: "Atlas",
    meterSquare: "145 m²",
    balconies: 2,
    kitchen: 1,
    beds: 3,
    baths: 2,

    type: "Apartment",
    description:
      "A spacious and modern three-bedroom apartment located in the heart of Bole. The property offers comfortable living spaces, natural lighting, and convenient access to restaurants, shopping centers, and major roads.",
    features: [
      "Fully Furnished",
      "Modern Interior",
      "City View",
      "High Floor"
    ],
    amenities: [
      "24/7 Security",
      "Elevator",
      "Parking",
      "Backup Generator",
      "Water Tank"
    ],
    images: [
      "/images/properties/property-1-1.jpg",
      "/images/properties/property-1-2.jpg",
      "/images/properties/property-1-3.jpg"
    ],
    badge: "Hot Deal",
    listingType: "buy"
  },
  {
    id: "2",
    title: "Luxury Villa with Private Garden",
    price: 45000000,
    city: "Addis Ababa",
    firstSpecificPlace: "CMC",
    secondSpecificPlace: "Safari",
    meterSquare: "320 m²",
    balconies: 3,
    kitchen: 2,
    beds: 5,
    baths: 4,

    type: "Villa",
    description:
      "A luxurious five-bedroom villa designed for comfortable family living. The property includes spacious rooms, a private garden, multiple balconies, and secure parking.",
    features: [
      "Private Garden",
      "Maid Room",
      "Fireplace",
      "Large Living Room"
    ],
    amenities: [
      "Private Parking",
      "Security",
      "Water Tank",
      "Backup Generator"
    ],
    images: [
      "/images/properties/property-2-1.jpg",
      "/images/properties/property-2-2.jpg"
    ],
    badge: "Exclusive",
    listingType: "buy"
  },
  {
    id: "3",
    title: "Fully Furnished 2 Bedroom Apartment",
    price: 85000,
    city: "Addis Ababa",
    firstSpecificPlace: "Kazanchis",
    secondSpecificPlace: "Near UNECA",
    meterSquare: "110 m²",
    balconies: 1,
    kitchen: 1,
    beds: 2,
    baths: 2,

    type: "Apartment",
    description:
      "A fully furnished two-bedroom apartment available for rent in Kazanchis. Ideal for professionals or small families looking for a central location.",
    features: [
      "Fully Furnished",
      "Equipped Kitchen",
      "High-Speed Internet",
      "Modern Furniture"
    ],
    amenities: [
      "Elevator",
      "24/7 Security",
      "Parking",
      "Backup Generator"
    ],
    images: [
      "/images/properties/property-3-1.jpg",
      "/images/properties/property-3-2.jpg"
    ],
    badge: "Just Listed",
    listingType: "rent"
  },
  {
    id: "4",
    title: "Prime Commercial Office Space",
    price: 180000,
    city: "Addis Ababa",
    firstSpecificPlace: "Bole",
    secondSpecificPlace: "Edna Mall Area",
    meterSquare: "250 m²",
    balconies: 1,
    kitchen: 1,
    beds: 0,
    baths: 3,

    type: "Commercial",
    description:
      "A spacious commercial office located in one of Addis Ababa's busiest business districts. Suitable for technology companies, agencies, financial institutions, or corporate offices.",
    features: [
      "Open Workspace",
      "Meeting Rooms",
      "Reception Area",
      "High-Speed Internet Ready"
    ],
    amenities: [
      "Elevator",
      "24/7 Security",
      "Parking",
      "Backup Generator",
      "Reception Service"
    ],
    images: [
      "/images/properties/property-4-1.jpg",
      "/images/properties/property-4-2.jpg"
    ],
    badge: null,
    listingType: "rent"
  },
  {
    id: "5",
    title: "Newly Built 2 Bedroom Apartment",
    price: 12000000,
    city: "Addis Ababa",
    firstSpecificPlace: "Jemo",
    secondSpecificPlace: "Jemo Condominium Area",
    meterSquare: "98 m²",
    balconies: 1,
    kitchen: 1,
    beds: 2,
    baths: 2,

    type: "Apartment",
    description:
      "A newly built two-bedroom apartment offering a practical layout and modern finishes. Located in a growing residential area with easy access to shops and transportation.",
    features: [
      "New Construction",
      "Modern Kitchen",
      "Natural Light"
    ],
    amenities: [
      "Parking",
      "Security",
      "Water Tank"
    ],
    images: [
      "/images/properties/property-5-1.jpg",
      "/images/properties/property-5-2.jpg"
    ],
    badge: "Just Listed",
    listingType: "buy"
  },
  {
    id: "6",
    title: "Premium 4 Bedroom Family Villa",
    price: 250000,
    city: "Addis Ababa",
    firstSpecificPlace: "Old Airport",
    secondSpecificPlace: "Summit Area",
    meterSquare: "280 m²",
    balconies: 2,
    kitchen: 2,
    beds: 4,
    baths: 4,

    type: "Villa",
    description:
      "A premium family villa with generous living spaces, four bedrooms, multiple bathrooms, and a private outdoor area. Perfect for families seeking privacy and comfort.",
    features: [
      "Private Compound",
      "Garden",
      "Maid Room",
      "Storage Room"
    ],
    amenities: [
      "Private Parking",
      "24/7 Security",
      "Backup Generator",
      "Water Tank"
    ],
    images: [
      "/images/properties/property-6-1.jpg",
      "/images/properties/property-6-2.jpg"
    ],
    badge: "Exclusive",
    listingType: "rent"
  },
  {
    id: "7",
    title: "Residential Land for Sale",
    price: 22000000,
    city: "Addis Ababa",
    firstSpecificPlace: "Ayat",
    secondSpecificPlace: "Meri Area",
    meterSquare: "500 m²",
    balconies: 0,
    kitchen: 0,
    beds: 0,
    baths: 0,

    type: "Land",
    description:
      "A well-located residential plot suitable for building a private villa or residential development. The area is peaceful and has good road access.",
    features: [
      "Road Access",
      "Residential Area",
      "Ready for Development"
    ],
    amenities: [
      "Water Access",
      "Electricity Access",
      "Road Access"
    ],
    images: [
      "/images/properties/property-7-1.jpg",
      "/images/properties/property-7-2.jpg"
    ],
    badge: null,
    listingType: "buy"
  },
  {
    id: "8",
    title: "Modern Studio Apartment in Bole",
    price: 45000,
    city: "Addis Ababa",
    firstSpecificPlace: "Bole",
    secondSpecificPlace: "Japan Market",
    meterSquare: "55 m²",
    balconies: 1,
    kitchen: 1,
    beds: 1,
    baths: 1,

    type: "Apartment",
    description:
      "A modern and affordable studio apartment in a convenient Bole location. Ideal for a single professional or student looking for easy access to the city.",
    features: [
      "Fully Furnished",
      "Modern Design",
      "Compact Layout"
    ],
    amenities: [
      "Security",
      "Elevator",
      "Backup Generator",
      "Water Tank"
    ],
    images: [
      "/images/properties/property-8-1.jpg",
      "/images/properties/property-8-2.jpg"
    ],
    badge: "Hot Deal",
    listingType: "rent"
  }
];

export function getProperty(id: string): Property | undefined {
  return PROPERTIES.find((p) => p.id === id);
}

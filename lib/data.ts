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
    id: "prop-1",
    title: "Sarbet -City Plus One BedRoom Apartment",
    price: 9120000, // Calculated based on market rate of ~120,000 ETB/m²
    city: "Addis Ababa",
    firstSpecificPlace: "Sarbet",
    secondSpecificPlace: "Sarbet",
    meterSquare: "76 m²",
    balconies: 1,
    kitchen: 1,
    beds: 1,
    baths: 1,
    type: "Apartment",
    description: "Modern 1-bedroom apartments with a spacious 76 m² layout, designed for comfortable and practical urban living.",
    features: ["Balcony", "24/7 Security", "Elevator Access", "Dedicated Parking"],
    amenities: ["Generator Backup", "Water Tank Storage", "CCTV Surveillance", "Fire Safety System"],
    images: [
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b1.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b2.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b3.jpg"
    ],
    badge: "Hot Deal",
    listingType: "buy"
  },
  {
    id: "prop-2",
    title: "Sarbet -City Plus Two BedRoom Apartment",
    price: 12000000,
    city: "Addis Ababa",
    firstSpecificPlace: "Sarbet",
    secondSpecificPlace: "Sarbet",
    meterSquare: "100 m²",
    balconies: 1,
    kitchen: 1,
    beds: 2,
    baths: 2,
    type: "Apartment",
    description: "Modern 2-bedroom apartments with unit sizes ranging from 99–100 m², designed for comfortable family living.",
    features: ["Master Bedroom Suite", "Modern Kitchen Units", "Balcony View", "Dedicated Parking"],
    amenities: ["Generator Backup", "Water Tank Storage", "EV Charging Station", "Green Terrace"],
    images: [
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b1.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b2.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b3.jpg"
    ],
    badge: "Just Listed",
    listingType: "buy"
  },
  {
    id: "prop-3",
    title: "Sarbet -City Plus Three BedRoom Apartment",
    price: 18120000,
    city: "Addis Ababa",
    firstSpecificPlace: "Sarbet",
    secondSpecificPlace: "Sarbet",
    meterSquare: "151 m²",
    balconies: 2,
    kitchen: 1,
    beds: 3,
    baths: 2,
    type: "Apartment",
    description: "Spacious 3-bedroom apartments with unit size options ranging from 136–151 m², including 2 bathrooms and private parking.",
    features: ["En-suite Master Bedroom", "Double Balconies", "Spacious Living Area", "Private Parking"],
    amenities: ["24/7 Security", "Generator Backup", "Water Underground Reserve", "Elevator"],
    images: [
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b1.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b2.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b3.jpg"
    ],
    badge: "Exclusive",
    listingType: "buy"
  },
  {
    id: "prop-4",
    title: "Sarbet -Blue Point Three BedRoom Apartment",
    price: 17400000,
    city: "Addis Ababa",
    firstSpecificPlace: "Sarbet",
    secondSpecificPlace: "Sarbet",
    meterSquare: "145 m²",
    balconies: 1,
    kitchen: 1,
    beds: 3,
    baths: 2,
    type: "Apartment",
    description: "This three-bedroom apartment for sale in Ethiopia offers a spacious and thoughtfully designed residential space.",
    features: ["Open Plan Living", "Master Suite", "Balcony Access", "Car Parking"],
    amenities: ["CCTV Surveillance", "Underground Water Tank", "EV Charging", "Rooftop Terrace"],
    images: [
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b1.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b2.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b3.jpg"
    ],
    badge: null,
    listingType: "buy"
  },
  {
    id: "prop-5",
    title: "Aware – Three BedRoom Apartment",
    price: 16000000,
    city: "Addis Ababa",
    firstSpecificPlace: "Aware",
    secondSpecificPlace: "Aware",
    meterSquare: "145 m²",
    balconies: 1,
    kitchen: 1,
    beds: 3,
    baths: 2,
    type: "Apartment",
    description: "This three-bedroom apartment for sale in Ethiopia offers a spacious and thoughtfully designed floor plan in Aware.",
    features: ["Spacious Living Room", "Modern Layout", "Master Bath", "Dedicated Parking"],
    amenities: ["Generator", "Water Reservoir", "24/7 Security Guard", "Trash Chute"],
    images: [
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b1.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b2.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b3.jpg"
    ],
    badge: null,
    listingType: "buy"
  },
  {
    id: "prop-6",
    title: "Aware – One BedRoom Apartment",
    price: 9600000,
    city: "Addis Ababa",
    firstSpecificPlace: "Aware",
    secondSpecificPlace: "Aware",
    meterSquare: "80 m²",
    balconies: 1,
    kitchen: 1,
    beds: 1,
    baths: 1,
    type: "Apartment",
    description: "This one-bedroom apartment for sale in Ethiopia offers a thoughtfully designed living space ideal for individuals or couples.",
    features: ["Compact Layout", "Natural Lighting", "Modern Kitchen Area"],
    amenities: ["Elevator", "Water Tank Storage", "24/7 Gate Security"],
    images: [
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b1.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b2.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b3.jpg"
    ],
    badge: "Hot Deal",
    listingType: "buy"
  },
  {
    id: "prop-7",
    title: "Gelan Shopping Center",
    price: 35000000,
    city: "Addis Ababa",
    firstSpecificPlace: "Gelan",
    secondSpecificPlace: "Gelan",
    meterSquare: "300 m²",
    balconies: 0,
    kitchen: 0,
    beds: 0,
    baths: 2,
    type: "Commercial",
    description: "Located in Gelan, this G+7 commercial building offers modern and functional spaces tailored for businesses and retail stores.",
    features: ["High Foot Traffic Location", "Glass Frontage", "Open Floor Plan", "Loading Bay"],
    amenities: ["High-speed Elevators", "Commercial Power Supply", "Underground Parking", "Fire Sprinkler System"],
    images: [
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b1.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b2.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b3.jpg"
    ],
    badge: "Exclusive",
    listingType: "buy"
  },
  {
    id: "prop-8",
    title: "LYCEE Seken- One BedRoom Apartment",
    price: 10320000,
    city: "Addis Ababa",
    firstSpecificPlace: "Piyassa",
    secondSpecificPlace: "Piyassa",
    meterSquare: "86 m²",
    balconies: 1,
    kitchen: 1,
    beds: 1,
    baths: 1,
    type: "Apartment",
    description: "This one-bedroom apartment for sale in Ethiopia offers a thoughtfully designed and comfortable living area in Piyassa.",
    features: ["City View", "Built-in Wardrobe", "Tiled Flooring"],
    amenities: ["Elevator", "Backup Generator", "Water Tank", "Security Guard"],
    images: [
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b1.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b2.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b3.jpg"
    ],
    badge: null,
    listingType: "buy"
  },
  {
    id: "prop-9",
    title: "LYCEE Seken- Two BedRoom Apartment",
    price: 11000000,
    city: "Addis Ababa",
    firstSpecificPlace: "Piyassa",
    secondSpecificPlace: "Piyassa",
    meterSquare: "86 m²",
    balconies: 1,
    kitchen: 1,
    beds: 2,
    baths: 1,
    type: "Apartment",
    description: "These two-bedroom apartments for sale in Ethiopia provide a well-designed and comfortable layout near Lycee Piyassa.",
    features: ["Balcony Access", "Spacious Kitchen Space", "Master Bedroom"],
    amenities: ["Backup Generator", "Underground Water Reservoir", "24/7 Security", "Parking Space"],
    images: [
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b1.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b2.jpg",
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/b3.jpg"
    ],
    badge: "Just Listed",
    listingType: "buy"
  }

];

export function getProperty(id: string): Property | undefined {
  return PROPERTIES.find((p) => p.id === id);
}



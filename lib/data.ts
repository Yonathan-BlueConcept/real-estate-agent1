import { Property } from './types';

// ─────────────────────────────────────────────────────────────
// Helper builders
// ─────────────────────────────────────────────────────────────

const commonShopFeatures = [
  'Prime commercial location',
  'High foot traffic area',
  'Secure building',
  'Parking available',
];

const commonAptFeatures = [
  'Modern finishing',
  'Secure compound',
  'Water reserve tank',
  'Backup generator',
];

const commonPaymentPlans: Property['paymentPlans'] = [
  { code: '20/80', downPaymentPercent: 20, balancePercent: 80, description: '20% down, 80% based on progress' },
  { code: '40/60', downPaymentPercent: 40, balancePercent: 60, description: '40% down, 60% after handover' },
  { code: '65/35', downPaymentPercent: 65, balancePercent: 35, description: '65% down, 35% waived' },
];

const sarbetBulgariyaDiscountTiers: Property['discountTiers'] = [
  { thresholdPercent: 30, discountPercent: 10, label: '30%-39% payment' },
  { thresholdPercent: 40, discountPercent: 15, label: '40%-49% payment' },
  { thresholdPercent: 50, discountPercent: 20, label: '50%-69% payment' },
  { thresholdPercent: 70, discountPercent: 30, label: '70% payment' },
];

const megenagnaAwareDiscountTiers: Property['discountTiers'] = [
  { thresholdPercent: 30, discountPercent: 15, label: '30%-49% payment' },
  { thresholdPercent: 50, discountPercent: 20, label: '50%-69% payment' },
  { thresholdPercent: 70, discountPercent: 30, label: '70% payment' },
];

const shopDiscountTiers: Property['discountTiers'] = [
  { thresholdPercent: 100, discountPercent: 10, label: '100% payment' },
];

const officeDiscountTiers: Property['discountTiers'] = [
  { thresholdPercent: 100, discountPercent: 10, label: '100% payment' },
];

// ─────────────────────────────────────────────────────────────
// SARbet — City Plus (Shops)
// ─────────────────────────────────────────────────────────────
const sarbetCityPlusShops: Property[] = [
  {
    id: 'sarbet-shop-gf',
    projectName: 'City Plus',
    title: 'Ground Floor Shop — City Plus',
    price: 3_200_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Sarbet',
    secondSpecificPlace: 'City Plus',
    meterSquare: 0,
    floor: 'Ground',
    type: 'shop',
    description: 'Commercial shop space on the ground floor of City Plus building in Sarbet. High visibility and foot traffic.',
    features: commonShopFeatures,
    amenities: ['parking', 'security'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2010.png'],
    badge: 'Hot Deal',
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 2_000_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'sarbet-shop-1f',
    projectName: 'City Plus',
    title: '1st Floor Shop — City Plus',
    price: 3_568_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Sarbet',
    secondSpecificPlace: 'City Plus',
    meterSquare: 0,
    floor: '1st',
    type: 'shop',
    description: 'Commercial shop space on the 1st floor of City Plus building in Sarbet.',
    features: commonShopFeatures,
    amenities: ['parking', 'security'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2012.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 2_500_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'sarbet-shop-2f',
    projectName: 'City Plus',
    title: '2nd Floor Shop — City Plus',
    price: 2_625_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Sarbet',
    secondSpecificPlace: 'City Plus',
    meterSquare: 0,
    floor: '2nd',
    type: 'shop',
    description: 'Commercial shop space on the 2nd floor of City Plus building in Sarbet.',
    features: commonShopFeatures,
    amenities: ['parking', 'security'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2011.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 1_500_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'sarbet-shop-3f',
    projectName: 'City Plus',
    title: '3rd Floor Shop — City Plus',
    price: 2_400_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Sarbet',
    secondSpecificPlace: 'City Plus',
    meterSquare: 0,
    floor: '3rd',
    type: 'shop',
    description: 'Commercial shop space on the 3rd floor of City Plus building in Sarbet.',
    features: commonShopFeatures,
    amenities: ['parking', 'security'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2010.png'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 1_300_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'sarbet-shop-4f',
    projectName: 'City Plus',
    title: '4th Floor Shop — City Plus',
    price: 2_080_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Sarbet',
    secondSpecificPlace: 'City Plus',
    meterSquare: 0,
    floor: '4th',
    type: 'shop',
    description: 'Commercial shop space on the 4th floor of City Plus building in Sarbet.',
    features: commonShopFeatures,
    amenities: ['parking', 'security'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2012.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 900_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'sarbet-shop-5f',
    projectName: 'City Plus',
    title: '5th Floor Shop — City Plus',
    price: 2_000_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Sarbet',
    secondSpecificPlace: 'City Plus',
    meterSquare: 0,
    floor: '5th',
    type: 'shop',
    description: 'Commercial shop space on the 5th floor of City Plus building in Sarbet.',
    features: commonShopFeatures,
    amenities: ['parking', 'security'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2011.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 900_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'sarbet-shop-5f-xl',
    projectName: 'City Plus',
    title: '5th Floor Large Shop — City Plus',
    price: 84_500_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Sarbet',
    secondSpecificPlace: 'City Plus',
    meterSquare: 419,
    floor: '5th',
    type: 'shop',
    description: 'Large commercial shop space (419 m² net area) on the 5th floor of City Plus building in Sarbet.',
    features: [...commonShopFeatures, 'Large open floor plan'],
    amenities: ['parking', 'security'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2010.png'],
    badge: 'Exclusive',
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 16_900_000,
    deliveryStatus: 'under_construction',
  },
];

// ─────────────────────────────────────────────────────────────
// SARbet — City Plus (Apartments)
// Under 10M: 73,93,102,112 m²  → 6,132,000 – 9,408,000
// Above 10M: 132,134,151,158,162,168,171,175 m² → 11,088,000 – 14,700,000
// ─────────────────────────────────────────────────────────────
const sarbetCityPlusApartments: Property[] = [
  // 1BR
  { id: 'sarbet-apt-1br-73', projectName: 'City Plus', title: '1BR Apartment — 73 m²', price: 6_132_000, priceMax: 6_500_000, city: 'Addis Ababa', firstSpecificPlace: 'Sarbet', secondSpecificPlace: 'City Plus', meterSquare: 73, bedrooms: 1, bathrooms: 1, type: 'apartment', description: '1-bedroom apartment in City Plus, Sarbet.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2012.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'sarbet-apt-1br-93', projectName: 'City Plus', title: '1BR Apartment — 93 m²', price: 7_500_000, priceMax: 8_200_000, city: 'Addis Ababa', firstSpecificPlace: 'Sarbet', secondSpecificPlace: 'City Plus', meterSquare: 93, bedrooms: 1, bathrooms: 1, type: 'apartment', description: '1-bedroom apartment in City Plus, Sarbet.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2011.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  // 2BR
  { id: 'sarbet-apt-2br-102', projectName: 'City Plus', title: '2BR Apartment — 102 m²', price: 8_500_000, priceMax: 9_408_000, city: 'Addis Ababa', firstSpecificPlace: 'Sarbet', secondSpecificPlace: 'City Plus', meterSquare: 102, bedrooms: 2, bathrooms: 1, type: 'apartment', description: '2-bedroom apartment in City Plus, Sarbet.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2010.png'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'sarbet-apt-2br-112', projectName: 'City Plus', title: '2BR Apartment — 112 m²', price: 9_000_000, priceMax: 9_800_000, city: 'Addis Ababa', firstSpecificPlace: 'Sarbet', secondSpecificPlace: 'City Plus', meterSquare: 112, bedrooms: 2, bathrooms: 1, type: 'apartment', description: '2-bedroom apartment in City Plus, Sarbet.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2012.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'sarbet-apt-2br-132', projectName: 'City Plus', title: '2BR Apartment — 132 m²', price: 11_088_000, priceMax: 11_800_000, city: 'Addis Ababa', firstSpecificPlace: 'Sarbet', secondSpecificPlace: 'City Plus', meterSquare: 132, bedrooms: 2, bathrooms: 2, type: 'apartment', description: 'Spacious 2-bedroom apartment in City Plus, Sarbet.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2011.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  // 3BR
  { id: 'sarbet-apt-3br-134', projectName: 'City Plus', title: '3BR Apartment — 134 m²', price: 11_200_000, priceMax: 12_000_000, city: 'Addis Ababa', firstSpecificPlace: 'Sarbet', secondSpecificPlace: 'City Plus', meterSquare: 134, bedrooms: 3, bathrooms: 2, type: 'apartment', description: '3-bedroom apartment in City Plus, Sarbet.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2010.png'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'sarbet-apt-3br-151', projectName: 'City Plus', title: '3BR Apartment — 151 m²', price: 12_000_000, priceMax: 12_800_000, city: 'Addis Ababa', firstSpecificPlace: 'Sarbet', secondSpecificPlace: 'City Plus', meterSquare: 151, bedrooms: 3, bathrooms: 2, type: 'apartment', description: '3-bedroom apartment in City Plus, Sarbet.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2012.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'sarbet-apt-3br-158', projectName: 'City Plus', title: '3BR Apartment — 158 m²', price: 12_500_000, priceMax: 13_200_000, city: 'Addis Ababa', firstSpecificPlace: 'Sarbet', secondSpecificPlace: 'City Plus', meterSquare: 158, bedrooms: 3, bathrooms: 2, type: 'apartment', description: '3-bedroom apartment in City Plus, Sarbet.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2011.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'sarbet-apt-3br-162', projectName: 'City Plus', title: '3BR Apartment — 162 m²', price: 12_800_000, priceMax: 13_500_000, city: 'Addis Ababa', firstSpecificPlace: 'Sarbet', secondSpecificPlace: 'City Plus', meterSquare: 162, bedrooms: 3, bathrooms: 2, type: 'apartment', description: '3-bedroom apartment in City Plus, Sarbet.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2010.png'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'sarbet-apt-3br-168', projectName: 'City Plus', title: '3BR Apartment — 168 m²', price: 13_200_000, priceMax: 14_000_000, city: 'Addis Ababa', firstSpecificPlace: 'Sarbet', secondSpecificPlace: 'City Plus', meterSquare: 168, bedrooms: 3, bathrooms: 2, type: 'apartment', description: '3-bedroom apartment in City Plus, Sarbet.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2012.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'sarbet-apt-3br-171', projectName: 'City Plus', title: '3BR Apartment — 171 m²', price: 13_500_000, priceMax: 14_200_000, city: 'Addis Ababa', firstSpecificPlace: 'Sarbet', secondSpecificPlace: 'City Plus', meterSquare: 171, bedrooms: 3, bathrooms: 2, type: 'apartment', description: '3-bedroom apartment in City Plus, Sarbet.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2011.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'sarbet-apt-3br-175', projectName: 'City Plus', title: '3BR Apartment — 175 m²', price: 13_800_000, priceMax: 14_700_000, city: 'Addis Ababa', firstSpecificPlace: 'Sarbet', secondSpecificPlace: 'City Plus', meterSquare: 175, bedrooms: 3, bathrooms: 2, type: 'apartment', description: '3-bedroom apartment in City Plus, Sarbet.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CT%20PLUS%20IMAGE%2010.png'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
];

// ─────────────────────────────────────────────────────────────
// Bulgariya — Ajwa Pan Africa (Shops)
// ─────────────────────────────────────────────────────────────
const bulgariyaAjwaShops: Property[] = [
  {
    id: 'bulgariya-shop-gf',
    projectName: 'Ajwa Pan Africa',
    title: 'Ground Floor Shop — Ajwa Pan Africa',
    price: 5_100_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Bulgariya',
    secondSpecificPlace: 'Ajwa Pan Africa',
    meterSquare: 0,
    floor: 'Ground',
    type: 'shop',
    description: 'Ground floor commercial shop in Ajwa Pan Africa, Bulgariya. Prime location with excellent visibility.',
    features: commonShopFeatures,
    amenities: ['parking', 'security'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29%202.jpg'],
    badge: 'Hot Deal',
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 3_500_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'bulgariya-shop-1f',
    projectName: 'Ajwa Pan Africa',
    title: '1st Floor Shop — Ajwa Pan Africa',
    price: 3_360_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Bulgariya',
    secondSpecificPlace: 'Ajwa Pan Africa',
    meterSquare: 0,
    floor: '1st',
    type: 'shop',
    description: '1st floor commercial shop in Ajwa Pan Africa, Bulgariya.',
    features: commonShopFeatures,
    amenities: ['parking', 'security'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29%203.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 2_500_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'bulgariya-shop-2f',
    projectName: 'Ajwa Pan Africa',
    title: '2nd Floor Shop — Ajwa Pan Africa',
    price: 2_720_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Bulgariya',
    secondSpecificPlace: 'Ajwa Pan Africa',
    meterSquare: 0,
    floor: '2nd',
    type: 'shop',
    description: '2nd floor commercial shop in Ajwa Pan Africa, Bulgariya.',
    features: commonShopFeatures,
    amenities: ['parking', 'security'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 2_000_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'bulgariya-shop-3f',
    projectName: 'Ajwa Pan Africa',
    title: '3rd Floor Shop — Ajwa Pan Africa',
    price: 2_480_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Bulgariya',
    secondSpecificPlace: 'Ajwa Pan Africa',
    meterSquare: 0,
    floor: '3rd',
    type: 'shop',
    description: '3rd floor commercial shop in Ajwa Pan Africa, Bulgariya.',
    features: commonShopFeatures,
    amenities: ['parking', 'security'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29%202.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 1_300_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'bulgariya-shop-4f',
    projectName: 'Ajwa Pan Africa',
    title: '4th Floor Shop — Ajwa Pan Africa',
    price: 2_470_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Bulgariya',
    secondSpecificPlace: 'Ajwa Pan Africa',
    meterSquare: 0,
    floor: '4th',
    type: 'shop',
    description: '4th floor commercial shop in Ajwa Pan Africa, Bulgariya.',
    features: commonShopFeatures,
    amenities: ['parking', 'security'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29%203.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 900_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'bulgariya-shop-5f',
    projectName: 'Ajwa Pan Africa',
    title: '5th Floor Shop — Ajwa Pan Africa',
    price: 1_820_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Bulgariya',
    secondSpecificPlace: 'Ajwa Pan Africa',
    meterSquare: 0,
    floor: '5th',
    type: 'shop',
    description: '5th floor commercial shop in Ajwa Pan Africa, Bulgariya.',
    features: commonShopFeatures,
    amenities: ['parking', 'security'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 900_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'bulgariya-shop-5f-xl',
    projectName: 'Ajwa Pan Africa',
    title: '5th Floor Large Shop — Ajwa Pan Africa',
    price: 135_200_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Bulgariya',
    secondSpecificPlace: 'Ajwa Pan Africa',
    meterSquare: 646,
    floor: '5th',
    type: 'shop',
    description: 'Large commercial shop space (646 m² net area) on the 5th floor of Ajwa Pan Africa, Bulgariya.',
    features: [...commonShopFeatures, 'Large open floor plan'],
    amenities: ['parking', 'security'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29%202.jpg'],
    badge: 'Exclusive',
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 28_080_000,
    deliveryStatus: 'under_construction',
  },
];

// ─────────────────────────────────────────────────────────────
// Bulgariya — Ajwa Pan Africa (Apartments)
// Under 10M: 68,72,81,87,90,101,121 m² → 5,474,000 – 9,740,500
// Above 10M: 137,142 m² → 11,028,500 – 11,431,000
// ─────────────────────────────────────────────────────────────
const bulgariyaAjwaApartments: Property[] = [
  // 1BR
  { id: 'bulgariya-apt-1br-68', projectName: 'Ajwa Pan Africa', title: '1BR Apartment — 68 m²', price: 5_474_000, priceMax: 5_800_000, city: 'Addis Ababa', firstSpecificPlace: 'Bulgariya', secondSpecificPlace: 'Ajwa Pan Africa', meterSquare: 68, bedrooms: 1, bathrooms: 1, type: 'apartment', description: '1-bedroom apartment in Ajwa Pan Africa, Bulgariya.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29%203.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'bulgariya-apt-1br-72', projectName: 'Ajwa Pan Africa', title: '1BR Apartment — 72 m²', price: 5_800_000, priceMax: 6_200_000, city: 'Addis Ababa', firstSpecificPlace: 'Bulgariya', secondSpecificPlace: 'Ajwa Pan Africa', meterSquare: 72, bedrooms: 1, bathrooms: 1, type: 'apartment', description: '1-bedroom apartment in Ajwa Pan Africa, Bulgariya.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  // 2BR
  { id: 'bulgariya-apt-2br-81', projectName: 'Ajwa Pan Africa', title: '2BR Apartment — 81 m²', price: 6_500_000, priceMax: 7_000_000, city: 'Addis Ababa', firstSpecificPlace: 'Bulgariya', secondSpecificPlace: 'Ajwa Pan Africa', meterSquare: 81, bedrooms: 2, bathrooms: 1, type: 'apartment', description: '2-bedroom apartment in Ajwa Pan Africa, Bulgariya.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29%202.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'bulgariya-apt-2br-87', projectName: 'Ajwa Pan Africa', title: '2BR Apartment — 87 m²', price: 7_000_000, priceMax: 7_500_000, city: 'Addis Ababa', firstSpecificPlace: 'Bulgariya', secondSpecificPlace: 'Ajwa Pan Africa', meterSquare: 87, bedrooms: 2, bathrooms: 1, type: 'apartment', description: '2-bedroom apartment in Ajwa Pan Africa, Bulgariya.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29%203.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'bulgariya-apt-2br-90', projectName: 'Ajwa Pan Africa', title: '2BR Apartment — 90 m²', price: 7_500_000, priceMax: 8_000_000, city: 'Addis Ababa', firstSpecificPlace: 'Bulgariya', secondSpecificPlace: 'Ajwa Pan Africa', meterSquare: 90, bedrooms: 2, bathrooms: 1, type: 'apartment', description: '2-bedroom apartment in Ajwa Pan Africa, Bulgariya.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'bulgariya-apt-2br-101', projectName: 'Ajwa Pan Africa', title: '2BR Apartment — 101 m²', price: 8_200_000, priceMax: 8_800_000, city: 'Addis Ababa', firstSpecificPlace: 'Bulgariya', secondSpecificPlace: 'Ajwa Pan Africa', meterSquare: 101, bedrooms: 2, bathrooms: 1, type: 'apartment', description: '2-bedroom apartment in Ajwa Pan Africa, Bulgariya.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29%202.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  // 3BR
  { id: 'bulgariya-apt-3br-121', projectName: 'Ajwa Pan Africa', title: '3BR Apartment — 121 m²', price: 8_900_000, priceMax: 9_740_500, city: 'Addis Ababa', firstSpecificPlace: 'Bulgariya', secondSpecificPlace: 'Ajwa Pan Africa', meterSquare: 121, bedrooms: 3, bathrooms: 2, type: 'apartment', description: '3-bedroom apartment in Ajwa Pan Africa, Bulgariya.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29%203.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'bulgariya-apt-3br-137', projectName: 'Ajwa Pan Africa', title: '3BR Apartment — 137 m²', price: 11_028_500, priceMax: 11_200_000, city: 'Addis Ababa', firstSpecificPlace: 'Bulgariya', secondSpecificPlace: 'Ajwa Pan Africa', meterSquare: 137, bedrooms: 3, bathrooms: 2, type: 'apartment', description: '3-bedroom apartment in Ajwa Pan Africa, Bulgariya.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
  { id: 'bulgariya-apt-3br-142', projectName: 'Ajwa Pan Africa', title: '3BR Apartment — 142 m²', price: 11_200_000, priceMax: 11_431_000, city: 'Addis Ababa', firstSpecificPlace: 'Bulgariya', secondSpecificPlace: 'Ajwa Pan Africa', meterSquare: 142, bedrooms: 3, bathrooms: 2, type: 'apartment', description: '3-bedroom apartment in Ajwa Pan Africa, Bulgariya.', features: commonAptFeatures, amenities: ['parking'], images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29%202.jpg'], badge: null, listingType: 'buy', paymentPlans: commonPaymentPlans, discountTiers: sarbetBulgariyaDiscountTiers, advancePayment: 0, deliveryStatus: 'under_construction' },
];

// ─────────────────────────────────────────────────────────────
// Bulgariya — Ajwa Pan Africa (Offices)
// 100% payment => 10% discount
// ─────────────────────────────────────────────────────────────
const officeData = [
  { area: 20, total: 3_510_000, discounted: 3_159_000 },
  { area: 22, total: 3_900_000, discounted: 3_510_000 },
  { area: 26, total: 4_550_000, discounted: 4_095_000 },
  { area: 30, total: 5_330_000, discounted: 4_797_000 },
  { area: 34, total: 5_980_000, discounted: 5_382_000 },
  { area: 35, total: 6_240_000, discounted: 5_616_000 },
  { area: 38, total: 6_760_000, discounted: 6_084_000 },
  { area: 40, total: 7_020_000, discounted: 6_318_000 },
  { area: 43, total: 7_540_000, discounted: 6_786_000 },
  { area: 47, total: 8_320_000, discounted: 7_488_000 },
  { area: 50, total: 8_850_000, discounted: 7_956_000 },
  { area: 59, total: 10_400_000, discounted: 9_360_000 },
];

const bulgariyaAjwaOffices: Property[] = officeData.map((o, i) => ({
  id: `bulgariya-office-${o.area}m`,
  projectName: 'Ajwa Pan Africa',
  title: `Office Space — ${o.area} m²`,
  price: o.discounted,
  originalPrice: o.total,
  city: 'Addis Ababa',
  firstSpecificPlace: 'Bulgariya',
  secondSpecificPlace: 'Ajwa Pan Africa',
  meterSquare: o.area,
  type: 'office',
  description: `Professional office space (${o.area} m²) in Ajwa Pan Africa, Bulgariya. 10% discount available for 100% payment.`,
  features: ['Prime business location', 'Modern building', 'Secure access', 'Parking'],
  amenities: ['parking', 'security'],
  images: [
    'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29%202.jpg',
    'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29%203.jpg',
    'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Bulgariya%20%28Ajwa%20apt%29.jpg'
  ],
  badge: i === officeData.length - 1 ? 'Just Listed' : null,
  listingType: 'buy',
  paymentPlans: [
    { code: '100%', downPaymentPercent: 100, balancePercent: 0, description: '100% payment — 10% discount', discountPercent: 10 },
    ...commonPaymentPlans,
  ],
  discountTiers: officeDiscountTiers,
  advancePayment: 0,
  deliveryStatus: 'under_construction',
}));

// ─────────────────────────────────────────────────────────────
// Piassa — Ewket / Adwa00 (Shops)
// ─────────────────────────────────────────────────────────────
const piassaEwketShops: Property[] = [
  {
    id: 'piassa-ewket-2f',
    projectName: 'Ewket / Adwa00',
    title: '2nd Floor Shop — Ewket / Adwa00',
    price: 10_000_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Piassa',
    secondSpecificPlace: 'Ewket / Adwa00',
    meterSquare: 0,
    floor: '2nd',
    type: 'shop',
    description: '2nd floor commercial shop in Ewket / Adwa00, Piassa.',
    features: commonShopFeatures,
    amenities: ['parking'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Piassa%20%28Ewket%20%20Adwa00%29.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 6_000_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'piassa-ewket-3f',
    projectName: 'Ewket / Adwa00',
    title: '3rd Floor Shop — Ewket / Adwa00',
    price: 9_000_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Piassa',
    secondSpecificPlace: 'Ewket / Adwa00',
    meterSquare: 0,
    floor: '3rd',
    type: 'shop',
    description: '3rd floor commercial shop in Ewket / Adwa00, Piassa.',
    features: commonShopFeatures,
    amenities: ['parking'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Piassa%20%28Ewket%20%20Adwa00%29.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 5_000_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'piassa-ewket-4f',
    projectName: 'Ewket / Adwa00',
    title: '4th Floor Shop — Ewket / Adwa00',
    price: 8_000_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Piassa',
    secondSpecificPlace: 'Ewket / Adwa00',
    meterSquare: 0,
    floor: '4th',
    type: 'shop',
    description: '4th floor commercial shop in Ewket / Adwa00, Piassa.',
    features: commonShopFeatures,
    amenities: ['parking'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Piassa%20%28Ewket%20%20Adwa00%29.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 4_000_000,
    deliveryStatus: 'under_construction',
  },
];

// ─────────────────────────────────────────────────────────────
// Piassa — Empire / Gold Mall (Shops)
// ─────────────────────────────────────────────────────────────
const piassaEmpireShops: Property[] = [
  {
    id: 'piassa-empire-sb-front',
    projectName: 'Empire / Gold Mall',
    title: 'Semi-Basement Front Shop — Empire / Gold Mall',
    price: 11_000_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Piassa',
    secondSpecificPlace: 'Empire / Gold Mall',
    meterSquare: 0,
    floor: 'Semi-Basement',
    type: 'shop',
    description: 'Semi-basement front-side commercial shop in Empire / Gold Mall, Piassa.',
    features: commonShopFeatures,
    amenities: ['parking'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Piassa%20%28Empire%20Gold%20mall%29%202.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 0,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'piassa-empire-sb-inside',
    projectName: 'Empire / Gold Mall',
    title: 'Semi-Basement Inside Shop — Empire / Gold Mall',
    price: 8_000_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Piassa',
    secondSpecificPlace: 'Empire / Gold Mall',
    meterSquare: 0,
    floor: 'Semi-Basement',
    type: 'shop',
    description: 'Semi-basement inside commercial shop in Empire / Gold Mall, Piassa.',
    features: commonShopFeatures,
    amenities: ['parking'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Piassa%20%28Empire%20Gold%20mall%29%204.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 0,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'piassa-empire-sb-back',
    projectName: 'Empire / Gold Mall',
    title: 'Semi-Basement Back Shop — Empire / Gold Mall',
    price: 6_300_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Piassa',
    secondSpecificPlace: 'Empire / Gold Mall',
    meterSquare: 0,
    floor: 'Semi-Basement',
    type: 'shop',
    description: 'Semi-basement back-side commercial shop in Empire / Gold Mall, Piassa.',
    features: commonShopFeatures,
    amenities: ['parking'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Piassa%20%28Empire%20Gold%20mall%29%203.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 0,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'piassa-empire-3f',
    projectName: 'Empire / Gold Mall',
    title: '3rd Floor Shop — Empire / Gold Mall',
    price: 5_300_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Piassa',
    secondSpecificPlace: 'Empire / Gold Mall',
    meterSquare: 0,
    floor: '3rd',
    type: 'shop',
    description: '3rd floor commercial shop in Empire / Gold Mall, Piassa.',
    features: commonShopFeatures,
    amenities: ['parking'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Piassa%20%28Empire%20Gold%20mall%29.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 1_300_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'piassa-empire-4f',
    projectName: 'Empire / Gold Mall',
    title: '4th Floor Shop — Empire / Gold Mall',
    price: 4_800_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Piassa',
    secondSpecificPlace: 'Empire / Gold Mall',
    meterSquare: 0,
    floor: '4th',
    type: 'shop',
    description: '4th floor commercial shop in Empire / Gold Mall, Piassa.',
    features: commonShopFeatures,
    amenities: ['parking'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Piassa%20%28Empire%20Gold%20mall%29%202.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 1_400_000,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'piassa-empire-5f',
    projectName: 'Empire / Gold Mall',
    title: '5th Floor Shop — Empire / Gold Mall',
    price: 4_800_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Piassa',
    secondSpecificPlace: 'Empire / Gold Mall',
    meterSquare: 0,
    floor: '5th',
    type: 'shop',
    description: '5th floor commercial shop in Empire / Gold Mall, Piassa.',
    features: commonShopFeatures,
    amenities: ['parking'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Piassa%20%28Empire%20Gold%20mall%29%204.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: commonPaymentPlans,
    discountTiers: shopDiscountTiers,
    advancePayment: 1_400_000,
    deliveryStatus: 'under_construction',
  },
];

// ─────────────────────────────────────────────────────────────
// Megenagna — Seken Diaspora (Apartments)
// Under 10M: 60-123 m² → 4,680,000 – 9,594,000
// Above 10M: 130-145 m² → 10,140,000 – 11,310,000
// Payment: 20/80, 40/60, 65/35
// Discount: 30-49% => 15%, 50-69% => 20%, 70% => 30%
// ─────────────────────────────────────────────────────────────
const megenagnaSizesUnder10M = [
  { area: 60, beds: 1, baths: 1 },
  { area: 69, beds: 1, baths: 1 },
  { area: 71, beds: 1, baths: 1 },
  { area: 90, beds: 2, baths: 1 },
  { area: 96, beds: 2, baths: 1 },
  { area: 99, beds: 2, baths: 1 },
  { area: 100, beds: 2, baths: 1 },
  { area: 103, beds: 2, baths: 1 },
  { area: 105, beds: 2, baths: 1 },
  { area: 112, beds: 3, baths: 2 },
  { area: 118, beds: 3, baths: 2 },
  { area: 120, beds: 3, baths: 2 },
  { area: 121, beds: 3, baths: 2 },
  { area: 123, beds: 3, baths: 2 },
];

const megenagnaSizesAbove10M = [
  { area: 130, beds: 3, baths: 2 },
  { area: 133, beds: 3, baths: 2 },
  { area: 134, beds: 3, baths: 2 },
  { area: 142, beds: 3, baths: 2 },
  { area: 145, beds: 3, baths: 2 },
];

function interpolatePrice(index: number, total: number, minPrice: number, maxPrice: number): number {
  if (total === 1) return minPrice;
  return Math.round(minPrice + ((maxPrice - minPrice) * index) / (total - 1));
}

const megenagnaApartments: Property[] = [
  ...megenagnaSizesUnder10M.map((s, i) => {
    const p = interpolatePrice(i, megenagnaSizesUnder10M.length, 4_680_000, 9_594_000);
    return {
      id: `megenagna-apt-${s.area}m`,
      projectName: 'Seken Diaspora',
      title: `${s.beds}BR Apartment — ${s.area} m²`,
      price: p,
      priceMax: Math.round(p * 1.05),
      city: 'Addis Ababa',
      firstSpecificPlace: 'Megenagna',
      secondSpecificPlace: 'Seken Diaspora',
      meterSquare: s.area,
      bedrooms: s.beds,
      bathrooms: s.baths,
      type: 'apartment',
      description: `${s.beds}-bedroom apartment (${s.area} m²) in Seken Diaspora, Megenagna.`,
      features: commonAptFeatures,
      amenities: ['parking'],
      images: [
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CHAKA%20SEKEN%20DIASPORA%20005.jpg',
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CHAKA%20SEKEN%20DIASPORA%20002.jpg',
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CHAKA%20SEKEN%20DIASPORA%20004.jpg',
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CHAKA%20SEKEN%20DIASPORA%20003.jpg'
      ],
      badge: null,
      listingType: 'buy',
      paymentPlans: commonPaymentPlans,
      discountTiers: megenagnaAwareDiscountTiers,
      advancePayment: 0,
      deliveryStatus: 'under_construction',
    } as Property;
  }),
  ...megenagnaSizesAbove10M.map((s, i) => {
    const p = interpolatePrice(i, megenagnaSizesAbove10M.length, 10_140_000, 11_310_000);
    return {
      id: `megenagna-apt-${s.area}m`,
      projectName: 'Seken Diaspora',
      title: `${s.beds}BR Apartment — ${s.area} m²`,
      price: p,
      priceMax: Math.round(p * 1.03),
      city: 'Addis Ababa',
      firstSpecificPlace: 'Megenagna',
      secondSpecificPlace: 'Seken Diaspora',
      meterSquare: s.area,
      bedrooms: s.beds,
      bathrooms: s.baths,
      type: 'apartment',
      description: `${s.beds}-bedroom apartment (${s.area} m²) in Seken Diaspora, Megenagna.`,
      features: commonAptFeatures,
      amenities: ['parking'],
      images: [
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CHAKA%20SEKEN%20DIASPORA%20005.jpg',
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CHAKA%20SEKEN%20DIASPORA%20002.jpg',
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CHAKA%20SEKEN%20DIASPORA%20004.jpg',
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/CHAKA%20SEKEN%20DIASPORA%20003.jpg'
      ],
      badge: null,
      listingType: 'buy',
      paymentPlans: commonPaymentPlans,
      discountTiers: megenagnaAwareDiscountTiers,
      advancePayment: 0,
      deliveryStatus: 'under_construction',
    } as Property;
  }),
];

// ─────────────────────────────────────────────────────────────
// Ayat 49 (Apartments)
// 146 m², 180 m² — both 3BR
// Down payment 50%, 100% => 15% discount
// ─────────────────────────────────────────────────────────────
const ayat49Apartments: Property[] = [
  {
    id: 'ayat49-apt-146',
    projectName: 'Ayat 49',
    title: '3BR Apartment — 146 m²',
    price: 12_000_000,
    priceMax: 14_000_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Ayat',
    secondSpecificPlace: 'Ayat 49',
    meterSquare: 146,
    bedrooms: 3,
    bathrooms: 2,
    type: 'apartment',
    description: '3-bedroom apartment (146 m²) in Ayat 49. Down payment 50%.',
    features: commonAptFeatures,
    amenities: ['parking'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/ayat%2049%201.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: [
      { code: '50/50', downPaymentPercent: 50, balancePercent: 50, description: '50% down, 50% on completion' },
      { code: '100%', downPaymentPercent: 100, balancePercent: 0, description: '100% payment — 15% discount', discountPercent: 15 },
    ],
    discountTiers: [
      { thresholdPercent: 100, discountPercent: 15, label: '100% payment' },
    ],
    advancePayment: 0,
    deliveryStatus: 'under_construction',
  },
  {
    id: 'ayat49-apt-180',
    projectName: 'Ayat 49',
    title: '3BR Apartment — 180 m²',
    price: 15_000_000,
    priceMax: 17_000_000,
    city: 'Addis Ababa',
    firstSpecificPlace: 'Ayat',
    secondSpecificPlace: 'Ayat 49',
    meterSquare: 180,
    bedrooms: 3,
    bathrooms: 2,
    type: 'apartment',
    description: '3-bedroom apartment (180 m²) in Ayat 49. Down payment 50%.',
    features: commonAptFeatures,
    amenities: ['parking'],
    images: ['https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/ayat%2049%201.jpg'],
    badge: null,
    listingType: 'buy',
    paymentPlans: [
      { code: '50/50', downPaymentPercent: 50, balancePercent: 50, description: '50% down, 50% on completion' },
      { code: '100%', downPaymentPercent: 100, balancePercent: 0, description: '100% payment — 15% discount', discountPercent: 15 },
    ],
    discountTiers: [
      { thresholdPercent: 100, discountPercent: 15, label: '100% payment' },
    ],
    advancePayment: 0,
    deliveryStatus: 'under_construction',
  },
];

// ─────────────────────────────────────────────────────────────
// Aware — Sumeya (Apartments)
// 1BR: 80 m²
// 3BR: 121,131,135,140,142,145,146,150,157 m²
// Under 10M: 80,121,131 m² → 5,992,000 – 9,811,900
// Above 10M: 135-157 m² → 10,111,500 – 11,759,300
// Discount: 30-49% => 15%, 50-69% => 20%, 70% => 30%
// ─────────────────────────────────────────────────────────────
const awareSizesUnder10M = [
  { area: 80, beds: 1, baths: 1 },
  { area: 121, beds: 3, baths: 2 },
  { area: 131, beds: 3, baths: 2 },
];

const awareSizesAbove10M = [
  { area: 135, beds: 3, baths: 2 },
  { area: 140, beds: 3, baths: 2 },
  { area: 142, beds: 3, baths: 2 },
  { area: 145, beds: 3, baths: 2 },
  { area: 146, beds: 3, baths: 2 },
  { area: 150, beds: 3, baths: 2 },
  { area: 157, beds: 3, baths: 2 },
];

const awareApartments: Property[] = [
  ...awareSizesUnder10M.map((s, i) => {
    const p = interpolatePrice(i, awareSizesUnder10M.length, 5_992_000, 9_811_900);
    return {
      id: `aware-apt-${s.area}m`,
      projectName: 'Sumeya',
      title: `${s.beds}BR Apartment — ${s.area} m²`,
      price: p,
      priceMax: Math.round(p * 1.05),
      city: 'Addis Ababa',
      firstSpecificPlace: 'Aware',
      secondSpecificPlace: 'Sumeya',
      meterSquare: s.area,
      bedrooms: s.beds,
      bathrooms: s.baths,
      type: 'apartment',
      description: `${s.beds}-bedroom apartment (${s.area} m²) in Sumeya, Aware.`,
      features: commonAptFeatures,
      amenities: ['parking'],
      images: [
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Aware%28sumeya%20apt%29%201.jpg',
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Aware%28sumeya%20apt%29%203.jpg',
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Aware%28sumeya%20apt%29%202.jpg'
      ],
      badge: null,
      listingType: 'buy',
      paymentPlans: commonPaymentPlans,
      discountTiers: megenagnaAwareDiscountTiers,
      advancePayment: 0,
      deliveryStatus: 'under_construction',
    } as Property;
  }),
  ...awareSizesAbove10M.map((s, i) => {
    const p = interpolatePrice(i, awareSizesAbove10M.length, 10_111_500, 11_759_300);
    return {
      id: `aware-apt-${s.area}m`,
      projectName: 'Sumeya',
      title: `${s.beds}BR Apartment — ${s.area} m²`,
      price: p,
      priceMax: Math.round(p * 1.03),
      city: 'Addis Ababa',
      firstSpecificPlace: 'Aware',
      secondSpecificPlace: 'Sumeya',
      meterSquare: s.area,
      bedrooms: s.beds,
      bathrooms: s.baths,
      type: 'apartment',
      description: `${s.beds}-bedroom apartment (${s.area} m²) in Sumeya, Aware.`,
      features: commonAptFeatures,
      amenities: ['parking'],
      images: [
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Aware%28sumeya%20apt%29%201.jpg',
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Aware%28sumeya%20apt%29%203.jpg',
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20New%20Temer%20Properties/Aware%28sumeya%20apt%29%202.jpg'
      ],
      badge: null,
      listingType: 'buy',
      paymentPlans: commonPaymentPlans,
      discountTiers: megenagnaAwareDiscountTiers,
      advancePayment: 0,
      deliveryStatus: 'under_construction',
    } as Property;
  }),
];

export const deliveredProperties: Property[] = [
  {
    id: "maw-ayat",
    projectName: "MAW",
    title: "B+G+11 Apartment Building",
    price: 0,
    city: "Addis Ababa",
    firstSpecificPlace: "Ayat",
    secondSpecificPlace: "MAW",
    meterSquare: 822,
    type: "Delivered",
    description: "B+G+11 Apartment Building located in Ayat.",
    features: [],
    amenities: [],
    images: [
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20Delivered/Ayat%20MAW.jpg"
    ],
    listingType: "buy",
    paymentPlans: [],
    discountTiers: [],
    deliveryStatus: "ready"
  },
  {
    id: "atg-trading-atena-tera",
    projectName: "ATG Trading",
    title: "2B+G+5 Mixed Use Apartment",
    price: 0,
    city: "Addis Ababa",
    firstSpecificPlace: "Atena Tera",
    secondSpecificPlace: "ATG Trading",
    meterSquare: 603,
    type: "Delivered",
    description: "2B+G+5 Mixed Use Apartment located in Atena Tera.",
    features: [],
    amenities: [],
    images: [
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20Delivered/Atena%20tera%20Atg%20Trading.jpg"
    ],
    listingType: "buy",
    paymentPlans: [],
    discountTiers: [],
    deliveryStatus: "ready"
  },
  {
    id: "sahil-lebu",
    projectName: "Sahil",
    title: "2B+G+9 Apartment Building",
    price: 0,
    city: "Addis Ababa",
    firstSpecificPlace: "Lebu",
    secondSpecificPlace: "Sahil",
    meterSquare: 961,
    type: "Delivered",
    description: "2B+G+9 Apartment building located in Lebu.",
    features: [],
    amenities: [],
    images: [
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20Delivered/Lebu%20Sahil.jpg"
    ],
    listingType: "buy",
    paymentPlans: [],
    discountTiers: [],
    deliveryStatus: "ready"
  },
  {
    id: "mohammed-s-lafto",
    projectName: "Mohammed.S",
    title: "2B+G+6 Apartment",
    price: 0,
    city: "Addis Ababa",
    firstSpecificPlace: "Lafto",
    secondSpecificPlace: "Mohammed.S",
    meterSquare: 750,
    type: "Delivered",
    description: "2B+G+6 Apartment located in Lafto.",
    features: [],
    amenities: [],
    images: [
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20Delivered/Lafto%20Mohammeds.jpg"
    ],
    listingType: "buy",
    paymentPlans: [],
    discountTiers: [],
    deliveryStatus: "ready"
  },
  {
    id: "2ma-lebu",
    projectName: "2MA",
    title: "Apartment Building",
    price: 0,
    city: "Addis Ababa",
    firstSpecificPlace: "Lebu",
    secondSpecificPlace: "2MA",
    meterSquare: 1080,
    type: "Delivered",
    description: "Apartment building located in Lebu.",
    features: [],
    amenities: [],
    images: [
      "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Biya%20Delivered/Lebu%202MA.jpg"
    ],
    listingType: "buy",
    paymentPlans: [],
    discountTiers: [],
    deliveryStatus: "ready"
  }
];

// ─────────────────────────────────────────────────────────────
// Export combined dataset
// ─────────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────
// Property lookup helper
// ─────────────────────────────────────────────────────────────
export function getProperty(id: string): Property | undefined {
  return PROPERTIES.find((p) => p.id === id);
}


export const PROPERTIES: Property[] = [
  ...deliveredProperties,
  ...sarbetCityPlusShops,
  ...sarbetCityPlusApartments,
  ...bulgariyaAjwaShops,
  ...bulgariyaAjwaApartments,
  ...bulgariyaAjwaOffices,
  ...piassaEwketShops,
  ...piassaEmpireShops,
  ...megenagnaApartments,
  ...ayat49Apartments,
  ...awareApartments,
];

// Quick sanity check
console.log(`Total properties loaded: ${PROPERTIES.length}`);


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

  ],
};
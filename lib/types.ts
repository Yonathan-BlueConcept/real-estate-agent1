export type PropertyType = 'apartment' | 'shop' | 'office' | "Delivered";
export type ListingType = 'buy';

export interface PaymentPlan {
  code: string;              // e.g. "20/80", "40/60", "65/35", "100%"
  downPaymentPercent: number;
  balancePercent: number;
  description: string;
  discountPercent?: number;
}

export interface DiscountTier {
  thresholdPercent: number;  // e.g. 30, 50, 70, 100
  discountPercent: number;   // e.g. 10, 15, 20, 30
  label: string;             // e.g. "30%-49% payment"
}

export interface Property {
  id: string;
  projectName: string;       // "City Plus", "Ajwa Pan Africa", "Seken Diaspora"
  title: string;

  // Pricing (supports both fixed & range)
  price: number;             // Entry/display price (min or exact)
  priceMax?: number;         // For "starts from" / range listings
  originalPrice?: number;    // Before any discount

  city: string;
  firstSpecificPlace: string;   // Area / sub-city: "Sarbet", "Bulgariya", "Piassa"
  secondSpecificPlace: string;  // Project name or landmark

  meterSquare: number;       // Changed from string → number
  floor?: string;            // "Ground", "1st", "2nd", "3rd", "4th", "5th", "Semi-Basement"

  bedrooms?: number;
  bathrooms?: number;

  type: PropertyType;
  description: string;
  addedPaymentPlanTerms?: string[];
  features: string[];
  amenities: string[];
  images: string[];
  badge?: 'Exclusive' | 'Hot Deal' | 'Just Listed' | null;
  listingType: ListingType;

  // Ethiopian market extensions
  paymentPlans: PaymentPlan[];
  discountTiers: DiscountTier[];
  advancePayment?: number;
  deliveryStatus: 'under_construction' | 'near_completion' | 'ready';

  // For shops / offices with multiple floor options
  floorOptions?: string[];

  // For apartments with size variants per bedroom count
  areaOptions?: number[];
}

export type LifeStage = 'alone' | 'family' | 'wfh' | 'couples';

export type NonNegotiable =
  | 'balcony'
  | 'spacious_kitchen'
  | 'multi_bedroom'
  | 'multi_bathroom';

export interface FilterState {
  minPrice: number;
  maxPrice: number;
  propertyType: string;
  beds: string;
  baths: string;
  amenities: string[];

  // NEW — for your agent's raw data
  floor: string;            // "Any" | "Ground" | "1st" | "2nd" | ...
  paymentPlan: string;      // "Any" | "20/80" | "40/60" | "65/35" | "full"
  maxAdvance: number;       // Filter by down-payment budget
  projectName: string;      // Search within specific project
}

export const DEFAULT_FILTERS: FilterState = {
  minPrice: 0,
  maxPrice: Number.MAX_SAFE_INTEGER,
  propertyType: 'All',
  beds: 'Any',
  baths: 'Any',
  amenities: [],
  floor: 'Any',
  paymentPlan: 'Any',
  maxAdvance: Number.MAX_SAFE_INTEGER,
  projectName: '',
};

export interface SearchState {
  lifeStage: LifeStage | null;
  propertyTypes: string[];
  maxPrice: number;
  city: string;
  nonNegotiables: NonNegotiable[];
  lastSearchTimestamp?: number;
}

export interface MatchedProperty {
  property: Property;
  score: number; // 0 - 100
  matchReasons: string[];
}

export interface QuizAnswers {
  goal?: string;
  budget?: string;
  style?: string;
  amenities: string[];
}
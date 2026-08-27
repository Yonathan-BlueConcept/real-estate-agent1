export type ListingType = 'buy';

export interface Property {
  id: string;
  title: string;
  price: number;
  city: string;
  firstSpecificPlace: string;
  secondSpecificPlace: string;
  meterSquare: string;
  balconies: number;
  kitchen: number;
  beds: number;
  baths: number;
  type: string;
  description: string;
  features: string[];
  amenities: string[];
  images: string[];
  badge?: 'Exclusive' | 'Hot Deal' | 'Just Listed' | null;
  listingType: ListingType;
}

export type LifeStage = 'alone' | 'family' | 'wfh' | 'couples';

export type NonNegotiable =
  | 'balcony'
  | 'spacious_kitchen'
  | 'multi_bedroom'
  | 'multi_bathroom';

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


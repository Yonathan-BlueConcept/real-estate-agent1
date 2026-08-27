export type ListingType = 'buy' | 'rent';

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

export interface QuizAnswers {
  goal?: string;
  budget?: string;
  style?: string;
  amenities: string[];
}


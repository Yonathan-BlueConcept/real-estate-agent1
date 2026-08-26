export type ListingType = 'buy' | 'rent';

export interface Property {
  id: string;
  title: string;
  price: number;
  rentPrice?: number;
  address: string;
  city: string;
  neighborhood: string;
  beds: number;
  baths: number;
  sqft: number;
  lotSize?: string;
  type: string;
  yearBuilt: number;
  hoaFee?: number;
  lat: number;
  lng: number;
  description: string;
  features: string[];
  amenities: string[];
  images: string[];
  virtualTourUrl?: string;
  badge?: 'Exclusive' | 'Hot Deal' | 'Just Listed' | null;
  listingType: ListingType;
  nearby?: { name: string; type: string; distance: string }[];
}

export interface QuizAnswers {
  goal?: string;
  budget?: string;
  style?: string;
  amenities: string[];
}

export interface BookingState {
  tourType: 'in-person' | 'video' | null;
  date: string | null;
  time: string | null;
  name: string;
  phone: string;
  propertyId?: string;
}

export interface TourPackage {
  id: string;
  title: string;
  tagline: string;
  duration: string;
  badge?: string;
  idealFor: string;
  image: string;
  highlights: string[];
  vehicleOptions: string[];
  includes: string[];
  itinerarySummary: string[];
  popular?: boolean;
}

export interface Vehicle {
  id: string;
  name: string;
  subtitle: string;
  type: "Hatchback" | "Sedan" | "SUV / MUV" | "Luxury" | "Traveller";
  capacity?: string;
  luggage?: string;
  acType?: string;
  image: string;
  isRepresentativePhoto?: boolean;
  features: string[];
  recommendedFor: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  image: string;
  tag: string;
  highlights: string[];
}

export interface Destination {
  id: string;
  name: string;
  distanceFromTown: string;
  description: string;
  image: string;
  tag: string;
  bestTime: string;
  timings?: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  tripType: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: "booking" | "safety" | "sightseeing" | "tariff";
}

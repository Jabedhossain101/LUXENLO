export const LISTING_INTENTS = ['buy', 'rent'] as const;
export type ListingIntent = (typeof LISTING_INTENTS)[number];

export const PROPERTY_CATEGORIES = [
  'luxury-villas',
  'penthouses',
  'apartments',
  'waterfront-residences',
  'estates',
  'commercial-properties',
] as const;
export type PropertyCategory = (typeof PROPERTY_CATEGORIES)[number];

export const CURRENCY_CODES = ['USD', 'EUR', 'GBP', 'CHF', 'AED'] as const;
export type CurrencyCode = (typeof CURRENCY_CODES)[number];

export const PROPERTY_SORT_OPTIONS = [
  'featured',
  'price-asc',
  'price-desc',
  'newest',
  'area-desc',
] as const;
export type PropertySortOption = (typeof PROPERTY_SORT_OPTIONS)[number];

export const PROPERTY_VIEW_MODES = ['grid', 'list'] as const;
export type PropertyViewMode = (typeof PROPERTY_VIEW_MODES)[number];

export interface PropertyImage {
  src: string;
  alt: string;
  caption: string;
}

export interface PropertyFloorPlan {
  id: string;
  label: string;
  areaSqm: number;
  imageSrc: string;
  notes: string;
}

export interface PropertyRecord {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  intent: ListingIntent;
  category: PropertyCategory;
  location: string;
  city: string;
  country: string;
  regionLabel: string;
  price: number;
  currency: CurrencyCode;
  usdEquivalent: number;
  rentPeriod?: 'month' | 'year';
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  lotAreaSqm?: number;
  yearBuilt: number;
  featured: boolean;
  heroImage: PropertyImage;
  gallery: PropertyImage[];
  summary: string;
  description: string[];
  highlights: string[];
  amenities: string[];
  floorPlans: PropertyFloorPlan[];
  agentSlug: string;
  agencySlug: string;
  publishedAt: string;
  isDemo: true;
}

export interface AgencyRecord {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  headquarters: string;
  country: string;
  regions: string[];
  foundedYear: number;
  overview: string;
  philosophy: string;
  specialties: string[];
  heroImage: string;
  agentSlugs: string[];
  isDemo: true;
}

export interface AgentRecord {
  id: string;
  slug: string;
  name: string;
  roleTitle: string;
  specialization: string;
  location: string;
  languages: string[];
  email: string;
  phone: string;
  portraitImage: string;
  bio: string[];
  agencySlug: string;
  featured: boolean;
  isDemo: true;
}

export interface DestinationRecord {
  slug: string;
  name: string;
  country: string;
  subtitle: string;
  imageSrc: string;
  locationQuery: string;
  isDemo: true;
}

export interface JournalArticle {
  slug: string;
  title: string;
  category: 'Market Insights' | 'Architecture' | 'Luxury Lifestyle';
  excerpt: string;
  readTimeMinutes: number;
  publishedAt: string;
  authorName: string;
  authorRole: string;
  coverImage: string;
  body: string[];
  isDemo: true;
}

export interface TestimonialRecord {
  id: string;
  quote: string;
  attribution: string;
  context: string;
  isDemo: true;
}

export interface PropertySearchFilters {
  intent?: ListingIntent;
  q?: string;
  location?: string;
  category?: PropertyCategory;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  sort: PropertySortOption;
  page: number;
  limit: number;
  view: PropertyViewMode;
}

export interface PropertySearchResult {
  items: PropertyRecord[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  appliedFilters: PropertySearchFilters;
}

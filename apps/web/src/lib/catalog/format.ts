import type {
  CurrencyCode,
  ListingIntent,
  PropertyCategory,
  PropertySearchFilters,
} from '@luxenlo/types';

export const CATEGORY_LABELS: Record<PropertyCategory, string> = {
  'luxury-villas': 'Luxury Villas',
  penthouses: 'Penthouses',
  apartments: 'Apartments',
  'waterfront-residences': 'Waterfront Residences',
  estates: 'Estates',
  'commercial-properties': 'Commercial Properties',
};

export const CATEGORY_DESCRIPTIONS: Record<PropertyCategory, string> = {
  'luxury-villas':
    'Private architectural pavilions framed by coastal horizons, gardens, and reflection pools.',
  penthouses:
    'Skyline sanctuaries offering private lift access, wrap-around terraces, and dual exposures.',
  apartments:
    'Grand historic salons and contemporary lateral residences in prime metropolitan districts.',
  'waterfront-residences':
    'Direct shoreline and harbourfront estates engineered for effortless sea-level living.',
  estates:
    'Expansive countryside domains and alpine retreats defined by acreage, heritage, and privacy.',
  'commercial-properties':
    'Institutional-grade flagship buildings and heritage mixed-use addresses in global capitals.',
};

export function formatPropertyPrice(
  price: number,
  currency: CurrencyCode,
  rentPeriod?: 'month' | 'year',
): string {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price);

  if (!rentPeriod) {
    return formatted;
  }

  return `${formatted} / ${rentPeriod}`;
}

export function formatAreaSqm(areaSqm: number): string {
  const formattedSqm = new Intl.NumberFormat('en-US').format(areaSqm);
  const sqft = Math.round(areaSqm * 10.7639);
  const formattedSqft = new Intl.NumberFormat('en-US').format(sqft);
  return `${formattedSqm} m² (${formattedSqft} sq ft)`;
}

export function formatIntentLabel(intent: ListingIntent): string {
  return intent === 'buy' ? 'For Acquisition' : 'Private Lease';
}

export function buildPropertiesUrl(filters: Partial<PropertySearchFilters>): string {
  const params = new URLSearchParams();

  if (filters.intent) params.set('intent', filters.intent);
  if (filters.q) params.set('q', filters.q);
  if (filters.location) params.set('location', filters.location);
  if (filters.category) params.set('category', filters.category);
  if (filters.minPrice !== undefined) params.set('minPrice', String(filters.minPrice));
  if (filters.maxPrice !== undefined) params.set('maxPrice', String(filters.maxPrice));
  if (filters.bedrooms !== undefined) params.set('bedrooms', String(filters.bedrooms));
  if (filters.sort && filters.sort !== 'featured') params.set('sort', filters.sort);
  if (filters.view && filters.view !== 'grid') params.set('view', filters.view);
  if (filters.page && filters.page > 1) params.set('page', String(filters.page));

  const qs = params.toString();
  return qs ? `/properties?${qs}` : '/properties';
}

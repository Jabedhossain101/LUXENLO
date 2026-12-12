import type {
  AgencyRecord,
  AgentRecord,
  DestinationRecord,
  JournalArticle,
  PropertyCategory,
  PropertyRecord,
  PropertySearchFilters,
  PropertySearchResult,
  TestimonialRecord,
} from '@luxenlo/types';
import {
  DEMO_AGENCIES,
  DEMO_AGENTS,
  DEMO_DESTINATIONS,
  DEMO_FAQ_GROUPS,
  DEMO_JOURNAL_ARTICLES,
  DEMO_PRICING_TIERS,
  DEMO_PROPERTIES,
  DEMO_TESTIMONIALS,
  type FaqGroup,
  type PricingTier,
} from './demo-data';

export interface CatalogRepository {
  getProperties(filters: PropertySearchFilters): Promise<PropertySearchResult>;
  getFeaturedProperties(limit?: number): Promise<PropertyRecord[]>;
  getPropertyBySlug(slug: string): Promise<PropertyRecord | null>;
  getRelatedProperties(property: PropertyRecord, limit?: number): Promise<PropertyRecord[]>;
  getCategoryCounts(): Promise<Record<PropertyCategory, number>>;
  getLocations(): Promise<string[]>;
  getDestinations(): Promise<DestinationRecord[]>;
  getAgencies(): Promise<AgencyRecord[]>;
  getAgencyBySlug(slug: string): Promise<AgencyRecord | null>;
  getAgents(): Promise<AgentRecord[]>;
  getFeaturedAgents(limit?: number): Promise<AgentRecord[]>;
  getAgentBySlug(slug: string): Promise<AgentRecord | null>;
  getPropertiesByAgent(agentSlug: string): Promise<PropertyRecord[]>;
  getPropertiesByAgency(agencySlug: string): Promise<PropertyRecord[]>;
  getJournalArticles(category?: JournalArticle['category']): Promise<JournalArticle[]>;
  getJournalArticleBySlug(slug: string): Promise<JournalArticle | null>;
  getTestimonials(): Promise<TestimonialRecord[]>;
  getPricingTiers(): Promise<PricingTier[]>;
  getFaqGroups(): Promise<FaqGroup[]>;
}

function matchesSearch(property: PropertyRecord, filters: PropertySearchFilters): boolean {
  if (filters.intent && property.intent !== filters.intent) {
    return false;
  }

  if (filters.category && property.category !== filters.category) {
    return false;
  }

  if (filters.location) {
    const loc = filters.location.toLowerCase();
    const haystack =
      `${property.location} ${property.city} ${property.country} ${property.regionLabel}`.toLowerCase();
    if (!haystack.includes(loc)) {
      return false;
    }
  }

  if (filters.bedrooms !== undefined && property.bedrooms < filters.bedrooms) {
    return false;
  }

  if (filters.minPrice !== undefined && property.usdEquivalent < filters.minPrice) {
    return false;
  }

  if (filters.maxPrice !== undefined && property.usdEquivalent > filters.maxPrice) {
    return false;
  }

  if (filters.q) {
    const query = filters.q.toLowerCase();
    const searchable = [
      property.title,
      property.subtitle,
      property.location,
      property.city,
      property.country,
      property.summary,
      ...property.amenities,
    ]
      .join(' ')
      .toLowerCase();
    if (!searchable.includes(query)) {
      return false;
    }
  }

  return true;
}

function sortProperties(
  items: PropertyRecord[],
  sort: PropertySearchFilters['sort'],
): PropertyRecord[] {
  const copy = [...items];

  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.usdEquivalent - b.usdEquivalent);
    case 'price-desc':
      return copy.sort((a, b) => b.usdEquivalent - a.usdEquivalent);
    case 'newest':
      return copy.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    case 'area-desc':
      return copy.sort((a, b) => b.areaSqm - a.areaSqm);
    case 'featured':
    default:
      return copy.sort((a, b) => {
        if (a.featured !== b.featured) {
          return a.featured ? -1 : 1;
        }
        return b.publishedAt.localeCompare(a.publishedAt);
      });
  }
}

/**
 * Demonstration catalog repository.
 * Phase 04 swaps these async methods to fetch live tenant-scoped listings from @luxenlo/api
 * without changing route or UI component contracts.
 */
class DemoCatalogRepository implements CatalogRepository {
  async getProperties(filters: PropertySearchFilters): Promise<PropertySearchResult> {
    const filtered = DEMO_PROPERTIES.filter((property) => matchesSearch(property, filters));
    const sorted = sortProperties(filtered, filters.sort);
    const total = sorted.length;
    const totalPages = Math.max(1, Math.ceil(total / filters.limit));
    const safePage = Math.min(Math.max(1, filters.page), totalPages);
    const offset = (safePage - 1) * filters.limit;

    return {
      items: sorted.slice(offset, offset + filters.limit),
      total,
      page: safePage,
      limit: filters.limit,
      totalPages,
      appliedFilters: {
        ...filters,
        page: safePage,
      },
    };
  }

  async getFeaturedProperties(limit = 4): Promise<PropertyRecord[]> {
    return sortProperties([...DEMO_PROPERTIES], 'featured').slice(0, limit);
  }

  async getPropertyBySlug(slug: string): Promise<PropertyRecord | null> {
    return DEMO_PROPERTIES.find((property) => property.slug === slug) ?? null;
  }

  async getRelatedProperties(property: PropertyRecord, limit = 3): Promise<PropertyRecord[]> {
    const others = DEMO_PROPERTIES.filter((item) => item.slug !== property.slug);
    const scored = others.sort((a, b) => {
      const aScore =
        (a.category === property.category ? 2 : 0) + (a.country === property.country ? 1 : 0);
      const bScore =
        (b.category === property.category ? 2 : 0) + (b.country === property.country ? 1 : 0);
      return bScore - aScore;
    });
    return scored.slice(0, limit);
  }

  async getCategoryCounts(): Promise<Record<PropertyCategory, number>> {
    const counts: Record<PropertyCategory, number> = {
      'luxury-villas': 0,
      penthouses: 0,
      apartments: 0,
      'waterfront-residences': 0,
      estates: 0,
      'commercial-properties': 0,
    };

    for (const property of DEMO_PROPERTIES) {
      counts[property.category] += 1;
    }

    return counts;
  }

  async getLocations(): Promise<string[]> {
    return Array.from(new Set(DEMO_PROPERTIES.map((item) => item.location))).sort();
  }

  async getDestinations(): Promise<DestinationRecord[]> {
    return [...DEMO_DESTINATIONS];
  }

  async getAgencies(): Promise<AgencyRecord[]> {
    return [...DEMO_AGENCIES];
  }

  async getAgencyBySlug(slug: string): Promise<AgencyRecord | null> {
    return DEMO_AGENCIES.find((agency) => agency.slug === slug) ?? null;
  }

  async getAgents(): Promise<AgentRecord[]> {
    return [...DEMO_AGENTS];
  }

  async getFeaturedAgents(limit = 3): Promise<AgentRecord[]> {
    return DEMO_AGENTS.filter((agent) => agent.featured).slice(0, limit);
  }

  async getAgentBySlug(slug: string): Promise<AgentRecord | null> {
    return DEMO_AGENTS.find((agent) => agent.slug === slug) ?? null;
  }

  async getPropertiesByAgent(agentSlug: string): Promise<PropertyRecord[]> {
    return DEMO_PROPERTIES.filter((property) => property.agentSlug === agentSlug);
  }

  async getPropertiesByAgency(agencySlug: string): Promise<PropertyRecord[]> {
    return DEMO_PROPERTIES.filter((property) => property.agencySlug === agencySlug);
  }

  async getJournalArticles(category?: JournalArticle['category']): Promise<JournalArticle[]> {
    if (!category) {
      return [...DEMO_JOURNAL_ARTICLES];
    }
    return DEMO_JOURNAL_ARTICLES.filter((article) => article.category === category);
  }

  async getJournalArticleBySlug(slug: string): Promise<JournalArticle | null> {
    return DEMO_JOURNAL_ARTICLES.find((article) => article.slug === slug) ?? null;
  }

  async getTestimonials(): Promise<TestimonialRecord[]> {
    return [...DEMO_TESTIMONIALS];
  }

  async getPricingTiers(): Promise<PricingTier[]> {
    return [...DEMO_PRICING_TIERS];
  }

  async getFaqGroups(): Promise<FaqGroup[]> {
    return [...DEMO_FAQ_GROUPS];
  }
}

export const catalogRepository: CatalogRepository = new DemoCatalogRepository();

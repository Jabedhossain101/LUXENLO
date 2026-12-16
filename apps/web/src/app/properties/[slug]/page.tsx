import { Badge, Breadcrumb, Container, DemoNotice, Divider } from '@luxenlo/ui';
import { Bath, BedDouble, Building2, Calendar, Check, MapPin, Maximize2 } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AdvisorMonogram } from '../../../components/advisors/advisor-monogram';
import { FloorPlanTabs } from '../../../components/properties/floor-plan-tabs';
import { PropertyActions } from '../../../components/properties/property-actions';
import { PropertyCard } from '../../../components/properties/property-card';
import { PropertyGallery } from '../../../components/properties/property-lightbox';
import { ViewingRequestForm } from '../../../components/properties/viewing-request-form';
import {
  CATEGORY_LABELS,
  formatAreaSqm,
  formatIntentLabel,
  formatPropertyPrice,
} from '../../../lib/catalog/format';
import { DEMO_PROPERTIES } from '../../../lib/catalog/demo-data';
import { catalogRepository } from '../../../lib/catalog/repository';

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DEMO_PROPERTIES.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = await catalogRepository.getPropertyBySlug(slug);
  if (!property) {
    return { title: 'Residence Not Found' };
  }
  return {
    title: `${property.title} — ${property.regionLabel}`,
    description: property.summary,
  };
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { slug } = await params;
  const property = await catalogRepository.getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const [agent, agency, relatedProperties] = await Promise.all([
    catalogRepository.getAgentBySlug(property.agentSlug),
    catalogRepository.getAgencyBySlug(property.agencySlug),
    catalogRepository.getRelatedProperties(property, 3),
  ]);

  return (
    <div className="pb-24 pt-[86px]">
      <section className="border-b border-[#E5DDD0] bg-gradient-to-b from-[#EFE9DD] via-[#F6F2EA] to-[#F6F2EA] py-12 text-[#1C1A17] sm:py-16">
        <Container size="wide" className="space-y-6">
          <Breadcrumb
            tone="light"
            linkComponent={Link}
            items={[
              { label: 'Home', href: '/' },
              { label: 'Properties', href: '/properties' },
              { label: property.title },
            ]}
          />

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="gold">{formatIntentLabel(property.intent)}</Badge>
                <Badge variant="subtle">{CATEGORY_LABELS[property.category]}</Badge>
              </div>
              <h1 className="type-title-xl text-[#1C1A17]">{property.title}</h1>
              <p className="inline-flex items-center gap-2 text-sm text-[#5E564B]">
                <MapPin className="h-4 w-4 text-[#86693B]" aria-hidden="true" />
                {property.city}, {property.country}
              </p>
            </div>

            <div className="space-y-4 lg:text-right">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#86693B]">
                  Guide Valuation
                </p>
                <p className="mt-1 font-serif text-3xl font-semibold text-[#86693B] sm:text-4xl">
                  {formatPropertyPrice(property.price, property.currency, property.rentPeriod)}
                </p>
              </div>
              <div className="flex lg:justify-end">
                <PropertyActions propertyId={property.id} title={property.title} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container size="wide" className="mt-10 space-y-14">
        <PropertyGallery images={property.gallery} title={property.title} />

        <DemoNotice message="This residence is a demonstration listing with illustrative architecture, pricing, floor plans, and inquiry workflows pending Phase 04–06 backend services." />

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="min-w-0 space-y-12 lg:col-span-8">
            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[#D5C9B5]/12 bg-white p-6 text-[#1C1A17] sm:grid-cols-4">
              <div className="space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1C1A17]/60">
                  Bedrooms
                </p>
                <p className="flex items-center gap-2 font-serif text-2xl text-[#1C1A17]">
                  <BedDouble className="h-4 w-4 text-[#86693B]" aria-hidden="true" />
                  {property.bedrooms}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1C1A17]/60">
                  Bathrooms
                </p>
                <p className="flex items-center gap-2 font-serif text-2xl text-[#1C1A17]">
                  <Bath className="h-4 w-4 text-[#86693B]" aria-hidden="true" />
                  {property.bathrooms}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1C1A17]/60">
                  Interior Area
                </p>
                <p className="flex items-center gap-2 font-serif text-xl text-[#1C1A17]">
                  <Maximize2 className="h-4 w-4 shrink-0 text-[#86693B]" aria-hidden="true" />
                  {property.areaSqm.toLocaleString('en-US')} m²
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1C1A17]/60">
                  Completed
                </p>
                <p className="flex items-center gap-2 font-serif text-2xl text-[#1C1A17]">
                  <Calendar className="h-4 w-4 text-[#86693B]" aria-hidden="true" />
                  {property.yearBuilt}
                </p>
              </div>
            </div>

            <section className="space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#86693B]">
                Architectural Narrative
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#1C1A17]">
                {property.subtitle}
              </h2>
              <p className="text-base font-medium leading-relaxed text-[#1C1A17]/90">
                {property.summary}
              </p>
              <div className="space-y-4 text-sm leading-relaxed text-[#5E564B]/78 sm:text-base">
                {property.description.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#5E564B]/60">
                Interior Footprint: {formatAreaSqm(property.areaSqm)}
                {property.lotAreaSqm
                  ? ` · Grounds: ${property.lotAreaSqm.toLocaleString('en-US')} m²`
                  : ''}
              </p>
            </section>

            <Divider />

            <section className="grid gap-10 md:grid-cols-2">
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-medium text-[#1C1A17]">
                  Architectural Highlights
                </h2>
                <ul className="space-y-3">
                  {property.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#5E564B]/80">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#86693B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-medium text-[#1C1A17]">
                  Amenities &amp; Features
                </h2>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {property.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-center gap-2.5 rounded-2xl border border-[#D5C9B5]/12 bg-white px-3.5 py-2.5 text-xs font-medium text-[#1C1A17]"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#86693B]" aria-hidden="true" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <FloorPlanTabs floorPlans={property.floorPlans} />
          </div>

          <aside className="min-w-0 space-y-6 lg:col-span-4">
            {agent && agency ? (
              <div className="rounded-2xl border border-[#C5A876]/30 bg-[#221F1B] p-6 text-[#F6F2EA] sm:p-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C5A876]">
                  Attributed Advisor (Demo)
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#C5A876]/45">
                    <AdvisorMonogram name={agent.name} location={agent.location} variant="avatar" />
                  </div>
                  <div>
                    <Link
                      href={`/agents/${agent.slug}`}
                      className="font-serif text-2xl font-medium text-[#F6F2EA] transition-colors hover:text-[#C5A876]"
                    >
                      {agent.name}
                    </Link>
                    <p className="text-xs text-[#F6F2EA]/75">{agent.roleTitle}</p>
                  </div>
                </div>

                <div className="mt-5 space-y-2 border-t border-[#C5A876]/20 pt-4 text-xs text-[#F6F2EA]/80">
                  <Link
                    href={`/agencies/${agency.slug}`}
                    className="flex items-center gap-2 font-medium text-[#C5A876] hover:underline"
                  >
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {agency.name}
                  </Link>
                  <p>Languages: {agent.languages.join(', ')}</p>
                  <p>{agent.phone}</p>
                </div>
              </div>
            ) : null}

            <ViewingRequestForm
              propertyTitle={property.title}
              advisorName={agent?.name ?? 'Luxenlo Advisory'}
            />
          </aside>
        </div>

        {relatedProperties.length > 0 ? (
          <section className="space-y-8 border-t border-[#D5C9B5]/12 pt-14">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#86693B]">
                  Continue Exploring
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-[#1C1A17]">
                  Comparable Residences
                </h2>
              </div>
              <Link
                href="/properties"
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1A17] underline underline-offset-4 transition-colors hover:text-[#86693B]"
              >
                All Properties
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProperties.map((related) => (
                <PropertyCard key={related.id} property={related} variant="grid" tone="light" />
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </div>
  );
}

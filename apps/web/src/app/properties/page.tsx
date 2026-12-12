import { propertySearchParamsSchema } from '@luxenlo/validation';
import {
  Breadcrumb,
  buttonVariants,
  cn,
  Container,
  DemoNotice,
  EmptyState,
  SectionHeading,
} from '@luxenlo/ui';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PropertiesExplorer } from '../../components/properties/properties-explorer';
import { PropertyCard } from '../../components/properties/property-card';
import { buildPropertiesUrl } from '../../lib/catalog/format';
import { catalogRepository } from '../../lib/catalog/repository';

export const metadata: Metadata = {
  title: 'Curated Properties',
  description:
    'Search and filter international luxury villas, penthouses, waterfront residences, estates, and commercial properties.',
};

interface PropertiesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function normalizeSearchParams(
  raw: Record<string, string | string[] | undefined>,
): Record<string, string | undefined> {
  const result: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(raw)) {
    result[key] = Array.isArray(value) ? value[0] : value;
  }
  return result;
}

export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
  const rawParams = await searchParams;
  const parsedFilters = propertySearchParamsSchema.parse(normalizeSearchParams(rawParams));

  const [result, locations] = await Promise.all([
    catalogRepository.getProperties(parsedFilters),
    catalogRepository.getLocations(),
  ]);

  const { items, total, page, totalPages, appliedFilters } = result;
  const isList = appliedFilters.view === 'list';

  return (
    <div className="pb-24 pt-20">
      <section className="border-b border-[#D6BF8B]/20 bg-[#14251E] py-16 text-[#F7F5EF] sm:py-20">
        <Container size="wide" className="space-y-6">
          <Breadcrumb tone="dark" items={[{ label: 'Home', href: '/' }, { label: 'Properties' }]} />
          <SectionHeading
            eyebrow="International Portfolio"
            title="Curated Luxury Residences"
            subtitle="Explore architectural villas, penthouses, estates, and heritage commercial properties across global markets."
            tone="dark"
          />
        </Container>
      </section>

      <Container size="wide" className="mt-10 space-y-8">
        <DemoNotice message="All listings below belong to Luxenlo's typed demonstration dataset. Live multi-tenant publishing and Mapbox spatial search arrive in Phases 03–04." />

        <PropertiesExplorer filters={appliedFilters} totalResults={total} locations={locations} />

        {items.length === 0 ? (
          <EmptyState
            eyebrow="No Exact Matches"
            title="No residences match the selected criteria."
            description="Adjust your price bracket, location, or bedroom filters to browse the broader demonstration portfolio."
            action={
              <Link
                href="/properties"
                className={buttonVariants({ variant: 'primary', size: 'md' })}
              >
                Reset All Filters
              </Link>
            }
          />
        ) : (
          <div
            className={cn(
              isList ? 'flex flex-col gap-6' : 'grid gap-6 md:grid-cols-2 lg:grid-cols-3',
            )}
          >
            {items.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                variant={isList ? 'list' : 'grid'}
              />
            ))}
          </div>
        )}

        {totalPages > 1 ? (
          <nav
            aria-label="Property pagination"
            className="flex flex-wrap items-center justify-between gap-4 border-t border-[#101512]/10 pt-8"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-[#101512]/60">
              Page {page} of {totalPages}
            </p>
            <div className="flex items-center gap-2">
              {page > 1 ? (
                <Link
                  href={buildPropertiesUrl({ ...appliedFilters, page: page - 1 })}
                  className={buttonVariants({ variant: 'secondary', size: 'sm' })}
                >
                  Previous
                </Link>
              ) : null}

              {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNum) => (
                <Link
                  key={pageNum}
                  href={buildPropertiesUrl({ ...appliedFilters, page: pageNum })}
                  aria-current={pageNum === page ? 'page' : undefined}
                  className={buttonVariants({
                    variant: pageNum === page ? 'primary' : 'subtle',
                    size: 'sm',
                  })}
                >
                  {pageNum}
                </Link>
              ))}

              {page < totalPages ? (
                <Link
                  href={buildPropertiesUrl({ ...appliedFilters, page: page + 1 })}
                  className={buttonVariants({ variant: 'secondary', size: 'sm' })}
                >
                  Next
                </Link>
              ) : null}
            </div>
          </nav>
        ) : null}
      </Container>
    </div>
  );
}

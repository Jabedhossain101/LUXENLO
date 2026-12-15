import { propertySearchParamsSchema } from '@luxenlo/validation';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  buttonVariants,
  cn,
  Container,
  DemoNotice,
  EmptyState,
} from '@luxenlo/ui';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '../../components/layout/page-hero';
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
    <div className="pb-24 pt-[86px]">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Properties' }]}
        eyebrow="International Portfolio"
        title="Curated Luxury Residences"
        subtitle="Explore architectural villas, penthouses, waterfront homes, estates, and heritage commercial properties across global markets."
      />

      <Container size="wide" className="mt-10 space-y-8">
        <PropertiesExplorer filters={appliedFilters} totalResults={total} locations={locations} />

        {items.length === 0 ? (
          <EmptyState
            eyebrow="No Exact Matches"
            title="No residences match the selected criteria."
            description="Adjust your price bracket, location, or bedroom filters to browse the broader collection."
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
              isList ? 'flex flex-col gap-7' : 'grid gap-7 md:grid-cols-2 lg:grid-cols-3',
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
            className="flex flex-wrap items-center justify-between gap-4 border-t border-[#071631]/12 pt-8"
          >
            <p className="type-eyebrow !text-[10px] text-[#1C2430]/65">
              Page {page} of {totalPages}
            </p>
            <div className="flex items-center gap-2">
              {page > 1 ? (
                <Link
                  href={buildPropertiesUrl({ ...appliedFilters, page: page - 1 })}
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  <ArrowLeftIcon />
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
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  Next
                  <ArrowRightIcon />
                </Link>
              ) : null}
            </div>
          </nav>
        ) : null}

        <DemoNotice
          label="Portfolio Notice"
          message="Residences shown in this catalog belong to an illustrative demonstration portfolio."
        />
      </Container>
    </div>
  );
}

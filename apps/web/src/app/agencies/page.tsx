import { Badge, buttonVariants, Container, DemoNotice } from '@luxenlo/ui';
import { ArrowRight, MapPin } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '../../components/layout/page-hero';
import { catalogRepository } from '../../lib/catalog/repository';

export const metadata: Metadata = {
  title: 'Partner Agencies (Demo)',
  description:
    'Explore Luxenlo demonstration agency workspaces across Europe, the United Kingdom, and Switzerland.',
};

export default async function AgenciesPage() {
  const agencies = await catalogRepository.getAgencies();

  return (
    <div className="pb-24 pt-[86px]">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Agencies' }]}
        eyebrow="Private Brokerage Houses"
        title="Partner Agencies"
        subtitle="Independent architectural brokerages curating exceptional residences across Europe, the United Kingdom, and Switzerland."
      />

      <Container size="wide" className="mt-10 space-y-10">
        <DemoNotice message="Agencies displayed below are illustrative demonstration entities showcasing Phase 02 UI architecture. No real brokerage partnerships are implied." />

        <div className="grid gap-8 lg:grid-cols-3">
          {agencies.map((agency) => (
            <article
              key={agency.id}
              className="flex flex-col overflow-hidden rounded-[2px] border border-[#071631]/12 bg-white text-[#071631]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#071631]">
                <Image
                  src={agency.heroImage}
                  alt={agency.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-[2px] border border-[#D69B7E]/40 bg-[#071631]/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D69B7E]">
                  Demo Agency
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-6 p-7">
                <div className="space-y-3">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F563D]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {agency.headquarters}
                  </p>
                  <h2 className="font-serif text-3xl font-medium text-[#071631]">{agency.name}</h2>
                  <p className="text-sm font-medium text-[#071631]/85">{agency.tagline}</p>
                  <p className="text-sm leading-relaxed text-[#1C2430]/75">{agency.overview}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {agency.regions.map((region) => (
                      <Badge key={region} variant="subtle">
                        {region}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/agencies/${agency.slug}`}
                  className={buttonVariants({
                    variant: 'outline',
                    size: 'sm',
                    className: 'w-full',
                  })}
                >
                  Inspect Agency Profile
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}

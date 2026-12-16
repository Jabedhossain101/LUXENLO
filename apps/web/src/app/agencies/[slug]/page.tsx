import { Badge, Container, DemoNotice } from '@luxenlo/ui';
import { MapPin } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AdvisorMonogram } from '../../../components/advisors/advisor-monogram';
import { PageHero } from '../../../components/layout/page-hero';
import { PropertyCard } from '../../../components/properties/property-card';
import { DEMO_AGENCIES } from '../../../lib/catalog/demo-data';
import { catalogRepository } from '../../../lib/catalog/repository';

interface AgencyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DEMO_AGENCIES.map((agency) => ({ slug: agency.slug }));
}

export async function generateMetadata({ params }: AgencyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const agency = await catalogRepository.getAgencyBySlug(slug);
  if (!agency) {
    return { title: 'Agency Not Found' };
  }
  return {
    title: `${agency.name} (Demo Agency)`,
    description: agency.overview,
  };
}

export default async function AgencyDetailPage({ params }: AgencyDetailPageProps) {
  const { slug } = await params;
  const agency = await catalogRepository.getAgencyBySlug(slug);
  if (!agency) {
    notFound();
  }

  const [allAgents, properties] = await Promise.all([
    catalogRepository.getAgents(),
    catalogRepository.getPropertiesByAgency(agency.slug),
  ]);

  const associatedAgents = allAgents.filter((agent) => agency.agentSlugs.includes(agent.slug));

  return (
    <div className="pb-24 pt-[86px]">
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Agencies', href: '/agencies' },
          { label: agency.name },
        ]}
        eyebrow={`Private Brokerage · Est. ${agency.foundedYear}`}
        title={agency.name}
        subtitle={agency.tagline}
      />

      <Container size="wide" className="mt-10 space-y-14">
        <DemoNotice message="This agency workspace profile is an illustrative demonstration entity. Verified real-world agency onboarding launches in Phases 03–04." />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#D5C9B5]/12 bg-[#221F1B] lg:col-span-7">
            <Image
              src={agency.heroImage}
              alt={agency.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between space-y-6 rounded-2xl border border-[#D5C9B5]/12 bg-white p-7 text-[#1C1A17] sm:p-9 lg:col-span-5">
            <div className="space-y-4">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#86693B]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {agency.headquarters}
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#1C1A17]">Practice Overview</h2>
              <p className="text-sm leading-relaxed text-[#5E564B]/78">{agency.overview}</p>
              <p className="border-l-2 border-[#C5A876] pl-4 font-serif text-xl italic text-[#1C1A17]/90">
                {agency.philosophy}
              </p>
            </div>

            <div className="space-y-2 border-t border-[#D5C9B5]/10 pt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1C1A17]/65">
                Core Specialties
              </p>
              <div className="flex flex-wrap gap-2">
                {agency.specialties.map((specialty) => (
                  <Badge key={specialty} variant="subtle">
                    {specialty}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {associatedAgents.length > 0 ? (
          <section className="space-y-6">
            <h2 className="font-serif text-3xl font-medium text-[#1C1A17]">
              Associated Advisors (Demo)
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {associatedAgents.map((agent) => (
                <Link
                  key={agent.id}
                  href={`/agents/${agent.slug}`}
                  className="flex items-center gap-4 rounded-2xl border border-[#D5C9B5]/12 bg-white p-5 text-[#1C1A17] transition-colors hover:border-[#86693B]/55"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#C5A876]/30 bg-[#221F1B]">
                    <AdvisorMonogram name={agent.name} location={agent.location} variant="avatar" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#86693B]">
                      {agent.location}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#1C1A17]">{agent.name}</h3>
                    <p className="text-xs text-[#5E564B]/72">{agent.roleTitle}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <section className="space-y-6 border-t border-[#D5C9B5]/12 pt-12">
          <h2 className="font-serif text-3xl font-medium text-[#1C1A17]">
            Represented Residences ({properties.length})
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} variant="grid" />
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}

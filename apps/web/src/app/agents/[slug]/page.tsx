import { Badge, Container, DemoNotice } from '@luxenlo/ui';
import { Building2, Globe2, Mail, MapPin, Phone } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ContactForm } from '../../../components/forms/contact-form';
import { PageHero } from '../../../components/layout/page-hero';
import { PropertyCard } from '../../../components/properties/property-card';
import { DEMO_AGENTS } from '../../../lib/catalog/demo-data';
import { catalogRepository } from '../../../lib/catalog/repository';

interface AgentDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DEMO_AGENTS.map((agent) => ({ slug: agent.slug }));
}

export async function generateMetadata({ params }: AgentDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const agent = await catalogRepository.getAgentBySlug(slug);
  if (!agent) {
    return { title: 'Advisor Not Found' };
  }
  return {
    title: `${agent.name} — Advisor Profile (Demo)`,
    description: `${agent.roleTitle} specializing in ${agent.specialization}.`,
  };
}

export default async function AgentDetailPage({ params }: AgentDetailPageProps) {
  const { slug } = await params;
  const agent = await catalogRepository.getAgentBySlug(slug);
  if (!agent) {
    notFound();
  }

  const [agency, properties] = await Promise.all([
    catalogRepository.getAgencyBySlug(agent.agencySlug),
    catalogRepository.getPropertiesByAgent(agent.slug),
  ]);

  return (
    <div className="pb-24 pt-20">
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Advisors', href: '/agents' },
          { label: agent.name },
        ]}
        eyebrow="Demonstration Advisor Profile"
        title={agent.name}
        subtitle={`${agent.roleTitle} · ${agent.specialization}`}
      />

      <Container size="wide" className="mt-10 space-y-14">
        <DemoNotice message="This advisor dossier is a demonstration profile with placeholder contact details. No real-world brokerage licensing or representation is implied." />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2px] bg-[#14251E]">
              <Image
                src={agent.portraitImage}
                alt={agent.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="space-y-4 rounded-[2px] border border-[#101512]/10 bg-white p-6 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C2A66B]">
                  Advisor Dossier
                </span>
                <Badge variant="subtle">Demonstration</Badge>
              </div>
              <p className="flex items-center gap-2.5 text-[#14251E]">
                <MapPin className="h-4 w-4 text-[#C2A66B]" aria-hidden="true" />
                {agent.location}
              </p>
              <p className="flex items-center gap-2.5 text-[#14251E]">
                <Globe2 className="h-4 w-4 text-[#C2A66B]" aria-hidden="true" />
                {agent.languages.join(', ')}
              </p>
              <p className="flex items-center gap-2.5 text-[#101512]/75">
                <Mail className="h-4 w-4 text-[#C2A66B]" aria-hidden="true" />
                {agent.email}
              </p>
              <p className="flex items-center gap-2.5 text-[#101512]/75">
                <Phone className="h-4 w-4 text-[#C2A66B]" aria-hidden="true" />
                {agent.phone}
              </p>
              {agency ? (
                <Link
                  href={`/agencies/${agency.slug}`}
                  className="flex items-center gap-2.5 border-t border-[#101512]/10 pt-3 font-medium text-[#14251E] hover:text-[#C2A66B]"
                >
                  <Building2 className="h-4 w-4 text-[#C2A66B]" aria-hidden="true" />
                  {agency.name}
                </Link>
              ) : null}
            </div>
          </div>

          <div className="space-y-10 lg:col-span-7">
            <div className="space-y-4 rounded-[2px] border border-[#101512]/10 bg-white p-7 sm:p-9">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C2A66B]">
                Biography
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#14251E]">
                Focus &amp; Representation
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-[#101512]/75 sm:text-base">
                {agent.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <ContactForm defaultTopic="buying" recipientLabel={agent.name} />
          </div>
        </div>

        <section className="space-y-6 border-t border-[#101512]/10 pt-12">
          <h2 className="font-serif text-3xl font-medium text-[#14251E]">
            Assigned Portfolio ({properties.length})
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

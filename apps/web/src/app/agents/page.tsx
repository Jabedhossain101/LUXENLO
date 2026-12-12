import { Badge, buttonVariants, Container, DemoNotice } from '@luxenlo/ui';
import { ArrowRight, Globe2, MapPin } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '../../components/layout/page-hero';
import { catalogRepository } from '../../lib/catalog/repository';

export const metadata: Metadata = {
  title: 'Advisors Directory (Demo)',
  description:
    'Browse Luxenlo demonstration real estate advisors specializing in international villas, penthouses, estates, and commercial flagships.',
};

export default async function AgentsPage() {
  const agents = await catalogRepository.getAgents();

  return (
    <div className="pb-24 pt-20">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Advisors' }]}
        eyebrow="Private Representation · Demonstration Directory"
        title="International Advisors"
        subtitle="Illustrative specialist advisor profiles demonstrating portfolio attribution and private client inquiry flows."
      />

      <Container size="wide" className="mt-10 space-y-10">
        <DemoNotice message="Advisor profiles below are demonstration placeholders illustrating agency-member attribution. Real advisor verification launches in Phase 03+." />

        <div className="grid gap-8 md:grid-cols-3">
          {agents.map((agent) => (
            <article
              key={agent.id}
              className="flex flex-col overflow-hidden rounded-[2px] border border-[#101512]/10 bg-white"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#14251E]">
                <Image
                  src={agent.portraitImage}
                  alt={agent.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-5 p-7">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C2A66B]">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {agent.location}
                    </span>
                    <Badge variant="subtle">Demo</Badge>
                  </div>
                  <h2 className="font-serif text-3xl font-medium text-[#14251E]">{agent.name}</h2>
                  <p className="text-xs font-medium text-[#14251E]/80">{agent.roleTitle}</p>
                  <p className="text-sm leading-relaxed text-[#101512]/70">
                    {agent.specialization}
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs text-[#101512]/60">
                    <Globe2 className="h-3.5 w-3.5 text-[#14251E]/55" aria-hidden="true" />
                    {agent.languages.join(' · ')}
                  </p>
                </div>

                <Link
                  href={`/agents/${agent.slug}`}
                  className={buttonVariants({
                    variant: 'secondary',
                    size: 'sm',
                    className: 'w-full',
                  })}
                >
                  View Advisor Profile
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

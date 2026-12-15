import { Badge, buttonVariants, Container, DemoNotice } from '@luxenlo/ui';
import { ArrowRight, Globe2, MapPin } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AdvisorMonogram } from '../../components/advisors/advisor-monogram';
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
    <div className="pb-24 pt-[86px]">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Advisors' }]}
        eyebrow="Private Representation"
        title="International Advisors"
        subtitle="Specialist advisors representing architectural residences and heritage domains across global markets."
      />

      <Container size="wide" className="mt-10 space-y-10">
        <DemoNotice message="Advisor profiles below are demonstration placeholders illustrating agency-member attribution. Real advisor verification launches in Phase 03+." />

        <div className="grid gap-8 md:grid-cols-3">
          {agents.map((agent) => (
            <article
              key={agent.id}
              className="flex flex-col overflow-hidden rounded-[2px] border border-[#071631]/12 bg-white text-[#071631]"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#071631]">
                <AdvisorMonogram name={agent.name} location={agent.location} />
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-5 p-7">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F563D]">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {agent.location}
                    </span>
                    <Badge variant="subtle">Demo</Badge>
                  </div>
                  <h2 className="font-serif text-3xl font-medium text-[#071631]">{agent.name}</h2>
                  <p className="text-xs font-medium text-[#071631]/85">{agent.roleTitle}</p>
                  <p className="text-sm leading-relaxed text-[#1C2430]/75">
                    {agent.specialization}
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs text-[#1C2430]/65">
                    <Globe2 className="h-3.5 w-3.5 text-[#8F563D]" aria-hidden="true" />
                    {agent.languages.join(' · ')}
                  </p>
                </div>

                <Link
                  href={`/agents/${agent.slug}`}
                  className={buttonVariants({
                    variant: 'outline',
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

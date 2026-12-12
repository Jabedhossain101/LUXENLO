import { Container } from '@luxenlo/ui';
import type { Metadata } from 'next';
import { PageHero } from '../../components/layout/page-hero';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Luxenlo Phase 02 terms of use and demonstration content disclaimer.',
};

export default function TermsPage() {
  return (
    <div className="pb-24 pt-[86px]">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms & Conditions' }]}
        eyebrow="Legal & Governance"
        title="Terms & Conditions"
        subtitle="Effective for Phase 02 Public Showcase · Updated December 2026"
      />

      <Container
        size="narrow"
        className="mt-12 space-y-8 text-sm leading-relaxed text-[#101512]/80 sm:text-base"
      >
        <section className="space-y-3">
          <h2 className="font-serif text-3xl font-medium text-[#14251E]">
            1. Illustrative Portfolio Disclaimer
          </h2>
          <p>
            All residences, valuations, architectural floor plans, advisor profiles, brokerage
            agencies, and SaaS pricing tiers shown in Phase 02 are demonstration content created for
            product showcase purposes. They do not constitute binding real estate offers, brokerage
            solicitations, or financial advice.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-3xl font-medium text-[#14251E]">
            2. Intellectual Property
          </h2>
          <p>
            The Luxenlo wordmark, editorial design system, software architecture, and original copy
            are protected intellectual property of the Luxenlo platform.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-3xl font-medium text-[#14251E]">
            3. Platform Availability
          </h2>
          <p>
            Authenticated SaaS workspaces, property publishing, and payment processing are planned
            for subsequent engineering phases and are subject to separate commercial agency terms
            upon launch.
          </p>
        </section>
      </Container>
    </div>
  );
}

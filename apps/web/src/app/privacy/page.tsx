import { Container } from '@luxenlo/ui';
import type { Metadata } from 'next';
import { PageHero } from '../../components/layout/page-hero';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Luxenlo Phase 02 privacy notice and browser storage disclosure.',
};

export default function PrivacyPage() {
  return (
    <div className="pb-24 pt-[86px]">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
        eyebrow="Legal & Transparency"
        title="Privacy Policy"
        subtitle="Effective for Phase 02 Public Showcase · Updated December 2026"
      />

      <Container
        size="narrow"
        className="mt-12 space-y-8 text-sm leading-relaxed text-[#1C2430]/82 sm:text-base"
      >
        <section className="space-y-3">
          <h2 className="font-serif text-3xl font-medium text-[#071631]">
            1. Pre-Launch Demonstration Scope
          </h2>
          <p>
            During Phase 02, the Luxenlo public web application presents an architectural
            demonstration portfolio. Interactive forms (contact, private viewing requests, and
            newsletter previews) perform client-side Zod validation only and do not transmit or
            store personal data on external servers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-3xl font-medium text-[#071631]">
            2. Local Browser Shortlist
          </h2>
          <p>
            When you favorite a demonstration residence, your selection is saved solely in your
            browser&apos;s localStorage (`luxenlo:demo-favorites:v1`). Clearing browser site data
            removes those preferences immediately.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-3xl font-medium text-[#071631]">
            3. Future Authenticated Phases
          </h2>
          <p>
            When Better Auth sessions, CRM pipelines, and multi-tenant agency workspaces launch in
            subsequent phases, this policy will be updated with full data-processing, retention, and
            regional compliance details prior to accepting live user registrations.
          </p>
        </section>
      </Container>
    </div>
  );
}

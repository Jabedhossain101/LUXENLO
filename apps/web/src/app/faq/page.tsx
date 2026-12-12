import { buttonVariants, Container } from '@luxenlo/ui';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqAccordion } from '../../components/faq/faq-accordion';
import { PageHero } from '../../components/layout/page-hero';
import { catalogRepository } from '../../lib/catalog/repository';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Answers regarding Luxenlo’s Phase 02 demonstration catalog, multi-tenant agency architecture, and upcoming release phases.',
};

export default async function FaqPage() {
  const groups = await catalogRepository.getFaqGroups();

  return (
    <div className="pb-24 pt-[86px]">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
        eyebrow="Platform Clarity"
        title="Frequently Asked Questions"
        subtitle="Clear answers about Luxenlo’s demonstration portfolio, browser shortlist, and phased SaaS roadmap."
      />

      <Container size="narrow" className="mt-12 space-y-12">
        <FaqAccordion groups={groups} />

        <div className="flex flex-col items-start justify-between gap-4 rounded-[2px] border border-[#14251E]/15 bg-[#14251E] p-8 text-[#F7F5EF] sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-medium">Have a specific question?</h2>
            <p className="text-xs text-[#F7F5EF]/75">
              Reach our demonstration desk via the contact page.
            </p>
          </div>
          <Link href="/contact" className={buttonVariants({ variant: 'gold', size: 'sm' })}>
            Contact Us
          </Link>
        </div>
      </Container>
    </div>
  );
}

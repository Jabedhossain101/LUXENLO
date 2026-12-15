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

        <div className="flex flex-col items-start justify-between gap-4 rounded-[2px] border border-[#D69B7E]/30 bg-[#071631] p-8 text-[#F6F3EC] sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-medium text-[#F6F3EC]">
              Have a specific question?
            </h2>
            <p className="text-xs text-[#F6F3EC]/75">
              Reach our demonstration desk via the contact page.
            </p>
          </div>
          <Link href="/contact" className={buttonVariants({ variant: 'secondary', size: 'sm' })}>
            Contact Us
          </Link>
        </div>
      </Container>
    </div>
  );
}

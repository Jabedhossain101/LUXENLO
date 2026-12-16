import { Badge, buttonVariants, cn, Container, DemoNotice } from '@luxenlo/ui';
import { Check } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '../../components/layout/page-hero';
import { catalogRepository } from '../../lib/catalog/repository';

export const metadata: Metadata = {
  title: 'Agency SaaS Plans',
  description:
    'Illustrative multi-tenant SaaS subscription tiers planned for luxury real estate agencies on Luxenlo.',
};

export default async function PricingPage() {
  const tiers = await catalogRepository.getPricingTiers();

  return (
    <div className="pb-24 pt-[86px]">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]}
        eyebrow="For Luxury Brokerages"
        title="Agency Workspace Plans"
        subtitle="Tailored multi-tenant workspaces for independent architectural offices, multi-market brokerages, and international property groups."
      />

      <Container size="wide" className="mt-10 space-y-12">
        <DemoNotice message="Pricing tiers shown below are illustrative pre-launch previews. Live Stripe checkout, customer portals, and subscription enforcement launch in Phase 08." />

        <div className="grid gap-7 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={cn(
                'flex min-w-0 flex-col justify-between rounded-2xl border p-6 transition-all duration-300 sm:p-9',
                tier.highlighted
                  ? 'border-[#C5A876] bg-gradient-to-b from-[#FAF7F1] to-[#EFE8D9] text-[#1C1A17] shadow-[0_26px_60px_-22px_rgba(134,105,59,0.24)]'
                  : 'border-[#E5DDD0] bg-[#FFFFFF] text-[#1C1A17] shadow-[0_18px_44px_-28px_rgba(44,35,22,0.14)]',
              )}
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <Badge variant={tier.highlighted ? 'gold' : 'subtle'}>{tier.eyebrow}</Badge>
                  <h2 className="pt-2 font-serif text-3xl font-medium text-[#1C1A17]">
                    {tier.name}
                  </h2>
                  <p className="font-serif text-2xl font-semibold text-[#86693B]">
                    {tier.priceMonthly}
                  </p>
                  <p className="text-sm leading-relaxed text-[#5E564B]">{tier.description}</p>
                </div>

                <ul className="space-y-3 border-t border-[#E5DDD0] pt-6 text-sm">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#86693B]"
                        aria-hidden="true"
                      />
                      <span className="text-[#5E564B]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Link
                  href="/contact?topic=agency-partnership"
                  className={buttonVariants({
                    variant: tier.highlighted ? 'secondary' : 'outline',
                    size: 'md',
                    className:
                      'w-full whitespace-normal px-5 text-center sm:whitespace-nowrap sm:px-8',
                  })}
                >
                  {tier.ctaLabel}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D5C9B5]/12 bg-[#EFE9DD] p-8 text-[#1C1A17] sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h3 className="font-serif text-2xl font-medium text-[#1C1A17]">
              Questions about multi-tenant isolation or roadmap timing?
            </h3>
            <p className="text-sm text-[#5E564B]/75">
              Review our technical architecture FAQ or reach our team directly.
            </p>
          </div>
          <Link href="/faq" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            Read FAQ
          </Link>
        </div>
      </Container>
    </div>
  );
}

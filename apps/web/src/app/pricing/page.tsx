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
                'flex min-w-0 flex-col justify-between rounded-[2px] border p-6 sm:p-9',
                tier.highlighted
                  ? 'border-[#D6BF8B] bg-[#14251E] text-[#F7F5EF]'
                  : 'border-[#101512]/10 bg-white text-[#101512]',
              )}
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <Badge variant={tier.highlighted ? 'gold' : 'subtle'}>{tier.eyebrow}</Badge>
                  <h2
                    className={cn(
                      'pt-2 font-serif text-3xl font-medium',
                      tier.highlighted ? 'text-[#F7F5EF]' : 'text-[#14251E]',
                    )}
                  >
                    {tier.name}
                  </h2>
                  <p
                    className={cn(
                      'font-serif text-2xl font-medium',
                      tier.highlighted ? 'text-[#D6BF8B]' : 'text-[#14251E]',
                    )}
                  >
                    {tier.priceMonthly}
                  </p>
                  <p
                    className={cn(
                      'text-sm leading-relaxed',
                      tier.highlighted ? 'text-[#F7F5EF]/75' : 'text-[#101512]/70',
                    )}
                  >
                    {tier.description}
                  </p>
                </div>

                <ul className="space-y-3 border-t border-current/15 pt-6 text-sm">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        className={cn(
                          'mt-0.5 h-4 w-4 shrink-0',
                          tier.highlighted ? 'text-[#D6BF8B]' : 'text-[#14251E]',
                        )}
                        aria-hidden="true"
                      />
                      <span
                        className={tier.highlighted ? 'text-[#F7F5EF]/85' : 'text-[#101512]/80'}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Link
                  href="/contact?topic=agency-partnership"
                  className={buttonVariants({
                    variant: tier.highlighted ? 'gold' : 'primary',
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

        <div className="flex flex-col items-start justify-between gap-4 rounded-[2px] border border-[#101512]/10 bg-[#EFECE3]/70 p-8 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h3 className="font-serif text-2xl font-medium text-[#14251E]">
              Questions about multi-tenant isolation or roadmap timing?
            </h3>
            <p className="text-sm text-[#101512]/70">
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

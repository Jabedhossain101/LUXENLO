import { buttonVariants, Container, SectionHeading } from '@luxenlo/ui';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '../../components/layout/page-hero';

export const metadata: Metadata = {
  title: 'About Luxenlo',
  description:
    'Learn about Luxenlo’s editorial vision, international luxury real estate philosophy, and multi-tenant SaaS architecture.',
};

const PRINCIPLES = [
  {
    number: '01',
    title: 'Architectural First',
    body: 'Every residence is documented with disciplined visual framing, floor plan clarity, and material context rather than cluttered listing widgets.',
  },
  {
    number: '02',
    title: 'Multi-Tenant Integrity',
    body: 'Designed from day one to keep agency portfolios, advisor memberships, and client correspondence strictly isolated at the backend layer.',
  },
  {
    number: '03',
    title: 'Transparent Phased Delivery',
    body: 'Luxenlo ships incrementally—separating the Phase 02 public showcase cleanly from upcoming authentication, billing, and real-time modules.',
  },
] as const;

export default function AboutPage() {
  return (
    <div className="pb-24 pt-20">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        eyebrow="Beyond Ordinary Living"
        title="About Luxenlo"
        subtitle="An international luxury real estate gallery and multi-tenant property management platform engineered for clarity, permanence, and craft."
      />

      <Container size="wide" className="mt-14 space-y-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#14251E] lg:col-span-6">
            <Image
              src="/images/brand-story-atrium.jpg"
              alt="Double-height travertine gallery atrium with sculptural bronze staircase"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-6 lg:col-span-6">
            <SectionHeading
              eyebrow="Origin & Purpose"
              title="Restoring quiet authority to digital property discovery."
            />
            <div className="space-y-4 text-sm leading-relaxed text-[#101512]/75 sm:text-base">
              <p>
                Luxury architecture deserves digital spaces built with the same care as the homes
                they represent. Too often, high-value international real estate is crowded into
                generic classifieds layouts or disconnected agency sites.
              </p>
              <p>
                Luxenlo bridges that divide through a unified full-stack platform: an understated,
                editorial public marketplace paired with isolated multi-tenant agency workspaces
                scheduled across upcoming backend phases.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/properties"
                className={buttonVariants({ variant: 'primary', size: 'md' })}
              >
                Explore Residences
              </Link>
              <Link
                href="/pricing"
                className={buttonVariants({ variant: 'secondary', size: 'md' })}
              >
                Agency Platform Plans
              </Link>
            </div>
          </div>
        </div>

        <section className="space-y-10 border-t border-[#101512]/10 pt-16">
          <SectionHeading eyebrow="Founding Principles" title="How Luxenlo is Architected" />

          <div className="grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="space-y-4 rounded-[2px] border border-[#101512]/10 bg-white p-8"
              >
                <span className="font-serif text-3xl text-[#C2A66B]">{item.number}</span>
                <h3 className="font-serif text-2xl font-medium text-[#14251E]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#101512]/72">{item.body}</p>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}

import { Breadcrumb, type BreadcrumbItem, Container, SectionHeading } from '@luxenlo/ui';
import Link from 'next/link';
import { Reveal } from '../motion/reveal';

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function PageHero({ breadcrumbs, eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#E5DDD0] bg-gradient-to-b from-[#EFE9DD] via-[#F6F2EA] to-[#F6F2EA] py-14 text-[#1C1A17] sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,168,118,0.16)_0%,rgba(246,242,234,0)_60%)]"
      />
      <Container size="wide" className="relative z-10 space-y-6">
        <Breadcrumb tone="light" items={breadcrumbs} linkComponent={Link} />
        <Reveal distance={20}>
          <SectionHeading
            as="h1"
            size="xl"
            eyebrow={eyebrow}
            title={title}
            subtitle={subtitle}
            tone="light"
          />
        </Reveal>
      </Container>
    </section>
  );
}

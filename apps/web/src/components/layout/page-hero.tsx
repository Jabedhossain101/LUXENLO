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
    <section className="border-b border-[#D6BF8B]/20 bg-[#14251E] py-16 text-[#F7F5EF] sm:py-22">
      <Container size="wide" className="space-y-7">
        <Breadcrumb tone="dark" items={breadcrumbs} linkComponent={Link} />
        <Reveal distance={24}>
          <SectionHeading
            as="h1"
            size="xl"
            eyebrow={eyebrow}
            title={title}
            subtitle={subtitle}
            tone="dark"
          />
        </Reveal>
      </Container>
    </section>
  );
}

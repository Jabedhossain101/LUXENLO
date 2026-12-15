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
    <section className="relative overflow-hidden border-b border-[#D69B7E]/25 bg-[#071631] py-16 text-[#F6F3EC] sm:py-22">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(214,155,126,0.14)_0%,rgba(7,22,49,0)_62%)]"
      />
      <Container size="wide" className="relative z-10 space-y-7">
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

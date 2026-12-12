import { Breadcrumb, type BreadcrumbItem, Container, SectionHeading } from '@luxenlo/ui';

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function PageHero({ breadcrumbs, eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="border-b border-[#D6BF8B]/20 bg-[#14251E] py-16 text-[#F7F5EF] sm:py-20">
      <Container size="wide" className="space-y-6">
        <Breadcrumb tone="dark" items={breadcrumbs} />
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} tone="dark" />
      </Container>
    </section>
  );
}

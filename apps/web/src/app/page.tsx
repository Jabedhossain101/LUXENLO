import { PROPERTY_CATEGORIES, type PropertyCategory } from '@luxenlo/types';
import { Badge, buttonVariants, Container, DemoNotice, SectionHeading } from '@luxenlo/ui';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarClock,
  Compass,
  Globe2,
  ShieldCheck,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { HeroReveal } from '../components/motion/hero-reveal';
import { ParallaxFrame } from '../components/motion/parallax-frame';
import { ScrollReveal } from '../components/motion/scroll-reveal';
import { HeroSearchBar } from '../components/properties/hero-search-bar';
import { PropertyCard } from '../components/properties/property-card';
import { buildPropertiesUrl, CATEGORY_DESCRIPTIONS, CATEGORY_LABELS } from '../lib/catalog/format';
import { catalogRepository } from '../lib/catalog/repository';

const CATEGORY_IMAGES: Record<PropertyCategory, string> = {
  'luxury-villas': '/images/prop-villa-como.jpg',
  penthouses: '/images/prop-penthouse-london.jpg',
  apartments: '/images/prop-apartment-paris.jpg',
  'waterfront-residences': '/images/prop-waterfront-monaco.jpg',
  estates: '/images/prop-estate-provence.jpg',
  'commercial-properties': '/images/prop-commercial-zurich.jpg',
};

const PLATFORM_PILLARS = [
  {
    number: '01',
    icon: Compass,
    title: 'Curated Property Discovery',
    description:
      'Editorial presentation paired with structured architectural filtering across acquisitions, private leases, and international currencies.',
  },
  {
    number: '02',
    icon: ShieldCheck,
    title: 'Dedicated Property Advisory',
    description:
      'Clear advisor attribution and property dossiers designed to connect prospective principals directly with specialist offices.',
  },
  {
    number: '03',
    icon: Building2,
    title: 'Multi-Tenant Agency Workspaces',
    description:
      'Planned isolated workspaces (Phases 03–05) where luxury agencies govern portfolios, advisor seats, and private client pipelines.',
  },
  {
    number: '04',
    icon: CalendarClock,
    title: 'Private Viewing Coordination',
    description:
      'Structured in-person and live virtual viewing request workflows scheduled for full backend orchestration in Phase 06.',
  },
  {
    number: '05',
    icon: Globe2,
    title: 'Cross-Border Investment Discovery',
    description:
      'Unified discovery across European, Alpine, UK, and Gulf residences alongside institutional-grade mixed-use flagship assets.',
  },
] as const;

export default async function HomePage() {
  const [
    featuredProperties,
    categoryCounts,
    locations,
    destinations,
    featuredAgents,
    testimonials,
    articles,
  ] = await Promise.all([
    catalogRepository.getFeaturedProperties(4),
    catalogRepository.getCategoryCounts(),
    catalogRepository.getLocations(),
    catalogRepository.getDestinations(),
    catalogRepository.getFeaturedAgents(3),
    catalogRepository.getTestimonials(),
    catalogRepository.getJournalArticles(),
  ]);

  const leadProperty = featuredProperties[0];
  const secondaryProperties = featuredProperties.slice(1);
  const leadArticle = articles[0];
  const otherArticles = articles.slice(1, 4);

  return (
    <div className="bg-[#F7F5EF] text-[#101512]">
      {/* 6.2 Cinematic Hero Section */}
      <section className="relative min-h-[92vh] overflow-hidden bg-[#101512] text-[#F7F5EF]">
        <HeroReveal className="relative flex min-h-[92vh] flex-col justify-end pb-28 pt-36 sm:pb-36 sm:pt-44">
          <div className="absolute inset-0">
            <Image
              src="/images/hero-residence.jpg"
              alt="Cantilevered Mediterranean limestone cliffside residence overlooking calm twilight sea"
              fill
              priority
              sizes="100vw"
              data-hero-media
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#101512]/90 via-[#101512]/45 to-[#101512]/55"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#14251E]/65 via-transparent to-transparent"
            />
          </div>

          <Container size="wide" className="relative z-10">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="space-y-7 lg:col-span-8">
                <div data-hero-stagger>
                  <Badge variant="gold">Luxenlo · Beyond Ordinary Living</Badge>
                </div>

                <h1
                  data-hero-stagger
                  className="font-serif text-5xl font-medium leading-[1.02] tracking-[-0.015em] text-[#F7F5EF] sm:text-6xl lg:text-7xl"
                >
                  Residences Defined by Light, Stone, and Permanence.
                </h1>

                <p
                  data-hero-stagger
                  className="max-w-2xl text-base leading-relaxed text-[#F7F5EF]/82 sm:text-lg"
                >
                  An international luxury real estate gallery and multi-tenant property platform
                  crafted for architectural residences, private offices, and discerning global
                  collectors.
                </p>

                <div data-hero-stagger className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/properties"
                    className={buttonVariants({ variant: 'gold', size: 'lg' })}
                  >
                    Explore Residences
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/pricing"
                    className={buttonVariants({ variant: 'ghost', size: 'lg' })}
                  >
                    For Luxury Agencies
                  </Link>
                </div>
              </div>

              <div
                data-hero-stagger
                className="hidden border-l border-[#D6BF8B]/30 pl-8 lg:col-span-4 lg:block"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D6BF8B]">
                  Phase 02 Public Showcase
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F5EF]/75">
                  All properties, advisors, and agencies displayed belong to our curated
                  demonstration portfolio ahead of live backend integration.
                </p>
              </div>
            </div>
          </Container>
        </HeroReveal>
      </section>

      {/* 6.3 Advanced Property Search Interface */}
      <section
        aria-label="Property search"
        className="relative z-20 -mt-14 pb-16 sm:-mt-16 sm:pb-24"
      >
        <Container size="wide">
          <HeroSearchBar locations={locations} />
        </Container>
      </section>

      {/* 6.4 Featured Properties */}
      <section className="py-16 sm:py-24">
        <Container size="wide" className="space-y-12">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#101512]/10 pb-8 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Curated Collection"
                title="Featured Architectural Residences"
                subtitle="A demonstration selection across lakeside pavilions, metropolitan penthouses, coastal decks, and restored heritage domains."
              />
              <Link
                href="/properties"
                className={buttonVariants({
                  variant: 'secondary',
                  size: 'md',
                  className: 'shrink-0 self-start md:self-auto',
                })}
              >
                View All Residences
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          {leadProperty ? (
            <div className="space-y-8">
              <ScrollReveal>
                <PropertyCard property={leadProperty} variant="list" priorityImage />
              </ScrollReveal>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {secondaryProperties.map((property, index) => (
                  <ScrollReveal key={property.id} delay={index * 0.08}>
                    <PropertyCard property={property} variant="grid" />
                  </ScrollReveal>
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </section>

      {/* 6.5 Luxenlo Brand Story */}
      <section className="border-y border-[#101512]/10 bg-[#EFECE3]/65 py-20 sm:py-28">
        <Container size="wide">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <ParallaxFrame className="relative aspect-[3/4] overflow-hidden rounded-[2px] bg-[#14251E]">
                <Image
                  src="/images/brand-story-atrium.jpg"
                  alt="Sunlit double-height travertine gallery atrium with sculptural bronze staircase and olive tree"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  data-parallax-target
                  className="scale-110 object-cover"
                />
              </ParallaxFrame>
            </div>

            <div className="space-y-8 lg:col-span-6">
              <ScrollReveal className="space-y-6">
                <SectionHeading
                  eyebrow="The Luxenlo Ethos"
                  title="Editorial restraint meets multi-tenant agency craft."
                  subtitle="Conventional real estate portals overwhelm buyers with noise while forcing luxury brokerages into generic templates. Luxenlo restores architectural clarity to both sides of the table."
                />

                <div className="space-y-4 text-sm leading-relaxed text-[#101512]/75 sm:text-base">
                  <p>
                    For private buyers and international tenants, Luxenlo presents every property as
                    a quiet architectural monograph—elevating photography, natural materials,
                    floor-plan proportion, and neighborhood context.
                  </p>
                  <p>
                    For boutique agencies, Luxenlo is engineered as a modular multi-tenant SaaS
                    platform unifying curated public discovery with dedicated advisor attribution,
                    viewing workflows, and strict tenant isolation.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/about"
                    className={buttonVariants({ variant: 'primary', size: 'md' })}
                  >
                    Read Our Story
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/agencies"
                    className={buttonVariants({ variant: 'secondary', size: 'md' })}
                  >
                    Explore Agencies (Demo)
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 6.6 Property Categories */}
      <section className="py-20 sm:py-28">
        <Container size="wide" className="space-y-12">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Portfolio Typologies"
              title="Discover by Architectural Form"
              subtitle="Select a typology to filter the demonstration portfolio directly."
            />
          </ScrollReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROPERTY_CATEGORIES.map((category, index) => {
              const count = categoryCounts[category];
              return (
                <ScrollReveal key={category} delay={(index % 3) * 0.07}>
                  <Link
                    href={buildPropertiesUrl({ category })}
                    className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[2px] bg-[#14251E] p-7 text-[#F7F5EF]"
                  >
                    <Image
                      src={CATEGORY_IMAGES[category]}
                      alt={CATEGORY_LABELS[category]}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#101512]/90 via-[#101512]/40 to-transparent"
                    />
                    <div className="relative z-10 space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D6BF8B]">
                        <span>
                          {count} {count === 1 ? 'Residence' : 'Residences'}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-serif text-3xl font-medium text-[#F7F5EF]">
                        {CATEGORY_LABELS[category]}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#F7F5EF]/75">
                        {CATEGORY_DESCRIPTIONS[category]}
                      </p>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6.7 Exclusive Destinations */}
      <section className="bg-[#14251E] py-20 text-[#F7F5EF] sm:py-28">
        <Container size="wide" className="space-y-12">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#D6BF8B]/20 pb-8 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="International Enclaves"
                title="Curated Global Destinations"
                subtitle="Demonstration portfolios spanning Europe, the United Kingdom, Switzerland, and the Gulf."
                tone="dark"
              />
              <Link
                href="/properties"
                className={buttonVariants({
                  variant: 'ghost',
                  size: 'md',
                  className: 'shrink-0 self-start md:self-auto',
                })}
              >
                Browse All Locations
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination, index) => (
              <ScrollReveal key={destination.slug} delay={(index % 3) * 0.07}>
                <Link
                  href={buildPropertiesUrl({ location: destination.locationQuery })}
                  className="group flex items-stretch gap-5 rounded-[2px] border border-[#D6BF8B]/20 bg-[#101512]/45 p-4 transition-colors hover:border-[#D6BF8B]/60"
                >
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-[2px] bg-[#101512]">
                    <Image
                      src={destination.imageSrc}
                      alt={`${destination.name}, ${destination.country}`}
                      fill
                      sizes="112px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D6BF8B]">
                        {destination.country}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-medium text-[#F7F5EF]">
                        {destination.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#F7F5EF]/70">
                        {destination.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D6BF8B]">
                      Explore
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 6.8 Services & Benefits */}
      <section className="py-20 sm:py-28">
        <Container size="wide" className="space-y-14">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Platform Capabilities"
              title="Engineered for Buyers, Advisors, and Principals"
              subtitle="Luxenlo combines a serene public discovery gallery with a phased multi-tenant real estate operating system."
            />
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <ScrollReveal key={pillar.number} delay={(index % 3) * 0.06}>
                  <div className="flex h-full flex-col justify-between rounded-[2px] border border-[#101512]/10 bg-white p-8">
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-2xl text-[#14251E]">{pillar.number}</span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-[2px] bg-[#14251E]/5 text-[#14251E]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl font-medium text-[#14251E]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#101512]/72">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6.9 Featured Agents */}
      <section className="border-t border-[#101512]/10 bg-[#EFECE3]/60 py-20 sm:py-28">
        <Container size="wide" className="space-y-10">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Private Representation"
                title="Featured Advisors (Demonstration Profiles)"
                subtitle="Illustrative specialist advisor profiles representing how agencies attribute regional expertise across Luxenlo."
              />
              <Link
                href="/agents"
                className={buttonVariants({
                  variant: 'secondary',
                  size: 'md',
                  className: 'shrink-0 self-start md:self-auto',
                })}
              >
                All Advisors
              </Link>
            </div>
          </ScrollReveal>

          <DemoNotice message="Advisor profiles below are demonstration placeholders illustrating agency attribution. Real brokerage partnerships launch after tenant onboarding in Phase 03+." />

          <div className="grid gap-6 md:grid-cols-3">
            {featuredAgents.map((agent, index) => (
              <ScrollReveal key={agent.id} delay={index * 0.08}>
                <Link
                  href={`/agents/${agent.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[2px] border border-[#101512]/10 bg-white"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#14251E]">
                    <Image
                      src={agent.portraitImage}
                      alt={agent.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="space-y-2 p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C2A66B]">
                      {agent.location}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#14251E]">{agent.name}</h3>
                    <p className="text-xs font-medium text-[#101512]/70">{agent.roleTitle}</p>
                    <p className="pt-1 text-xs leading-relaxed text-[#101512]/65">
                      {agent.specialization}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 6.10 Testimonials (Explicit Demonstration Content) */}
      <section className="bg-[#14251E] py-20 text-[#F7F5EF] sm:py-28">
        <Container size="wide" className="space-y-12">
          <ScrollReveal>
            <div className="space-y-4">
              <SectionHeading
                eyebrow="Illustrative Perspectives · Demonstration Content"
                title="Designed Around Discerning Workflows"
                subtitle="The quotes below represent illustrative product design benchmarks rather than endorsements from live commercial customers."
                tone="dark"
              />
            </div>
          </ScrollReveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <ScrollReveal key={item.id} delay={index * 0.08}>
                <blockquote className="flex h-full flex-col justify-between rounded-[2px] border border-[#D6BF8B]/25 bg-[#101512]/45 p-8">
                  <p className="font-serif text-2xl font-normal leading-snug text-[#F7F5EF]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-8 border-t border-[#D6BF8B]/15 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6BF8B]">
                      {item.attribution}
                    </p>
                    <p className="mt-1 text-xs text-[#F7F5EF]/60">{item.context}</p>
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 6.11 Journal & Insights */}
      <section className="py-20 sm:py-28">
        <Container size="wide" className="space-y-12">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#101512]/10 pb-8 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Editorial Journal"
                title="Architecture, Market Insights & Materiality"
                subtitle="Original demonstration essays examining architectural permanence and modern brokerage craft."
              />
              <Link
                href="/journal"
                className={buttonVariants({
                  variant: 'secondary',
                  size: 'md',
                  className: 'shrink-0 self-start md:self-auto',
                })}
              >
                Read the Journal
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid gap-8 lg:grid-cols-12">
            {leadArticle ? (
              <ScrollReveal className="lg:col-span-6">
                <Link
                  href={`/journal/${leadArticle.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[2px] border border-[#101512]/10 bg-white"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#14251E]">
                    <Image
                      src={leadArticle.coverImage}
                      alt={leadArticle.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between space-y-4 p-7 sm:p-8">
                    <div className="space-y-3">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C2A66B]">
                        {leadArticle.category} · {leadArticle.readTimeMinutes} Min Read
                      </p>
                      <h3 className="font-serif text-3xl font-medium leading-tight text-[#14251E]">
                        {leadArticle.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#101512]/72">
                        {leadArticle.excerpt}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#14251E]">
                      Read Essay
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ) : null}

            <div className="flex flex-col justify-between gap-5 lg:col-span-6">
              {otherArticles.map((article, index) => (
                <ScrollReveal key={article.slug} delay={index * 0.08}>
                  <Link
                    href={`/journal/${article.slug}`}
                    className="group grid gap-5 rounded-[2px] border border-[#101512]/10 bg-white p-5 transition-colors hover:border-[#14251E]/35 sm:grid-cols-12"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#14251E] sm:col-span-4">
                      <Image
                        src={article.coverImage}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 180px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                      />
                    </div>
                    <div className="flex flex-col justify-center space-y-2 sm:col-span-8">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C2A66B]">
                        {article.category} · {article.readTimeMinutes} Min Read
                      </p>
                      <h3 className="font-serif text-2xl font-medium leading-snug text-[#14251E]">
                        {article.title}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#101512]/70">
                        {article.excerpt}
                      </p>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 6.12 Final CTA */}
      <section className="relative overflow-hidden bg-[#101512] py-24 text-[#F7F5EF] sm:py-32">
        <Image
          src="/images/prop-waterfront-monaco.jpg"
          alt="Mediterranean horizon seen from a luxury limestone waterfront terrace at dusk"
          fill
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#14251E]/90 via-[#14251E]/75 to-[#101512]/80"
        />

        <Container size="wide" className="relative z-10">
          <ScrollReveal className="mx-auto max-w-3xl space-y-7 text-center">
            <Badge variant="gold">Beyond Ordinary Living</Badge>
            <h2 className="font-serif text-4xl font-medium leading-[1.08] text-[#F7F5EF] sm:text-5xl lg:text-6xl">
              Step Inside an Elevated Standard of Real Estate Curation.
            </h2>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#F7F5EF]/80 sm:text-base">
              Browse the demonstration residential collection or review upcoming multi-tenant SaaS
              workspaces crafted for international property offices.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link href="/properties" className={buttonVariants({ variant: 'gold', size: 'lg' })}>
                Explore Properties
              </Link>
              <Link href="/contact" className={buttonVariants({ variant: 'ghost', size: 'lg' })}>
                Contact Luxenlo
              </Link>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
}

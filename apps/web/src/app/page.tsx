import { PROPERTY_CATEGORIES, type PropertyCategory } from '@luxenlo/types';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  buttonVariants,
  Container,
  SectionHeading,
} from '@luxenlo/ui';
import Image from 'next/image';
import Link from 'next/link';
import { HeroSlider } from '../components/home/hero-slider';
import { ImageReveal } from '../components/motion/image-reveal';
import { ParallaxFrame } from '../components/motion/parallax-frame';
import { Reveal } from '../components/motion/reveal';
import { WordReveal } from '../components/motion/word-reveal';
import { HeroSearchBar } from '../components/properties/hero-search-bar';
import { PropertyCard } from '../components/properties/property-card';
import { buildPropertiesUrl, CATEGORY_DESCRIPTIONS, CATEGORY_LABELS } from '../lib/catalog/format';
import { catalogRepository } from '../lib/catalog/repository';
import { revealItemProps } from '../lib/motion/props';

const CATEGORY_IMAGES: Record<PropertyCategory, string> = {
  'luxury-villas': '/images/prop-villa-como.jpg',
  penthouses: '/images/prop-penthouse-london.jpg',
  apartments: '/images/prop-apartment-paris.jpg',
  'waterfront-residences': '/images/prop-waterfront-monaco.jpg',
  estates: '/images/prop-estate-provence.jpg',
  'commercial-properties': '/images/prop-commercial-zurich.jpg',
};

export default async function HomePage() {
  const [featuredProperties, categoryCounts, locations, destinations, featuredAgents, articles] =
    await Promise.all([
      catalogRepository.getFeaturedProperties(4),
      catalogRepository.getCategoryCounts(),
      catalogRepository.getLocations(),
      catalogRepository.getDestinations(),
      catalogRepository.getFeaturedAgents(3),
      catalogRepository.getJournalArticles(),
    ]);

  const leadProperty = featuredProperties[0];
  const secondaryProperties = featuredProperties.slice(1);
  const featuredDestinations = destinations.slice(0, 2);
  const galleryDestinations = destinations.slice(2, 6);
  const leadArticle = articles[0];
  const otherArticles = articles.slice(1, 4);

  return (
    <div className="bg-[#F7F5EF] text-[#101512]">
      {/* 1. Cinematic Full-Viewport Hero Slider */}
      <HeroSlider />

      {/* 2. Architectural Property Search Band (cleanly framed, zero hero overlap) */}
      <section
        aria-label="Property search"
        className="border-b border-[#101512]/10 bg-[#EFECE3]/65 py-10 sm:py-14"
      >
        <Container size="wide">
          <HeroSearchBar locations={locations} />
        </Container>
      </section>

      {/* 3. Featured Properties — Asymmetric Editorial Gallery */}
      <section className="section-y">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#101512]/10 pb-8 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Signature Residences"
                title="Featured Architectural Collection"
                subtitle="Private lakeside pavilions, metropolitan penthouses, coastal decks, and restored heritage domains curated across six international enclaves."
              />
              <Link
                href="/properties"
                className={buttonVariants({
                  variant: 'outline',
                  size: 'md',
                  className: 'shrink-0 self-start md:self-auto',
                })}
              >
                View All Residences
                <ArrowUpRightIcon />
              </Link>
            </div>
          </Reveal>

          {leadProperty ? (
            <div className="space-y-8">
              <Reveal>
                <PropertyCard property={leadProperty} variant="list" revealMask />
              </Reveal>

              <Reveal stagger={0.12} className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {secondaryProperties.map((property) => (
                  <div key={property.id} {...revealItemProps}>
                    <PropertyCard property={property} variant="grid" />
                  </div>
                ))}
              </Reveal>
            </div>
          ) : null}
        </Container>
      </section>

      {/* 4. Brand Story — Asymmetric Split-Screen with Scrubbed Parallax */}
      <section className="section-y border-y border-[#101512]/10 bg-[#EFECE3]/70">
        <Container size="wide">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <ImageReveal className="rounded-[2px]">
                <ParallaxFrame className="relative aspect-[3/4] overflow-hidden bg-[#14251E]">
                  <div
                    data-parallax-target=""
                    data-reveal-img=""
                    className="absolute -inset-y-[12%] inset-x-0"
                  >
                    <Image
                      src="/images/brand-story-atrium.jpg"
                      alt="Sunlit double-height travertine gallery atrium with sculptural bronze staircase and indoor olive tree"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      quality={82}
                      className="object-cover"
                    />
                  </div>
                </ParallaxFrame>
              </ImageReveal>
            </div>

            <div className="space-y-8 lg:col-span-6">
              <p className="type-eyebrow inline-flex items-center gap-4 text-[#7A6532]">
                <span aria-hidden="true" className="h-px w-8 bg-[#7A6532]" />
                The Luxenlo Ethos
              </p>

              <WordReveal
                as="h2"
                text="Where Architecture Meets _Quiet_ Permanence."
                className="type-title-xl text-[#14251E]"
              />

              <Reveal className="space-y-5 text-[#101512]/76">
                <p className="type-lead">
                  Exceptional residences deserve more than crowded portals. Luxenlo presents every
                  home as an editorial monograph—honoring natural light, regional stonework,
                  floor-plan proportion, and landscape context.
                </p>
                <p className="type-body">
                  Built for international collectors and independent luxury brokerages alike, the
                  platform pairs serene public discovery with private, tenant-isolated agency
                  representation.
                </p>
              </Reveal>

              <Reveal delay={0.12} className="flex flex-wrap items-center gap-4 pt-2">
                <Link href="/about" className={buttonVariants({ variant: 'primary', size: 'md' })}>
                  Our Philosophy
                  <ArrowRightIcon />
                </Link>
                <Link
                  href="/agencies"
                  className={buttonVariants({ variant: 'outline', size: 'md' })}
                >
                  Partner Agencies
                </Link>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Exclusive Destinations — Immersive Deep Emerald Mosaic */}
      <section className="section-y bg-[#14251E] text-[#F7F5EF]">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#D6BF8B]/20 pb-8 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="International Enclaves"
                title="Exclusive Destinations"
                subtitle="Explore residences positioned across Europe's historic lakes, capitals, coastlines, and the Gulf."
                tone="dark"
              />
              <Link
                href="/properties"
                className={buttonVariants({
                  variant: 'outlineLight',
                  size: 'md',
                  className: 'shrink-0 self-start md:self-auto',
                })}
              >
                All Locations
                <ArrowUpRightIcon />
              </Link>
            </div>
          </Reveal>

          {/* Top row: 2 panoramic editorial destinations */}
          <div className="grid gap-6 lg:grid-cols-2">
            {featuredDestinations.map((destination, index) => (
              <ImageReveal key={destination.slug} delay={index * 0.1} className="rounded-[2px]">
                <Link
                  href={buildPropertiesUrl({ location: destination.locationQuery })}
                  className="group relative flex aspect-[16/10] flex-col justify-end overflow-hidden bg-[#101512] p-8 sm:p-10"
                >
                  <div data-reveal-img="" className="absolute inset-0">
                    <Image
                      src={destination.imageSrc}
                      alt={`${destination.name}, ${destination.country}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      quality={82}
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101512]/80 via-[#101512]/20 to-transparent"
                  />
                  <div className="relative z-10 flex items-end justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="type-eyebrow !text-[10px] text-[#D6BF8B]">
                        {destination.country}
                      </p>
                      <h3 className="type-title-md text-[#F7F5EF]">{destination.name}</h3>
                      <p className="max-w-md text-xs text-[#F7F5EF]/80 sm:text-sm">
                        {destination.subtitle}
                      </p>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D6BF8B]/45 text-[#D6BF8B] transition-colors group-hover:bg-[#D6BF8B] group-hover:text-[#101512]">
                      <ArrowUpRightIcon animated={false} />
                    </span>
                  </div>
                </Link>
              </ImageReveal>
            ))}
          </div>

          {/* Bottom row: 4 architectural destination tiles */}
          <Reveal stagger={0.09} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {galleryDestinations.map((destination) => (
              <div key={destination.slug} {...revealItemProps}>
                <Link
                  href={buildPropertiesUrl({ location: destination.locationQuery })}
                  className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[2px] bg-[#101512] p-6"
                >
                  <Image
                    src={destination.imageSrc}
                    alt={`${destination.name}, ${destination.country}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    quality={75}
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101512]/85 via-[#101512]/20 to-transparent"
                  />
                  <div className="relative z-10 space-y-1">
                    <p className="type-eyebrow !text-[10px] text-[#D6BF8B]">
                      {destination.country}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#F7F5EF]">
                      {destination.name}
                    </h3>
                    <p className="line-clamp-2 text-xs text-[#F7F5EF]/75">{destination.subtitle}</p>
                  </div>
                </Link>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* 6. Property Categories — Asymmetric Architectural Index */}
      <section className="section-y">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <SectionHeading
              eyebrow="By Architectural Form"
              title="Property Categories"
              subtitle="Filter the portfolio directly by residential or heritage commercial typology."
            />
          </Reveal>

          <Reveal stagger={0.08} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROPERTY_CATEGORIES.map((category) => {
              const count = categoryCounts[category];
              return (
                <div key={category} {...revealItemProps}>
                  <Link
                    href={buildPropertiesUrl({ category })}
                    className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[2px] bg-[#14251E] p-7 text-[#F7F5EF]"
                  >
                    <Image
                      src={CATEGORY_IMAGES[category]}
                      alt={CATEGORY_LABELS[category]}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      quality={75}
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#101512]/85 via-[#101512]/30 to-transparent"
                    />
                    <div className="relative z-10 space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D6BF8B]">
                        <span>
                          {count} {count === 1 ? 'Residence' : 'Residences'}
                        </span>
                        <ArrowUpRightIcon />
                      </div>
                      <h3 className="font-serif text-3xl font-medium text-[#F7F5EF]">
                        {CATEGORY_LABELS[category]}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#F7F5EF]/80">
                        {CATEGORY_DESCRIPTIONS[category]}
                      </p>
                    </div>
                  </Link>
                </div>
              );
            })}
          </Reveal>
        </Container>
      </section>

      {/* 7. Featured Advisors — Quiet Editorial Presentation */}
      <section className="section-y border-y border-[#101512]/10 bg-[#EFECE3]/65">
        <Container size="wide" className="space-y-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Private Representation"
                title="Featured Advisors"
                subtitle="Regional specialists representing architectural residences across Europe, the United Kingdom, Switzerland, and the Gulf."
              />
              <Link
                href="/agents"
                className={buttonVariants({
                  variant: 'outline',
                  size: 'md',
                  className: 'shrink-0 self-start md:self-auto',
                })}
              >
                All Advisors
                <ArrowRightIcon />
              </Link>
            </div>
          </Reveal>

          <Reveal stagger={0.11} className="grid gap-8 md:grid-cols-3">
            {featuredAgents.map((agent) => (
              <div key={agent.id} {...revealItemProps}>
                <Link
                  href={`/agents/${agent.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[2px] border border-[#101512]/10 bg-white transition-shadow duration-300 hover:shadow-[var(--lux-shadow-subtle)]"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#14251E]">
                    <Image
                      src={agent.portraitImage}
                      alt={agent.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="space-y-2 p-7">
                    <p className="type-eyebrow !text-[10px] text-[#7A6532]">{agent.location}</p>
                    <h3 className="type-title-sm text-[#14251E] transition-colors group-hover:text-[#7A6532]">
                      {agent.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#101512]/70">
                      {agent.specialization}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* 8. Journal & Insights — Magazine Layout */}
      <section className="section-y">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#101512]/10 pb-8 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="The Journal"
                title="Architecture, Materiality & Markets"
                subtitle="Essays examining timeless residential proportion, regional craft, and cross-border stewardship."
              />
              <Link
                href="/journal"
                className={buttonVariants({
                  variant: 'outline',
                  size: 'md',
                  className: 'shrink-0 self-start md:self-auto',
                })}
              >
                Read the Journal
                <ArrowRightIcon />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-10 lg:grid-cols-12">
            {leadArticle ? (
              <div className="lg:col-span-6">
                <Link
                  href={`/journal/${leadArticle.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[2px] border border-[#101512]/10 bg-white"
                >
                  <ImageReveal className="aspect-[16/10] bg-[#14251E]">
                    <div data-reveal-img="" className="relative h-full w-full">
                      <Image
                        src={leadArticle.coverImage}
                        alt={leadArticle.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        quality={82}
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none"
                      />
                    </div>
                  </ImageReveal>
                  <div className="flex flex-1 flex-col justify-between space-y-5 p-8">
                    <div className="space-y-3">
                      <p className="type-eyebrow !text-[10px] text-[#7A6532]">
                        {leadArticle.category} · {leadArticle.readTimeMinutes} Min Read
                      </p>
                      <h3 className="type-title-md text-[#14251E] transition-colors group-hover:text-[#7A6532]">
                        {leadArticle.title}
                      </h3>
                      <p className="type-body text-[#101512]/72">{leadArticle.excerpt}</p>
                    </div>
                    <span className="group/btn inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#14251E]">
                      Read Essay
                      <ArrowRightIcon />
                    </span>
                  </div>
                </Link>
              </div>
            ) : null}

            <Reveal stagger={0.1} className="flex flex-col justify-between gap-5 lg:col-span-6">
              {otherArticles.map((article) => (
                <div key={article.slug} {...revealItemProps}>
                  <Link
                    href={`/journal/${article.slug}`}
                    className="group grid gap-5 rounded-[2px] border border-[#101512]/10 bg-white p-5 transition-colors hover:border-[#14251E]/35 sm:grid-cols-12"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#14251E] sm:col-span-4">
                      <Image
                        src={article.coverImage}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 200px"
                        quality={75}
                        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                      />
                    </div>
                    <div className="flex flex-col justify-center space-y-2 sm:col-span-8">
                      <p className="type-eyebrow !text-[10px] text-[#7A6532]">
                        {article.category} · {article.readTimeMinutes} Min Read
                      </p>
                      <h3 className="type-title-sm text-[#14251E] transition-colors group-hover:text-[#7A6532]">
                        {article.title}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#101512]/70">
                        {article.excerpt}
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 9. Final Full-Width Cinematic CTA */}
      <section className="relative overflow-hidden bg-[#101512] py-28 text-[#F7F5EF] sm:py-36">
        <Image
          src="/images/hero-residence.jpg"
          alt="Cantilevered Mediterranean cliffside residence glowing warmly at twilight"
          fill
          sizes="100vw"
          quality={82}
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,21,18,0.82)_0%,rgba(20,37,30,0.58)_55%,rgba(16,21,18,0.38)_100%)]"
        />

        <Container size="wide" className="relative z-10">
          <div className="max-w-2xl space-y-8">
            <p className="type-eyebrow inline-flex items-center gap-4 text-[#D6BF8B]">
              <span aria-hidden="true" className="h-px w-8 bg-[#D6BF8B]" />
              Beyond Ordinary Living
            </p>
            <WordReveal
              as="h2"
              text="Begin Your Private _Search_ Today."
              className="type-title-xl text-[#F7F5EF]"
            />
            <Reveal className="type-lead max-w-xl text-[#F7F5EF]/85">
              Explore our curated portfolio of villas, penthouses, and estates—or inquire about
              bringing your brokerage onto the Luxenlo platform.
            </Reveal>
            <Reveal delay={0.1} className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/properties"
                className={buttonVariants({ variant: 'secondary', size: 'lg' })}
              >
                Explore Properties
                <ArrowRightIcon />
              </Link>
              <Link
                href="/contact"
                className={buttonVariants({ variant: 'outlineLight', size: 'lg' })}
              >
                Speak With Us
                <ArrowUpRightIcon />
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}

import { PROPERTY_CATEGORIES, type PropertyCategory } from '@luxenlo/types';
import { ArrowRightIcon, ArrowUpRightIcon, buttonVariants, Container } from '@luxenlo/ui';
import Image from 'next/image';
import Link from 'next/link';
import { AdvisorMonogram } from '../components/advisors/advisor-monogram';
import { HeroSlider } from '../components/home/hero-slider';
import { AmbientVideo } from '../components/motion/ambient-video';
import { ImageReveal } from '../components/motion/image-reveal';
import { ParallaxFrame } from '../components/motion/parallax-frame';
import { Reveal } from '../components/motion/reveal';
import { WordReveal } from '../components/motion/word-reveal';
import { PropertyCard } from '../components/properties/property-card';
import { buildPropertiesUrl, CATEGORY_DESCRIPTIONS, CATEGORY_LABELS } from '../lib/catalog/format';
import { catalogRepository } from '../lib/catalog/repository';
import { revealItemProps } from '../lib/motion/props';

const CATEGORY_IMAGES: Record<PropertyCategory, string> = {
  'luxury-villas': '/images/hero-v3-coastal-day.jpg',
  penthouses: '/images/prop-penthouse-london.jpg',
  apartments: '/images/prop-apartment-paris.jpg',
  'waterfront-residences': '/images/prop-waterfront-monaco.jpg',
  estates: '/images/prop-estate-provence.jpg',
  'commercial-properties': '/images/prop-commercial-zurich.jpg',
};

const ARCHITECTURAL_SPECS = [
  { value: '06', label: 'International Enclaves', sub: 'Europe & Mediterranean' },
  { value: '€6.4M+', label: 'Portfolio Guidance', sub: 'Illustrative residences' },
  { value: '300+ m²', label: 'Living Proportions', sub: 'Indoor-outdoor estates' },
  { value: 'Private', label: 'Agency Stewardship', sub: 'Multi-tenant platform' },
] as const;

const STORY_CHAPTERS = [
  {
    index: '01',
    eyebrow: 'Light & Orientation',
    title: 'Designed Around _Horizon_ Light',
    copy: 'Every residence is selected for solar geometry, panoramic sightlines, and how daylight transforms limestone, cedar, and still water from morning through dusk.',
  },
  {
    index: '02',
    eyebrow: 'Material Honesty',
    title: 'Limestone, Oak & _Brushed_ Bronze',
    copy: 'We prioritize tactile regional materials chosen to deepen in character across decades rather than chasing short-lived interior trends.',
  },
  {
    index: '03',
    eyebrow: 'Private Sanctuary',
    title: 'Discreet Arrivals, _Quiet_ Permanence',
    copy: 'Terraced Mediterranean gardens, acoustic stillness, and multi-tenant brokerage stewardship crafted for global collectors and family offices.',
  },
] as const;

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
  const heroDestination = destinations[0];
  const stackedDestinations = destinations.slice(1, 3);
  const lowerDestinations = destinations.slice(3, 6);
  const leadArticle = articles[0];
  const otherArticles = articles.slice(1, 4);

  return (
    <div>
      {/* 01 — Full-Bleed Architectural Hero + Light Luxury 50/50 Floating Search Dock */}
      <HeroSlider locations={locations} />

      {/* 02 — Pure Gallery White Architectural Specification Sheet & Sunlit Courtyard Spread */}
      <section
        id="manifesto"
        className="border-b border-[#E5DDD0] bg-[#FFFFFF] pb-24 pt-24 text-[#1C1A17] sm:pb-28 md:pt-44 lg:pb-32 lg:pt-40"
      >
        <Container size="wide" className="space-y-16 lg:space-y-20">
          {/* Crisp Architectural Specification Row */}
          <Reveal>
            <div className="grid grid-cols-2 gap-y-8 border-y border-[#E5DDD0] py-8 lg:grid-cols-4 lg:divide-x lg:divide-[#E5DDD0]">
              {ARCHITECTURAL_SPECS.map((spec) => (
                <div key={spec.label} className="space-y-1 pr-4 lg:px-8 lg:first:pl-0 lg:last:pr-0">
                  <p className="font-serif text-3xl font-medium tracking-[-0.02em] text-[#1C1A17] sm:text-4xl">
                    {spec.value}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#86693B]">
                    {spec.label}
                  </p>
                  <p className="text-xs text-[#7B7265]">{spec.sub}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Asymmetric 12-Column Sunlit Limestone Courtyard Spread */}
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <ImageReveal className="overflow-hidden rounded-2xl border border-[#E5DDD0] shadow-[0_28px_64px_-32px_rgba(44,35,22,0.22)]">
                <ParallaxFrame className="relative aspect-[4/3] overflow-hidden bg-[#F6F2EA]">
                  <div
                    data-parallax-target=""
                    data-reveal-img=""
                    className="absolute -inset-y-[12%] inset-x-0"
                  >
                    <Image
                      src="/images/hero-v3-courtyard-gallery.jpg"
                      alt="Sun-drenched minimalist Mediterranean courtyard with honed travertine limestone arches, shallow reflecting pool, and sculptural olive trees"
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      quality={90}
                      className="object-cover"
                    />
                  </div>
                </ParallaxFrame>
              </ImageReveal>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <p className="type-eyebrow inline-flex items-center gap-3 !text-[10px] text-[#86693B]">
                <span>01</span>
                <span aria-hidden="true" className="h-px w-8 bg-[#C5A876]" />
                <span>Architectural Ethos</span>
              </p>

              <WordReveal
                as="h2"
                text="Spaces Shaped by _Light_ & Proportion"
                emphasisClassName="font-serif italic font-light text-[#86693B]"
                className="type-title-xl text-[#1C1A17]"
              />

              <Reveal className="space-y-6">
                <p className="type-lead text-[#5E564B]">
                  Each residence in the Luxenlo portfolio is selected for enduring architectural
                  integrity—balancing seamless indoor-outdoor terraces, regional stone craft, and
                  confidential private-office representation.
                </p>

                <div className="flex flex-wrap gap-2">
                  {['For Living', 'For Family', 'For Legacy', 'Architectural Merit'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E5DDD0] bg-[#FAF7F1] px-4 py-1.5 text-[11px] font-medium text-[#5E564B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/about"
                    className={buttonVariants({ variant: 'primary', size: 'md' })}
                  >
                    Our Philosophy
                    <ArrowRightIcon />
                  </Link>
                  <Link
                    href="/contact"
                    className={buttonVariants({ variant: 'outline', size: 'md' })}
                  >
                    Get a Consultation
                    <ArrowUpRightIcon />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 03 — Warm Cream Curated Collection (Light Luxury Rounded Property Cards) */}
      <section className="section-y bg-[#F6F2EA] text-[#1C1A17]">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#E5DDD0] pb-8 md:flex-row md:items-end">
              <div className="space-y-4">
                <p className="type-eyebrow inline-flex items-center gap-3 !text-[10px] text-[#86693B]">
                  <span>02</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#C5A876]" />
                  <span>Signature Residences</span>
                </p>
                <h2 className="type-title-xl text-[#1C1A17]">The Curated Collection</h2>
                <p className="type-lead max-w-2xl text-[#5E564B]">
                  Private lakeside pavilions, lateral penthouses, coastal decks, and restored
                  heritage domains across six international enclaves.
                </p>
              </div>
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
                <PropertyCard property={leadProperty} variant="list" revealMask tone="light" />
              </Reveal>

              <Reveal
                stagger={0.12}
                className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
              >
                {secondaryProperties.map((property) => (
                  <div key={property.id} className="min-w-0" {...revealItemProps}>
                    <PropertyCard property={property} variant="grid" tone="light" />
                  </div>
                ))}
              </Reveal>
            </div>
          ) : null}
        </Container>
      </section>

      {/* 04 — Intentional Warm-Toned Moving Coastline Architectural Story Interlude */}
      <section className="relative bg-[#221F1B] text-[#FAF7F1]">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <AmbientVideo
            src="/videos/cta-coastline.mp4"
            poster="/images/hero-v3-coastal-day.jpg"
            className="scale-[1.02] opacity-78"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#221F1B]/68 via-[#221F1B]/38 to-[#221F1B]/76"
          />
        </div>

        <div className="relative z-10 -mt-[100svh]">
          {STORY_CHAPTERS.map((chapter) => (
            <div
              key={chapter.index}
              className="flex min-h-[78svh] items-center justify-center py-20"
            >
              <Container size="narrow" className="text-center">
                <Reveal distance={32} className="space-y-6">
                  <p className="type-eyebrow inline-flex items-center gap-4 !text-[10px] text-[#D9C297]">
                    <span>{chapter.index}</span>
                    <span aria-hidden="true" className="h-px w-8 bg-[#C5A876]/80" />
                    <span>{chapter.eyebrow}</span>
                  </p>
                  <WordReveal
                    as="h2"
                    text={chapter.title}
                    emphasisClassName="font-serif italic font-light text-[#D9C297]"
                    className="type-title-xl text-[#FAF7F1]"
                  />
                  <p className="type-lead mx-auto max-w-xl text-[#FAF7F1]/86">{chapter.copy}</p>
                </Reveal>
              </Container>
            </div>
          ))}
        </div>
      </section>

      {/* 05 — Pure Gallery White Asymmetric Bento International Enclaves */}
      <section className="section-y border-b border-[#E5DDD0] bg-[#FFFFFF] text-[#1C1A17]">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#E5DDD0] pb-8 md:flex-row md:items-end">
              <div className="space-y-4">
                <p className="type-eyebrow inline-flex items-center gap-3 !text-[10px] text-[#86693B]">
                  <span>03</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#C5A876]" />
                  <span>International Enclaves</span>
                </p>
                <h2 className="type-title-xl text-[#1C1A17]">Exclusive Destinations</h2>
                <p className="type-lead max-w-2xl text-[#5E564B]">
                  From Italian lakefronts and Mediterranean peninsulas to European capitals and
                  Swiss alpine valleys.
                </p>
              </div>
              <Link
                href="/properties"
                className={buttonVariants({
                  variant: 'outline',
                  size: 'md',
                  className: 'shrink-0 self-start md:self-auto',
                })}
              >
                Explore All Markets
                <ArrowUpRightIcon />
              </Link>
            </div>
          </Reveal>

          {heroDestination ? (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <Link
                  href={buildPropertiesUrl({ location: heroDestination.locationQuery })}
                  className="group relative block h-full min-h-[420px] overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#FAF7F1] shadow-[0_22px_50px_-28px_rgba(44,35,22,0.22)] transition-all duration-500 hover:border-[#C5A876] lg:min-h-[560px]"
                >
                  <Image
                    src={heroDestination.imageSrc}
                    alt={`${heroDestination.name}, ${heroDestination.country} architectural showcase`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    quality={88}
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#1C1A17]/80 via-[#1C1A17]/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                    <div className="space-y-1.5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D9C297]">
                        {heroDestination.country} · Flagship Enclave
                      </p>
                      <h3 className="font-serif text-3xl font-medium text-[#FAF7F1] transition-colors group-hover:text-[#D9C297] sm:text-4xl">
                        {heroDestination.name}
                      </h3>
                      <p className="max-w-sm text-sm text-[#FAF7F1]/84">
                        {heroDestination.subtitle}
                      </p>
                    </div>
                    <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FAF7F1]/40 bg-[#FAF7F1]/90 text-[#1C1A17] backdrop-blur-md transition-colors group-hover:border-[#C5A876] group-hover:bg-[#C5A876] sm:inline-flex">
                      <ArrowUpRightIcon />
                    </span>
                  </div>
                </Link>
              </Reveal>

              <Reveal stagger={0.1} className="grid grid-cols-1 gap-6 lg:col-span-7">
                {stackedDestinations.map((dest) => (
                  <Link
                    key={dest.slug}
                    href={buildPropertiesUrl({ location: dest.locationQuery })}
                    {...revealItemProps}
                    className="group relative block min-h-[268px] overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#FAF7F1] transition-all duration-500 hover:border-[#C5A876]"
                  >
                    <Image
                      src={dest.imageSrc}
                      alt={`${dest.name}, ${dest.country} architectural showcase`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      quality={86}
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1C1A17]/78 via-[#1C1A17]/22 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                      <div className="space-y-1">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D9C297]">
                          {dest.country}
                        </p>
                        <h3 className="font-serif text-2xl font-medium text-[#FAF7F1] transition-colors group-hover:text-[#D9C297] sm:text-3xl">
                          {dest.name}
                        </h3>
                        <p className="max-w-md text-xs text-[#FAF7F1]/82 sm:text-sm">
                          {dest.subtitle}
                        </p>
                      </div>
                      <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FAF7F1]/40 bg-[#FAF7F1]/90 text-[#1C1A17] backdrop-blur-md transition-colors group-hover:border-[#C5A876] group-hover:bg-[#C5A876] sm:inline-flex">
                        <ArrowUpRightIcon />
                      </span>
                    </div>
                  </Link>
                ))}
              </Reveal>
            </div>
          ) : null}

          <Reveal stagger={0.08} className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {lowerDestinations.map((dest) => (
              <Link
                key={dest.slug}
                href={buildPropertiesUrl({ location: dest.locationQuery })}
                {...revealItemProps}
                className="group relative block aspect-[16/11] overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#FAF7F1] transition-all duration-500 hover:border-[#C5A876]"
              >
                <Image
                  src={dest.imageSrc}
                  alt={`${dest.name}, ${dest.country} architectural showcase`}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  quality={84}
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#1C1A17]/80 via-[#1C1A17]/22 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 space-y-1 p-5 sm:p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D9C297]">
                    {dest.country}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[#FAF7F1] transition-colors group-hover:text-[#D9C297]">
                    {dest.name}
                  </h3>
                  <p className="line-clamp-1 text-xs text-[#FAF7F1]/80">{dest.subtitle}</p>
                </div>
              </Link>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* 06 — Soft Travertine Sand Architectural Typologies (Light Luxury Cards) */}
      <section className="section-y border-b border-[#DFD5C2] bg-[#EFE9DD] text-[#1C1A17]">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#DFD5C2] pb-8 md:flex-row md:items-end">
              <div className="space-y-4">
                <p className="type-eyebrow inline-flex items-center gap-3 !text-[10px] text-[#86693B]">
                  <span>04</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#C5A876]" />
                  <span>Architectural Typologies</span>
                </p>
                <h2 className="type-title-xl text-[#1C1A17]">Explore by Residence Type</h2>
                <p className="type-lead max-w-2xl text-[#5E564B]">
                  Filter the portfolio by architectural discipline—from coastal villas and sky
                  penthouses to private estates and flagship commercial holdings.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal stagger={0.08} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROPERTY_CATEGORIES.map((category) => {
              const count = categoryCounts[category] ?? 0;
              return (
                <Link
                  key={category}
                  href={buildPropertiesUrl({ category })}
                  {...revealItemProps}
                  className="group relative overflow-hidden rounded-2xl border border-[#E5DDD0] bg-gradient-to-b from-[#FFFFFF] to-[#FAF7F1] shadow-[0_18px_44px_-28px_rgba(44,35,22,0.18)] transition-all duration-500 hover:-translate-y-1 hover:border-[#C5A876] hover:shadow-[0_26px_60px_-22px_rgba(134,105,59,0.24),0_0_26px_-8px_rgba(197,168,118,0.32)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#F6F2EA]">
                    <Image
                      src={CATEGORY_IMAGES[category]}
                      alt={CATEGORY_LABELS[category]}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      quality={86}
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                    <span className="absolute right-4 top-4 rounded-full border border-[#E5DDD0] bg-[#FFFFFF]/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#86693B] shadow-sm backdrop-blur-md">
                      {count} {count === 1 ? 'Listing' : 'Listings'}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-4 p-6">
                    <div className="space-y-1.5">
                      <h3 className="font-serif text-2xl font-medium text-[#1C1A17] transition-colors group-hover:text-[#86693B]">
                        {CATEGORY_LABELS[category]}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#5E564B]">
                        {CATEGORY_DESCRIPTIONS[category]}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFD5C2] bg-[#FAF7F1] text-[#86693B] transition-colors group-hover:border-[#C5A876] group-hover:bg-[#C5A876] group-hover:text-[#1C1A17]">
                      <ArrowUpRightIcon />
                    </span>
                  </div>
                </Link>
              );
            })}
          </Reveal>
        </Container>
      </section>

      {/* 07 — Warm Cream Featured Private Advisors (Light Luxury Monogram Dossiers) */}
      <section className="section-y border-b border-[#E5DDD0] bg-[#F6F2EA] text-[#1C1A17]">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#E5DDD0] pb-8 md:flex-row md:items-end">
              <div className="space-y-4">
                <p className="type-eyebrow inline-flex items-center gap-3 !text-[10px] text-[#86693B]">
                  <span>05</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#C5A876]" />
                  <span>Private Representation</span>
                </p>
                <h2 className="type-title-xl text-[#1C1A17]">Featured Private Advisors</h2>
                <p className="type-lead max-w-2xl text-[#5E564B]">
                  Senior specialists guiding cross-border acquisitions and confidential off-market
                  stewardship. Illustrative demonstration advisor dossiers.
                </p>
              </div>
              <Link
                href="/agents"
                className={buttonVariants({
                  variant: 'outline',
                  size: 'md',
                  className: 'shrink-0 self-start md:self-auto',
                })}
              >
                Meet All Advisors
                <ArrowUpRightIcon />
              </Link>
            </div>
          </Reveal>

          <Reveal stagger={0.1} className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {featuredAgents.map((agent) => (
              <Link
                key={agent.slug}
                href={`/agents/${agent.slug}`}
                {...revealItemProps}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5DDD0] bg-gradient-to-b from-[#FFFFFF] to-[#FAF7F1] shadow-[0_18px_44px_-28px_rgba(44,35,22,0.18)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#C5A876] hover:shadow-[0_26px_60px_-22px_rgba(134,105,59,0.24),0_0_26px_-8px_rgba(197,168,118,0.32)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden border-b border-[#E5DDD0]">
                  <AdvisorMonogram
                    name={agent.name}
                    location={agent.location}
                    variant="card"
                    tone="light"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div className="space-y-2">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#86693B]">
                      {agent.location}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#1C1A17] transition-colors group-hover:text-[#86693B]">
                      {agent.name}
                    </h3>
                    <p className="text-xs font-medium text-[#5E564B]">{agent.roleTitle}</p>
                    <p className="line-clamp-2 pt-1 text-xs leading-relaxed text-[#7B7265]">
                      {agent.specialization}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#EAE2D3] pt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#86693B] transition-colors group-hover:text-[#1C1A17]">
                    <span>View Dossier</span>
                    <ArrowUpRightIcon />
                  </div>
                </div>
              </Link>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* 08 — Pure Gallery White Editorial Journal */}
      <section className="section-y border-b border-[#E5DDD0] bg-[#FFFFFF] text-[#1C1A17]">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#E5DDD0] pb-8 md:flex-row md:items-end">
              <div className="space-y-4">
                <p className="type-eyebrow inline-flex items-center gap-3 !text-[10px] text-[#86693B]">
                  <span>06</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#C5A876]" />
                  <span>Editorial &amp; Architecture</span>
                </p>
                <h2 className="type-title-xl text-[#1C1A17]">The Luxenlo Journal</h2>
                <p className="type-lead max-w-2xl text-[#5E564B]">
                  Perspectives on architectural permanence, material provenance, and international
                  residential stewardship.
                </p>
              </div>
              <Link
                href="/journal"
                className={buttonVariants({
                  variant: 'outline',
                  size: 'md',
                  className: 'shrink-0 self-start md:self-auto',
                })}
              >
                Read All Essays
                <ArrowUpRightIcon />
              </Link>
            </div>
          </Reveal>

          {leadArticle ? (
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <Reveal className="lg:col-span-7">
                <Link
                  href={`/journal/${leadArticle.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-[#E5DDD0] bg-gradient-to-b from-[#FFFFFF] to-[#FAF7F1] shadow-[0_18px_44px_-28px_rgba(44,35,22,0.18)] transition-all duration-500 hover:border-[#C5A876]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#F6F2EA]">
                    <Image
                      src={leadArticle.coverImage}
                      alt={leadArticle.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      quality={86}
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="space-y-3 p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#86693B]">
                      <span>{leadArticle.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadArticle.readTimeMinutes} Min Read</span>
                    </div>
                    <h3 className="font-serif text-3xl font-medium leading-tight text-[#1C1A17] transition-colors group-hover:text-[#86693B]">
                      {leadArticle.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#5E564B]">{leadArticle.excerpt}</p>
                  </div>
                </Link>
              </Reveal>

              <Reveal stagger={0.08} className="divide-y divide-[#E5DDD0] lg:col-span-5">
                {otherArticles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/journal/${article.slug}`}
                    {...revealItemProps}
                    className="group flex items-start gap-5 py-6 first:pt-0 last:pb-0"
                  >
                    <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl border border-[#E5DDD0] bg-[#F6F2EA]">
                      <Image
                        src={article.coverImage}
                        alt={article.title}
                        fill
                        sizes="112px"
                        quality={82}
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="min-w-0 space-y-1.5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#86693B]">
                        {article.category} · {article.readTimeMinutes} Min
                      </p>
                      <h3 className="font-serif text-xl font-medium leading-snug text-[#1C1A17] transition-colors group-hover:text-[#86693B]">
                        {article.title}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#5E564B]">
                        {article.excerpt}
                      </p>
                    </div>
                  </Link>
                ))}
              </Reveal>
            </div>
          ) : null}
        </Container>
      </section>

      {/* 09 — Warm Cream Framed Architectural Final CTA */}
      <section className="bg-[#F6F2EA] py-20 text-[#1C1A17] sm:py-28">
        <Container size="wide">
          <div className="relative overflow-hidden rounded-3xl border border-[#DFD5C2] bg-[#FAF7F1] px-6 py-20 shadow-[0_28px_64px_-30px_rgba(44,35,22,0.22)] sm:px-14 sm:py-24">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <Image
                src="/images/hero-v3-coastal-day.jpg"
                alt=""
                fill
                sizes="100vw"
                quality={86}
                className="object-cover opacity-22"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F1]/82 via-[#FAF7F1]/75 to-[#F6F2EA]/92" />
            </div>

            <div className="relative z-10 mx-auto max-w-2xl text-center">
              <Reveal className="space-y-7">
                <p className="type-eyebrow inline-flex items-center gap-3 !text-[10px] text-[#86693B]">
                  <span aria-hidden="true" className="h-px w-8 bg-[#C5A876]" />
                  <span>Private Advisory Desk</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#C5A876]" />
                </p>
                <WordReveal
                  as="h2"
                  text="Begin Your Private _Residence_ Search"
                  emphasisClassName="font-serif italic font-light text-[#86693B]"
                  className="type-title-xl text-[#1C1A17]"
                />
                <p className="type-lead mx-auto max-w-xl text-[#5E564B]">
                  Explore curated demonstration residences across Europe and the Mediterranean, or
                  connect with our editorial desk regarding agency representation.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                  <Link
                    href="/properties"
                    className={buttonVariants({ variant: 'primary', size: 'lg' })}
                  >
                    Explore Residences
                    <ArrowRightIcon />
                  </Link>
                  <Link
                    href="/contact"
                    className={buttonVariants({ variant: 'outline', size: 'lg' })}
                  >
                    Speak with an Advisor
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

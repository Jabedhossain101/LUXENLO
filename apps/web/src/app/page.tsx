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
import { AdvisorMonogram } from '../components/advisors/advisor-monogram';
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

const ARCHITECTURAL_PILLARS = [
  {
    index: '01',
    title: 'Natural Light & Orientation',
    description:
      'Every residence is evaluated for solar geometry, horizon sightlines, and how daylight transforms stone, timber, and water from dawn through blue hour.',
    imageSrc: '/images/interior-suite-terrace.jpg',
    imageAlt: 'Sunlit luxury suite opening onto a tranquil architectural terrace at dawn',
  },
  {
    index: '02',
    title: 'Material Honesty',
    description:
      'Honed travertine, wide-plank European oak, hand-rubbed bronze, and regional limestone chosen to age with quiet dignity rather than trend cycles.',
    imageSrc: '/images/interior-kitchen-marble.jpg',
    imageAlt: 'Sculptural Calacatta Viola marble kitchen island and bespoke bronze cabinetry',
  },
  {
    index: '03',
    title: 'Sanctuary & Privacy',
    description:
      'Discreet arrivals, terraced landscaping, and acoustic stillness engineered for principals, collectors, and multi-generational family offices.',
    imageSrc: '/images/prop-estate-provence.jpg',
    imageAlt:
      'Restored Provençal limestone country estate surrounded by olive groves and cypresses',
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
  const featuredDestinations = destinations.slice(0, 2);
  const galleryDestinations = destinations.slice(2, 6);
  const leadArticle = articles[0];
  const otherArticles = articles.slice(1, 4);

  return (
    <div className="bg-[#F4F1E8] text-[#101820]">
      {/* Section 01 — Cinematic Hero with Matched BY DAY / BY NIGHT */}
      <HeroSlider />

      {/* Section 02 — Brand Manifesto (Coastal Blue Editorial Band) */}
      <section
        id="manifesto"
        className="section-y border-b border-[#101820]/12 bg-[#B5CEDB] text-[#101820]"
      >
        <Container size="wide">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-8 lg:col-span-7">
              <div className="flex items-center gap-4">
                <span className="font-serif text-sm italic text-[#183F76]">01</span>
                <span aria-hidden="true" className="h-px w-10 bg-[#101820]/35" />
                <p className="type-eyebrow !text-[10px] text-[#183F76]">The Luxenlo Manifesto</p>
              </div>

              <WordReveal
                as="h2"
                text="Architecture Chosen for _Quiet_ Permanence."
                emphasisClassName="font-serif italic font-light text-[#183F76]"
                className="type-title-xl text-[#101820]"
              />

              <Reveal className="max-w-2xl space-y-5 text-[#101820]/82">
                <p className="type-lead">
                  Remarkable homes deserve more than crowded portals. Luxenlo curates international
                  residences as architectural monographs—honoring proportion, regional stonework,
                  waterline light, and enduring craft.
                </p>
                <p className="type-body text-[#101820]/74">
                  Designed for discerning buyers and independent luxury brokerages alike, the
                  platform pairs serene public discovery with tenant-isolated private
                  representation.
                </p>
              </Reveal>

              <Reveal delay={0.1} className="flex flex-wrap items-center gap-4 pt-2">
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

            <div className="lg:col-span-5">
              <ImageReveal className="rounded-[2px] border border-[#101820]/15">
                <ParallaxFrame className="relative aspect-[3/4] overflow-hidden bg-[#101820]">
                  <div
                    data-parallax-target=""
                    data-reveal-img=""
                    className="absolute -inset-y-[12%] inset-x-0"
                  >
                    <Image
                      src="/images/brand-story-atrium.jpg"
                      alt="Sunlit double-height travertine gallery atrium with sculptural bronze staircase and indoor olive tree"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      quality={85}
                      className="object-cover"
                    />
                  </div>
                </ParallaxFrame>
              </ImageReveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 03 — Property Discovery (Warm Ivory Editorial Search Band) */}
      <section
        aria-label="Property search"
        className="border-b border-[#101820]/10 bg-[#F4F1E8] py-14 sm:py-20"
      >
        <Container size="wide" className="space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex items-center gap-4">
              <span className="font-serif text-sm italic text-[#785F36]">02</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#101820]/25" />
              <p className="type-eyebrow !text-[10px] text-[#785F36]">Residence Discovery</p>
            </div>
            <p className="text-xs text-[#101820]/62">
              Filter by acquisition or lease, destination, typology, valuation, and suite count.
            </p>
          </div>
          <HeroSearchBar locations={locations} />
        </Container>
      </section>

      {/* Section 04 — The Curated Collection (Midnight Navy Dark Cinematic Showcase) */}
      <section className="section-y bg-[#101820] text-[#F4F1E8]">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#C5A87C]/20 pb-8 md:flex-row md:items-end">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-serif text-sm italic text-[#C5A87C]">03</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#C5A87C]/60" />
                  <p className="type-eyebrow !text-[10px] text-[#C5A87C]">Signature Residences</p>
                </div>
                <h2 className="type-title-xl text-[#F4F1E8]">The Curated Collection</h2>
                <p className="type-lead max-w-2xl text-[#F4F1E8]/75">
                  Private lakeside pavilions, lateral penthouses, coastal decks, and restored
                  heritage domains across six international enclaves.
                </p>
              </div>
              <Link
                href="/properties"
                className={buttonVariants({
                  variant: 'outlineLight',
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

      {/* Section 05 — Architectural Experiences (Sticky Editorial Storytelling on Warm Ivory) */}
      <section className="section-y border-b border-[#101820]/10 bg-[#F4F1E8] text-[#101820]">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
              <div className="flex items-center gap-4">
                <span className="font-serif text-sm italic text-[#785F36]">04</span>
                <span aria-hidden="true" className="h-px w-8 bg-[#101820]/25" />
                <p className="type-eyebrow !text-[10px] text-[#785F36]">
                  Architectural Experiences
                </p>
              </div>
              <WordReveal
                as="h2"
                text="Crafted Around _Light,_ Stone & Silence."
                emphasisClassName="font-serif italic font-light text-[#183F76]"
                className="type-title-lg text-[#101820]"
              />
              <p className="type-lead text-[#101820]/74">
                Beyond square footage, true residential luxury lives in tactile materials,
                considered proportions, and effortless privacy.
              </p>
              <p className="type-script text-[#785F36]">Timeless Proportion</p>
            </div>

            <div className="space-y-12 lg:col-span-7">
              {ARCHITECTURAL_PILLARS.map((pillar) => (
                <article
                  key={pillar.index}
                  className="grid gap-6 border-t border-[#101820]/12 pt-8 sm:grid-cols-12 sm:items-center"
                >
                  <div className="sm:col-span-6">
                    <ImageReveal className="rounded-[2px]">
                      <div
                        data-reveal-img=""
                        className="relative aspect-[4/3] overflow-hidden bg-[#101820]"
                      >
                        <Image
                          src={pillar.imageSrc}
                          alt={pillar.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, 35vw"
                          quality={82}
                          className="object-cover"
                        />
                      </div>
                    </ImageReveal>
                  </div>
                  <div className="space-y-3 sm:col-span-6 sm:pl-2">
                    <span className="font-serif text-lg italic text-[#785F36]">{pillar.index}</span>
                    <h3 className="type-title-sm text-[#101820]">{pillar.title}</h3>
                    <p className="text-sm leading-relaxed text-[#101820]/72">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Section 06 — Exclusive Destinations (Mediterranean Blue Showcase) */}
      <section className="section-y bg-[#183F76] text-[#F4F1E8]">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#F4F1E8]/20 pb-8 md:flex-row md:items-end">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-serif text-sm italic text-[#C5A87C]">05</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#C5A87C]/70" />
                  <p className="type-eyebrow !text-[10px] text-[#C5A87C]">International Enclaves</p>
                </div>
                <h2 className="type-title-xl text-[#F4F1E8]">Exclusive Destinations</h2>
                <p className="type-lead max-w-2xl text-[#F4F1E8]/80">
                  From Italian lakefronts and Mediterranean peninsulas to European capitals and
                  Swiss alpine valleys.
                </p>
              </div>
              <Link
                href="/properties"
                className={buttonVariants({
                  variant: 'outlineLight',
                  size: 'md',
                  className: 'shrink-0 self-start md:self-auto',
                })}
              >
                Explore All Regions
                <ArrowRightIcon />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            {featuredDestinations.map((dest) => (
              <Link
                key={dest.slug}
                href={buildPropertiesUrl({ location: dest.locationQuery })}
                className="group relative block aspect-[16/11] overflow-hidden rounded-[2px] border border-[#F4F1E8]/15 bg-[#101820]"
              >
                <Image
                  src={dest.imageSrc}
                  alt={`${dest.name}, ${dest.country}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  quality={82}
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101820]/85 via-[#101820]/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 sm:p-9">
                  <div className="space-y-2">
                    <p className="type-eyebrow !text-[10px] text-[#C5A87C]">{dest.country}</p>
                    <h3 className="type-title-md text-[#F4F1E8] transition-colors group-hover:text-[#DCC59F]">
                      {dest.name}
                    </h3>
                    <p className="max-w-md text-xs leading-relaxed text-[#F4F1E8]/78">
                      {dest.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-[#C5A87C]/50 text-[#C5A87C] transition-colors group-hover:bg-[#C5A87C] group-hover:text-[#101820]">
                    <ArrowUpRightIcon />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <Reveal stagger={0.09} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {galleryDestinations.map((dest) => (
              <div key={dest.slug} {...revealItemProps}>
                <Link
                  href={buildPropertiesUrl({ location: dest.locationQuery })}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-[2px] border border-[#F4F1E8]/15 bg-[#101820]"
                >
                  <Image
                    src={dest.imageSrc}
                    alt={`${dest.name}, ${dest.country}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 24vw"
                    quality={82}
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101820]/85 via-[#101820]/20 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 space-y-1.5 p-6">
                    <p className="type-eyebrow !text-[10px] text-[#C5A87C]">{dest.country}</p>
                    <h3 className="font-serif text-2xl font-medium text-[#F4F1E8] transition-colors group-hover:text-[#DCC59F]">
                      {dest.name}
                    </h3>
                    <p className="line-clamp-2 text-xs leading-relaxed text-[#F4F1E8]/72">
                      {dest.subtitle}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Section 07 — Property Categories (Warm Ivory Typologies) */}
      <section className="section-y bg-[#F4F1E8] text-[#101820]">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="font-serif text-sm italic text-[#785F36]">06</span>
                <span aria-hidden="true" className="h-px w-8 bg-[#101820]/25" />
                <p className="type-eyebrow !text-[10px] text-[#785F36]">Architectural Typologies</p>
              </div>
              <SectionHeading
                eyebrow="Curated Portfolio"
                title="Browse by Property Category"
                subtitle="Explore six distinct residential and institutional asset classes curated across international markets."
              />
            </div>
          </Reveal>

          <Reveal stagger={0.08} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROPERTY_CATEGORIES.map((category) => {
              const count = categoryCounts[category] ?? 0;
              return (
                <div key={category} {...revealItemProps}>
                  <Link
                    href={buildPropertiesUrl({ category })}
                    className="group relative block aspect-[4/3] overflow-hidden rounded-[2px] border border-[#101820]/10 bg-[#101820]"
                  >
                    <Image
                      src={CATEGORY_IMAGES[category]}
                      alt={CATEGORY_LABELS[category]}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      quality={82}
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#101820]/85 via-[#101820]/25 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 space-y-2 p-7">
                      <div className="flex items-center justify-between gap-2">
                        <span className="type-eyebrow !text-[10px] text-[#C5A87C]">
                          {count} {count === 1 ? 'Residence' : 'Residences'}
                        </span>
                        <ArrowUpRightIcon className="h-4 w-4 text-[#F4F1E8]/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5A87C]" />
                      </div>
                      <h3 className="type-title-sm text-[#F4F1E8] transition-colors group-hover:text-[#DCC59F]">
                        {CATEGORY_LABELS[category]}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#F4F1E8]/76">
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

      {/* Section 08 — Featured Advisors (Soft Coastal Blue with Preserved Luxury Monograms) */}
      <section className="section-y border-y border-[#101820]/10 bg-[#D9E6EE]/65 text-[#101820]">
        <Container size="wide" className="space-y-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-serif text-sm italic text-[#183F76]">07</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#101820]/25" />
                  <p className="type-eyebrow !text-[10px] text-[#183F76]">Private Representation</p>
                </div>
                <h2 className="type-title-lg text-[#101820]">Featured Advisors</h2>
                <p className="type-lead max-w-2xl text-[#101820]/74">
                  Regional specialists representing architectural residences across Europe, the
                  United Kingdom, Switzerland, and the Gulf.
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
                  className="group flex flex-col overflow-hidden rounded-[2px] border border-[#101820]/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-[#C5A87C]/70 hover:shadow-[var(--lux-shadow-subtle)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#14251E]">
                    <AdvisorMonogram
                      name={agent.name}
                      location={agent.location}
                      className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="space-y-2 p-7">
                    <p className="type-eyebrow !text-[10px] text-[#785F36]">{agent.location}</p>
                    <h3 className="type-title-sm text-[#101820] transition-colors group-hover:text-[#183F76]">
                      {agent.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#101820]/70">
                      {agent.specialization}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Section 09 — The Luxenlo Journal (Magazine Editorial Layout) */}
      <section className="section-y bg-[#F4F1E8] text-[#101820]">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#101820]/10 pb-8 md:flex-row md:items-end">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-serif text-sm italic text-[#785F36]">08</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#101820]/25" />
                  <p className="type-eyebrow !text-[10px] text-[#785F36]">The Luxenlo Journal</p>
                </div>
                <h2 className="type-title-lg text-[#101820]">
                  Architecture, Materiality &amp; Markets
                </h2>
                <p className="type-lead max-w-2xl text-[#101820]/74">
                  Essays examining timeless residential proportion, regional craft, and cross-border
                  stewardship.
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
                  className="group flex h-full flex-col overflow-hidden rounded-[2px] border border-[#101820]/10 bg-white transition-shadow duration-300 hover:shadow-[var(--lux-shadow-subtle)]"
                >
                  <ImageReveal className="aspect-[16/10] bg-[#101820]">
                    <div data-reveal-img="" className="relative h-full w-full">
                      <Image
                        src={leadArticle.coverImage}
                        alt={leadArticle.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        quality={82}
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045] motion-reduce:transition-none"
                      />
                    </div>
                  </ImageReveal>
                  <div className="flex flex-1 flex-col justify-between space-y-5 p-8">
                    <div className="space-y-3">
                      <p className="type-eyebrow !text-[10px] text-[#785F36]">
                        {leadArticle.category} · {leadArticle.readTimeMinutes} Min Read
                      </p>
                      <h3 className="type-title-md text-[#101820] transition-colors group-hover:text-[#183F76]">
                        {leadArticle.title}
                      </h3>
                      <p className="type-body text-[#101820]/72">{leadArticle.excerpt}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#101820] group-hover:text-[#183F76]">
                      Read Essay
                      <ArrowRightIcon />
                    </span>
                  </div>
                </Link>
              </div>
            ) : null}

            <Reveal stagger={0.1} className="flex flex-col justify-between gap-6 lg:col-span-6">
              {otherArticles.map((article) => (
                <div key={article.slug} {...revealItemProps}>
                  <Link
                    href={`/journal/${article.slug}`}
                    className="group grid gap-5 rounded-[2px] border border-[#101820]/10 bg-white p-5 transition-colors hover:border-[#C5A87C]/70 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#101820] sm:col-span-5">
                      <Image
                        src={article.coverImage}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 22vw"
                        quality={82}
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] motion-reduce:transition-none"
                      />
                    </div>
                    <div className="space-y-2.5 sm:col-span-7">
                      <p className="type-eyebrow !text-[10px] text-[#785F36]">
                        {article.category} · {article.readTimeMinutes} Min
                      </p>
                      <h3 className="font-serif text-xl font-medium leading-snug text-[#101820] transition-colors group-hover:text-[#183F76]">
                        {article.title}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#101820]/70">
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

      {/* Section 10 — Cinematic Final CTA (Full-Bleed Midnight Navy & Architecture) */}
      <section className="relative overflow-hidden bg-[#101820] py-28 text-[#F4F1E8] sm:py-36">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-twilight-3.jpg"
            alt="Illuminated architectural residence at blue hour"
            fill
            sizes="100vw"
            quality={85}
            className="object-cover opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#101820]/95 via-[#101820]/78 to-[#183F76]/55"
          />
        </div>

        <Container size="wide" className="relative z-10">
          <div className="max-w-3xl space-y-7">
            <p className="type-script text-[#C5A87C]">Private Representation</p>
            <WordReveal
              as="h2"
              text="Elevate Your Residence or _Brokerage_ Practice."
              emphasisClassName="font-serif italic font-light text-[#DCC59F]"
              className="type-title-xl text-[#F4F1E8]"
            />
            <Reveal className="space-y-7">
              <p className="type-lead max-w-2xl text-[#F4F1E8]/80">
                Explore curated international properties, inquire about listing representation, or
                review Luxenlo’s multi-tenant agency workspace architecture.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/properties"
                  className={buttonVariants({ variant: 'secondary', size: 'lg' })}
                >
                  Explore Residences
                  <ArrowRightIcon />
                </Link>
                <Link
                  href="/pricing"
                  className={buttonVariants({ variant: 'outlineLight', size: 'lg' })}
                >
                  Agency Plans
                  <ArrowUpRightIcon />
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}

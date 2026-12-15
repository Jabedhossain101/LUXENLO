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
  'luxury-villas': '/images/prop-villa-como.jpg',
  penthouses: '/images/prop-penthouse-london.jpg',
  apartments: '/images/prop-apartment-paris.jpg',
  'waterfront-residences': '/images/prop-waterfront-monaco.jpg',
  estates: '/images/prop-estate-provence.jpg',
  'commercial-properties': '/images/prop-commercial-zurich.jpg',
};

const STORY_CHAPTERS = [
  {
    index: '01',
    eyebrow: 'Light & Orientation',
    title: 'Designed Around _Horizon_ Light',
    copy: 'Every residence is curated for solar geometry, panoramic sightlines, and how daylight transforms limestone, cedar, and still water from morning through blue hour.',
  },
  {
    index: '02',
    eyebrow: 'Material Honesty',
    title: 'Stone, Oak & _Hand-Rubbed_ Bronze',
    copy: 'We prioritize tactile regional materials chosen to deepen in character across decades rather than chasing short-lived interior trends.',
  },
  {
    index: '03',
    eyebrow: 'Private Sanctuary',
    title: 'Discreet Arrivals, _Quiet_ Permanence',
    copy: 'Terraced Mediterranean gardens, acoustic stillness, and tenant-isolated brokerage representation crafted for global collectors and family offices.',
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
    <div>
      {/* 01 — Deep Royal Navy Signature Hero + Integrated Enclave Selector & Residence Search */}
      <HeroSlider locations={locations} />

      {/* 02 — Warm Ivory Editorial Philosophy Chapter */}
      <section
        id="manifesto"
        className="flex min-h-[82svh] flex-col justify-center border-b border-[#071631]/10 bg-[#F6F3EC] pb-20 pt-24 text-[#071631] sm:pb-28 md:pt-44 lg:pt-32"
      >
        <Container size="wide" className="space-y-12 text-center">
          <div className="space-y-4">
            <p className="type-eyebrow !text-[10px] text-[#8F563D]">
              01 · Architectural Philosophy
            </p>
            <WordReveal
              as="h2"
              text="ARCHITECTURAL _PERMANENCE_"
              emphasisClassName="font-serif italic font-light text-[#8F563D]"
              className="mx-auto max-w-5xl font-display text-[clamp(1.75rem,1rem+4.4vw,5.25rem)] font-normal leading-[0.98] tracking-[-0.018em] text-[#071631]"
            />
          </div>

          <div className="mx-auto max-w-3xl">
            <ImageReveal className="rounded-[2px] border border-[#071631]/12 shadow-[0_32px_70px_-34px_rgba(7,22,49,0.28)]">
              <ParallaxFrame className="relative aspect-[16/10] overflow-hidden bg-[#EFECE4]">
                <div
                  data-parallax-target=""
                  data-reveal-img=""
                  className="absolute -inset-y-[12%] inset-x-0"
                >
                  <Image
                    src="/images/brand-story-atrium.jpg"
                    alt="Sunlit double-height travertine gallery atrium with sculptural bronze staircase and indoor olive tree"
                    fill
                    sizes="(max-width: 1024px) 100vw, 768px"
                    quality={88}
                    className="object-cover"
                  />
                </div>
              </ParallaxFrame>
            </ImageReveal>
          </div>

          <Reveal className="mx-auto max-w-2xl space-y-6">
            <p className="type-lead text-[#1C2430]/78">
              Remarkable residences deserve more than crowded portals. Luxenlo presents every home
              as an architectural monograph—honoring natural light, regional stonework, and quiet
              proportion across the world’s most sought-after enclaves.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
              <Link href="/about" className={buttonVariants({ variant: 'primary', size: 'md' })}>
                Our Philosophy
                <ArrowRightIcon />
              </Link>
              <Link href="/agencies" className={buttonVariants({ variant: 'outline', size: 'md' })}>
                Partner Agencies
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 03 — Full-Screen Moving Coastline Video Story Chapters (Image/Video-Led Dark Luxury) */}
      <section className="relative bg-[#0B0F14] text-[#F6F3EC]">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <AmbientVideo
            src="/videos/cta-coastline.mp4"
            poster="/images/hero-twilight-1.jpg"
            className="scale-[1.02] opacity-72"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0B0F14]/76 via-[#0B0F14]/48 to-[#0B0F14]/88"
          />
        </div>

        <div className="relative z-10 -mt-[100svh]">
          {STORY_CHAPTERS.map((chapter) => (
            <div
              key={chapter.index}
              className="flex min-h-[82svh] items-center justify-center py-20"
            >
              <Container size="narrow" className="text-center">
                <Reveal distance={32} className="space-y-6">
                  <p className="type-eyebrow inline-flex items-center gap-4 !text-[10px] text-[#D69B7E]">
                    <span>{chapter.index}</span>
                    <span aria-hidden="true" className="h-px w-8 bg-[#D69B7E]/70" />
                    <span>{chapter.eyebrow}</span>
                  </p>
                  <WordReveal
                    as="h2"
                    text={chapter.title}
                    emphasisClassName="font-serif italic font-light text-[#D69B7E]"
                    className="type-title-xl text-[#F6F3EC]"
                  />
                  <p className="type-lead mx-auto max-w-xl text-[#F6F3EC]/85">{chapter.copy}</p>
                </Reveal>
              </Container>
            </div>
          ))}
        </div>
      </section>

      {/* 04 — Warm Ivory Curated Collection Showcase */}
      <section className="section-y bg-[#F6F3EC] text-[#071631]">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#071631]/12 pb-8 md:flex-row md:items-end">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-serif text-sm italic text-[#8F563D]">03</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#8F563D]/55" />
                  <p className="type-eyebrow !text-[10px] text-[#8F563D]">Signature Residences</p>
                </div>
                <h2 className="type-title-xl text-[#071631]">The Curated Collection</h2>
                <p className="type-lead max-w-2xl text-[#1C2430]/76">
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

              <Reveal stagger={0.12} className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {secondaryProperties.map((property) => (
                  <div key={property.id} {...revealItemProps}>
                    <PropertyCard property={property} variant="grid" tone="light" />
                  </div>
                ))}
              </Reveal>
            </div>
          ) : null}
        </Container>
      </section>

      {/* 05 — Obsidian Dark Luxury Exclusive Destinations Showcase */}
      <section className="section-y border-y border-[#D69B7E]/18 bg-[#0E1217] text-[#F6F3EC]">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#D69B7E]/20 pb-8 md:flex-row md:items-end">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-serif text-sm italic text-[#D69B7E]">04</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#D69B7E]/70" />
                  <p className="type-eyebrow !text-[10px] text-[#D69B7E]">International Enclaves</p>
                </div>
                <h2 className="type-title-xl text-[#F6F3EC]">Exclusive Destinations</h2>
                <p className="type-lead max-w-2xl text-[#F6F3EC]/78">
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
                className="group relative block aspect-[16/11] overflow-hidden rounded-[2px] border border-[#D69B7E]/22 bg-[#151B22]"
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
                  className="absolute inset-0 bg-gradient-to-t from-[#0E1217]/90 via-[#0E1217]/24 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 sm:p-9">
                  <div className="space-y-2">
                    <p className="type-eyebrow !text-[10px] text-[#D69B7E]">{dest.country}</p>
                    <h3 className="type-title-md text-[#F6F3EC] transition-colors group-hover:text-[#E5B39A]">
                      {dest.name}
                    </h3>
                    <p className="max-w-md text-xs leading-relaxed text-[#F6F3EC]/78">
                      {dest.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D69B7E]/60 text-[#D69B7E] transition-colors group-hover:bg-[#D69B7E] group-hover:text-[#071631]">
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
                  className="group relative block aspect-[4/5] overflow-hidden rounded-[2px] border border-[#D69B7E]/22 bg-[#151B22]"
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
                    className="absolute inset-0 bg-gradient-to-t from-[#0E1217]/90 via-[#0E1217]/24 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 space-y-1.5 p-6">
                    <p className="type-eyebrow !text-[10px] text-[#D69B7E]">{dest.country}</p>
                    <h3 className="font-serif text-2xl font-medium text-[#F6F3EC] transition-colors group-hover:text-[#E5B39A]">
                      {dest.name}
                    </h3>
                    <p className="line-clamp-2 text-xs leading-relaxed text-[#F6F3EC]/75">
                      {dest.subtitle}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* 06 — Warm Cream Stone Architectural Typologies (Image-Led Grid) */}
      <section className="section-y bg-[#EFECE4] text-[#071631]">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="font-serif text-sm italic text-[#8F563D]">05</span>
                <span aria-hidden="true" className="h-px w-8 bg-[#8F563D]/55" />
                <p className="type-eyebrow !text-[10px] text-[#8F563D]">Architectural Typologies</p>
              </div>
              <SectionHeading
                tone="light"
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
                    className="group relative block aspect-[4/3] overflow-hidden rounded-[2px] border border-[#071631]/12 bg-[#0E1217]"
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
                      className="absolute inset-0 bg-gradient-to-t from-[#0E1217]/90 via-[#0E1217]/28 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 space-y-2 p-7">
                      <div className="flex items-center justify-between gap-2">
                        <span className="type-eyebrow !text-[10px] text-[#D69B7E]">
                          {count} {count === 1 ? 'Residence' : 'Residences'}
                        </span>
                        <ArrowUpRightIcon className="h-4 w-4 text-[#F6F3EC]/85 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D69B7E]" />
                      </div>
                      <h3 className="type-title-sm text-[#F6F3EC] transition-colors group-hover:text-[#E5B39A]">
                        {CATEGORY_LABELS[category]}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#F6F3EC]/80">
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

      {/* 07 — Deep Royal Navy Signature Chapter: Featured Advisors */}
      <section className="section-y border-y border-[#D69B7E]/18 bg-[#071631] text-[#F6F3EC]">
        <Container size="wide" className="space-y-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-serif text-sm italic text-[#D69B7E]">06</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#D69B7E]/50" />
                  <p className="type-eyebrow !text-[10px] text-[#D69B7E]">Private Representation</p>
                </div>
                <h2 className="type-title-lg text-[#F6F3EC]">Featured Advisors</h2>
                <p className="type-lead max-w-2xl text-[#F6F3EC]/78">
                  Regional specialists representing architectural residences across Europe, the
                  United Kingdom, Switzerland, and the Gulf.
                </p>
              </div>
              <Link
                href="/agents"
                className={buttonVariants({
                  variant: 'outlineLight',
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
                  className="group flex flex-col overflow-hidden rounded-[2px] border border-[#D69B7E]/25 bg-[#0D2042] transition-all duration-500 hover:-translate-y-1 hover:border-[#D69B7E]/70 hover:shadow-[var(--lux-shadow-subtle)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#071631]">
                    <AdvisorMonogram
                      name={agent.name}
                      location={agent.location}
                      className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="space-y-2 p-7">
                    <p className="type-eyebrow !text-[10px] text-[#D69B7E]">{agent.location}</p>
                    <h3 className="type-title-sm text-[#F6F3EC] transition-colors group-hover:text-[#D69B7E]">
                      {agent.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#F6F3EC]/72">
                      {agent.specialization}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* 08 — Warm Ivory Editorial Spread: The Luxenlo Journal */}
      <section className="section-y bg-[#F6F3EC] text-[#071631]">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#071631]/12 pb-8 md:flex-row md:items-end">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-serif text-sm italic text-[#8F563D]">07</span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#8F563D]/55" />
                  <p className="type-eyebrow !text-[10px] text-[#8F563D]">The Luxenlo Journal</p>
                </div>
                <h2 className="type-title-lg text-[#071631]">
                  Architecture, Materiality &amp; Markets
                </h2>
                <p className="type-lead max-w-2xl text-[#1C2430]/76">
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
                  className="group flex h-full flex-col overflow-hidden rounded-[2px] border border-[#071631]/12 bg-white transition-all duration-300 hover:border-[#8F563D]/55 hover:shadow-[0_24px_54px_-28px_rgba(7,22,49,0.2)]"
                >
                  <ImageReveal className="aspect-[16/10] bg-[#EFECE4]">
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
                      <p className="type-eyebrow !text-[10px] text-[#8F563D]">
                        {leadArticle.category} · {leadArticle.readTimeMinutes} Min Read
                      </p>
                      <h3 className="type-title-md text-[#071631] transition-colors group-hover:text-[#8F563D]">
                        {leadArticle.title}
                      </h3>
                      <p className="type-body text-[#1C2430]/75">{leadArticle.excerpt}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#071631] transition-colors group-hover:text-[#8F563D]">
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
                    className="group grid gap-5 rounded-[2px] border border-[#071631]/12 bg-white p-5 transition-all hover:border-[#8F563D]/55 hover:shadow-[0_18px_40px_-24px_rgba(7,22,49,0.16)] sm:grid-cols-12 sm:items-center"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#EFECE4] sm:col-span-5">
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
                      <p className="type-eyebrow !text-[10px] text-[#8F563D]">
                        {article.category} · {article.readTimeMinutes} Min
                      </p>
                      <h3 className="font-serif text-xl font-medium leading-snug text-[#071631] transition-colors group-hover:text-[#8F563D]">
                        {article.title}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#1C2430]/72">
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

      {/* 09 — Video-Led Deep Navy / Obsidian Final CTA */}
      <section className="relative flex min-h-[76svh] items-center overflow-hidden bg-[#0B0F14] py-28 text-[#F6F3EC] sm:py-36">
        <div className="absolute inset-0">
          <AmbientVideo
            src="/videos/cta-coastline.mp4"
            poster="/images/hero-twilight-3.jpg"
            className="opacity-52"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071631]/90 via-[#0B0F14]/70 to-[#0E1217]/65"
          />
        </div>

        <Container size="wide" className="relative z-10">
          <div className="mx-auto max-w-3xl space-y-7 text-center">
            <p className="type-script text-[#D69B7E]">Private Representation</p>
            <WordReveal
              as="h2"
              text="Elevate Your Residence or _Brokerage_ Practice."
              emphasisClassName="font-serif italic font-light text-[#D69B7E]"
              className="type-title-xl text-[#F6F3EC]"
            />
            <Reveal className="space-y-7">
              <p className="type-lead mx-auto max-w-2xl text-[#F6F3EC]/84">
                Explore curated international properties, inquire about listing representation, or
                review Luxenlo’s multi-tenant agency workspace architecture.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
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

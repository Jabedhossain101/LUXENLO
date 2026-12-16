'use client';

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  buttonVariants,
  cn,
  Container,
} from '@luxenlo/ui';
import { MapPin, Moon, Pause, Play, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ensureGsap, markReady, prefersReducedMotion, useIsoLayoutEffect } from '../../lib/motion';
import { AmbientVideo } from '../motion/ambient-video';
import { HeroSearchBar } from '../properties/hero-search-bar';

export type HeroAmbiance = 'day' | 'night';

export interface HeroSlide {
  id: string;
  videoSrc?: string;
  dayImageSrc: string;
  nightImageSrc: string;
  dayImageAlt: string;
  nightImageAlt: string;
  objectPosition?: string;
  eyebrow: string;
  headlineLeading: string;
  headlineAccent: string;
  subtitle: string;
  locationLabel: string;
  residenceName: string;
  residenceHref: string;
  priceLabel: string;
  areaLabel: string;
  bedsLabel: string;
}

const SLIDE_DURATION_MS = 9500;

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'alpine-glass-pavilion',
    videoSrc: '/videos/hero-villa.mp4',
    dayImageSrc: '/images/hero-v3-coastal-day.jpg',
    nightImageSrc: '/images/hero-v3-alpine-twilight.jpg',
    dayImageAlt:
      'Sunlit pale honed limestone coastal villa cantilevered over Mediterranean cliff rocks with vanishing-edge infinity pool',
    nightImageAlt:
      'Cantilevered glass, blackened steel, and warm cedar residence glowing at blue-hour twilight over a calm alpine lake and infinity pool',
    objectPosition: 'center 46%',
    eyebrow: 'Coastal & Alpine Sanctuaries',
    headlineLeading: 'Architectural Living,',
    headlineAccent: 'Beyond Ordinary',
    subtitle:
      'Cantilevered glass pavilions and Mediterranean limestone estates curated for quiet proportion, horizon light, and private stewardship.',
    locationLabel: 'Bellagio · Lake Como',
    residenceName: 'Villa Serbelloni Horizon',
    residenceHref: '/properties/villa-bellagio-lake-como',
    priceLabel: '€12.8M',
    areaLabel: '840 m²',
    bedsLabel: '6 Beds',
  },
  {
    id: 'mediterranean-cliffside',
    dayImageSrc: '/images/hero-v3-coastal-day.jpg',
    nightImageSrc: '/images/hero-estate-night.jpg',
    dayImageAlt:
      'Contemporary Mediterranean cliffside limestone villa with travertine sun terrace and turquoise infinity pool overlooking the sea',
    nightImageAlt:
      'Mediterranean limestone villa illuminated at midnight with warm architectural sconces reflecting across the infinity pool',
    objectPosition: 'center 52%',
    eyebrow: 'Mediterranean Collection',
    headlineLeading: 'Coastal Villas',
    headlineAccent: 'Above the Horizon',
    subtitle:
      'Completed contemporary residences offering seamless indoor-outdoor limestone terraces, olive groves, and uninterrupted sea views.',
    locationLabel: "Côte d'Azur · Monaco",
    residenceName: 'Terrasses du Cap Waterfront',
    residenceHref: '/properties/residence-cap-ferrat-horizon',
    priceLabel: '€24.0M',
    areaLabel: '690 m²',
    bedsLabel: '5 Beds',
  },
  {
    id: 'grosvenor-sky-residence',
    dayImageSrc: '/images/hero-estate-day.jpg',
    nightImageSrc: '/images/hero-twilight-1.jpg',
    dayImageAlt:
      'Sunlit limestone architectural residence with marble infinity pool bathed in afternoon light',
    nightImageAlt:
      'Modernist architectural residence in charcoal steel and warm timber illuminated at twilight',
    objectPosition: 'center 48%',
    eyebrow: 'Private International Offices',
    headlineLeading: 'Quiet Permanence',
    headlineAccent: 'in Six Enclaves',
    subtitle:
      'Represented exclusively by independent luxury brokerages across Lake Como, Monaco, London, Paris, Zurich, and Dubai.',
    locationLabel: 'Palm Jumeirah · Dubai',
    residenceName: 'Crescent Limestone Pavilion',
    residenceHref: '/properties/pavilion-palm-crescent-dubai',
    priceLabel: '$19.4M',
    areaLabel: '1,120 m²',
    bedsLabel: '6 Beds',
  },
];

const ENCLAVE_HORIZON = [
  { name: 'Lake Como', query: 'Lake Como' },
  { name: 'Monaco', query: 'Monaco' },
  { name: 'London', query: 'London' },
  { name: 'Paris', query: 'Paris' },
  { name: 'Zurich', query: 'Zurich' },
  { name: 'Dubai', query: 'Dubai' },
] as const;

export interface HeroSliderProps {
  locations: string[];
}

export function HeroSlider({ locations }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [ambiance, setAmbiance] = useState<HeroAmbiance>('night');
  const [isPlaying, setIsPlaying] = useState(true);
  const [loadedSlides, setLoadedSlides] = useState<ReadonlySet<number>>(() => new Set([0]));

  const rootRef = useRef<HTMLElement | null>(null);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const activeMediaRef = useRef<HTMLDivElement | null>(null);

  const totalSlides = HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0]!;
  const isDay = ambiance === 'day';

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      setLoadedSlides((prev) => {
        if (prev.has(normalized)) {
          return prev;
        }
        const next = new Set(prev);
        next.add(normalized);
        return next;
      });
      setActiveIndex(normalized);
    },
    [totalSlides],
  );

  const goNext = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const goPrev = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    const nextIdx = (activeIndex + 1) % totalSlides;
    const timer = window.setTimeout(() => {
      setLoadedSlides((prev) => {
        if (prev.has(nextIdx)) {
          return prev;
        }
        const next = new Set(prev);
        next.add(nextIdx);
        return next;
      });
    }, 900);
    return () => window.clearTimeout(timer);
  }, [activeIndex, totalSlides]);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion()) {
      return;
    }
    const timer = window.setTimeout(() => {
      goToSlide(activeIndex + 1);
    }, SLIDE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isPlaying, goToSlide]);

  // Smooth GSAP ScrollTrigger parallax on the full-bleed architectural stage.
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    const bgEl = bgParallaxRef.current;
    if (!root || !bgEl || prefersReducedMotion()) {
      return;
    }

    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.to(bgEl, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  // GSAP masked typography entrance, slow cinematic Ken Burns zoom, and progress hairline.
  useIsoLayoutEffect(() => {
    const textRoot = textRef.current;
    const progressEl = progressRef.current;
    const mediaEl = activeMediaRef.current;

    if (!textRoot) {
      return;
    }

    const words = Array.from(textRoot.querySelectorAll('[data-hero-word]'));
    const fadeItems = Array.from(textRoot.querySelectorAll('[data-hero-fade]'));

    if (prefersReducedMotion()) {
      markReady(words);
      markReady(fadeItems);
      if (progressEl) {
        progressEl.style.transform = 'scaleX(1)';
      }
      return;
    }

    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      markReady(words);
      markReady(fadeItems);

      gsap.fromTo(
        words,
        { yPercent: 105, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power4.out',
          clearProps: 'transform,opacity,visibility',
        },
      );

      gsap.fromTo(
        fadeItems,
        { y: 14, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.72,
          stagger: 0.07,
          delay: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        },
      );

      if (mediaEl) {
        gsap.fromTo(
          mediaEl,
          { scale: 1.07 },
          {
            scale: 1.0,
            duration: SLIDE_DURATION_MS / 1000,
            ease: 'power1.out',
            force3D: true,
            clearProps: 'transform',
          },
        );
      }

      if (progressEl) {
        if (isPlaying) {
          gsap.fromTo(
            progressEl,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: SLIDE_DURATION_MS / 1000,
              ease: 'none',
            },
          );
        } else {
          gsap.set(progressEl, { scaleX: 1 });
        }
      }
    }, rootRef);

    return () => ctx.revert();
  }, [activeIndex, isPlaying]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      ref={rootRef}
      data-ambiance={ambiance}
      aria-roledescription="carousel"
      aria-label="Featured luxury residences"
      onKeyDown={handleKeyDown}
      className="relative z-20 flex min-h-[760px] flex-col justify-end overflow-x-clip bg-[#221F1B] pb-0 pt-32 text-[#FAF7F1] md:min-h-[100svh] md:pb-32 lg:pb-36"
    >
      {/* Full-Bleed Architectural Media Backdrop (Fresh Photography + Ambient Moving Video) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={bgParallaxRef} className="absolute -inset-y-[6%] inset-x-0">
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            const shouldRender = loadedSlides.has(index) || isActive;

            if (!shouldRender) {
              return null;
            }

            return (
              <div
                key={slide.id}
                className={cn(
                  'absolute inset-0 transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                  isActive ? 'z-[1] opacity-100' : 'z-0 opacity-0',
                )}
              >
                <div ref={isActive ? activeMediaRef : undefined} className="relative h-full w-full">
                  <Image
                    src={slide.nightImageSrc}
                    alt={slide.nightImageAlt}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    quality={94}
                    style={{ objectPosition: slide.objectPosition ?? 'center' }}
                    className={cn(
                      'object-cover transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                      isDay ? 'opacity-0' : 'opacity-100',
                    )}
                  />

                  <Image
                    src={slide.dayImageSrc}
                    alt={slide.dayImageAlt}
                    fill
                    sizes="100vw"
                    quality={94}
                    style={{ objectPosition: slide.objectPosition ?? 'center' }}
                    className={cn(
                      'object-cover transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                      isDay ? 'opacity-100' : 'opacity-0',
                    )}
                  />

                  {slide.videoSrc ? (
                    <div
                      className={cn(
                        'absolute inset-0 transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:hidden',
                        isDay ? 'opacity-28' : 'opacity-24',
                      )}
                    >
                      <AmbientVideo src={slide.videoSrc} poster={slide.nightImageSrc} />
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        {/* Refined Warm Architectural Scrims: Keep photography bright & natural with zero cold navy cast */}
        <div className="absolute inset-x-0 top-0 z-[2] h-32 bg-gradient-to-b from-[#1C1A17]/55 via-[#1C1A17]/16 to-transparent" />
        <div
          className={cn(
            'absolute inset-0 z-[2] transition-opacity duration-700',
            isDay
              ? 'bg-gradient-to-r from-[#1C1A17]/52 via-[#1C1A17]/18 to-transparent'
              : 'bg-gradient-to-r from-[#1C1A17]/64 via-[#1C1A17]/22 to-transparent',
          )}
        />
        <div className="absolute inset-x-0 bottom-0 z-[2] h-64 bg-gradient-to-t from-[#1C1A17]/72 via-[#1C1A17]/24 to-transparent" />
      </div>

      {/* Main Editorial Stage */}
      <Container size="wide" className="relative z-10 pb-8 md:pb-10">
        <div ref={textRef} key={currentSlide.id} className="grid items-end gap-8 lg:grid-cols-12">
          {/* Left 7 Columns: Balanced Architectural Typography & Glass CTAs */}
          <div className="space-y-5 lg:col-span-7">
            <div data-hero-fade="" data-motion="" className="flex flex-wrap items-center gap-3.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F1]/26 bg-[#221F1B]/42 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9C297] backdrop-blur-md">
                {String(activeIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
                <span aria-hidden="true" className="h-3 w-px bg-[#FAF7F1]/24" />
                <span className="text-[#FAF7F1]/92">{currentSlide.eyebrow}</span>
              </span>

              {/* BY DAY / BY NIGHT Ambiance Toggle */}
              <div
                role="group"
                aria-label="Hero scene lighting ambiance"
                className="inline-flex items-center rounded-full border border-[#C5A876]/45 bg-[#221F1B]/52 p-0.5 backdrop-blur-md"
              >
                {(
                  [
                    { value: 'day', label: 'By Day', Icon: Sun },
                    { value: 'night', label: 'By Night', Icon: Moon },
                  ] as const
                ).map(({ value, label, Icon }) => {
                  const active = ambiance === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setAmbiance(value)}
                      aria-pressed={active}
                      className={cn(
                        'relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors',
                        active ? 'text-[#1C1A17]' : 'text-[#FAF7F1]/86 hover:text-[#D9C297]',
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId="hero-ambiance-pill"
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0 rounded-full bg-[#C5A876]"
                        />
                      ) : null}
                      <Icon className="relative z-10 h-3 w-3" aria-hidden="true" />
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <h1 className="font-serif text-[clamp(2.5rem,1.6rem+3.4vw,4.75rem)] font-normal leading-[1.02] tracking-[-0.018em] text-[#F6F2EA]">
              <span className="lux-word-mask block">
                <span data-hero-word="" data-motion="" className="block">
                  {currentSlide.headlineLeading}
                </span>
              </span>
              <span className="lux-word-mask block">
                <span
                  data-hero-word=""
                  data-motion=""
                  className="block font-light italic text-[#DEC8A2]"
                >
                  {currentSlide.headlineAccent}
                </span>
              </span>
            </h1>

            <p
              data-hero-fade=""
              data-motion=""
              className="max-w-lg text-sm leading-relaxed text-[#F6F2EA]/86 sm:text-base"
            >
              {currentSlide.subtitle}
            </p>

            <div
              data-hero-fade=""
              data-motion=""
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Link
                href="/properties"
                className={buttonVariants({
                  variant: 'secondary',
                  size: 'lg',
                })}
              >
                Explore Collection
                <ArrowRightIcon />
              </Link>

              <Link
                href="/agencies"
                className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border border-[#FAF7F1]/36 bg-[#221F1B]/34 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF7F1] backdrop-blur-md transition-colors hover:border-[#C5A876] hover:bg-[#C5A876] hover:text-[#1C1A17]"
              >
                Private Agencies
              </Link>
            </div>
          </div>

          {/* Right 5 Columns: Warm Ivory Glass Featured Residence Dossier + Slide Controls */}
          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
            <div className="w-full max-w-sm rounded-2xl border border-[#E5DDD0]/80 bg-[#FAF7F1]/92 p-5 text-[#1C1A17] shadow-[0_24px_60px_-20px_rgba(34,31,27,0.45)] backdrop-blur-xl">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#86693B]">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {currentSlide.locationLabel}
                  </p>
                  <Link
                    href={currentSlide.residenceHref}
                    className="block font-serif text-xl font-medium text-[#1C1A17] transition-colors hover:text-[#86693B]"
                  >
                    {currentSlide.residenceName}
                  </Link>
                </div>
                <Link
                  href={currentSlide.residenceHref}
                  aria-label={`View ${currentSlide.residenceName}`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D5C9B5] bg-[#FFFFFF] text-[#86693B] transition-colors hover:border-[#C5A876] hover:bg-[#C5A876] hover:text-[#1C1A17]"
                >
                  <ArrowUpRightIcon />
                </Link>
              </div>

              <div className="mt-4 grid grid-cols-3 divide-x divide-[#E5DDD0] border-t border-[#E5DDD0] pt-3.5 text-center">
                <div className="px-1">
                  <p className="font-serif text-lg font-semibold text-[#86693B]">
                    {currentSlide.priceLabel}
                  </p>
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#7B7265]">Guide</p>
                </div>
                <div className="px-1">
                  <p className="font-serif text-lg font-medium text-[#1C1A17]">
                    {currentSlide.areaLabel}
                  </p>
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#7B7265]">Living</p>
                </div>
                <div className="px-1">
                  <p className="font-serif text-lg font-medium text-[#1C1A17]">
                    {currentSlide.bedsLabel}
                  </p>
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#7B7265]">Suites</p>
                </div>
              </div>
            </div>

            {/* Minimal Slide Progress & Playback Controls */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-[#FAF7F1]">
                <span aria-live="polite" className="tabular-nums text-[#D9C297]">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <div className="h-[2px] w-20 overflow-hidden bg-[#FAF7F1]/26 sm:w-24">
                  <div ref={progressRef} className="h-full w-full origin-left bg-[#C5A876]" />
                </div>
                <span className="tabular-nums text-[#FAF7F1]/60">
                  {String(totalSlides).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous residence slide"
                  className={buttonVariants({
                    variant: 'icon',
                    className:
                      '!min-h-10 !min-w-10 border-[#FAF7F1]/32 bg-[#221F1B]/42 text-[#FAF7F1] backdrop-blur-md',
                  })}
                >
                  <ArrowLeftIcon animated={false} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next residence slide"
                  className={buttonVariants({
                    variant: 'icon',
                    className:
                      '!min-h-10 !min-w-10 border-[#FAF7F1]/32 bg-[#221F1B]/42 text-[#FAF7F1] backdrop-blur-md',
                  })}
                >
                  <ArrowRightIcon animated={false} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-pressed={!isPlaying}
                  aria-label={isPlaying ? 'Pause automatic slideshow' : 'Play automatic slideshow'}
                  className={buttonVariants({
                    variant: 'icon',
                    className:
                      '!min-h-10 !min-w-10 border-[#FAF7F1]/32 bg-[#221F1B]/42 text-[#FAF7F1] backdrop-blur-md',
                  })}
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Compact Rounded Floating Search Dock Straddling Hero Bottom Boundary (50% Inside / 50% Below) */}
      <div
        data-hero-floating-search=""
        className="relative z-30 mt-2 translate-y-10 md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:translate-y-1/2"
      >
        <Container size="wide">
          <div className="mx-auto max-w-6xl">
            <HeroSearchBar locations={locations} enclaves={ENCLAVE_HORIZON} />
          </div>
        </Container>
      </div>
    </section>
  );
}

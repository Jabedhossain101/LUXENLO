'use client';

import { ArrowLeftIcon, ArrowRightIcon, buttonVariants, cn, Container } from '@luxenlo/ui';
import { ChevronDown, MapPin, Moon, Pause, Play, Sun } from 'lucide-react';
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
  locationLabel: string;
  residenceName: string;
  residenceHref: string;
  topLeftWord: string;
  bottomLeftWord: string;
  accentRightWord: string;
  tagline: string;
}

const SLIDE_DURATION_MS = 9000;

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'mediterranean-estate',
    dayImageSrc: '/images/hero-estate-day.jpg',
    nightImageSrc: '/images/hero-estate-night.jpg',
    dayImageAlt:
      'Mediterranean limestone luxury villa and turquoise marble infinity pool bathed in golden coastal afternoon light',
    nightImageAlt:
      'Same Mediterranean limestone luxury villa illuminated at midnight with warm architectural sconces reflecting across the infinity pool',
    objectPosition: 'center 54%',
    locationLabel: 'Bellagio · Mediterranean Coast',
    residenceName: 'Villa Serbelloni Horizon',
    residenceHref: '/properties/villa-bellagio-lake-como',
    topLeftWord: 'PLACE',
    bottomLeftWord: 'OF',
    accentRightWord: 'ART',
    tagline: 'THE PLACE WHERE LIVING BECOMES ART',
  },
  {
    id: 'dubai-pavilion',
    dayImageSrc: '/images/hero-twilight-1.jpg',
    nightImageSrc: '/images/hero-twilight-1.jpg',
    dayImageAlt:
      'Contemporary architectural residence in charcoal steel and warm cedar with illuminated double-height glass pavilion at twilight',
    nightImageAlt:
      'Contemporary architectural residence in charcoal steel and warm cedar glowing against a deep midnight sky',
    objectPosition: 'center 44%',
    locationLabel: 'Palm Jumeirah · Dubai',
    residenceName: 'Crescent Limestone Pavilion',
    residenceHref: '/properties/pavilion-palm-crescent-dubai',
    topLeftWord: 'FORM',
    bottomLeftWord: 'OF',
    accentRightWord: 'LIGHT',
    tagline: 'BEYOND ORDINARY ARCHITECTURAL LIVING',
  },
  {
    id: 'monaco-atrium',
    dayImageSrc: '/images/hero-twilight-3.jpg',
    nightImageSrc: '/images/hero-twilight-3.jpg',
    dayImageAlt:
      'Modernist architectural residence featuring a warm cedar louvered glass atrium and basalt courtyard',
    nightImageAlt:
      'Modernist blue-hour residence featuring a warm illuminated cedar louvered glass atrium and basalt courtyard',
    objectPosition: 'center 46%',
    locationLabel: "Côte d'Azur · Monaco",
    residenceName: 'Terrasses du Cap Waterfront',
    residenceHref: '/properties/residence-cap-ferrat-horizon',
    topLeftWord: 'QUIET',
    bottomLeftWord: 'BY',
    accentRightWord: 'DESIGN',
    tagline: 'CURATED INTERNATIONAL RESIDENCES',
  },
];

const ENCLAVE_HORIZON = [
  { name: 'Lake Como', meta: 'Italy', query: 'Lake Como' },
  { name: 'Monaco', meta: "Côte d'Azur", query: 'Monaco' },
  { name: 'London', meta: 'Mayfair', query: 'London' },
  { name: 'Paris', meta: '7th Arr.', query: 'Paris' },
  { name: 'Zurich', meta: 'Switzerland', query: 'Zurich' },
  { name: 'Dubai', meta: 'Palm Jumeirah', query: 'Dubai' },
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
  const frameRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const activeImageRef = useRef<HTMLDivElement | null>(null);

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
    }, 1000);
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

  // Subtle scroll-linked upward lift on the centered architectural centerpiece.
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    const frame = frameRef.current;
    if (!root || !frame || prefersReducedMotion()) {
      return;
    }

    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.to(frame, {
        y: -28,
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

  // GSAP staggered entrance for overlapping editorial words, image zoom & progress bar.
  useIsoLayoutEffect(() => {
    const textRoot = textRef.current;
    const progressEl = progressRef.current;
    const imageEl = activeImageRef.current;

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
          duration: 1.0,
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
          duration: 0.8,
          stagger: 0.08,
          delay: 0.16,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        },
      );

      if (imageEl) {
        gsap.fromTo(
          imageEl,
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
      className="relative z-20 overflow-x-clip bg-[#071631] pb-0 pt-28 text-[#F6F3EC] sm:pt-32 md:pb-44 lg:min-h-[100svh] lg:pb-28 lg:pt-36"
    >
      {/* Delicate Art-Deco Curved Architectural Fan Lines in Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 620"
          fill="none"
          className="absolute inset-x-0 top-12 mx-auto w-full max-w-[1440px] opacity-40"
        >
          <path
            d="M720 620 V110 C720 60 660 20 560 0"
            stroke="#D69B7E"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M720 620 V110 C720 60 780 20 880 0"
            stroke="#D69B7E"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M720 620 C720 350 580 180 340 40"
            stroke="#D69B7E"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <path
            d="M720 620 C720 350 860 180 1100 40"
            stroke="#D69B7E"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
        </svg>
      </div>

      <Container size="wide" className="relative z-10">
        {/* Asymmetric Monumental Typography Composition Overlapping the Architectural Frame */}
        <div ref={textRef} key={currentSlide.id} className="relative z-20">
          <h1 className="sr-only">
            {currentSlide.topLeftWord} {currentSlide.bottomLeftWord} {currentSlide.accentRightWord}{' '}
            — Luxenlo
          </h1>

          {/* Row 1: Giant Left Word + Center Micro-Tagline */}
          <div className="grid items-start gap-4 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="lux-word-mask">
                <span
                  data-hero-word=""
                  data-motion=""
                  aria-hidden="true"
                  className="block font-sans text-[clamp(3.1rem,2rem+6.8vw,8.4rem)] font-light uppercase leading-[0.88] tracking-[0.04em] text-[#F6F3EC]"
                >
                  {currentSlide.topLeftWord}
                </span>
              </span>
            </div>

            <div
              data-hero-fade=""
              data-motion=""
              className="flex flex-col items-start gap-3 pt-2 lg:col-span-4 lg:pt-6"
            >
              <p className="max-w-[220px] text-[11px] font-medium uppercase leading-[1.6] tracking-[0.2em] text-[#F6F3EC]/80">
                {currentSlide.tagline}
              </p>

              {/* Compact BY DAY / BY NIGHT Pill Toggle */}
              <div
                role="group"
                aria-label="Hero scene lighting ambiance"
                className="inline-flex items-center rounded-full border border-[#D69B7E]/40 bg-[#0D2042]/80 p-1"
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
                        'relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors',
                        active ? 'text-[#071631]' : 'text-[#F6F3EC]/80 hover:text-[#D69B7E]',
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId="hero-ambiance-pill"
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0 rounded-full bg-[#D69B7E]"
                        />
                      ) : null}
                      <Icon className="relative z-10 h-3 w-3" aria-hidden="true" />
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Row 2: Giant Left Word + Giant Rose-Gold Right Accent Word (Overlaps Image Top) */}
          <div className="mt-2 flex items-baseline justify-between gap-4 sm:mt-3">
            <span className="lux-word-mask">
              <span
                data-hero-word=""
                data-motion=""
                aria-hidden="true"
                className="block font-sans text-[clamp(3.1rem,2rem+6.8vw,8.4rem)] font-light uppercase leading-[0.88] tracking-[0.04em] text-[#F6F3EC]"
              >
                {currentSlide.bottomLeftWord}
              </span>
            </span>

            <span className="lux-word-mask">
              <span
                data-hero-word=""
                data-motion=""
                aria-hidden="true"
                className="block font-sans text-[clamp(3.1rem,2rem+6.8vw,8.4rem)] font-light uppercase leading-[0.88] tracking-[0.04em] text-[#D69B7E]"
              >
                {currentSlide.accentRightWord}
              </span>
            </span>
          </div>
        </div>

        {/* Centered Architectural Centerpiece Overlapping Beneath the Giant Display Words */}
        <div
          ref={frameRef}
          className="relative z-10 mx-auto -mt-5 max-w-[1040px] sm:-mt-10 lg:-mt-16"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[#D69B7E]/25 bg-[#0D2042] shadow-[0_42px_90px_-34px_rgba(2,8,20,0.85)]">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              const shouldRender = loadedSlides.has(index) || isActive;

              if (!shouldRender) {
                return null;
              }

              const hasDistinctDayNight = slide.dayImageSrc !== slide.nightImageSrc;

              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={cn(
                    'absolute inset-0 transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                    isActive ? 'z-[1] opacity-100' : 'z-0 opacity-0',
                  )}
                >
                  <div
                    ref={isActive ? activeImageRef : undefined}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={slide.nightImageSrc}
                      alt={slide.nightImageAlt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 1040px"
                      quality={95}
                      style={{ objectPosition: slide.objectPosition ?? 'center' }}
                      className={cn(
                        'object-cover transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                        hasDistinctDayNight
                          ? isDay
                            ? 'opacity-0'
                            : 'opacity-100'
                          : isDay
                            ? 'brightness-115 saturate-110'
                            : 'brightness-95 contrast-105',
                      )}
                    />

                    {hasDistinctDayNight ? (
                      <Image
                        src={slide.dayImageSrc}
                        alt={slide.dayImageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 1040px"
                        quality={95}
                        style={{ objectPosition: slide.objectPosition ?? 'center' }}
                        className={cn(
                          'object-cover transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                          isDay ? 'opacity-100' : 'opacity-0',
                        )}
                      />
                    ) : null}

                    {slide.videoSrc ? (
                      <div
                        className={cn(
                          'absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:hidden',
                          isDay
                            ? 'opacity-65 brightness-105'
                            : 'opacity-40 brightness-80 contrast-110',
                        )}
                      >
                        <AmbientVideo src={slide.videoSrc} poster={slide.nightImageSrc} />
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}

            {/* Subtle lower edge gradient for readability of bottom-left residence caption */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-t from-[#071631]/80 via-[#071631]/30 to-transparent"
            />

            {/* Bottom-Left Residence Attribution Inside Frame */}
            <Link
              href={currentSlide.residenceHref}
              className="group absolute bottom-4 left-4 z-10 inline-flex flex-col gap-0.5 sm:bottom-6 sm:left-6"
            >
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D69B7E]">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {currentSlide.locationLabel}
              </span>
              <span className="font-serif text-lg font-medium text-[#F6F3EC] transition-colors group-hover:text-[#D69B7E] sm:text-xl">
                {currentSlide.residenceName}
              </span>
            </Link>

            {/* Signature Floating Rose-Gold Pill CTA Bar (Bottom-Right of Centerpiece) */}
            <div className="absolute bottom-4 right-4 z-10 hidden sm:block sm:bottom-6 sm:right-6">
              <Link
                href="/properties"
                className={buttonVariants({
                  variant: 'secondary',
                  size: 'md',
                  className: 'shadow-[0_18px_40px_-14px_rgba(7,22,49,0.85)]',
                })}
              >
                Explore Collection
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Utility Row: Circular Rose-Gold Scroll Pill + Mobile CTA + Slide Controls */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <a
              href="#manifesto"
              aria-label="Scroll to architectural manifesto"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#D69B7E] text-[#071631] transition-transform duration-300 hover:translate-y-0.5 hover:bg-[#E5B39A]"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              href="/properties"
              className={buttonVariants({
                variant: 'secondary',
                size: 'md',
                className: 'sm:hidden',
              })}
            >
              Explore Collection
              <ArrowRightIcon />
            </Link>

            <Link
              href="/agencies"
              className="hidden text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F6F3EC]/75 transition-colors hover:text-[#D69B7E] sm:inline-block"
            >
              Private Agencies
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-[#F6F3EC]">
              <span aria-live="polite" className="tabular-nums text-[#D69B7E]">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <div className="h-[2px] w-20 overflow-hidden bg-[#F6F3EC]/20 sm:w-28">
                <div ref={progressRef} className="h-full w-full origin-left bg-[#D69B7E]" />
              </div>
              <span className="tabular-nums text-[#F6F3EC]/55">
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
                  className: '!min-h-10 !min-w-10 border-[#D69B7E]/40 text-[#F6F3EC]',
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
                  className: '!min-h-10 !min-w-10 border-[#D69B7E]/40 text-[#F6F3EC]',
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
                  className: '!min-h-10 !min-w-10 border-[#D69B7E]/40 text-[#F6F3EC]',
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
      </Container>

      {/* Floating Compact Dark Translucent Search Panel Straddling Hero Bottom Boundary (50% Inside / 50% Below) */}
      <div
        data-hero-floating-search=""
        className="relative z-30 mt-6 translate-y-10 md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:translate-y-1/2"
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

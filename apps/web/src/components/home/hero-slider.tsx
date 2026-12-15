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
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { ensureGsap, markReady, prefersReducedMotion, useIsoLayoutEffect } from '../../lib/motion';

export type HeroAmbiance = 'day' | 'night';

export interface HeroSlide {
  id: string;
  dayImageSrc: string;
  nightImageSrc: string;
  dayImageAlt: string;
  nightImageAlt: string;
  objectPosition?: string;
  locationLabel: string;
  residenceName: string;
  residenceHref: string;
  eyebrow: string;
  /** Wrap words in underscores (e.g. `_Exceptional_`) for italic champagne emphasis. */
  headline: string;
  subtitle: string;
}

const SLIDE_DURATION_MS = 8000;
const EMPHASIS_PATTERN = /^_(.+)_([.,;:!?]*)$/;

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'mediterranean-estate',
    dayImageSrc: '/images/hero-estate-day.jpg',
    nightImageSrc: '/images/hero-estate-night.jpg',
    dayImageAlt:
      'Mediterranean limestone luxury villa and turquoise marble infinity pool bathed in golden coastal afternoon light',
    nightImageAlt:
      'Same Mediterranean limestone luxury villa illuminated at midnight with warm architectural sconces reflecting across the infinity pool',
    objectPosition: 'center 52%',
    locationLabel: 'Bellagio · Mediterranean Coast',
    residenceName: 'Villa Serbelloni Horizon',
    residenceHref: '/properties/villa-bellagio-lake-como',
    eyebrow: 'International Luxury Real Estate',
    headline: 'The Art of _Exceptional_ Living',
    subtitle:
      'Curated architectural villas, lateral penthouses, and coastal estates selected for light, proportion, and quiet permanence.',
  },
  {
    id: 'dubai-pavilion',
    dayImageSrc: '/images/hero-twilight-1.jpg',
    nightImageSrc: '/images/hero-twilight-1.jpg',
    dayImageAlt:
      'Contemporary architectural residence in charcoal steel and warm cedar with illuminated double-height glass pavilion at twilight',
    nightImageAlt:
      'Contemporary architectural residence in charcoal steel and warm cedar glowing against a deep midnight sky',
    objectPosition: 'center 46%',
    locationLabel: 'Palm Jumeirah · Dubai',
    residenceName: 'Crescent Limestone Pavilion',
    residenceHref: '/properties/pavilion-palm-crescent-dubai',
    eyebrow: 'Private Acquisitions & Estates',
    headline: 'Architecture Framed by _Water_ and Light',
    subtitle:
      'Cantilevered stone pavilions and serene waterfront domains curated for international collectors and family offices.',
  },
  {
    id: 'monaco-atrium',
    dayImageSrc: '/images/hero-twilight-3.jpg',
    nightImageSrc: '/images/hero-twilight-3.jpg',
    dayImageAlt:
      'Modernist architectural residence featuring a warm cedar louvered glass atrium and basalt courtyard',
    nightImageAlt:
      'Modernist blue-hour residence featuring a warm illuminated cedar louvered glass atrium and basalt courtyard',
    objectPosition: 'center 48%',
    locationLabel: "Côte d'Azur · Monaco",
    residenceName: 'Terrasses du Cap Waterfront',
    residenceHref: '/properties/residence-cap-ferrat-horizon',
    eyebrow: 'Bespoke Global Representation',
    headline: 'Horizons Without _Compromise_',
    subtitle:
      'From sunlit Mediterranean terraces to Mayfair penthouses and Swiss alpine sanctuaries.',
  },
];

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [ambiance, setAmbiance] = useState<HeroAmbiance>('night');
  const [isPlaying, setIsPlaying] = useState(true);
  const [loadedSlides, setLoadedSlides] = useState<ReadonlySet<number>>(() => new Set([0]));
  const rootRef = useRef<HTMLElement | null>(null);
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

  // Gently preload the next slide after initial paint without hurting LCP.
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

  // Auto-advance timer (disabled when paused or reduced-motion is preferred).
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion()) {
      return;
    }
    const timer = window.setTimeout(() => {
      goToSlide(activeIndex + 1);
    }, SLIDE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isPlaying, goToSlide]);

  // GSAP staggered headline + CTA entrance + gentle framed image settle + progress indicator.
  useIsoLayoutEffect(() => {
    const textRoot = textRef.current;
    const progressEl = progressRef.current;
    const imageEl = activeImageRef.current;

    if (!textRoot) {
      return;
    }

    const words = Array.from(textRoot.querySelectorAll('.lux-word'));
    const fadeItems = Array.from(textRoot.querySelectorAll('[data-hero-fade]'));
    const ctaItems = Array.from(textRoot.querySelectorAll('[data-hero-cta]'));

    if (prefersReducedMotion()) {
      markReady(words);
      markReady(fadeItems);
      markReady(ctaItems);
      if (progressEl) {
        progressEl.style.transform = 'scaleX(1)';
      }
      return;
    }

    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      markReady(words);
      markReady(fadeItems);
      markReady(ctaItems);

      gsap.fromTo(
        words,
        { yPercent: 110, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.95,
          stagger: 0.055,
          ease: 'power4.out',
          clearProps: 'transform,opacity,visibility',
        },
      );

      gsap.fromTo(
        fadeItems,
        { y: 16, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.78,
          stagger: 0.09,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        },
      );

      if (ctaItems.length > 0) {
        gsap.fromTo(
          ctaItems,
          { y: 16, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.78,
            stagger: 0.09,
            delay: 0.24,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
          },
        );
      }

      if (imageEl) {
        gsap.fromTo(
          imageEl,
          { scale: 1.06 },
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

  const headlineWords = currentSlide.headline.split(' ');
  const plainHeadline = currentSlide.headline.replace(/_/g, '');

  return (
    <section
      ref={rootRef}
      data-ambiance={ambiance}
      aria-roledescription="carousel"
      aria-label="Featured luxury residences"
      onKeyDown={handleKeyDown}
      className="relative overflow-hidden bg-[#101820] text-[#F4F1E8]"
    >
      {/* Subtle ambient architectural lighting glow behind the dark editorial canvas */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 transition-opacity duration-700',
          isDay
            ? 'bg-[radial-gradient(ellipse_at_78%_30%,rgba(24,63,118,0.42)_0%,rgba(16,24,32,0)_62%)]'
            : 'bg-[radial-gradient(ellipse_at_78%_30%,rgba(197,168,124,0.1)_0%,rgba(16,24,32,0)_58%)]',
        )}
      />

      <Container
        size="wide"
        className="relative z-10 flex min-h-[92svh] flex-col justify-between pb-10 pt-28 sm:pt-32 lg:pb-12 lg:pt-36"
      >
        {/* Main Editorial Split Composition */}
        <div className="my-auto grid items-center gap-12 py-6 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Column — Refined Typography, Generous Whitespace & CTAs */}
          <div
            ref={textRef}
            key={currentSlide.id}
            className="flex flex-col items-start space-y-6 lg:col-span-5"
          >
            <div data-hero-fade="" data-motion="" className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-[#C5A87C]" />
              <p className="type-eyebrow !text-[10px] text-[#C5A87C]">{currentSlide.eyebrow}</p>
            </div>

            <h1 className="font-display text-[clamp(2.35rem,1.4rem+2.9vw,4.35rem)] font-normal leading-[1.03] tracking-[-0.018em] text-[#F4F1E8]">
              <span className="sr-only">{plainHeadline}</span>
              <span aria-hidden="true">
                {headlineWords.map((word, idx) => {
                  const match = EMPHASIS_PATTERN.exec(word);
                  const display = match ? `${match[1]}${match[2] ?? ''}` : word;
                  return (
                    <Fragment key={`${word}-${idx}`}>
                      <span className="lux-word-mask">
                        <span
                          data-motion=""
                          className={cn(
                            'lux-word',
                            match && 'font-serif font-light italic text-[#DCC59F]',
                          )}
                        >
                          {display}
                        </span>
                      </span>
                      {idx < headlineWords.length - 1 ? ' ' : null}
                    </Fragment>
                  );
                })}
              </span>
            </h1>

            <p
              data-hero-fade=""
              data-motion=""
              className="max-w-md text-[15px] leading-[1.78] text-[#F4F1E8]/76 sm:text-base"
            >
              {currentSlide.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/properties"
                data-hero-cta=""
                data-motion=""
                className={buttonVariants({ variant: 'secondary', size: 'lg' })}
              >
                Explore Collection
                <ArrowRightIcon />
              </Link>
              <Link
                href="/agencies"
                data-hero-cta=""
                data-motion=""
                className={buttonVariants({ variant: 'outlineLight', size: 'lg' })}
              >
                Private Agencies
                <ArrowUpRightIcon />
              </Link>
            </div>

            {/* Understated Residence Attribution */}
            <div
              data-hero-fade=""
              data-motion=""
              className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#C5A87C]/20 pt-6 text-xs"
            >
              <Link
                href={currentSlide.residenceHref}
                className="group inline-flex flex-col gap-1 transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C5A87C]">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  {currentSlide.locationLabel}
                </span>
                <span className="font-serif text-lg font-medium text-[#F4F1E8] transition-colors group-hover:text-[#C5A87C]">
                  {currentSlide.residenceName}
                </span>
              </Link>
            </div>
          </div>

          {/* Right Column — Contained, Framed 4K Architectural Plate */}
          <div className="lg:col-span-7">
            <div className="relative rounded-[2px] border border-[#C5A87C]/28 bg-[#16212C] p-2.5 shadow-[0_36px_80px_-34px_rgba(0,0,0,0.75)] sm:p-3.5">
              {/* Top utility bar inside the architectural frame */}
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-3 px-1 sm:mb-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F4F1E8]/60">
                  Featured Plate · {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(totalSlides).padStart(2, '0')}
                </span>

                {/* Interactive BY DAY / BY NIGHT Ambiance Toggle */}
                <div
                  role="group"
                  aria-label="Hero scene lighting ambiance"
                  className="inline-flex items-center rounded-[2px] border border-[#F4F1E8]/20 bg-[#101820]/80 p-0.5"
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
                          'relative inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors',
                          active ? 'text-[#101820]' : 'text-[#F4F1E8]/80 hover:text-[#C5A87C]',
                        )}
                      >
                        {active ? (
                          <motion.span
                            layoutId="hero-ambiance-pill"
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0 rounded-[1px] bg-[#C5A87C]"
                          />
                        ) : null}
                        <Icon className="relative z-10 h-3 w-3" aria-hidden="true" />
                        <span className="relative z-10">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clean, Unobstructed Framed 4K Architectural Photograph */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1px] bg-[#101820] sm:aspect-[16/11]">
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
                          sizes="(max-width: 1024px) 100vw, 56vw"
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
                            sizes="(max-width: 1024px) 100vw, 56vw"
                            quality={95}
                            style={{ objectPosition: slide.objectPosition ?? 'center' }}
                            className={cn(
                              'object-cover transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                              isDay ? 'opacity-100' : 'opacity-0',
                            )}
                          />
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Clean Slide Navigation Footer inside Frame */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-4 px-1">
                <div className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-[#F4F1E8]">
                  <span aria-live="polite" className="tabular-nums text-[#C5A87C]">
                    {String(activeIndex + 1).padStart(2, '0')}
                  </span>
                  <div className="h-[2px] w-20 overflow-hidden bg-[#F4F1E8]/20 sm:w-28">
                    <div ref={progressRef} className="h-full w-full origin-left bg-[#C5A87C]" />
                  </div>
                  <span className="tabular-nums text-[#F4F1E8]/55">
                    {String(totalSlides).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className="hidden items-center gap-2 sm:flex"
                    role="tablist"
                    aria-label="Select hero slide"
                  >
                    {HERO_SLIDES.map((slide, idx) => {
                      const selected = idx === activeIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          aria-label={`Show slide ${idx + 1}: ${slide.residenceName}`}
                          onClick={() => goToSlide(idx)}
                          className={cn(
                            'h-1.5 rounded-full transition-all duration-300',
                            selected
                              ? 'w-7 bg-[#C5A87C]'
                              : 'w-2 bg-[#F4F1E8]/35 hover:bg-[#F4F1E8]/70',
                          )}
                        />
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous residence slide"
                      className={buttonVariants({
                        variant: 'icon',
                        className: '!min-h-10 !min-w-10 border-[#F4F1E8]/25 text-[#F4F1E8]',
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
                        className: '!min-h-10 !min-w-10 border-[#F4F1E8]/25 text-[#F4F1E8]',
                      })}
                    >
                      <ArrowRightIcon animated={false} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      aria-pressed={!isPlaying}
                      aria-label={
                        isPlaying ? 'Pause automatic slideshow' : 'Play automatic slideshow'
                      }
                      className={buttonVariants({
                        variant: 'icon',
                        className: '!min-h-10 !min-w-10 border-[#F4F1E8]/25 text-[#F4F1E8]',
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
          </div>
        </div>

        {/* Subtle Bottom Editorial Information Strip */}
        <div className="mt-8 grid gap-6 border-t border-[#C5A87C]/20 pt-6 sm:grid-cols-3 lg:mt-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-1 lg:col-span-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C5A87C]">
              Portfolio Scope
            </p>
            <p className="text-xs text-[#F4F1E8]/75">Villas · Penthouses · Waterfront Estates</p>
          </div>
          <div className="space-y-1 lg:col-span-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C5A87C]">
              International Enclaves
            </p>
            <p className="text-xs text-[#F4F1E8]/75">
              Lake Como · Monaco · London · Paris · Zurich · Dubai
            </p>
          </div>
          <div className="space-y-1 lg:col-span-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C5A87C]">
              Advisory Standard
            </p>
            <p className="text-xs text-[#F4F1E8]/75">Private Client &amp; Brokerage Platform</p>
          </div>
          <div className="hidden lg:col-span-2 lg:flex lg:justify-end">
            <a
              href="#manifesto"
              className="group inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F4F1E8]/70 transition-colors hover:text-[#C5A87C]"
            >
              <span>Scroll</span>
              <span
                aria-hidden="true"
                className="h-px w-6 bg-[#C5A87C]/65 transition-all group-hover:w-9"
              />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

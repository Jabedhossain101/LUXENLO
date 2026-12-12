'use client';

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  buttonVariants,
  cn,
  Container,
} from '@luxenlo/ui';
import { MapPin, Pause, Play } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { ensureGsap, markReady, prefersReducedMotion, useIsoLayoutEffect } from '../../lib/motion';

export interface HeroSlide {
  id: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
  locationLabel: string;
  residenceName: string;
  residenceHref: string;
  eyebrow: string;
  /** Wrap words in underscores (e.g. `_Exceptional_`) for italic champagne emphasis. */
  headline: string;
  subtitle: string;
}

const SLIDE_DURATION_MS = 7000;
const EMPHASIS_PATTERN = /^_(.+)_([.,;:!?]*)$/;

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'dubai-pavilion',
    imageSrc: '/images/prop-villa-dubai.jpg',
    imageAlt:
      'Contemporary cantilevered limestone waterfront pavilion with illuminated infinity reflection pool at blue hour',
    objectPosition: 'center 58%',
    locationLabel: 'Palm Jumeirah · Dubai',
    residenceName: 'Crescent Limestone Pavilion',
    residenceHref: '/properties/pavilion-palm-crescent-dubai',
    eyebrow: 'International Luxury Real Estate',
    headline: 'The Art of _Exceptional_ Living',
    subtitle:
      "Discover a curated collection of remarkable residences in the world's most desirable locations.",
  },
  {
    id: 'lake-como-villa',
    imageSrc: '/images/prop-villa-como.jpg',
    imageAlt:
      'Modernist limestone villa overlooking Lake Como with still infinity pool and cypress trees at golden hour',
    objectPosition: 'center 52%',
    locationLabel: 'Bellagio · Lake Como',
    residenceName: 'Villa Serbelloni Horizon',
    residenceHref: '/properties/villa-bellagio-lake-como',
    eyebrow: 'Curated Architectural Residences',
    headline: 'Architecture Framed by _Water_ and Light',
    subtitle:
      'Private lakeside pavilions, coastal sanctuaries, and restored heritage domains selected for quiet permanence.',
  },
  {
    id: 'monaco-terrace',
    imageSrc: '/images/prop-waterfront-monaco.jpg',
    imageAlt:
      'Sunlit travertine cliffside terrace with frameless glass balustrades overlooking the Mediterranean at sunset',
    objectPosition: 'center 55%',
    locationLabel: "Côte d'Azur · Monaco",
    residenceName: 'Terrasses du Cap Waterfront',
    residenceHref: '/properties/residence-cap-ferrat-horizon',
    eyebrow: 'Private Acquisitions & Leases',
    headline: 'Horizons Without _Compromise_',
    subtitle:
      'From sunlit Mediterranean terraces to Mayfair penthouses and Swiss alpine sanctuaries.',
  },
];

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [loadedSlides, setLoadedSlides] = useState<ReadonlySet<number>>(() => new Set([0]));
  const rootRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const activeImageRef = useRef<HTMLDivElement | null>(null);

  const totalSlides = HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0]!;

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

  // Preload the next slide gently after mount so transitions are instantaneous without hurting LCP.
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

  // GSAP text entrance + slow cinematic image zoom + progress indicator on each slide change.
  useIsoLayoutEffect(() => {
    const textRoot = textRef.current;
    const progressEl = progressRef.current;
    const imageEl = activeImageRef.current;

    if (!textRoot) {
      return;
    }

    const words = Array.from(textRoot.querySelectorAll('.lux-word'));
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
        { yPercent: 112, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: 1.05,
          stagger: 0.06,
          ease: 'power4.out',
          clearProps: 'transform,opacity,visibility',
        },
      );

      gsap.fromTo(
        fadeItems,
        { y: 20, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.85,
          stagger: 0.1,
          delay: 0.18,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        },
      );

      if (imageEl) {
        gsap.fromTo(
          imageEl,
          { scale: 1.08 },
          {
            scale: 1.0,
            duration: SLIDE_DURATION_MS / 1000,
            ease: 'power1.out',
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
      aria-roledescription="carousel"
      aria-label="Featured luxury residences"
      onKeyDown={handleKeyDown}
      className="relative flex min-h-[92svh] flex-col justify-end overflow-hidden bg-[#101512] text-[#F7F5EF] lg:min-h-[96svh]"
    >
      {/* Background photographic slides — bright, crisp, localized legibility gradients only */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const shouldRender = loadedSlides.has(index) || isActive;

          if (!shouldRender) {
            return null;
          }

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
                className="relative h-full w-full will-change-transform"
              >
                <Image
                  src={slide.imageSrc}
                  alt={slide.imageAlt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  quality={82}
                  style={{ objectPosition: slide.objectPosition ?? 'center' }}
                  className="object-cover"
                />
              </div>
            </div>
          );
        })}

        {/* Localized top scrim for transparent navbar legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-40 bg-gradient-to-b from-[#101512]/55 via-[#101512]/20 to-transparent"
        />

        {/* Localized bottom-left scrim behind typography — keeps upper/right architecture bright and readable */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(18deg,rgba(16,21,18,0.78)_0%,rgba(16,21,18,0.42)_38%,rgba(16,21,18,0.08)_68%,transparent_100%)]"
        />
      </div>

      {/* Hero Foreground Editorial Content */}
      <Container
        size="wide"
        className="relative z-10 flex flex-1 flex-col justify-end pb-14 pt-36 sm:pb-20 sm:pt-44 lg:pb-24"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div ref={textRef} key={currentSlide.id} className="space-y-6 sm:space-y-7 lg:col-span-8">
            <p
              data-hero-fade=""
              data-motion=""
              className="type-eyebrow inline-flex items-center gap-4 text-[#D6BF8B]"
            >
              <span aria-hidden="true" className="h-px w-8 bg-[#D6BF8B]" />
              {currentSlide.eyebrow}
            </p>

            <h1 className="type-display max-w-4xl text-balance text-[#F7F5EF]">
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
                          className={cn('lux-word', match && 'font-light italic text-[#E7D4A6]')}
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

            <p data-hero-fade="" data-motion="" className="type-lead max-w-xl text-[#F7F5EF]/88">
              {currentSlide.subtitle}
            </p>

            <div
              data-hero-fade=""
              data-motion=""
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                href="/properties"
                className={buttonVariants({ variant: 'secondary', size: 'lg' })}
              >
                Explore Collection
                <ArrowRightIcon />
              </Link>
              <Link
                href="/agencies"
                className={buttonVariants({ variant: 'outlineLight', size: 'lg' })}
              >
                Private Agencies
                <ArrowUpRightIcon />
              </Link>
            </div>
          </div>

          {/* Right-side architectural caption & slide controls */}
          <div className="flex flex-col justify-end gap-6 lg:col-span-4 lg:items-end">
            <Link
              href={currentSlide.residenceHref}
              className="group inline-flex flex-col gap-1.5 border-l border-[#D6BF8B]/60 pl-4 text-left transition-colors hover:border-[#D6BF8B] lg:border-l-0 lg:border-r lg:pl-0 lg:pr-4 lg:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D6BF8B] lg:justify-end">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {currentSlide.locationLabel}
              </span>
              <span className="font-serif text-xl font-medium text-[#F7F5EF] transition-colors group-hover:text-[#D6BF8B]">
                {currentSlide.residenceName}
              </span>
            </Link>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-[#F7F5EF]">
                <span aria-live="polite" className="tabular-nums text-[#D6BF8B]">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <div className="h-[2px] w-20 overflow-hidden bg-[#F7F5EF]/25 sm:w-28">
                  <div ref={progressRef} className="h-full w-full origin-left bg-[#D6BF8B]" />
                </div>
                <span className="tabular-nums text-[#F7F5EF]/60">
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
                    className: 'border-[#F7F5EF]/35 text-[#F7F5EF]',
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
                    className: 'border-[#F7F5EF]/35 text-[#F7F5EF]',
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
                    className: 'border-[#F7F5EF]/35 text-[#F7F5EF]',
                  })}
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Direct slide indicator dots for keyboard & mouse selection */}
            <div
              className="flex items-center gap-2.5"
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
                      selected ? 'w-8 bg-[#D6BF8B]' : 'w-2.5 bg-[#F7F5EF]/40 hover:bg-[#F7F5EF]/75',
                    )}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

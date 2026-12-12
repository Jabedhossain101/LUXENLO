'use client';

import gsap from 'gsap';
import { type ReactNode, useEffect, useRef } from 'react';

interface HeroRevealProps {
  children: ReactNode;
  className?: string;
}

export function HeroReveal({ children, className }: HeroRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const heroImage = container.querySelector('[data-hero-media]');
      const staggerItems = container.querySelectorAll('[data-hero-stagger]');

      if (heroImage) {
        gsap.fromTo(
          heroImage,
          { scale: 1.07, opacity: 0.85 },
          { scale: 1, opacity: 1, duration: 1.35, ease: 'power3.out', clearProps: 'transform' },
        );
      }

      if (staggerItems.length > 0) {
        gsap.fromTo(
          staggerItems,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.11,
            delay: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
        );
      }
    }, container);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

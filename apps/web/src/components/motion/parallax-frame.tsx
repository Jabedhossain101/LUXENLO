'use client';

import { type ReactNode, useRef } from 'react';
import { ensureGsap, prefersReducedMotion, useIsoLayoutEffect } from '../../lib/motion';

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  /** Travel as a percentage of the target's own height (each direction). */
  strength?: number;
}

/**
 * Scrubbed parallax for the first [data-parallax-target] inside. The target must be taller
 * than its overflow-hidden frame (e.g. an absolutely positioned image with -inset-y-[12%]).
 * Uses gsap.matchMedia so desktop/mobile strengths and reduced-motion are handled and reverted.
 */
export function ParallaxFrame({ children, className, strength = 9 }: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) {
      return;
    }
    const target = root.querySelector('[data-parallax-target]');
    if (!target) {
      return;
    }

    const { gsap } = ensureGsap();
    const mm = gsap.matchMedia();

    mm.add({ desktop: '(min-width: 768px)', mobile: '(max-width: 767px)' }, (context) => {
      const amount = context.conditions?.desktop ? strength : strength * 0.55;
      gsap.fromTo(
        target,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, [strength]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

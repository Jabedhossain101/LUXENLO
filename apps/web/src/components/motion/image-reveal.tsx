'use client';

import { type ReactNode, useRef } from 'react';
import { ensureGsap, markReady, prefersReducedMotion, useIsoLayoutEffect } from '../../lib/motion';
import { cn } from '@luxenlo/ui';

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  /** Direction the mask opens from. */
  from?: 'bottom' | 'top' | 'left' | 'right';
  delay?: number;
  duration?: number;
  /** Initial scale of the inner [data-reveal-img] wrapper; settles to 1. */
  scaleFrom?: number;
  start?: string;
}

const CLIP_FROM: Record<NonNullable<ImageRevealProps['from']>, string> = {
  bottom: 'inset(100% 0% 0% 0%)',
  top: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
};

/**
 * Architectural "curtain" mask reveal: the frame opens with clip-path while the photograph
 * inside settles from a slight zoom. Wrap the <Image> in an element with [data-reveal-img].
 */
export function ImageReveal({
  children,
  className,
  from = 'bottom',
  delay = 0,
  duration = 1.15,
  scaleFrom = 1.16,
  start = 'top 88%',
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root) {
      return;
    }
    if (prefersReducedMotion()) {
      markReady(root);
      return;
    }

    const { gsap } = ensureGsap();
    const inner = root.querySelector('[data-reveal-img]');

    const ctx = gsap.context(() => {
      markReady(root);
      gsap.fromTo(
        root,
        { clipPath: CLIP_FROM[from] },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration,
          delay,
          ease: 'power4.inOut',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: root, start, once: true },
        },
      );
      if (inner) {
        gsap.fromTo(
          inner,
          { scale: scaleFrom },
          {
            scale: 1,
            duration: duration + 0.5,
            delay,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: root, start, once: true },
          },
        );
      }
    }, root);

    return () => ctx.revert();
  }, [from, delay, duration, scaleFrom, start]);

  return (
    <div ref={ref} data-motion="" className={cn('overflow-hidden', className)}>
      {children}
    </div>
  );
}

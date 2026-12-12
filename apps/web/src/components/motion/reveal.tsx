'use client';

import { type HTMLAttributes, type ReactNode, useRef } from 'react';
import { ensureGsap, markReady, prefersReducedMotion, useIsoLayoutEffect } from '../../lib/motion';

interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  /** `up` rises, `fade` only fades, `left`/`right` slide horizontally. */
  variant?: 'up' | 'fade' | 'left' | 'right';
  delay?: number;
  duration?: number;
  /** Distance in px for the entrance offset. */
  distance?: number;
  /** When true, animates descendants marked with revealItemProps in sequence instead of the root. */
  stagger?: boolean | number;
  /** ScrollTrigger start position. */
  start?: string;
  children?: ReactNode;
}

/**
 * Scroll-triggered entrance. Server-renders visible content; the CSS motion gate hides it
 * only when JavaScript is confirmed, and GSAP takes over before first paint on the client.
 * Works on first load and after client-side navigation (effects re-run on mount).
 */
export function Reveal({
  variant = 'up',
  delay = 0,
  duration = 1.1,
  distance = 44,
  stagger = false,
  start = 'top 88%',
  className,
  children,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root) {
      return;
    }

    const targets: Element[] = stagger
      ? Array.from(root.querySelectorAll('[data-reveal-item]'))
      : [root];

    if (prefersReducedMotion() || targets.length === 0) {
      markReady(targets);
      return;
    }

    const { gsap } = ensureGsap();
    const from: gsap.TweenVars = { opacity: 0 };
    if (variant === 'up') from.y = distance;
    if (variant === 'left') from.x = -distance;
    if (variant === 'right') from.x = distance;

    const ctx = gsap.context(() => {
      markReady(targets);
      gsap.fromTo(targets, from, {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        delay,
        ease: 'power3.out',
        stagger: typeof stagger === 'number' ? stagger : stagger ? 0.13 : 0,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: root, start, once: true },
      });
    }, root);

    return () => ctx.revert();
  }, [variant, delay, duration, distance, stagger, start]);

  return (
    <div ref={ref} className={className} {...(stagger ? {} : { 'data-motion': '' })} {...rest}>
      {children}
    </div>
  );
}

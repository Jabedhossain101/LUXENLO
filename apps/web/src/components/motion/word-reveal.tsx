'use client';

import { cn } from '@luxenlo/ui';
import { Fragment, useRef } from 'react';
import { ensureGsap, markReady, prefersReducedMotion, useIsoLayoutEffect } from '../../lib/motion';

interface WordRevealProps {
  /** Wrap a word in underscores (e.g. `_beyond_`) to set it in italic gold-tinted serif. */
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  emphasisClassName?: string;
  delay?: number;
  stagger?: number;
  /** `scroll` waits for the element to enter the viewport; `load` plays immediately. */
  trigger?: 'scroll' | 'load';
}

const EMPHASIS_PATTERN = /^_(.+)_([.,;:!?]*)$/;

/**
 * Masked word-by-word headline reveal. The accessible name is the plain text; the visual
 * spans are aria-hidden so screen readers never hear fragmented words.
 */
export function WordReveal({
  text,
  as = 'h2',
  className,
  emphasisClassName = 'italic font-light',
  delay = 0,
  stagger = 0.07,
  trigger = 'scroll',
}: WordRevealProps) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const words = text.split(' ');
  const plain = text.replace(/_/g, '');

  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root) {
      return;
    }
    const targets = Array.from(root.querySelectorAll('.lux-word'));
    if (prefersReducedMotion()) {
      markReady(targets);
      return;
    }

    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      markReady(targets);
      gsap.fromTo(
        targets,
        { yPercent: 118 },
        {
          yPercent: 0,
          duration: 1.2,
          delay,
          stagger,
          ease: 'power4.out',
          clearProps: 'transform',
          scrollTrigger:
            trigger === 'scroll' ? { trigger: root, start: 'top 90%', once: true } : undefined,
        },
      );
    }, root);

    return () => ctx.revert();
  }, [delay, stagger, trigger, text]);

  const content = (
    <>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {words.map((word, index) => {
          const match = EMPHASIS_PATTERN.exec(word);
          const display = match ? `${match[1]}${match[2] ?? ''}` : word;
          return (
            <Fragment key={`${word}-${index}`}>
              <span className="lux-word-mask">
                <span data-motion="" className={cn('lux-word', match && emphasisClassName)}>
                  {display}
                </span>
              </span>
              {index < words.length - 1 ? ' ' : null}
            </Fragment>
          );
        })}
      </span>
    </>
  );

  if (as === 'h1') {
    return (
      <h1 ref={ref} className={className}>
        {content}
      </h1>
    );
  }
  if (as === 'h3') {
    return (
      <h3 ref={ref} className={className}>
        {content}
      </h3>
    );
  }
  if (as === 'p') {
    return (
      <p ref={ref} className={className}>
        {content}
      </p>
    );
  }
  return (
    <h2 ref={ref} className={className}>
      {content}
    </h2>
  );
}

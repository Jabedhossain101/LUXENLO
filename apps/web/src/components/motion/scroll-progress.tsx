'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { ensureGsap, prefersReducedMotion } from '../../lib/motion';

/**
 * Hairline champagne-gold scroll progress indicator pinned to the top edge of the viewport.
 */
export function ScrollProgress() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || prefersReducedMotion()) {
      return;
    }

    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
          },
        },
      );
    });

    return () => ctx.revert();
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent"
    >
      <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-[#C5A87C]" />
    </div>
  );
}

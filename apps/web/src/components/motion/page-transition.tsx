'use client';

import { motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { type ReactNode, useEffect } from 'react';
import { ensureGsap, prefersReducedMotion } from '../../lib/motion';

/**
 * Provides smooth, subtle editorial page transitions on client-side navigation
 * and refreshes GSAP ScrollTrigger positions once the new route mounts.
 * Respects `prefers-reduced-motion` via MotionConfig and media query checks.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const { ScrollTrigger } = ensureGsap();
    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 450);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0.92, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-1 flex-col"
    >
      {children}
    </motion.div>
  );
}
